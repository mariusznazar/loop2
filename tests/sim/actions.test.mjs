import assert from "node:assert/strict";
import { test } from "node:test";
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
import { newGear } from "../../dist/browser/sim/character.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import {
  hexDistance,
  nearestTile,
  neighbours,
  offsetToAxial,
  sameHex,
  tileAt,
} from "../../dist/browser/sim/hex.js";
import {
  actionFeasible,
  actionPrice,
  actionRefusal,
  judgeProgram,
} from "../../dist/browser/sim/program.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { checkProgram } from "../../dist/browser/sim/program-check.js";
import { streamState } from "../../dist/browser/sim/random.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import {
  branchActionAvailable,
  skillsGrowing,
} from "../../dist/browser/sim/skills.js";
import {
  discover,
  repertoireOf,
} from "../../dist/browser/sim/understanding.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { programFromRules } from "./program-fixture.mjs";
import { fullUnderstanding, newKnowingGame } from "./understanding-fixture.mjs";

const mapId = "forest";
const map = MAPS[mapId];
// The id of a character of the team, which the map run carries.
const characterId = 1;
const [stick] = map.resources.map((resource) => resource.id);
const entrance = offsetToAxial(map.entrance.col, map.entrance.row);

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };
const walkTo = (resource) => ({ kind: "walkTo", resource });
const rule = (condition, action) => ({ condition, action });
const EXPLORING = programFromRules(rule(ALWAYS, EXPLORE));
const WANDERING = programFromRules(rule(ALWAYS, WANDER));

function start(seed = 3, startProgram = EXPLORING) {
  return newMapRun(map, seed, startProgram, { mapId, characterId });
}

/** The run with every tile changed by `change(tile)` (a copy). */
function mapTiles(run, change) {
  return {
    ...run,
    tiles: run.tiles.map((tile) =>
      change({ ...tile, stock: { ...tile.stock } }),
    ),
  };
}

