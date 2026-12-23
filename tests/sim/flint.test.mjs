// The flint of the backpack and its two lightings, „Skrzesaj — ognisko” and „Skrzesaj — {rzecz}”
// (D-560, D-561, D-451). Every number below is written out by hand: a lighting lasts 5 game minutes,
// a campfire takes 2 sticks and burns 60 minutes, a stick burns 3 minutes, a flint of the data
// withstands 20 uses and shortens nothing, and no action lasts under one game minute (D-374).
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { offsetToAxial, sameHex } from "../../dist/browser/sim/hex.js";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  actionPrice,
  actionRefusal,
  judgeProgram,
} from "../../dist/browser/sim/program.js";
import { checkProgram } from "../../dist/browser/sim/program-check.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { actionMinutes } from "../../dist/browser/sim/skills.js";
import { priceText } from "../../dist/browser/view/item-target-pick.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const mapId = "forest";
const forest = MAPS[mapId];
const characterId = 1;
const entrance = offsetToAxial(forest.entrance.col, forest.entrance.row);
const [stick] = forest.resources.map((resource) => resource.id);
const FLINT = "flint";
const CAMP = { kind: "flintCampfire" };
const THING = { kind: "flintItem", item: stick };
const ALWAYS = { kind: "always" };
const IDLE = programFromRules();

/** A piece of the flint with the given shortening, uses and wear. */
const flint = (shortening = 0, uses = 20, wear = 0) => ({
  kind: FLINT,
  numbers: { shortening, uses },
  wear,
});

/**
 * A run at minute 0 at the entrance, with the given sticks and flint pieces in the backpack and
 * campfires on the map, the entrance revealed unless said otherwise.
 */
function at({
  sticks = 2,
  flints = [flint()],
  campfires = [],
  revealed = true,
} = {}) {
  const { run } = newMapRun(forest, 3, IDLE, { mapId, characterId });
  const backpack = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return {
    ...run,
    campfires,
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, run.character.at) ? { ...tile, revealed } : tile,
    ),
    character: {
      ...run.character,
      backpack: { ...backpack, [stick]: sticks, [FLINT]: flints.length },
      backpackPieces: flints,
    },
  };
}

const unlit = () => [{ at: entrance, minutesLeft: 0 }];

/** The run with `action` as its current activity, ending in the next minute. */
const endingNext = (run, action) => ({
  ...run,
  current: {
    activity: ruleActivity(action),
    startMinute: run.minute - 4,
    endMinute: run.minute + 1,
    stepTo: null,
  },
});

const step = (run) => stepMinute(run, forest, IDLE);

test("„Skrzesaj — ognisko” and „Skrzesaj” stand right after „Zapal” in the group Ogień, 5 minutes each, with the icon of „Zapal”", () => {
  const ids = Object.keys(ACTIONS);
  const after = ids.indexOf("lightItem");
  assert.deepEqual(ids.slice(after + 1, after + 3), [
    "flintCampfire",
    "flintItem",
  ]);
  for (const [id, label, description] of [
    [
      "flintCampfire",
      "Skrzesaj — ognisko",
      "Zapala ognisko na kafelku postaci krzesiwem.",
    ],
    [
      "flintItem",
      "Skrzesaj",
      "Zapala krzesiwem przedmiot, który potem pali się sam i grzeje postać.",
    ],
  ]) {
    const def = ACTIONS[id];
    assert.equal(def.label, label);
    assert.equal(def.description, description);
    assert.equal(def.group, "fire");
    assert.equal(def.minutes, 5);
    assert.equal(def.icon, ACTIONS.lightItem.icon);
    assert.equal(def.natureEnergy, undefined);
  }
});

test("the first flint made brings both actions into the Understanding", () => {
  for (const id of ["flintCampfire", "flintItem"])
    assert.deepEqual(ACTIONS[id].revealedBy, { kind: "crafted", item: FLINT });
});

test("„Skrzesaj — ognisko” refuses for the campfire, its fire, the sticks and then the flint", () => {
  const nothing = { sticks: 0, flints: [] };
  assert.equal(actionRefusal(at(nothing), CAMP), "tu nie stoi ognisko");
  assert.equal(
    actionRefusal(
      at({ ...nothing, campfires: [{ at: entrance, minutesLeft: 30 }] }),
      CAMP,
    ),
    "ognisko już płonie",
  );
  assert.equal(
    actionRefusal(at({ sticks: 1, flints: [], campfires: unlit() }), CAMP),
    "brakuje 1 × patyk",
  );
  assert.equal(
    actionRefusal(at({ flints: [], campfires: unlit() }), CAMP),
    "brakuje 1 × krzesiwo",
  );
  assert.equal(actionRefusal(at({ campfires: unlit() }), CAMP), null);
});

test("„Skrzesaj — {rzecz}” refuses as „Zapal” does, and for the flint where „Zapal” names the energy", () => {
  assert.equal(
    actionRefusal(at({ sticks: 0, flints: [], revealed: false }), THING),
    "kafelek nieodkryty",
  );
  assert.equal(
    actionRefusal(at({ sticks: 0, flints: [] }), THING),
    "brakuje 1 × patyk",
  );
  assert.equal(
    actionRefusal(at({ flints: [] }), THING),
    "brakuje 1 × krzesiwo",
  );
  assert.equal(actionRefusal(at(), THING), null);
});

