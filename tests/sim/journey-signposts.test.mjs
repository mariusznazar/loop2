// The signposts of a program on a journey: „Wędruj — dalej od obozu”, the conditions „Odległość od
// obozu”, „Najdalej w tej podróży” and „Jestem w”, what a game map makes of them, what the program check refuses, the sign at a
// rule that names two lands, and what the journeys teach.
import assert from "node:assert/strict";
import { test } from "node:test";
import { LANDS, landOfMap } from "../../dist/browser/sim/data/lands.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { advanceMinutes, send } from "../../dist/browser/sim/game.js";
import {
  advanceJourney,
  setJourneyPaused,
} from "../../dist/browser/sim/journey.js";
import {
  journeyTile,
  tilesToCamp,
} from "../../dist/browser/sim/journey-tiles.js";
import { withJourneyLessons } from "../../dist/browser/sim/journey-opening.js";
import {
  newJourneyWorld,
  revealJourneyTile,
} from "../../dist/browser/sim/journey-world.js";
import { checkProgram } from "../../dist/browser/sim/program-check.js";
import { ruleConditionFault } from "../../dist/browser/sim/rule-conditions.js";
import {
  newUnderstanding,
  reachOf,
} from "../../dist/browser/sim/understanding.js";
import { wanderCandidates } from "../../dist/browser/sim/wander.js";
import {
  aboutToEnter,
  always,
  atCamp,
  rule,
  setOff,
  tripProgram,
  withJourney,
} from "./journey-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const REAL_MS = 1_760_000_000_000;
const WANDER = { kind: "wander" };
const AWAY = { kind: "wander", away: true };
const EXPLORE = { kind: "explore" };
const SEED = 1;

const oneMinute = (state) =>
  advanceJourney(setJourneyPaused(state, false).state, 1).state;

/** The journey of the program of `rules`, whose character enters the tile `at` of `SEED` next minute. */
function standingAt(at, ...rules) {
  const state = setOff(atCamp(tripProgram({}, ...rules)));
  return aboutToEnter(state, SEED, at, at);
}

/** Whether `condition` is met where the character stands: the first rule then starts. */
const met = (at, condition) =>
  oneMinute(standingAt(at, rule(condition, EXPLORE), always(WANDER))).journey
    .current.activity.action.kind === "explore";

test("„Dalej od obozu” makes every step of a journey one tile farther from the camp", () => {
  // decision: D-375 "With „Dalej od obozu” (D-443) a character on a journey steps onto a neighbouring tile farther from the camp"
  let state = setOff(atCamp(tripProgram({}, always(AWAY))));
  let distance = 0;
  for (let minute = 0; minute < 120 && !state.journey.death; minute += 1) {
    state = oneMinute(state);
    const now = tilesToCamp(state.journey.character.at);
    assert.ok(now === distance || now === distance + 1, `${distance} ${now}`);
    distance = now;
  }
  assert.ok(distance >= 10);
});

/** A run by hand on the map `mapId` with the program of `rules`. */
function onMap(mapId, ...rules) {
  const state = completedByAll({
    ...atCamp(programFromRules(...rules)),
    solvedMaps: Object.keys(MAPS),
  });
  return send(state, { mapId, characterId: 1 }, REAL_MS).state;
}

test("„Dalej od obozu” draws of the farther tiles those not yet revealed, and of all of them else", () => {
  // decision: D-375 "With „Dalej od obozu” (D-443) a character on a journey steps onto a neighbouring tile farther from the camp"
  const state = standingAt({ q: 5, r: 0 }, always(AWAY)).journey;
  const distances = (tiles) => tiles.map((tile) => tilesToCamp(tile.at));
  const farther = wanderCandidates(state, true);
  assert.deepEqual(distances(farther), [6, 6, 6]);
  const [first] = farther;
  const seen = {
    ...state,
    world: revealJourneyTile(state.world, first.at),
  };
  assert.deepEqual(
    wanderCandidates(seen, true).map((tile) => tile.at),
    farther.slice(1).map((tile) => tile.at),
  );
  const all = farther.reduce(
    (world, tile) => revealJourneyTile(world, tile.at),
    state.world,
  );
  assert.deepEqual(
    wanderCandidates({ ...state, world: all }, true).map((tile) => tile.at),
    farther.map((tile) => tile.at),
  );
});