/** The run at a free minute: its current activity is a wait ending at the next minute. */
function freeNextMinute(run) {
  return {
    ...run,
    current: {
      activity: { kind: "wait" },
      startMinute: run.minute,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
}

/** Steps the run `minutes` times with one program, collecting the events. */
function steps(run, minutes, stepProgram) {
  let current = run;
  const events = [];
  for (let i = 0; i < minutes; i += 1) {
    const step = stepMinute(current, map, stepProgram);
    current = step.run;
    events.push(...step.events);
  }
  return { run: current, events };
}

const hereOf = (run) => tileAt(run.tiles, run.character.at);

test("a map run starts at minute 0 on the entrance with the first activity chosen", () => {
  const { run, events } = start(5);
  assert.equal(run.mapId, mapId);
  assert.equal(run.seed, 5);
  assert.equal(run.minute, 0);
  assert.equal(run.character.id, characterId);
  assert.deepEqual(run.character.at, entrance);
  assert.equal(run.wanderRandom, streamState(5, "wander"));
  assert.equal(hereOf(run).revealed, false);
  assert.deepEqual(
    events.map(({ kind, minute, activity, stepTo }) => [
      kind,
      minute,
      activity?.action,
      stepTo,
    ]),
    [["activityStarted", 0, EXPLORE, null]],
  );
});

test("combat actions cannot be selected as ordinary map activities", () => {
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  const run = start().run;
  for (const action of [
    { kind: "strike", item: "stick" },
    { kind: "kick" },
    { kind: "dodge" },
  ]) {
    assert.equal(actionFeasible(run, action), false, action.kind);
    const program = programFromRules(rule(ALWAYS, action));
    assert.deepEqual(
      stepMinute(freeNextMinute(run), map, program).run.current.activity,
      { kind: "wait" },
      action.kind,
    );
  }
});

test("explore takes 20 minutes, reveals the tile and brings nothing", () => {
  // decision: D-25 "Exploring reveals the tile the character stands on, cannot be repeated on a revealed tile and brings no item"
  assert.equal(ACTIONS.explore.minutes, 20);
  const { run } = start();
  assert.deepEqual(run.current.activity.action, EXPLORE);
  assert.equal(run.current.startMinute, 0);
  assert.equal(run.current.endMinute, 20);
  assert.equal(run.current.stepTo, null);
  const at19 = steps(run, 19, EXPLORING);
  assert.equal(at19.run.minute, 19);
  assert.equal(hereOf(at19.run).revealed, false);
  assert.deepEqual(at19.events, []);
  assert.deepEqual(at19.run.current, run.current);

  const at20 = stepMinute(at19.run, map, EXPLORING);
  assert.equal(at20.run.minute, 20);
  assert.equal(hereOf(at20.run).revealed, true);
  assert.deepEqual(
    hereOf(at20.run).stock,
    hereOf(run).stock,
    "exploring changes no stock",
  );
  assert.deepEqual(at20.run.character, run.character);
  assert.deepEqual(
    at20.events
      .slice(0, 2)
      .map(({ kind, minute, activity, at }) => [
        kind,
        minute,
        activity?.action,
        at,
      ]),
    [
      ["activityFinished", 20, EXPLORE, undefined],
      ["tileRevealed", 20, undefined, entrance],
    ],
  );
  const others = run.tiles.filter((tile) => !sameHex(tile.at, entrance));
  assert.deepEqual(
    at20.run.tiles.filter((tile) => !sameHex(tile.at, entrance)),
    others,
  );
});

test("explore is not feasible on a revealed tile, so the next choice is a wait", () => {
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  const at20 = steps(start().run, 20, EXPLORING).run;
  assert.equal(actionFeasible(at20, EXPLORE), false);
  assert.deepEqual(at20.current, {
    activity: { kind: "wait" },
    startMinute: 20,
    endMinute: 21,
    stepTo: null,
  });
});

test("the next activity is chosen in the finishing minute by the program current then", () => {
  // decision: D-20 "The program chooses again at the next free game minute"
  const at19 = steps(start().run, 19, EXPLORING).run;
  const at20 = stepMinute(at19, map, WANDERING);
  assert.equal(at20.run.current.startMinute, 20);
  assert.deepEqual(at20.run.current.activity.action, WANDER);
  assert.equal(at20.events.at(-1).kind, "activityStarted");
  assert.equal(at20.events.at(-1).minute, 20);
});

test("a program change during an explore does not interrupt it", () => {
  const { run } = start();
  const later = steps(steps(run, 5, EXPLORING).run, 14, WANDERING).run;
  assert.equal(later.minute, 19);
  assert.deepEqual(later.current, run.current);
  assert.deepEqual(later.character.at, entrance);
});

test("Wędruj prefers an unrevealed neighbour", () => {
  // decision: D-375 "„Wędruj” takes the character onto a neighbouring tile of the map"
  // D-375: a neighbour not yet revealed takes precedence.
  // The six neighbours of axial (1, 1) are written independently of product helpers.
  const neighbours = [
    { q: 2, r: 1 },
    { q: 2, r: 0 },
    { q: 1, r: 0 },
    { q: 0, r: 1 },
    { q: 0, r: 2 },
    { q: 1, r: 2 },
  ];
  for (const [seed, hidden] of [
    [1, { q: 2, r: 1 }],
    [2, { q: 2, r: 0 }],
    [3, { q: 1, r: 0 }],
    [4, { q: 0, r: 1 }],
    [5, { q: 0, r: 2 }],
    [6, { q: 1, r: 2 }],
    [7, { q: 2, r: 1 }],
    [8, { q: 0, r: 2 }],
  ]) {
    const run = start(seed).run;
    const tiles = [{ q: 1, r: 1 }, ...neighbours].map((at) => ({
      at,
      col: at.q + Math.floor(at.r / 2),
      row: at.r,
      stock: {},
      stepMinutes: 5,
      revealed: !(at.q === hidden.q && at.r === hidden.r),
    }));
    const prepared = {
      ...run,
      tiles,
      character: { ...run.character, at: { q: 1, r: 1 } },
    };
    const next = stepMinute(freeNextMinute(prepared), map, WANDERING).run;
    assert.deepEqual(next.current.stepTo, hidden, `seed ${seed}`);
  }
});

test("Wędruj goes to some neighbour when all are revealed", () => {
  // decision: D-375 "„Wędruj” takes the character onto a neighbouring tile of the map"
  // D-375. Six allowed axial neighbours, independently enumerated; neither neighbours()
  // nor hexDistance() supplies the expected result of the product's selection.
  const neighbours = [
    { q: 2, r: 1 },
    { q: 2, r: 0 },
    { q: 1, r: 0 },
    { q: 0, r: 1 },
    { q: 0, r: 2 },
    { q: 1, r: 2 },
  ];
  for (const seed of [1, 2, 3, 4, 5]) {
    const initial = start(seed).run;
    const tiles = [{ q: 1, r: 1 }, ...neighbours].map((at) => ({
      at,
      col: at.q + Math.floor(at.r / 2),
      row: at.r,
      stock: {},
      stepMinutes: 5,
      revealed: true,
    }));
    const run = {
      ...initial,
      tiles,
      character: { ...initial.character, at: { q: 1, r: 1 } },
    };
    const next = stepMinute(freeNextMinute(run), map, WANDERING).run;
    assert.ok(
      neighbours.some(
        (at) =>
          at.q === next.current.stepTo.q && at.r === next.current.stepTo.r,
      ),
      `seed ${seed}: target must be one of the six neighbours on this map`,
    );
  }
});

test("starting Wędruj consumes exactly one draw", () => {
  // decision: D-375 "Choosing the tile takes one draw of the generator of wandering"
  // D-375: the choice of a step takes one draw of the generator of wandering.
  // Independent Mulberry32 fixture: state advances by 0x6d2b79f5 modulo 2^32, so
  // starting from 0 gives 0x6d2b79f5 after one draw. No product helper computes it.
  // Source: https://github.com/bryc/code/blob/master/jshash/PRNGs.md#mulberry32
  // A different generator may replace this fixture; it does not fix target selection.
  const run = { ...start(9).run, wanderRandom: 0 };
  const next = stepMinute(freeNextMinute(run), map, WANDERING).run;
  assert.equal(next.wanderRandom, 0x6d2b79f5);
});

test("Wędruj is not feasible with no neighbour on the map", () => {
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  // decision: D-375 "„Wędruj” can be carried out while the character's tile has a neighbour on the map"
  // D-375.
  const run = start().run;
  assert.equal(actionFeasible(run, WANDER), true);
  const alone = { ...run, tiles: [hereOf(run)] };
  assert.equal(actionFeasible(alone, WANDER), false);
});

test("a step lasts the target tile stepMinutes and moves the character at its end", () => {
  // decision: D-25 "A move onto a neighbouring tile is an ordinary action of the character, after which the program picks a program rule anew, as after any action of the character"
  const run = start().run;
  const target = neighbours(run.tiles, entrance)[2].at;
  const prepared = mapTiles(run, (tile) =>
    sameHex(tile.at, target)
      ? { ...tile, revealed: false, stepMinutes: 9 }
      : { ...tile, revealed: true },
  );
  const begun = stepMinute(freeNextMinute(prepared), map, WANDERING);
  assert.deepEqual(begun.run.current.activity.action, WANDER);
  assert.equal(begun.run.current.startMinute, 1);
  assert.equal(begun.run.current.endMinute, 10);
  assert.deepEqual(begun.run.current.stepTo, target);
  assert.equal(begun.events.at(-1).kind, "activityStarted");
  assert.equal(begun.events.at(-1).minute, 1);
  assert.deepEqual(begun.events.at(-1).activity.action, WANDER);
  assert.deepEqual(begun.events.at(-1).stepTo, target);
  const at9 = steps(begun.run, 8, WANDERING);
  assert.deepEqual(
    at9.run.character.at,
    entrance,
    "the character stays until the step ends",
  );
  assert.deepEqual(at9.run.current.stepTo, target);
  const at10 = stepMinute(at9.run, map, EXPLORING);
  assert.deepEqual(at10.run.character.at, target);
  assert.deepEqual(
    at10.events
      .slice(0, 2)
      .map(({ kind, minute, activity, from, to }) => [
        kind,
        minute,
        activity?.action,
        from,
        to,
      ]),
    [
      ["activityFinished", 10, WANDER, undefined, undefined],
      ["moved", 10, undefined, entrance, target],
    ],
  );
  assert.deepEqual(at10.run.current.activity.action, EXPLORE);
  assert.equal(at10.run.current.stepTo, null);
});

test("Idź targets the nearest revealed tile with stock and gives the first step", () => {
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  const run = start().run;
  const far = offsetToAxial(3, 3);
  const prepared = mapTiles(run, (tile) => ({
    ...tile,
    revealed: true,
    stock: sameHex(tile.at, far) ? { [stick]: 3 } : {},
  }));
  assert.equal(actionFeasible(prepared, walkTo(stick)), true);
  const expected = nearestTile(
    prepared.tiles,
    entrance,
    (tile) => tile.revealed && (tile.stock[stick] ?? 0) > 0,
  );
  assert.ok(sameHex(expected.tile.at, far));
  assert.ok(expected.minutes > map.stepMinutes);
  const next = stepMinute(
    freeNextMinute(prepared),
    map,
    programFromRules(rule(ALWAYS, walkTo(stick))),
  ).run;
  assert.deepEqual(next.current.stepTo, expected.next);
  assert.equal(hexDistance(next.current.stepTo, entrance), 1);
  assert.equal(
    next.current.endMinute - next.current.startMinute,
    map.stepMinutes,
  );
  assert.equal(next.wanderRandom, prepared.wanderRandom, "Idź draws nothing");
});

test("Idź is not feasible with no known tile in stock", () => {
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  const run = start().run;
  const other = neighbours(run.tiles, entrance)[0].at;
  const withStock = (revealed, count) =>
    mapTiles(run, (tile) => ({
      ...tile,
      revealed: sameHex(tile.at, other) ? revealed : true,
      stock: sameHex(tile.at, other) ? { [stick]: count } : {},
    }));
  assert.equal(
    actionFeasible(withStock(false, 3), walkTo(stick)),
    false,
    "unrevealed",
  );
  assert.equal(
    actionFeasible(withStock(true, 0), walkTo(stick)),
    false,
    "used up",
  );
  assert.equal(actionFeasible(withStock(true, 1), walkTo(stick)), true);
});

test("Idź is not feasible standing on the target", () => {
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  const run = mapTiles(start().run, (tile) => ({
    ...tile,
    revealed: true,
    stock: sameHex(tile.at, entrance) ? { [stick]: 3 } : {},
  }));
  assert.equal(actionFeasible(run, walkTo(stick)), false);
});

test("walking by program reaches the stock step by step and stays there", () => {
  // decision: D-25 "A move onto a neighbouring tile is an ordinary action of the character, after which the program picks a program rule anew, as after any action of the character"
  const run = start().run;
  const far = offsetToAxial(3, 3);
  const prepared = mapTiles(run, (tile) => ({
    ...tile,
    revealed: true,
    stock: sameHex(tile.at, far) ? { [stick]: 3 } : {},
  }));
  const walking = programFromRules(rule(ALWAYS, walkTo(stick)));
  const { run: end, events } = steps(freeNextMinute(prepared), 40, walking);
  assert.deepEqual(end.character.at, far);
  const moves = events.filter((event) => event.kind === "moved");
  assert.equal(moves.length, hexDistance(entrance, far));
  for (const move of moves) assert.equal(hexDistance(move.from, move.to), 1);
});

test("no step ends the run by itself: steps keep coming for four hours", () => {
  const end = steps(
    start(4, programFromRules(rule(ALWAYS, EXPLORE), rule(ALWAYS, WANDER))).run,
    240,
    WANDERING,
  ).run;
  assert.equal(end.minute, 240);
  assert.ok(end.current.endMinute > end.minute);
});

test("the same run and program give the same steps", () => {
  const mixed = programFromRules(
    rule(ALWAYS, EXPLORE),
    rule(ALWAYS, walkTo(stick)),
    rule(ALWAYS, WANDER),
  );
  assert.deepEqual(
    steps(start(11, mixed).run, 240, mixed),
    steps(start(11, mixed).run, 240, mixed),
  );
});

test("newMapRun and stepMinute do not change their inputs", () => {
  const mixed = programFromRules(
    rule(ALWAYS, EXPLORE),
    rule(ALWAYS, walkTo(stick)),
    rule(ALWAYS, WANDER),
  );
  const mapBefore = JSON.stringify(map);
  const programBefore = JSON.stringify(mixed);
  let run = start(2, mixed).run;
  for (let i = 0; i < 200; i += 1) {
    const before = JSON.stringify(run);
    const next = stepMinute(run, map, mixed).run;
    assert.equal(JSON.stringify(run), before, `minute ${run.minute}`);
    run = next;
  }
  assert.equal(JSON.stringify(map), mapBefore);
  assert.equal(JSON.stringify(mixed), programBefore);
});

// „Napraw — {rzecz}”, the action that the bought branch „Naprawa” of „Wytwarzanie prostych narzędzi”
// opens: its row of the data, its targets, its price, its refusals in their order, its effect and its
// reveal with the tree. The expectations come from D-145 (outside combat it repairs the item in the main
// hand, uses up one rope, lasts 10 game minutes and gives back 10 blows, and is not carried out before 10
// are lost or with an empty hand), D-380 (the words and the order of the refusals), D-363 (its price is
// read at its target), D-290 (its place in the pick), D-379 (the branch's price) and D-121 and D-195 (its
// reveal with its tree) in foundations/decisions.md. Every count, gear and backpack expected is written
// out here; Skraj lasu is the map of the runs, since no creature attacks there.
const EDGE = MAPS.forestEdge;
const REPAIR = { kind: "repair", item: "club" };
const NO_PIECES = {
  stick: 0,
  berry: 0,
  moss: 0,
  fiber: 0,
  stone: 0,
  rope: 0,
  club: 0,
  bandage: 0,
};
/** The gear of a new character: the nine slots of the data, each holding none. */
const EMPTY_GEAR = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
  back: null,
};
/** The skills of a mage that bought „Naprawa”: 35 practice of the tree give the 3 points it costs. */
const REPAIRING = { toolmaking: { practice: 35, ranks: { repair: 1 } } };

/** The pieces of a gear that holds none. */
const NO_GEAR_PIECES = Object.fromEntries(
  Object.keys(EMPTY_GEAR).map((slot) => [slot, null]),
);

/**
 * A map run of Skraj lasu at its start, whose character follows `program`, holds `hand` in its main
 * hand and `pieces` in its backpack, has lost `wear` blows of each kind of weapon and holds `skills`.
 * The blows lost by the club are those of its pieces (D-471): the piece in the hand, where it holds the
 * club, and each club of the backpack are worn by `wear.club` blows, and the character's count for the
 * club stays 0; the other kinds are worn in the character's counts.
 */
function repairer({
  hand = "club",
  pieces = { rope: 1 },
  wear = { club: 12 },
  skills = REPAIRING,
  program = programFromRules(rule(ALWAYS, REPAIR)),
} = {}) {
  const { club = 0, ...counts } = wear;
  const worn = () => ({ ...pieceOfKind("club"), wear: club });
  return newMapRun(
    EDGE,
    1,
    program,
    { mapId: "forestEdge", characterId },
    {
      skills,
      backpack: { ...NO_PIECES, ...pieces },
      gear: { ...EMPTY_GEAR, mainHand: hand },
      wear: { stick: 0, ...counts },
      backpackPieces: Array.from({ length: pieces.club ?? 0 }, worn),
      gearPieces: {
        ...NO_GEAR_PIECES,
        mainHand: hand === "club" ? worn() : null,
      },
    },
  ).run;
}

/** Steps the run `minutes` game minutes on Skraj lasu with `program`. */
function advance(run, minutes, program) {
  let current = run;
  for (let i = 0; i < minutes; i += 1)
    current = stepMinute(current, EDGE, program).run;
  return current;
}

/** Runs `body` with the rows laid on the built data of `table`, and takes them off again after it. */
function withRows(table, rows, body) {
  for (const id of Object.keys(rows))
    assert.ok(
      !Object.hasOwn(table, id),
      `precondition: ${id} is no row of the data`,
    );
  Object.assign(table, rows);
  try {
    return body();
  } finally {
    for (const id of Object.keys(rows)) delete table[id];
  }
}

/** A weapon laid in a test beside the club, whose row carries another mark of repair than the club's. */
const MALLET = {
  name: "młotek",
  plural: { few: "młotki", many: "młotków" },
  icon: "wood-club",
  iconTitle: "Wood club icon",
  revealedBy: { kind: "gathered", item: "stone" },
  fits: "mainHand",
  weapon: { damage: 5, blows: 30 },
  repair: { uses: { item: "moss", count: 2 }, blows: 4 },
};

// Catches an action put in another group, before „Wytwórz” or with another time or icon than the
// data of the task give.
test("„Napraw” stands in „Wytwarzanie” right after „Wytwórz”, lasts 10 game minutes, shows the icon auto-repair and takes the targets of the mark of repair", () => {
  // decision: D-290 "The pick of an action sets the actions in six named groups"
  // decision: D-145 "Outside combat it repairs the item in the main hand, uses up one rope from the backpack, lasts 10 game minutes and gives back 10 blows of wear"
  assert.ok(Object.hasOwn(ACTIONS, "repair"), "the data hold „Napraw”");
  assert.deepEqual(
    Object.keys(ACTIONS).filter((id) => ACTIONS[id].group === "crafting"),
    ["craft", "repair"],
  );
  const repair = ACTIONS.repair;
  assert.equal(repair.label, "Napraw");
  assert.equal(repair.minutes, 10);
  assert.equal(repair.icon, "auto-repair");
  assert.equal(repair.iconTitle, "Auto repair icon");
  assert.equal(repair.combat, undefined, "an action of ordinary map time");
  assert.equal(repair.alsoInCombat, undefined);
  assert.equal(repair.natureEnergy, undefined, "no spell");
  assert.deepEqual(repair.itemTargets, { property: "repair" });
});

// Catches the stick among the targets, a target named in the code rather than by the mark of the row,
// and a row of the data with the mark that does not give a target.
test("the targets of „Napraw” are the items whose row carries the mark of repair: the club and the spear and not the stick, and a third such item laid in the data", () => {
  // decision: D-145 "The bought branch „Naprawa” of „Wytwarzanie prostych narzędzi” opens „Napraw — {rzecz}”, whose targets are the items the game's data mark for a repair with rope, the club and the spear and not the stick or a knife"
  assert.deepEqual(itemTargets("repair"), ["club", "spear"]);
  assert.equal(ITEMS.stick.repair, undefined);
  withRows(ITEMS, { mallet: MALLET }, () => {
    assert.deepEqual(itemTargets("repair"), ["club", "spear", "mallet"]);
  });
});

test("the program check takes „Napraw” with a target of repair and refuses it with another item or with none", () => {
  // decision: D-145 "The bought branch „Naprawa” of „Wytwarzanie prostych narzędzi” opens „Napraw — {rzecz}”, whose targets are the items the game's data mark for a repair with rope, the club and the spear and not the stick or a knife"
  const taken = checkProgram(programFromRules(rule(ALWAYS, REPAIR)), null);
  assert.deepEqual(taken.groups[0].rules[0].action, REPAIR);
  for (const action of [
    { kind: "repair", item: "stick" },
    { kind: "repair", item: "rope" },
    { kind: "repair" },
    { kind: "repair", item: "nothing" },
  ])
    assert.throws(
      () => checkProgram(programFromRules(rule(ALWAYS, action)), null),
      JSON.stringify(action),
    );
});

// Catches a branch priced other than 3, one that opens the action to a character that did not buy it,
// and a branch of the same tree that opens it.
test("the branch „Naprawa” of „Wytwarzanie prostych narzędzi” costs 3 points and opens the action to the character that bought it alone", () => {
  // decision: D-379 "Each rank of a branch of „Wytwarzanie prostych narzędzi” gives the effect below, and the ranks of a branch cost the points listed, in order: „Mocne wiązanie” +5 blows that a weapon the game's data mark for binding withstands, prices 1, 1, 2; „Sprawne ręce” −2 minutes of making an item whose making the game's data count to this tree, prices 1, 2; „Naprawa”, which opens „Napraw — {rzecz}” (D-145), price 3."
  // decision: D-120 "An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype and, for an action opened by a branch, the character has bought that branch."
  assert.ok(Object.hasOwn(BRANCHES, "repair"), "the data hold „Naprawa”");
  assert.equal(BRANCHES.repair.skill, "toolmaking");
  assert.equal(BRANCHES.repair.name, "Naprawa");
  assert.deepEqual(BRANCHES.repair.costs, [3]);
  assert.deepEqual(BRANCHES.repair.effect, {
    kind: "action",
    action: "repair",
  });
  const other = { toolmaking: { practice: 35, ranks: { strongBinding: 2 } } };
  assert.equal(branchActionAvailable({}, "repair"), false);
  assert.equal(branchActionAvailable(other, "repair"), false);
  assert.equal(branchActionAvailable(REPAIRING, "repair"), true);
  const understanding = fullUnderstanding();
  const offered = (skills) =>
    repertoireOf(understanding, ["toolmaking"], skills).actions.includes(
      "repair",
    );
  assert.equal(offered({}), false, "a character with no branch");
  assert.equal(offered(other), false, "a character with another branch");
  assert.equal(offered(REPAIRING), true, "its buyer");
});

test("a character that did not buy „Naprawa” reads „gałąź niewykupiona” at a repair that would otherwise be carried out", () => {
  // decision: D-120 "An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype and, for an action opened by a branch, the character has bought that branch."
  assert.equal(
    actionRefusal(repairer({ skills: {} }), REPAIR),
    "gałąź niewykupiona",
  );
  assert.equal(actionRefusal(repairer(), REPAIR), null);
});

// Catches a pair that grows no tree or another one, and a pair that covers the stick.
test("„Napraw — Tłuk” grows „Wytwarzanie prostych narzędzi”, and no tree grows „Napraw — Patyk”", () => {
  // decision: D-379 "Each rank of a branch of „Wytwarzanie prostych narzędzi” gives the effect below, and the ranks of a branch cost the points listed, in order: „Mocne wiązanie” +5 blows that a weapon the game's data mark for binding withstands, prices 1, 1, 2; „Sprawne ręce” −2 minutes of making an item whose making the game's data count to this tree, prices 1, 2; „Naprawa”, which opens „Napraw — {rzecz}” (D-145), price 3."
  assert.deepEqual(skillsGrowing("repair", "club"), ["toolmaking"]);
  assert.deepEqual(skillsGrowing("repair", "stick"), []);
});

// Catches a price in nothing, in another piece than the one the row of the target gives, or a price
// of the bare verb.
test("„Napraw” costs the piece its target's row names, one rope for the club, and the bare verb nothing", () => {
  // decision: D-363 "„Ucisk” with an item as the target is such an action too, its cell showing no price and its target and the action chosen showing it, such as „Ucisk — Opatrunek (1 opatrunek)”, and so is „Napraw”, whose price with each target is one rope, such as „Napraw — Tłuk (1 sznur)”."
  assert.deepEqual(actionPrice("repair", {}, "club"), {
    pieces: [{ item: "rope", count: 1 }],
    natureEnergy: 0,
  });
  assert.deepEqual(actionPrice("repair", {}), { pieces: [], natureEnergy: 0 });
  withRows(ITEMS, { mallet: MALLET }, () => {
    assert.deepEqual(actionPrice("repair", {}, "mallet"), {
      pieces: [{ item: "moss", count: 2 }],
      natureEnergy: 0,
    });
  });
});

// Catches an order of the reasons other than the hand, the wear, the lack of the rope, a threshold
// other than 10 lost blows, the number of lost blows read as that of the other kind, and a refusal of a
// club worn by exactly 10.
test("„Napraw — Tłuk” is refused for the hand, then the wear, then the lack of the rope, in the words of D-380", () => {
  // decision: D-380 "„Napraw — {rzecz}” reads „w ręku: {rzecz}” with another item in the main hand, {rzecz} being that item, „w ręku: nic” with an empty main hand, „za małe zużycie: {n} z 10 ciosów” at an item that has lost fewer than 10 blows, {n} being the blows it has lost, such as „za małe zużycie: 3 z 10 ciosów”, and with no rope in the backpack „brakuje 1 × sznur”, in this order: the hand, the wear, the lack of the rope."
  const cases = [
    [
      "a stick in the hand",
      "stick",
      { club: 12 },
      { rope: 1 },
      "w ręku: patyk",
    ],
    [
      "a stick in the hand, the club little worn and no rope",
      "stick",
      { club: 3 },
      {},
      "w ręku: patyk",
    ],
    [
      "an empty hand, a worn club and a rope in the backpack",
      null,
      { club: 12 },
      { club: 1, rope: 1 },
      "w ręku: nic",
    ],
    ["an empty hand and nothing else", null, { club: 0 }, {}, "w ręku: nic"],
    [
      "a club worn by 3 blows",
      "club",
      { club: 3 },
      { rope: 1 },
      "za małe zużycie: 3 z 10 ciosów",
    ],
    [
      "a club worn by 9 blows and no rope",
      "club",
      { club: 9 },
      {},
      "za małe zużycie: 9 z 10 ciosów",
    ],
    [
      "a club not worn",
      "club",
      { club: 0 },
      { rope: 1 },
      "za małe zużycie: 0 z 10 ciosów",
    ],
    [
      "a club worn by 12 blows and no rope",
      "club",
      { club: 12 },
      {},
      "brakuje 1 × sznur",
    ],
    [
      "a club worn by exactly 10 blows and no rope",
      "club",
      { club: 10 },
      {},
      "brakuje 1 × sznur",
    ],
    [
      "a club worn by exactly 10 blows and a rope",
      "club",
      { club: 10 },
      { rope: 1 },
      null,
    ],
    [
      "a club worn by 12 blows and two ropes",
      "club",
      { club: 12 },
      { rope: 2 },
      null,
    ],
  ];
  for (const [name, hand, wear, pieces, reason] of cases)
    assert.equal(
      actionRefusal(repairer({ hand, wear, pieces }), REPAIR),
      reason,
      name,
    );
});

// Catches a threshold, a word or a piece written into the code rather than read from the row of the
// target: a laid weapon whose mark asks 4 blows and 2 moss answers by its own numbers.
test("the threshold, the piece and the blows of a repair come from the mark of the target's row", () => {
  // decision: D-145 "The bought branch „Naprawa” of „Wytwarzanie prostych narzędzi” opens „Napraw — {rzecz}”, whose targets are the items the game's data mark for a repair with rope, the club and the spear and not the stick or a knife"
  withRows(ITEMS, { mallet: MALLET }, () => {
    const MALLET_REPAIR = { kind: "repair", item: "mallet" };
    const at = (wear, pieces) =>
      actionRefusal(
        repairer({ hand: "mallet", wear: { mallet: wear }, pieces }),
        MALLET_REPAIR,
      );
    assert.equal(at(3, { moss: 2 }), "za małe zużycie: 3 z 4 ciosów");
    assert.equal(at(4, { moss: 1 }), "brakuje 1 × mech");
    assert.equal(at(4, { moss: 2 }), null);
    const run = repairer({
      hand: "mallet",
      wear: { mallet: 7 },
      pieces: { moss: 3 },
      program: programFromRules(rule(ALWAYS, MALLET_REPAIR)),
    });
    const done = advance(
      run,
      10,
      programFromRules(rule(ALWAYS, MALLET_REPAIR)),
    );
    assert.equal(done.character.wear.mallet, 3);
    assert.equal(done.character.backpack.moss, 1);
  });
});

test("a rule of „Napraw — Tłuk” that the check refuses is passed over by the pick, with its reason at the rule", () => {
  // decision: D-380 "„Napraw — {rzecz}” reads „w ręku: {rzecz}” with another item in the main hand, {rzecz} being that item, „w ręku: nic” with an empty main hand, „za małe zużycie: {n} z 10 ciosów” at an item that has lost fewer than 10 blows, {n} being the blows it has lost, such as „za małe zużycie: 3 z 10 ciosów”, and with no rope in the backpack „brakuje 1 × sznur”, in this order: the hand, the wear, the lack of the rope."
  const program = programFromRules(
    rule(ALWAYS, REPAIR),
    rule(ALWAYS, { kind: "explore" }),
  );
  const worn = judgeProgram(repairer({ wear: { club: 12 }, program }), program);
  assert.equal(worn.winner.id, 1);
  const whole = judgeProgram(repairer({ wear: { club: 3 }, program }), program);
  assert.deepEqual(whole.rules[1], {
    bar: "blocked",
    reason: "za małe zużycie: 3 z 10 ciosów",
  });
  assert.equal(whole.winner.id, 2);
});

// Catches a repair that is carried out in the minutes of an attack, or that gives another reason.
test("in the minutes of an attack „Napraw — Tłuk” is refused with „trwa walka”, though the club is worn and a rope is in the backpack", () => {
  // decision: D-145 "Outside combat it repairs the item in the main hand, uses up one rope from the backpack, lasts 10 game minutes and gives back 10 blows of wear"
  // decision: D-309 "In the minutes of an attack, from the minute of the attack to the resolving of its turns, the signs of the copy show what the first combat turn would choose now, at the health of the mage and of the creature as they stand: the combat rule the turn would choose stands on the background `rule-winning`, no rule stands on `rule-running`, and an ordinary rule whose condition holds is amber with the reason „trwa walka”."
  const program = programFromRules(rule(ALWAYS, REPAIR));
  const run = repairer({ program });
  assert.deepEqual(judgeProgram(run, program).rules[1], {
    bar: "go",
    reason: null,
  });
  assert.deepEqual(
    judgeProgram(run, program, { combat: { health: 100, opponentHealth: 24 } })
      .rules[1],
    { bar: "blocked", reason: "trwa walka" },
  );
});

// Catches an effect that takes effect at the start rather than the end, uses no rope or two, lowers
// the count by another number or the count of the other kind, takes the club out of the hand, adds no
// practice to the tree, or repairs a second time at once while a rope is left.
test("„Napraw — Tłuk” takes 10 minutes, then uses up one rope and gives back 10 blows of the club alone, leaving the club in the hand and growing the tree", () => {
  // decision: D-145 "Outside combat it repairs the item in the main hand, uses up one rope from the backpack, lasts 10 game minutes and gives back 10 blows of wear, and it is not carried out until the item has lost at least 10 blows, nor with an empty main hand, into which it takes nothing from the backpack."
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect"
  const program = programFromRules(rule(ALWAYS, REPAIR));
  const run = repairer({ wear: { club: 12, stick: 3 }, pieces: { rope: 2 } });
  assert.deepEqual(run.current.activity.action, REPAIR);
  assert.equal(run.current.endMinute - run.current.startMinute, 10);
  const waiting = advance(run, 9, program);
  assert.equal(
    waiting.character.gearPieces.mainHand.wear,
    12,
    "nothing before the end",
  );
  assert.equal(waiting.character.backpack.rope, 2);
  assert.deepEqual(waiting.practice, {});
  const done = advance(waiting, 1, program);
  assert.equal(done.minute, 10);
  // The piece in the hand is repaired, its numbers as they were; the counts of the character stay.
  assert.deepEqual(done.character.gearPieces.mainHand, {
    ...pieceOfKind("club"),
    wear: 2,
  });
  assert.deepEqual(done.character.wear, { stick: 3 });
  assert.deepEqual(done.character.backpack, { ...NO_PIECES, rope: 1 });
  assert.deepEqual(done.character.gear, { ...EMPTY_GEAR, mainHand: "club" });
  assert.deepEqual(done.practice, { toolmaking: 1 });
  assert.equal(
    done.current.activity.kind,
    "wait",
    "the club worn by 2 is no target for the second rope",
  );
});

test("a repair gives back 10 blows from a club worn by exactly 10 to none, and from one worn by 19 to 9", () => {
  // decision: D-145 "Outside combat it repairs the item in the main hand, uses up one rope from the backpack, lasts 10 game minutes and gives back 10 blows of wear, and it is not carried out until the item has lost at least 10 blows, nor with an empty main hand, into which it takes nothing from the backpack."
  const program = programFromRules(rule(ALWAYS, REPAIR));
  for (const [before, after] of [
    [10, 0],
    [19, 9],
  ])
    assert.equal(
      advance(repairer({ wear: { club: before } }), 10, program).character
        .gearPieces.mainHand.wear,
      after,
      `a club worn by ${before}`,
    );
});

// Catches a repair that takes the club from the backpack into an empty hand, as the strike does.
test("with an empty main hand „Napraw — Tłuk” takes nothing from the backpack and changes nothing, however long it waits", () => {
  // decision: D-145 "Outside combat it repairs the item in the main hand, uses up one rope from the backpack, lasts 10 game minutes and gives back 10 blows of wear, and it is not carried out until the item has lost at least 10 blows, nor with an empty main hand, into which it takes nothing from the backpack."
  const program = programFromRules(rule(ALWAYS, REPAIR));
  const run = repairer({
    hand: null,
    wear: { club: 12 },
    pieces: { club: 1, rope: 1 },
  });
  assert.equal(run.current.activity.kind, "wait");
  const later = advance(run, 25, program);
  assert.deepEqual(later.character.gear, EMPTY_GEAR);
  assert.deepEqual(later.character.backpack, {
    ...NO_PIECES,
    club: 1,
    rope: 1,
  });
  assert.deepEqual(later.character.wear, { stick: 0 });
  assert.deepEqual(
    later.character.backpackPieces,
    [{ ...pieceOfKind("club"), wear: 12 }],
    "the club of the backpack is as worn as it was",
  );
  assert.deepEqual(later.practice, {});
});

// Catches an action revealed by an event of its own, or before its tree, or only by the branch.
test("„Napraw” enters the Understanding with its tree, in the minute the first fibre is gathered, and not in a minute that reveals no tree", () => {
  // decision: D-121 "The first gathered fibre brings the rope, the first gathered stone brings the club, and the first attack of the fox brings the fox; „Napraw” enters the Understanding together with its tree, „Wytwarzanie prostych narzędzi” (D-195), as „Ucisk” enters with its own."
  const minuteRun = (temperature, backpack) => ({
    body: { temperature },
    character: {
      backpack,
      gear: newGear(),
      traits: { carryingCapacity: 15 },
    },
    campfires: [],
    tiles: [],
    practice: {},
    death: undefined,
  });
  const nothing = { conditions: [], creatures: [], trees: [], items: [] };
  const gathering = discover(
    { ...nothing, actions: ["craft"] },
    minuteRun(36, { fiber: 0 }),
    minuteRun(36, { fiber: 1 }),
    [
      {
        kind: "activityFinished",
        minute: 1,
        activity: {
          kind: "rule",
          action: { kind: "gather", resource: "fiber" },
        },
      },
    ],
  );
  // The first gathered fibre brings the torch and the three fibre garments as well (D-121); with
  // „Wytwórz” held, the torch's making grows the campfire's tree, which enters in the same minute
  // (D-479).
  assert.deepEqual(gathering.revealed.items, [
    "rope",
    "torch",
    "fiberCap",
    "fiberTunic",
    "fiberLeggings",
  ]);
  assert.deepEqual(gathering.revealed.trees, [
    "campfireCrafting",
    "toolmaking",
  ]);
  assert.deepEqual(gathering.revealed.actions, ["repair"]);
  // Without „Wytwórz” held, the fibre, a piece a recipe uses, brings it in that same minute, and „Napraw”
  // with it.
  const first = discover(
    { ...nothing, actions: [] },
    minuteRun(36, { fiber: 0 }),
    minuteRun(36, { fiber: 1 }),
    [
      {
        kind: "activityFinished",
        minute: 1,
        activity: {
          kind: "rule",
          action: { kind: "gather", resource: "fiber" },
        },
      },
    ],
  );
  assert.deepEqual(first.revealed.actions, ["craft", "repair"]);
  const chill = discover(
    { ...nothing, actions: ["craft"] },
    minuteRun(36, {}),
    minuteRun(34, {}),
    [],
  );
  // The first chill brings „Otul” and with it its tree, „Rzucanie czaru Otulina” (D-121; To do 9).
  assert.deepEqual(chill.revealed.trees, ["wrapSpell"]);
  assert.ok(chill.revealed.actions.includes("wrap"));
  assert.ok(!chill.revealed.actions.includes("repair"));
});

// Catches an effect that does not land when the map run is advanced by the game, a rule of „Napraw”
// that the repertoire filter of the game drops for its buyer, or one it keeps for a character that did
// not buy the branch.
test("through the game a buyer of „Naprawa” puts the club on and repairs it, and a character that did not buy it leaves the club worn", () => {
  // decision: D-145 "Outside combat it repairs the item in the main hand, uses up one rope from the backpack, lasts 10 game minutes and gives back 10 blows of wear, and it is not carried out until the item has lost at least 10 blows, nor with an empty main hand, into which it takes nothing from the backpack."
  // decision: D-120 "An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype and, for an action opened by a branch, the character has bought that branch."
  const program = {
    ...programFromRules(
      rule(ALWAYS, { kind: "equip", item: "club" }),
      rule(ALWAYS, REPAIR),
    ),
    tripPlan: {
      take: [
        { item: "club", count: 1 },
        { item: "rope", count: 1 },
      ],
      bring: [],
    },
  };
  const advanced = (skills) => {
    let state = setProgram(newKnowingGame(), program).state;
    state = createCharacter(state, "Ala").state;
    state = {
      ...state,
      team: {
        ...state.team,
        chest: { pieces: { club: 1, rope: 1 } },
        // The club of the chest is a piece of its kind, worn by 12 blows, which the trip takes.
        chestPieces: [{ ...pieceOfKind("club"), wear: 12 }],
        characters: state.team.characters.map((character) => ({
          ...character,
          wear: { stick: 0 },
          skills: { ...character.skills, ...skills },
        })),
      },
    };
    state = send(state, { mapId: "forestEdge", characterId }, 0).state;
    return advanceMinutes(state, 12).state.run.character;
  };
  const buyer = advanced(REPAIRING);
  assert.equal(buyer.gear.mainHand, "club");
  assert.equal(buyer.gearPieces.mainHand.wear, 2);
  assert.deepEqual(buyer.wear, { stick: 0 });
  assert.equal(buyer.backpack.rope, 0);
  const other = advanced({});
  assert.equal(other.gear.mainHand, "club");
  assert.equal(other.gearPieces.mainHand.wear, 12);
  assert.equal(other.backpack.rope, 1);
});

// Catches an effect that takes the rope or lowers the count without checking at its end that what the
// repair needs is still there.
test("a repair whose rope is gone when it ends changes nothing and grows no tree", () => {
  // decision: D-145 "Outside combat it repairs the item in the main hand, uses up one rope from the backpack, lasts 10 game minutes and gives back 10 blows of wear, and it is not carried out until the item has lost at least 10 blows, nor with an empty main hand, into which it takes nothing from the backpack."
  const program = programFromRules(rule(ALWAYS, REPAIR));
  const run = repairer();
  const robbed = {
    ...run,
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, rope: 0 },
    },
  };
  const done = advance(robbed, 10, program);
  assert.equal(done.character.gearPieces.mainHand.wear, 12);
  assert.deepEqual(done.character.wear, { stick: 0 });
  assert.deepEqual(done.character.backpack, NO_PIECES);
  assert.deepEqual(done.practice, {});
});
