// Invariant walk-feasibility: The character can carry out a program rule that goes to one or several
// resources where some revealed tile holds some of each of them and the character does not stand on one
// that does, and nowhere else.
//
// The map run is driven through the public functions of the built game: `createCharacter`,
// `setProgram`, `send` and `advanceMinutes` one game minute at a time, from a game whose
// Understanding holds everything the data lists and whose first map is solved, so that the rules
// of the program stay what the check drives. After every input the JSON of the map run is
// recorded.
//
// Reading of the sentence:
// - can carry out: at a free game minute (one at which the map run starts or at which the
//   character's action or waiting ends; there the map run's `current` activity starts at that
//   minute), a program rule whose condition holds and whose action is `{kind: 'walkTo', resource}`,
//   with the second and the third resource in `besides` where it has them, is started there. Both directions bind:
//   - where some revealed tile holds some of each resource and the character does not stand on one
//     that does, and the rule is the first whose condition holds, `current.activity` is that rule
//     (`{kind: 'rule', action}`), checked by its explicit action;
//   - where no revealed tile holds some of each resource, or the character stands on one that does,
//     the rule is passed over: the activity started is not that rule but a later one (each program
//     below ends with "always -> wander", which can always start on the 4 x 4 map Las);
// - a revealed tile holding some of each: a tile with `revealed` true and a stock of every one of the
//   resources above 0; a tile whose stock of one of them is 0 does not hold some of each;
// - a condition holds: `always` always holds; "fewer than 0 sticks here" never holds.
//
// Scenarios on the map Las (`forest`) with the archetype `elementalMage`, for each R of
// stick, berry, moss, fiber, stick with berry, and berry with stick and moss, on the seeds of the real times T, T_OTHER and MORE:
// - GOING_FIRST(R): "always -> go to R", "always -> explore", "always -> wander"; and
//   GOING_SECOND(R): "fewer than 0 sticks here -> explore", "always -> go to R", "always ->
//   wander", where the going rule is the first whose condition holds though not the first rule.
//   Each alternates every 40 game minutes with ROAM ("always -> explore", "always -> wander"), so
//   that the character roams away before it goes again; 235 game minutes. Free minutes under ROAM
//   are checked too: there no rule goes to R, so none may be started;
// - a stock of 0, which the programs above, gathering nothing, never reach: in the runs of
//   GOING_FIRST(R) above, on the first of the seeds T, T_OTHER and MORE that holds each case, the
//   state of the game minute before a free minute is changed before that minute passes. The free
//   minute is no whole multiple of the renewal time of the last resource of R on Las (RENEW_MINUTES below), since in such a
//   minute the tiles renew their stock before the program picks (D-67, D-71) and a stock written
//   over to 0 would hold a piece again when the going is picked or passed over:
//   - ZERO_ALL: the stock of the last resource of R on every tile that has it is set to 0, at a minute before a going
//     was started -- so no tile holds some, and the going must be passed over;
//   - ZERO_HERE: that stock on the tile the character stands on at the free minute is set to
//     0, at a minute before a going was passed over because the character stood on such a tile
//     while another revealed tile held some -- so the going must be started.
//   The changed state is the state the simulation returned, with only those stocks written over;
//   it is passed on to `advanceMinutes`.
//
// Controls, so the check can fail: the runs together must start going to a resource more than 100
// times and pass it over more than 5 times where no revealed tile holds the resource and more than
// 100 times where the character stands on one; each ZERO case must occur for every resource; and
// the comparison flags made-up records with a going started where no revealed tile holds the
// resource, where the character stands on one, where every such tile holds 0, and with no going
// started where it was possible and first.
//
// Does NOT cover: which tile a going heads for (walk-target); conditions other than the two
// above; maps other than Las.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as game from "../../dist/browser/sim/game.js";
import { programWithRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

// The map sent to, as the data files name it, and the character sent: the first one a new game
// creates, which takes the id 1.
const SENT = { mapId: "forest", characterId: 1 };
const T = 1760000000000;
const T_OTHER = 1760000123456;
const MORE = [
  1760000200000, 1760000300000, 1760000400000, 1760000500000, 1760000600000,
  1760000700000, 1760000800000, 1760000900000, 1760001000000,
];
const REAL_TIMES = [T, T_OTHER, ...MORE];
// What each program goes to: one resource, two or three (D-1230).
const WALKS = [
  ["stick"],
  ["berry"],
  ["moss"],
  ["fiber"],
  ["stick", "berry"],
  ["berry", "stick", "moss"],
];
// Game minutes in which a tile of Las below its stock gains a piece of each resource, as the map's
// data gives them: renewal falls in every game minute that is a whole multiple of these.
const RENEW_MINUTES = { stick: 30, berry: 40, moss: 60, fiber: 60 };

const ALWAYS = { kind: "always" };
const NEVER = { kind: "hereBelow", resource: "stick", value: 0 };

function rule(condition, action) {
  return { condition, action };
}

/** The action that goes to `resources`, as the check of a program builds it. */
function goingTo([first, ...rest]) {
  const besides = rest.map((resource) => ({ resource }));
  return {
    kind: "walkTo",
    resource: first,
    ...(besides.length > 0 && { besides }),
  };
}

function goingFirst(resources) {
  return programWithRules([
    rule(ALWAYS, goingTo(resources)),
    rule(ALWAYS, { kind: "explore" }),
    rule(ALWAYS, { kind: "wander" }),
  ]);
}

function goingSecond(resources) {
  return programWithRules([
    rule(NEVER, { kind: "explore" }),
    rule(ALWAYS, goingTo(resources)),
    rule(ALWAYS, { kind: "wander" }),
  ]);
}

// [name, program, whether its fallback may explore an unrevealed tile]
const PROGRAMS = [
  ["goingFirst", goingFirst, true],
  ["goingSecond", goingSecond, false],
];

const ROAM = programWithRules([
  rule(ALWAYS, { kind: "explore" }),
  rule(ALWAYS, { kind: "wander" }),
]);
const LONG_MINUTES = 235;
const SPELL_MINUTES = 40;

/** [steps, for each game minute whether `program` was in force when it began]. */
function stepsFor(program, minutes, realMs, roamSpells) {
  const steps = [
    ["newGame"],
    ["createCharacter", "Ala"],
    ["setProgram", roamSpells ? ROAM : program],
    ["send", SENT, realMs],
  ];
  const inForce = [!roamSpells];
  for (let minute = 1; minute <= minutes; minute += 1) {
    if (roamSpells && minute % SPELL_MINUTES === 0) {
      const going = (minute / SPELL_MINUTES) % 2 === 1;
      steps.push(["setProgram", going ? program : ROAM]);
      inForce.push(going);
    } else {
      inForce.push(inForce.at(-1));
    }
    steps.push(["advanceMinutes", 1]);
  }
  return [steps, inForce];
}

/** `state` with the stock of the named tiles written over; everything else stays as it was. */
function withStock(state, changes) {
  const tiles = state.run.tiles.map((tile) => {
    const mine = changes.filter(
      ([col, row]) => col === tile.col && row === tile.row,
    );
    if (mine.length === 0) return tile;
    const stock = { ...tile.stock };
    for (const [, , resource, value] of mine) stock[resource] = value;
    return { ...tile, stock };
  });
  return { ...state, run: { ...state.run, tiles } };
}

/** The map run after the send and after each game minute passed, by minute. */
function drive(steps) {
  let state;
  const runs = [];
  for (const [name, ...args] of steps) {
    if (name === "newGame") state = withEdgeSolved(newKnowingGame());
    else if (name === "setStock") state = withStock(state, args[0]);
    else state = game[name](state, ...args).state;
    if (name === "send" || name === "advanceMinutes") {
      runs.push(JSON.parse(JSON.stringify(state.run)));
    }
  }
  assert.deepEqual(
    runs.map((run) => run.minute),
    runs.map((_, index) => index),
    "the map run did not pass one game minute per input",
  );
  return runs;
}

function key(at) {
  return `${at.q},${at.r}`;
}

function holdsSome(tile, resources) {
  return (
    tile.revealed &&
    resources.every((resource) => (tile.stock[resource] ?? 0) > 0)
  );
}

/** Whether `activity` is a program rule whose action is exactly `action`. */
function isRuleOf(activity, action) {
  return (
    activity.kind === "rule" &&
    JSON.stringify(activity.action) === JSON.stringify(action)
  );
}

function isGoing(activity, resources) {
  return isRuleOf(activity, goingTo(resources));
}

function tileAt(run, tileKey) {
  return run.tiles.find((tile) => key(tile.at) === tileKey);
}

/**
 * [what breaks the sentence, counts of what was checked]. `inForce[minute]` says whether the going
 * program was in force at that minute (always, without it); under any other program no going to
 * `resources` may start. `exploreFallback` says whether its exploration rule has an always
 * condition rather than the never condition.
 */
function findings(runs, resources, exploreFallback, inForce = null) {
  const found = [];
  const counts = {
    went: 0,
    none: 0,
    standing: 0,
    "zero none": 0,
    "zero here": 0,
  };
  for (const run of runs) {
    const { current, minute } = run;
    if (current.startMinute !== minute) continue; // no free game minute
    const activity = current.activity;
    const going = isGoing(activity, resources);
    if (inForce !== null && !inForce[minute]) {
      if (going) {
        found.push(
          `minute ${minute}: going to ${resources} under a program without it`,
        );
      }
      continue;
    }
    const here = key(run.character.at);
    const holding = run.tiles
      .filter((tile) => holdsSome(tile, resources))
      .map((tile) => key(tile.at));
    const zeros = run.tiles.filter(
      (tile) =>
        tile.revealed &&
        resources.every((resource) => resource in tile.stock) &&
        resources.some((resource) => tile.stock[resource] === 0),
    );
    const standing = holding.includes(here);
    if (holding.length > 0 && !standing) {
      if (!going) {
        found.push(
          `minute ${minute}: going to ${resources} was possible and first, and not started: ${JSON.stringify(activity)}`,
        );
        continue;
      }
      counts.went += 1;
      if (zeros.some((tile) => key(tile.at) === here)) counts["zero here"] += 1;
      continue;
    }
    const why = standing
      ? "the character stands on such a tile"
      : "no revealed tile holds some";
    if (going) {
      found.push(
        `minute ${minute}: going to ${resources} started where ${why}`,
      );
      continue;
    }
    const canExplore = exploreFallback && !tileAt(run, here).revealed;
    const fallback = canExplore ? "explore" : "wander";
    if (!isRuleOf(activity, { kind: fallback })) {
      found.push(
        `minute ${minute}: going to ${resources} not passed over where ${why}: ${JSON.stringify(activity)}`,
      );
      continue;
    }
    counts[standing ? "standing" : "none"] += 1;
    if (holding.length === 0 && zeros.length > 0) counts["zero none"] += 1;
  }
  return [found, counts];
}

/** {minute: the index of the step that brings the map run to it}; the send brings minute 0. */
function advanceIndex(steps) {
  const found = new Map();
  steps.forEach((step, index) => {
    if (step[0] === "send") found.set(0, index);
    else if (step[0] === "advanceMinutes") found.set(found.size, index);
  });
  return found;
}

/**
 * [[case, free minute M], the stocks to write over in the state of minute M - 1] for the first
 * minute of each case under the program with the going rule first, M no whole multiple of the
 * renewal time of the last resource:
 * - "zero none": a going was started at M; every stock of the last resource is set to 0;
 * - "zero here": the going was passed over at M because the character stood on a tile holding some
 *   while another revealed tile held some; that tile's stock is set to 0.
 */
function zeroCases(runs, resources, inForce) {
  const resource = resources.at(-1);
  const found = [];
  const has = (name) => found.some(([[caseName]]) => caseName === name);
  for (const run of runs.slice(1)) {
    const { minute } = run;
    if (run.current.startMinute !== minute || !inForce[minute]) continue;
    if (minute % RENEW_MINUTES[resource] === 0) continue; // renewal would give the zeroed tiles a piece back before the pick
    const before = runs[minute - 1];
    const here = key(run.character.at);
    const holding = run.tiles
      .filter((tile) => holdsSome(tile, resources))
      .map((tile) => key(tile.at));
    if (isGoing(run.current.activity, resources)) {
      if (!has("zero none")) {
        found.push([
          ["zero none", minute],
          before.tiles
            .filter((tile) => resource in tile.stock)
            .map((tile) => [tile.col, tile.row, resource, 0]),
        ]);
      }
    } else if (holding.includes(here) && holding.length > 1) {
      if (!has("zero here")) {
        const tile = tileAt(run, here);
        found.push([
          ["zero here", minute],
          [[tile.col, tile.row, resource, 0]],
        ]);
      }
    }
  }
  return found;
}

test("a going to a resource is started where a revealed tile holds some and the character is not on one, and passed over nowhere else than that", () => {
  // invariant: walk-feasibility
  const totals = { went: 0, none: 0, standing: 0 };
  for (const resources of WALKS) {
    for (const [name, make, exploreFallback] of PROGRAMS) {
      for (const realMs of REAL_TIMES) {
        const [steps, inForce] = stepsFor(
          make(resources),
          LONG_MINUTES,
          realMs,
          true,
        );
        const [found, counts] = findings(
          drive(steps),
          resources,
          exploreFallback,
          inForce,
        );
        assert.deepEqual(found, [], `${resources}, ${name}, seed ${realMs}`);
        for (const total of Object.keys(totals)) totals[total] += counts[total];
      }
    }
  }
  assert.ok(
    totals.went > 100,
    `too few goings to mean much: ${JSON.stringify(totals)}`,
  );
  assert.ok(
    totals.none > 5,
    `too few pass-overs for no tile: ${JSON.stringify(totals)}`,
  );
  assert.ok(
    totals.standing > 100,
    `too few pass-overs while standing on such a tile: ${JSON.stringify(totals)}`,
  );
});

test("a stock of 0 on a tile counts as holding none: the going is passed over where every tile is 0 and started where only the tile stood on is 0", () => {
  // invariant: walk-feasibility
  for (const resources of WALKS) {
    const cases = new Map();
    for (const realMs of REAL_TIMES) {
      const [steps, inForce] = stepsFor(
        goingFirst(resources),
        LONG_MINUTES,
        realMs,
        true,
      );
      const runs = drive(steps);
      assert.deepEqual(findings(runs, resources, true, inForce)[0], []);
      for (const [[name, minute], change] of zeroCases(
        runs,
        resources,
        inForce,
      )) {
        if (!cases.has(name)) cases.set(name, [steps, minute, change]);
      }
      if (cases.size === 2) break;
    }
    assert.deepEqual(
      [...cases.keys()].sort(),
      ["zero here", "zero none"],
      `the runs on ${resources} hold no minute for each ZERO case`,
    );
    for (const [name, [steps, minute, change]] of [...cases].sort()) {
      const changed = drive([
        ...steps.slice(0, advanceIndex(steps).get(minute)),
        ["setStock", change],
        ["advanceMinutes", 1],
      ]);
      const [found, counts] = findings(changed.slice(-1), resources, true);
      assert.deepEqual(found, [], `${resources}: ${name} at minute ${minute}`);
      assert.equal(
        counts[name],
        1,
        `${resources}: ${name} did not come about at minute ${minute}: ${JSON.stringify(counts)}`,
      );
    }
  }
});

test("the comparison of goings flags a going not started, started where no tile holds some, started while standing, started on zeros, and a wrong fallback", () => {
  // invariant: walk-feasibility
  const resources = ["berry"];
  const [steps, inForce] = stepsFor(
    goingFirst(resources),
    LONG_MINUTES,
    T,
    false,
  );
  const runs = drive(steps);
  assert.deepEqual(findings(runs, resources, true, inForce)[0], []);
  const free = runs
    .map((run, index) => [run, index])
    .filter(
      ([run, index]) => run.current.startMinute === index && inForce[index],
    )
    .map(([, index]) => index);
  const went = free.find((index) =>
    isGoing(runs[index].current.activity, resources),
  );
  const passed = free.filter(
    (index) => !isGoing(runs[index].current.activity, resources),
  );
  const none = passed.find(
    (index) => !runs[index].tiles.some((tile) => holdsSome(tile, resources)),
  );
  const stood = passed.find((index) =>
    runs[index].tiles.some((tile) => holdsSome(tile, resources)),
  );
  assert.notEqual(went, undefined, "the control run starts no going");
  assert.notEqual(
    none,
    undefined,
    "the control run passes over no going for no tile",
  );
  assert.notEqual(
    stood,
    undefined,
    "the control run passes over no going while standing",
  );
  const going = {
    kind: "rule",
    action: goingTo(resources),
  };

  const notStarted = structuredClone(runs);
  notStarted[went].current.activity = {
    kind: "rule",
    action: { kind: "wander" },
  };
  assert.ok(
    findings(notStarted, resources, true, inForce)[0].length > 0,
    "a going not started where possible goes unseen",
  );
  const wrongResource = structuredClone(runs);
  wrongResource[went].current.activity = {
    kind: "rule",
    action: { kind: "walkTo", resource: "moss" },
  };
  assert.ok(
    findings(wrongResource, resources, true, inForce)[0].length > 0,
    "going to the wrong resource goes unseen",
  );
  for (const [label, index] of [
    ["where no tile holds some", none],
    ["while standing", stood],
  ]) {
    const started = structuredClone(runs);
    started[index].current.activity = structuredClone(going);
    assert.ok(
      findings(started, resources, true, inForce)[0].length > 0,
      `a going started ${label} goes unseen`,
    );
  }
  const zeroed = structuredClone(runs);
  for (const tile of zeroed[went].tiles) {
    if ("berry" in tile.stock) tile.stock.berry = 0;
  }
  assert.ok(
    findings(zeroed, resources, true, inForce)[0].length > 0,
    "a going started where every such tile holds 0 goes unseen",
  );
  const wrongFallback = structuredClone(runs);
  wrongFallback[stood].current.activity = {
    kind: "rule",
    action: { kind: "explore" },
  };
  assert.ok(
    findings(wrongFallback, resources, true, inForce)[0].length > 0,
    "exploring a revealed tile instead of the feasible fallback goes unseen",
  );
  // GOING_SECOND's exploration condition never holds, even on an unrevealed tile.
  const second = structuredClone(runs[none]);
  assert.equal(
    tileAt(second, key(second.character.at)).revealed,
    false,
    "precondition: the fallback example is on an unrevealed tile",
  );
  second.current.activity = { kind: "rule", action: { kind: "wander" } };
  assert.deepEqual(findings([second], resources, false)[0], []);
  second.current.activity = { kind: "rule", action: { kind: "explore" } };
  assert.ok(
    findings([second], resources, false)[0].length > 0,
    "exploration with a false condition goes unseen",
  );
  const waited = structuredClone(runs);
  waited[none].current.activity = { kind: "wait" };
  assert.ok(
    findings(waited, resources, true, inForce)[0].length > 0,
    "a going not passed over goes unseen",
  );
});