test("on a game map „Dalej od obozu” gives the same run as „Gdziekolwiek”", () => {
  // decision: D-375 "On a game map, which has no camp, it goes as „Gdziekolwiek” does."
  // decision: D-1575 "On a game map „Idź” to the camp is not feasible, „Wędruj” farther from the camp goes anywhere"
  const passed = (action) => {
    const { run } = advanceMinutes(onMap("forest", always(action)), 60).state;
    const { at } = run.character;
    return [at, run.wanderRandom, run.tiles, run.body];
  };
  assert.deepEqual(passed(AWAY), passed(WANDER));
});

test("„Odległość od obozu” compares the tiles to the camp, and on a map is never met", () => {
  // decision: D-1575 "On a game map „Idź” to the camp is not feasible, „Wędruj” farther from the camp goes anywhere, „Odległość od obozu” and „Najdalej w tej podróży” are never met"
  // decision: D-1578 "It reads the fewest steps from the character's tile to the camp (D-1166), and where there is no camp neither direction holds."
  const below = { kind: "campDistanceBelow", value: 10 };
  const atLeast = { ...below, opposite: true };
  const nine = { q: 9, r: 0 };
  const ten = { q: 10, r: 0 };
  assert.equal(met(nine, below), true);
  assert.equal(met(nine, atLeast), false);
  assert.equal(met(ten, below), false);
  assert.equal(met(ten, atLeast), true);
  for (const condition of [below, atLeast]) {
    const state = onMap("forest", rule(condition, EXPLORE), always(WANDER));
    assert.equal(
      advanceMinutes(state, 1).state.run.current.activity.action.kind,
      "wander",
    );
  }
});

test("„Odległość od obozu” reads the tile the character stands on, „Najdalej w tej podróży” the farthest one", () => {
  // decision: D-1578 "It reads the fewest steps from the character's tile to the camp (D-1166), and where there is no camp neither direction holds."
  // decision: D-1579 "„Najdalej w tej podróży” compares with its number the largest distance from the camp the character has reached in the journey under way"
  // The way back: the character was twelve tiles out and enters the ninth.
  const startedOnTheWayBack = (condition) => {
    const state = standingAt(
      { q: 9, r: 0 },
      rule(condition, EXPLORE),
      always(WANDER),
    );
    const out = { ...state, journey: { ...state.journey, farthest: 12 } };
    return oneMinute(out).journey.current.activity.action.kind === "explore";
  };
  const distance = { kind: "campDistanceBelow", value: 10 };
  const farthest = { kind: "farthestBelow", value: 10 };
  assert.equal(startedOnTheWayBack(distance), true);
  assert.equal(startedOnTheWayBack({ ...distance, opposite: true }), false);
  assert.equal(startedOnTheWayBack(farthest), false);
  assert.equal(startedOnTheWayBack({ ...farthest, opposite: true }), true);
});

test("each condition of a journey decides a minute from the condition of a group", () => {
  // decision: D-1575 "The conditions „Odległość od obozu”, the fewest steps from the character's tile to the camp compared with a number"
  const at = { q: 9, r: 0 };
  const { land } = journeyTile(SEED, at);
  const other = Object.keys(LANDS).find((each) => each !== land);
  const starts = (condition) => {
    const program = tripProgram({}, always(EXPLORE), always(WANDER));
    const [group] = program.groups;
    const [first, second] = group.rules;
    program.groups = [
      { ...group, condition, rules: [first] },
      { ...group, id: group.id + 1, name: "Reszta", rules: [second] },
    ];
    program.nextGroupId = group.id + 2;
    const state = aboutToEnter(setOff(atCamp(program)), SEED, at, at);
    return oneMinute(state).journey.current.activity.action.kind;
  };
  for (const [met, unmet] of [
    [
      { kind: "campDistanceBelow", value: 10 },
      { kind: "campDistanceBelow", value: 9 },
    ],
    [
      { kind: "farthestBelow", value: 10 },
      { kind: "farthestBelow", value: 9 },
    ],
    [inLand(land), inLand(other)],
  ]) {
    assert.equal(starts(met), "explore", met.kind);
    assert.equal(starts(unmet), "wander", unmet.kind);
  }
});