test("both actions are refused in combat", () => {
  const program = programFromRules(
    { condition: ALWAYS, action: CAMP },
    { condition: ALWAYS, action: THING },
  );
  const judged = judgeProgram(at({ campfires: unlit() }), program, {
    combat: { health: 100, opponentHealth: 10 },
  });
  assert.deepEqual(
    [judged.rules[1].reason, judged.rules[2].reason],
    ["trwa walka", "trwa walka"],
  );
});

test("a finished „Skrzesaj” lights the fire and takes its pieces and one use of the flint, and none before it ends", () => {
  const camp = endingNext(at({ campfires: unlit() }), CAMP);
  const waiting = step({
    ...camp,
    current: { ...camp.current, endMinute: camp.minute + 2 },
  }).run;
  assert.equal(waiting.character.backpack[stick], 2);
  assert.equal(waiting.character.backpackPieces[0].wear, 0);

  const lit = step(camp).run;
  assert.equal(lit.campfires[0].minutesLeft, 60);
  assert.equal(lit.character.backpack[stick], 0);
  assert.equal(lit.character.backpackPieces[0].wear, 1);

  const thing = step(endingNext(at(), THING)).run;
  assert.equal(thing.burningItems.length, 1);
  assert.equal(thing.character.backpack[stick], 1);
  assert.equal(thing.character.backpackPieces[0].wear, 1);
});

test("a lighting that finds no flint at its end takes nothing", () => {
  const run = step(
    endingNext(at({ flints: [], campfires: unlit() }), CAMP),
  ).run;
  assert.equal(run.campfires[0].minutesLeft, 0);
  assert.equal(run.character.backpack[stick], 2);
});

test("the use comes from the flint that came first to the backpack", () => {
  const run = step(
    endingNext(at({ flints: [flint(0, 20, 3), flint(0, 20, 7)] }), THING),
  ).run;
  assert.deepEqual(
    run.character.backpackPieces.map((piece) => piece.wear),
    [4, 7],
  );
});

test("a flint at its last use breaks, leaves the backpack and gives the event of a broken piece in that minute", () => {
  const start = at({ flints: [flint(0, 20, 19), flint(0, 20, 5)] });
  const { run, events } = step(endingNext(start, THING));
  assert.equal(run.character.backpack[FLINT], 1);
  assert.deepEqual(run.character.backpackPieces, [flint(0, 20, 5)]);
  assert.deepEqual(
    events.filter((event) => event.kind === "pieceBroke"),
    [{ kind: "pieceBroke", minute: start.minute + 1, item: FLINT }],
  );
});

test("the first flint of the backpack shortens both lightings by its minutes, down to one game minute", () => {
  for (const action of [CAMP, THING]) {
    const minutes = (flints) =>
      actionMinutes(5, action.kind, {}, action.item, at({ flints }).character);
    assert.equal(minutes([]), 5);
    assert.equal(minutes([flint(2), flint(4)]), 3);
    assert.equal(minutes([flint(9)]), 1);
  }
  const program = programFromRules({ condition: ALWAYS, action: CAMP });
  const picked = pickActivity(
    at({ flints: [flint(2)], campfires: unlit() }),
    program,
  ).run;
  assert.equal(picked.current.endMinute - picked.current.startMinute, 3);
});

test("the price holds the pieces and then one use of the flint", () => {
  assert.equal(
    priceText(actionPrice("flintCampfire", {})),
    "2 patyki, 1 użycie krzesiwa",
  );
  assert.equal(
    priceText(actionPrice("flintItem", {}, stick)),
    "1 patyk, 1 użycie krzesiwa",
  );
  assert.equal(priceText(actionPrice("flintItem", {})), null);
});

test("the check of a program accepts both actions", () => {
  const program = programFromRules(
    { condition: ALWAYS, action: CAMP },
    { condition: ALWAYS, action: THING },
  );
  const game = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  assert.deepEqual(checkProgram(program, null), program);
  const sent = send(
    setProgram(game, program).state,
    { mapId, characterId },
    0,
  ).state;
  assert.deepEqual(checkProgram(program, sent.run), program);
});

// The tree of lighting a fire with a flint (D-562): a character that bought its branches of the tree
// by hand, with the level of 5 that the last of them needs (D-496).
const withRanks = (ranks) => ({
  fireStriking: { practice: 30, ranks },
});

test("„Wprawne krzesanie” takes 1 minute off each finished lighting for each rank, and „Zapal” none", () => {
  const skills = withRanks({ quickFlint: 2 });
  assert.equal(actionMinutes(5, "flintCampfire", skills), 3);
  assert.equal(actionMinutes(5, "flintItem", skills, stick), 3);
  assert.equal(actionMinutes(5, "lightCampfire", skills), 5);
  assert.equal(
    actionMinutes(5, "flintCampfire", withRanks({ quickFlint: 3 })),
    2,
  );
});

test("„Sucha hubka” lights the campfire with no sticks, and „Zapal — ognisko” keeps its two", () => {
  const dry = withRanks({ dryTinder: 1 });
  assert.deepEqual(actionPrice("flintCampfire", dry).pieces, []);
  assert.deepEqual(actionPrice("lightCampfire", dry).pieces, [
    { item: "stick", count: 2 },
  ]);
  const bare = at({ sticks: 0, campfires: unlit() });
  const start = { ...bare, character: { ...bare.character, skills: dry } };
  assert.equal(actionRefusal(start, CAMP), null);
  const lit = step(endingNext(start, CAMP)).run;
  assert.equal(lit.campfires[0].minutesLeft, 60);
  assert.equal(lit.character.backpackPieces[0].wear, 1);
  assert.notEqual(actionRefusal(start, { kind: "lightCampfire" }), null);
});
