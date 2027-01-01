// The marks at the rules of a journey that surely will not start (D-305, D-1475): for which reasons
// they stand, when they come and go, and that they are apart from those of the map run.
import assert from "node:assert/strict";
import { test } from "node:test";
import { standingMarks } from "../../dist/browser/sim/fault-marks.js";
import { send, setProgram } from "../../dist/browser/sim/game.js";
import {
  advanceJourney,
  endJourney,
  restartJourney,
  setJourneyPace,
} from "../../dist/browser/sim/journey.js";
import { journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import { inJourney, journeyShown } from "../../dist/browser/sim/outing.js";
import { CONTRADICTORY, THRESHOLD } from "./fault-marks-fixture.mjs";
import { frozen } from "./frozen.mjs";
import {
  aboutToEnter,
  always,
  atCamp,
  rule,
  setOff,
  T,
  tripProgram,
} from "./journey-fixture.mjs";

const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };
const WRAP = { kind: "wrap" };

/** Rule 1 can never start; rules 2 and 3 can. */
const CONTRADICTING = tripProgram(
  {},
  rule(CONTRADICTORY, EXPLORE),
  always(EXPLORE),
  always(WANDER),
);
/** „Wędruj” covers rule 2. */
const COVERING = tripProgram({}, always(WANDER), always(EXPLORE));

const marks = (state) => state.journey.ruleFaults.rules;
const shownMarks = (state) =>
  standingMarks(journeyShown(state), { kind: "copy" });
const pass = (state, minutes) => advanceJourney(state, minutes).state;

test("a contradiction of a journey is marked after 15 real seconds at the pace of the journey", () => {
  // decision: D-1475 "In a journey the program editor marks a program rule that surely will not start as it does in a map run (D-305), but for two reasons alone"
  const gone = setOff(atCamp(CONTRADICTING));
  assert.deepEqual(marks(gone), {
    1: { reason: "contradictory", waitedMs: 0 },
  });
  assert.deepEqual(shownMarks(pass(gone, 14)), {});
  assert.equal(shownMarks(pass(gone, 15))[1].kind, "contradictory");
  const faster = setJourneyPace(gone, 2).state;
  assert.deepEqual(shownMarks(pass(faster, 29)), {});
  assert.equal(shownMarks(pass(faster, 30))[1].kind, "contradictory");
});

// The camp is revealed already, so „Eksploruj” could start only from the first step of 5 minutes on.
test("a rule that „Wędruj” above covers is marked in a journey", () => {
  // decision: D-1475 "In a journey the program editor marks a program rule that surely will not start as it does in a map run (D-305), but for two reasons alone"
  const gone = setOff(atCamp(COVERING));
  assert.deepEqual(shownMarks(pass(gone, 19)), {});
  assert.deepEqual(shownMarks(pass(gone, 20)), {
    2: { kind: "covered", by: 1 },
  });
});

// THRESHOLD asks for 6 sticks over a gathering that stops below 4, which a map run marks.
test("a journey marks no rule for a number of things to gather", () => {
  // decision: D-1475 "In a journey the program editor marks a program rule that surely will not start as it does in a map run (D-305), but for two reasons alone"
  const state = pass(setOff(atCamp(THRESHOLD)), 60);
  assert.deepEqual(marks(state), {});
  const sent = send(
    atCamp(THRESHOLD),
    { mapId: "forest", characterId: 1 },
    T,
  ).state;
  const shown = inJourney(setOff(atCamp(THRESHOLD)), (journey) =>
    setProgram(journey, { ...sent.run.copy.program, nextRuleId: 9 }),
  ).state;
  assert.deepEqual(marks(shown), {});
});

test("the marks of a journey and of the map run of another character stay apart", () => {
  // decision: D-1475 "The marks of a journey are kept with the journey, apart from those of a map run, and go with it at „Zakończ”."
  const sent = send(
    atCamp(CONTRADICTING),
    { mapId: "forest", characterId: 2, programId: 1 },
    T,
  ).state;
  const state = frozen(setOff(sent));
  const passed = pass(state, 20);
  assert.equal(marks(passed)[1].waitedMs, 15_000);
  assert.deepEqual(passed.ruleFaults, state.ruleFaults);
});

test("a change in a journey that takes the cause away takes the mark, and one that makes it begins it", () => {
  const standing = pass(setOff(atCamp(CONTRADICTING)), 15);
  const edit = (state, program) =>
    inJourney(state, (shown) => setProgram(shown, program)).state;
  const { program } = standing.journey.copy;
  const [group] = program.groups;
  const without = {
    ...program,
    groups: [{ ...group, rules: group.rules.slice(1) }],
  };
  const mended = edit(standing, without);
  assert.deepEqual(marks(mended), {});
  assert.deepEqual(marks(edit(mended, program)), {
    1: { reason: "contradictory", waitedMs: 0 },
  });
});

test("the end of a journey brings the mark at once, and „Restart” begins anew", () => {
  // decision: D-1475 "The marks of a journey are kept with the journey, apart from those of a map run, and go with it at „Zakończ”."
  const gone = setOff(atCamp(CONTRADICTING));
  const back = pass(aboutToEnter(gone, 1, { q: 1, r: 0 }, { q: 0, r: 0 }), 1);
  assert.ok(back.journey.completion, "precondition: the return");
  assert.deepEqual(back.journey.ruleFaults, {
    rules: { 1: { reason: "contradictory", waitedMs: 15_000 } },
    outing: null,
  });
  assert.equal(shownMarks(back)[1].kind, "contradictory");
  assert.deepEqual(marks(restartJourney(back, T + 1).state), {
    1: { reason: "contradictory", waitedMs: 0 },
  });
  assert.deepEqual(endJourney(back).state.ruleFaults, gone.ruleFaults);
});

// Seed 1: a tile of Las beside one of Martwa strefa, which suppresses magic.
const SEED = 1;
const FOREST = { q: -13, r: -14 };
const DEAD_ZONE = { q: -14, r: -13 };

// Rule 1 can never start, but in the dead zone its „Otul” is not judged at all; rule 2 stays faulty
// everywhere.
test("the marks are judged anew in the minute of the step onto a land that suppresses other skills", () => {
  assert.deepEqual(
    [FOREST, DEAD_ZONE].map((at) => journeyTile(SEED, at).land),
    ["forest", "deadZone"],
    "precondition: the two lands",
  );
  const program = tripProgram(
    {},
    rule(CONTRADICTORY, WRAP),
    rule(CONTRADICTORY, EXPLORE),
    always(WANDER),
  );
  const standing = pass(setOff(atCamp(program)), 15);
  assert.deepEqual(Object.keys(shownMarks(standing)), ["1", "2"]);

  const before = aboutToEnter(standing, SEED, FOREST, DEAD_ZONE);
  const inside = pass(before, 1);
  assert.deepEqual(inside.journey.character.at, DEAD_ZONE);
  assert.deepEqual(Object.keys(marks(inside)), ["2"]);

  const out = pass(aboutToEnter(inside, SEED, DEAD_ZONE, FOREST), 1);
  assert.deepEqual(marks(out)[1], { reason: "contradictory", waitedMs: 0 });
});