test("the conditions of a journey decide a rule of a fight", () => {
  // decision: D-1578 "It reads the fewest steps from the character's tile to the camp (D-1166), and where there is no camp neither direction holds."
  // decision: D-1579 "„Najdalej w tej podróży” compares with its number the largest distance from the camp the character has reached in the journey under way"
  const at = { q: 9, r: 0 };
  const { land } = journeyTile(SEED, at);
  const other = Object.keys(LANDS).find((each) => each !== land);
  const KICK = { kind: "kick" };
  /** The rule that kicks in the first turn of the fight of an attack on `at`, `farthest` tiles having been reached. */
  const kicking = (condition, farthest) => {
    const start = setOff(
      atCamp(tripProgram({}, rule(condition, KICK), always(KICK))),
    );
    let state = withJourney(start, {
      seed: SEED,
      world: newJourneyWorld(SEED),
      character: { ...start.journey.character, at },
      farthest,
      // Past the quiet of the start, at a draw of the attack stream (0.0075) that every land attacks at.
      minute: 120,
      attackRandom: 35,
    });
    do state = oneMinute(state);
    while (state.journey.activeCombat && !state.journey.death);
    return state.journey.lastCombat.result.exchanges[0].characterAction.ruleId;
  };
  for (const [condition, farthest, ruleId] of [
    [{ kind: "campDistanceBelow", value: 10 }, 12, 1],
    [{ kind: "campDistanceBelow", value: 9 }, 12, 2],
    [{ kind: "farthestBelow", value: 13 }, 12, 1],
    [{ kind: "farthestBelow", value: 12 }, 12, 2],
    [inLand(land), 12, 1],
    [inLand(other), 12, 2],
  ])
    assert.equal(
      kicking(condition, farthest),
      ruleId,
      JSON.stringify([condition, farthest]),
    );
});

test("„Jestem w” is met on the land of the journey's tile and on a map of that land", () => {
  // decision: D-1575 "On a game map „Idź” to the camp is not feasible, „Wędruj” farther from the camp goes anywhere, „Odległość od obozu” and „Najdalej w tej podróży” are never met, and „Jestem w: [kraina]” is met on a map of that land."
  // decision: D-1576 "„Jestem w” names one land of the journeys (D-1161) and has no opposite direction."
  const found = {};
  for (let q = 1; q < 60; q += 1)
    found[journeyTile(SEED, { q, r: 0 }).land] ??= { q, r: 0 };
  assert.deepEqual(Object.keys(found).sort(), Object.keys(LANDS).sort());
  for (const [land, at] of Object.entries(found))
    for (const named of Object.keys(LANDS))
      assert.equal(met(at, { kind: "inLand", land: named }), land === named);

  for (const mapId of Object.keys(MAPS)) {
    const here = landOfMap(MAPS[mapId]);
    for (const land of Object.keys(LANDS)) {
      const state = onMap(
        mapId,
        rule({ kind: "inLand", land }, EXPLORE),
        always(WANDER),
      );
      assert.equal(
        advanceMinutes(state, 1).state.run.current.activity.action.kind,
        here === land ? "explore" : "wander",
        `${mapId} ${land}`,
      );
    }
  }
});

test("the program check takes the new words and refuses what is none of them", () => {
  // decision: D-1576 "„Jestem w” names one land of the journeys (D-1161) and has no opposite direction."
  // invariant: saved-game-reader
  // decision: D-1578 "„Odległość od obozu” takes a number from 0 to 200 in steps of 1, with 10 at first and with no unit"
  const program = programFromRules(
    rule({ kind: "inLand", land: "deadZone" }, AWAY),
    rule({ kind: "campDistanceBelow", value: 200, opposite: true }, WANDER),
  );
  const checked = checkProgram(program, null, null);
  assert.deepEqual(
    checked.groups[0].rules.map((each) => [each.condition, each.action]),
    program.groups[0].rules.map((each) => [each.condition, each.action]),
  );
  const refused = (condition, action = WANDER) =>
    assert.throws(
      () => checkProgram(programFromRules(rule(condition, action)), null, null),
      { name: "Error" },
    );
  for (const land of [
    undefined,
    "slope",
    "toString",
    "__proto__",
    1,
    ["forest"],
  ])
    refused({ kind: "inLand", land });
  refused({ kind: "inLand", land: "forest", opposite: true });
  for (const value of [-1, 201, 1.5, "3", undefined])
    refused({ kind: "campDistanceBelow", value });
  for (const away of [false, undefined, null, 1, "true"])
    refused({ kind: "always" }, { kind: "wander", away });
});

/** The fault of the rule `condition` → „Eksploruj” in a group whose condition is `groupCondition`. */
function fault(condition, groupCondition = { kind: "always" }) {
  const program = programFromRules(rule(condition, EXPLORE));
  program.groups[0].condition = groupCondition;
  return ruleConditionFault(program, 1, reachOf(newKnowingGame()), {});
}

const inLand = (land) => ({ kind: "inLand", land });
const all = (...parts) => ({ connective: "all", parts });

test("two lands required at once contradict, and one land twice does not", () => {
  // decision: D-1577 "Two „Jestem w” (D-1576) that name different lands and must hold at once can never hold together (D-305)"
  const both = fault(
    all(inLand("forest"), inLand("forest"), inLand("wasteland")),
  );
  assert.deepEqual(
    both.lands.map((each) => each.condition.land),
    ["forest", "wasteland"],
  );
  // Of three lands that all exclude each other, the first two are named.
  assert.deepEqual(
    fault(
      all(inLand("forest"), inLand("wasteland"), inLand("deadZone")),
    ).lands.map((each) => each.condition.land),
    ["forest", "wasteland"],
  );
  assert.deepEqual(
    fault(inLand("wasteland"), inLand("forest")).lands.map(
      (each) => each.place,
    ),
    ["group", "rule"],
  );
  assert.equal(fault(all(inLand("forest"), inLand("forest"))), null);
  assert.equal(
    fault({
      connective: "any",
      parts: [inLand("forest"), inLand("deadZone")],
    }),
    null,
  );
  assert.equal(fault(inLand("forest")), null);
  assert.equal(
    fault(
      all(
        { kind: "campDistanceBelow", value: 5 },
        { kind: "campDistanceBelow", value: 5, opposite: true },
      ),
    ).kind,
    "contradictory",
  );
});

test("the journeys teach „Wędruj” and the three conditions, after „Idź — obóz” is known or not", () => {
  // decision: D-118 "The whole of „Wędruj” and the conditions „Odległość od obozu”, „Najdalej w tej podróży” and „Jestem w” enter and stay as „Idź — obóz” does."
  // decision: D-1575 "The player gets these actions and conditions at the solving of „Las — głębiej”, which opens the journeys"
  const learned = withJourneyLessons(newUnderstanding(), ["forestDeep"]);
  for (const action of ["wander", "walkToCamp"])
    assert.ok(learned.actions.includes(action), action);
  for (const condition of ["campDistanceBelow", "farthestBelow", "inLand"])
    assert.ok(learned.conditions.includes(condition), condition);
  assert.deepEqual(
    withJourneyLessons(newUnderstanding(), ["forest"]),
    newUnderstanding(),
  );
});

const AT_LEAST_12 = { kind: "farthestBelow", value: 12, opposite: true };
const HOME = { kind: "walkToCamp" };

test("„Najdalej w tej podróży” brings a program of two rules home from the twelfth tile", () => {
  // decision: D-1575 "A character moves on a journey by the actions it has on a game map, with two additions: „Idź” takes the camp as its target"
  // decision: D-1579 "„Najdalej w tej podróży” compares with its number the largest distance from the camp the character has reached in the journey under way, so that once met in the direction „co najmniej” it stays met on the way back."
  const start = setOff(
    atCamp(tripProgram({}, rule(AT_LEAST_12, HOME), always(AWAY))),
  );
  // One minute at a time and many at once give the same journey.
  const { state: atOnce } = advanceJourney(
    setJourneyPaused(start, false).state,
    60,
  );
  let state = start;
  const distances = [0];
  while (!state.journey.completion && !state.journey.death) {
    state = oneMinute(state);
    distances.push(tilesToCamp(state.journey.character.at));
    if (state.journey.minute === 60 && !atOnce.journey.discovery)
      assert.deepEqual(state.journey.character, atOnce.journey.character);
  }
  assert.ok(state.journey.completion, "the character came home");
  assert.equal(Math.max(...distances), 12);
  assert.equal(state.journey.farthest, 12);
  const back = distances.slice(distances.indexOf(12));
  back.forEach((d, i) => i && assert.ok(d <= back[i - 1], "no circling"));
});

test("„Najdalej w tej podróży” is never met on a game map, and marks no contradiction with itself", () => {
  // decision: D-1575 "On a game map „Idź” to the camp is not feasible, „Wędruj” farther from the camp goes anywhere, „Odległość od obozu” and „Najdalej w tej podróży” are never met"
  // decision: D-1579 "In its numbers, its directions, its lack of a unit and its standing on no game map it is as „Odległość od obozu” (D-1578)."
  for (const condition of [
    { kind: "farthestBelow", value: 10 },
    { kind: "farthestBelow", value: 0, opposite: true },
  ]) {
    const state = onMap("forest", rule(condition, EXPLORE), always(WANDER));
    assert.equal(
      advanceMinutes(state, 1).state.run.current.activity.action.kind,
      "wander",
    );
  }
  assert.equal(fault(AT_LEAST_12), null);
  assert.equal(
    fault(all({ kind: "farthestBelow", value: 12 }, AT_LEAST_12)).kind,
    "contradictory",
  );
});
