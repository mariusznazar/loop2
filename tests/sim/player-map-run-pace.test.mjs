// Invariant player-map-run-pace: Real time passed to the simulation for a map run the player
// starts moves the map run on, until it ends, by one game minute for each whole 1/pace of a real
// second passed while it is not paused, at the pace in force when that real time is passed - at
// 16x, for each whole sixteenth of a second - an incomplete rest carrying over to the next real
// time passed, and by no game minute for real time passed while it is paused, and a game minute in
// which something is discovered leaves the map run paused unless the map run ends in it, the real
// time passed in the same call beyond that game minute moving it on by no game minute.
//
// The simulation is driven through its public functions of the built game: `createCharacter`,
// `setProgram`, `send`, `passRealTime`, `setPaused`, `setPace`, `restart` and `end` of `game.js`,
// each returning `{state, events}`. After every input the check records the map run's game minute,
// whether the game is paused, the pace (`pace`), the real time carried over (`realMsCarry`),
// whether the game holds a discovery (`discovery` not null), whether the map run has completed
// (`completion` not null) and whether the character is dead (`death` not null). The new game of
// each sent character is one whose Understanding holds everything the built data modules list, as
// `newKnowingGame` of `understanding-fixture.mjs` gives it, so that the rules of the program stay
// what the check drives and no game minute discovers anything; the discovery and death scenarios
// alone start from the new game `newGame()` gives, which knows only the condition „Zawsze”, the
// action „Eksploruj” and the archetype of the mage, with Skraj lasu solved so that Las can be sent
// to, and its program of one empty group.
//
// Reading of the sentence:
// - a map run the player starts: one begun by `send`, and one begun anew by `restart`;
// - real time passed to the simulation: `passRealTime(state, realMs)` with a positive number of
//   milliseconds;
// - the pace in force: the one `setPace` last set, 1 in a new game; a pace of 1, 2, 4, 8 or 16 is
//   set, and the pace stays through a pause, `restart`, `end` and the next `send`;
// - one game minute for each whole 1/pace of a real second passed while it is not paused: the real
//   time passed is scaled by the pace in force when it is passed, and after each input the map
//   run's minute is the number of whole seconds in all the scaled real time passed to that map run
//   while not paused - parts of a second carry over from one input to the next, scaled at the pace
//   they were passed at, and a change of pace leaves what is carried; real time passed to an
//   earlier map run counts for none of a later one;
// - by no game minute while paused: real time passed between `setPaused(true)` and
//   `setPaused(false)` leaves the minute where it is, and does not count towards the next second;
//   setting a pace while paused changes the pace and leaves the map run paused where it stands;
// - a game minute in which something is discovered: the first chill of a new game, in game minute
//   84 (D-121), and the first finished exploration after it, in game minute 104;
// - leaves the map run paused, the real time beyond that game minute moving it on by no game
//   minute: real time that would carry the map run past the game minute of a discovery ends it in
//   that game minute, paused, with no real time carried over - also at 16x, where one real second
//   carries up to 16 game minutes; further real time passed moves it no further; after
//   `setPaused(false)` it moves on by one game minute for each whole 1/pace of a real second
//   again;
// - paused unless the map run ends in it: a game minute in which the map run completes (its
//   streak reaching 480, the solving condition of Las, D-133 and D-136) leaves it not paused,
//   ended, with no real time carried over - also at 16x, where the same real time would carry it
//   16 game minutes on - and further real time passed moves it no further; the map run is brought
//   to a streak of 479 at minute 0 by replacing that field of the map run in the game state (a
//   patch step of the driver), since no program of the scenarios completes within the minutes they
//   pass; so does a game minute in which the character dies, here the one of the first chill, game
//   minute 84 (D-121, D-122): the map run ends there not paused, holding the discovery the minute
//   revealed, with no real time carried over - also at 16x - and further real time passed moves it
//   no further; the character is brought to a health of 0.3 at game minute 83 by replacing that
//   field of its body in the game state (a patch step of the driver), since nothing in the minutes
//   the scenarios pass takes a character's health that low before the first chill;
// - until it ends: the map runs below pass at most 212 game minutes, and none ends within them,
//   other than the completion scenario, which ends in its first game minute, and the death
//   scenarios, which end in game minute 84.
//
// The expected minute after each input is written out beside it below; each scaled value is the
// real time times the pace (62.5 ms at 16x is 1000).
//
// Control, so the check can fail: the same inputs without the pause move the map run on by the
// real time that the paused inputs would have brought (minute 9 to 10, 70 and 71), and whether the
// game is paused is checked after each `setPaused`, so the paused part of the scenario is not
// vacuous; the same real time passed to a game that knows everything is not stopped by any game
// minute (minute 184, not paused, the part of a second carried over), so the stop of the
// discovery scenario is the discovery's; the same inputs of the death scenario without the
// health patch stop the map run, paused, in game minute 84, so the end of the map run there is the
// death's; the same inputs of the pace scenario at the pace 1 would move the map run on by a
// sixteenth of the minutes, so that scenario is not vacuous; the same real time passed to a map
// run whose streak stands at 100 is not stopped (game minute 16, a carry of 160), so the stop of
// the completion scenario is the completion's.
//
// Does NOT cover: real time passed with no map run; zero, negative or non-finite real time; inputs
// whose sum is not exact in binary floating point; the view's clock.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as game from "../../dist/browser/sim/game.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

// The map sent to, as the data files name it (D-18), and the character sent: the first one a new
// game creates, which takes the id 1.
const SENT = { mapId: "forest", characterId: 1 };
const CREATE = ["createCharacter", "Ala"];
const T = 1760000000000;
const T_OTHER = 1760000123456;
const PROGRAM = programFromRules(
  {
    condition: { kind: "hereBelow", resource: "stick", value: 1 },
    action: { kind: "explore" },
  },
  { condition: { kind: "always" }, action: { kind: "wander" } },
);

function passed(ms) {
  return ["passRealTime", ms];
}

const PAUSE = ["setPaused", true];
const RESUME = ["setPaused", false];

function pace(value) {
  return ["setPace", value];
}

/** Replace fields of the map run in the game state: explicit state, not a public function. */
function patchRun(fields) {
  return ["patchRun", fields];
}

/** Replace fields of the character's body in the game state: explicit state, likewise. */
function patchBody(fields) {
  return ["patchBody", fields];
}

const START = [["newGame"], CREATE, ["setProgram", PROGRAM], ["send", SENT, T]];

// [input, the map run's game minute after it, whether the game is paused after it]. Steps whose
// expected minute is null leave no map run; one whose pause is null is not checked for it.
const PREFIX = [
  [passed(1000), 1, false],
  [passed(1000), 2, false],
  [passed(3000), 5, false],
  [passed(500), 5, false],
  [passed(499), 5, false],
  [passed(1), 6, false],
  [passed(250), 6, false],
  [passed(250), 6, false],
  [passed(250), 6, false],
  [passed(250), 7, false],
  [passed(333.5), 7, false],
  [passed(666.5), 8, false],
  [passed(1500), 9, false],
];
const SCENARIO = [
  ...PREFIX,
  [PAUSE, 9, true],
  [passed(1000), 9, true],
  [passed(60000), 9, true],
  [passed(500), 9, true],
  [RESUME, 9, false],
  [passed(499), 9, false],
  [passed(1), 10, false],
  [passed(200000), 210, false],
  [PAUSE, 210, true],
  [passed(2000), 210, true],
  [RESUME, 210, false],
  [passed(2000), 212, false],
  [passed(500), 212, false],
  [["restart"], 0, null],
  [RESUME, 0, false],
  [passed(600), 0, false],
  [passed(400), 1, false],
  [passed(1000), 2, false],
  [passed(700), 2, false],
  [["end"], null, null],
  [["send", SENT, T_OTHER], 0, null],
  [RESUME, 0, false],
  [passed(300), 0, false],
  [passed(700), 1, false],
  [passed(5000), 6, false],
];
const CONTROL = [
  ...PREFIX,
  [passed(1000), 10, false],
  [passed(60000), 70, false],
  [passed(500), 71, false],
];

// The discovery scenario: [input, the map run's game minute after it, whether the game is paused
// after it, the real time carried over after it, whether the game holds a discovery]. The new
// game is the one that knows only the start, sent with its program of one empty group: its first
// chill is in game minute 84 (D-121) and writes the rule that makes it explore (D-123), whose
// exploration ends, a discovery too, in game minute 104.
const BARE_START = [["newBareGame"], CREATE, ["send", SENT, T]];
const DISCOVERY_SCENARIO = [
  [passed(83500), 83, false, 500, false],
  [passed(1000), 84, true, 0, true],
  [passed(5000), 84, true, 0, true],
  [passed(60000), 84, true, 0, true],
  [RESUME, 84, false, 0, false],
  [passed(500), 84, false, 500, false],
  [passed(600), 85, false, 100, false],
  [passed(100000), 104, true, 0, true],
  [passed(3000), 104, true, 0, true],
  [PAUSE, 104, true, 0, true],
  [RESUME, 104, false, 0, false],
  [passed(2000), 106, false, 0, false],
  [["restart"], 0, false, 0, false],
];
// The same real time passed to a game that knows everything: no stop, the whole seconds counted.
const KNOWING_CONTROL = [
  [passed(83500), 83, false, 500, false],
  [passed(1000), 84, false, 500, false],
  [passed(100000), 184, false, 500, false],
];

// The pace scenario, on a game that knows everything: [input, the map run's game minute after it,
// whether the game is paused after it, the real time carried over after it, whether the game
// holds a discovery, the pace after it]. A game minute for each whole 1/pace of a real second, the
// pace staying until the player changes it.
const PACE_SCENARIO = [
  [pace(16), 0, false, 0, false, 16],
  [passed(62), 0, false, 992, false, 16],
  [passed(0.5), 1, false, 0, false, 16],
  [passed(1000), 17, false, 0, false, 16],
  [passed(100), 18, false, 600, false, 16],
  [pace(1), 18, false, 600, false, 1],
  [passed(399), 18, false, 999, false, 1],
  [passed(1), 19, false, 0, false, 1],
  [pace(4), 19, false, 0, false, 4],
  [passed(250), 20, false, 0, false, 4],
  [PAUSE, 20, true, 0, false, 4],
  [pace(8), 20, true, 0, false, 8],
  [passed(5000), 20, true, 0, false, 8],
  [RESUME, 20, false, 0, false, 8],
  [passed(125), 21, false, 0, false, 8],
  [pace(2), 21, false, 0, false, 2],
  [passed(500), 22, false, 0, false, 2],
  [pace(16), 22, false, 0, false, 16],
  [["restart"], 0, false, 0, false, 16],
  [passed(62.5), 1, false, 0, false, 16],
  [["end"], null, false, 0, false, 16],
  [["send", SENT, T_OTHER], 0, false, 0, false, 16],
  [passed(62.5), 1, false, 0, false, 16],
];
// The same real time without a choice of pace: a sixteenth of the minutes.
const PACE_CONTROL = [
  [passed(62), 0, false, 62, false, 1],
  [passed(0.5), 0, false, 62.5, false, 1],
  [passed(1000), 1, false, 62.5, false, 1],
  [passed(100), 1, false, 162.5, false, 1],
];
// The discovery at 16x: 5200 ms make 83 game minutes with 200 ms carried over; 1000 ms more would
// make 16 but are stopped by the discovery of game minute 84, which drops the carry of 200 and the
// rest. A pace chosen in the stop changes the pace and leaves the map run stopped.
const DISCOVERY_PACE_SCENARIO = [
  [pace(16), 0, false, 0, false, 16],
  [passed(5200), 83, false, 200, false, 16],
  [passed(1000), 84, true, 0, true, 16],
  [pace(2), 84, true, 0, true, 2],
  [passed(60000), 84, true, 0, true, 2],
  [pace(16), 84, true, 0, true, 16],
  [RESUME, 84, false, 0, false, 16],
  [passed(31.25), 84, false, 500, false, 16],
  [pace(1), 84, false, 500, false, 1],
  [passed(499), 84, false, 999, false, 1],
  [passed(1), 85, false, 0, false, 1],
];

// The completion at 16x, on a game that knows everything: 1010 ms at 16x would make 16 game
// minutes with 160 ms carried over. [input, the map run's game minute after it, whether the game
// is paused after it, the real time carried over after it, whether the game holds a discovery, the
// pace after it, whether the map run has completed]. A streak of 479 completes in game minute 1,
// which drops the carry and the rest; the restart that follows goes on at the pace in force.
const COMPLETION_SCENARIO = [
  [pace(16), 0, false, 0, false, 16, false],
  [patchRun({ streak: 479 }), 0, false, 0, false, 16, false],
  [passed(1010), 1, false, 0, false, 16, true],
  [passed(1000), 1, false, 0, false, 16, true],
  [PAUSE, 1, true, 0, false, 16, true],
  [RESUME, 1, false, 0, false, 16, true],
  [passed(60000), 1, false, 0, false, 16, true],
  [["restart"], 0, false, 0, false, 16, false],
  [passed(62.5), 1, false, 0, false, 16, false],
];
// The same real time to a map run whose streak stands at 100: no completion, 16 game minutes.
const COMPLETION_CONTROL = [
  [pace(16), 0, false, 0, false, 16, false],
  [patchRun({ streak: 100 }), 0, false, 0, false, 16, false],
  [passed(1010), 16, false, 160, false, 16, false],
];

// The death in the game minute of the first chill (D-121, D-122), on the new game that knows only
// the start: 83 game minutes with 500 ms carried over, the body at health 0.3, and 1000 ms that
// reach game minute 84, where the chill takes 0.35 of the health and the character dies. [input,
// the map run's game minute after it, whether the game is paused after it, the real time carried
// over after it, whether the game holds a discovery, the pace after it, whether the map run has
// completed, whether the character is dead.] The discovery stays in the game state and the game
// is not paused; the map run moves no further.
const DEATH_SCENARIO = [
  [passed(83500), 83, false, 500, false, 1, false, false],
  [patchBody({ health: 0.3 }), 83, false, 500, false, 1, false, false],
  [passed(1000), 84, false, 0, true, 1, false, true],
  [passed(5000), 84, false, 0, true, 1, false, true],
  [passed(60000), 84, false, 0, true, 1, false, true],
];
// The same at 16x: 5200 ms make 83 game minutes with 200 ms carried over, and 1000 ms more would
// make 16 but end in game minute 84, which drops the carry and the rest.
const DEATH_PACE_SCENARIO = [
  [pace(16), 0, false, 0, false, 16, false, false],
  [passed(5200), 83, false, 200, false, 16, false, false],
  [patchBody({ health: 0.3 }), 83, false, 200, false, 16, false, false],
  [passed(1000), 84, false, 0, true, 16, false, true],
  [passed(1000), 84, false, 0, true, 16, false, true],
];
// The same inputs without the health patch: the first chill stops the map run, paused, alive.
const DEATH_CONTROL = [
  [passed(83500), 83, false, 500, false, 1, false, false],
  [passed(1000), 84, true, 0, true, 1, false, false],
  [passed(5000), 84, true, 0, true, 1, false, false],
];

/**
 * The record after each step of `steps`: the game minute of the map run (null with no map run),
 * the pause, the real time carried over, whether the game holds a discovery, the pace, and whether
 * the map run has completed and the character is dead.
 */
function drive(steps) {
  let state;
  const records = [];
  for (const [name, ...args] of steps) {
    if (name === "newGame") state = withEdgeSolved(newKnowingGame());
    else if (name === "newBareGame") state = withEdgeSolved(game.newGame());
    else if (name === "patchRun") {
      state = { ...state, run: { ...state.run, ...args[0] } };
    } else if (name === "patchBody") {
      state = {
        ...state,
        run: { ...state.run, body: { ...state.run.body, ...args[0] } },
      };
    } else state = game[name](state, ...structuredClone(args)).state;
    records.push({
      minute: state.run ? state.run.minute : null,
      paused: state.paused,
      carry: state.realMsCarry,
      discovery: state.discovery !== null,
      pace: state.pace,
      completed: state.run ? state.run.completion !== null : false,
      dead: state.run ? state.run.death !== null : false,
    });
  }
  return records;
}

function runAndCompare(table) {
  const records = drive([...START, ...table.map(([step]) => step)]);
  assert.equal(records.length, START.length + table.length);
  assert.equal(
    records[START.length - 1].minute,
    0,
    "the send started no map run at minute 0",
  );
  assert.equal(
    records[START.length - 1].paused,
    false,
    "the sent map run is paused",
  );
  table.forEach(([step, minute, paused], index) => {
    const record = records[START.length + index];
    const where = `input ${index}, ${JSON.stringify(step)}`;
    assert.equal(record.minute, minute, `game minute after ${where}`);
    if (paused !== null) {
      assert.equal(record.paused, paused, `paused after ${where}`);
    }
  });
}

function runAndCompareDiscovery(start, table) {
  const records = drive([...start, ...table.map(([step]) => step)]);
  assert.equal(records.length, start.length + table.length);
  table.forEach(([step, minute, paused, carry, discovery, ...after], index) => {
    const record = records[start.length + index];
    const where = `input ${index}, ${JSON.stringify(step)}`;
    if (after.length > 0) {
      assert.equal(record.pace, after[0], `pace after ${where}`);
    }
    if (after.length > 1) {
      assert.equal(record.completed, after[1], `completion after ${where}`);
    }
    if (after.length > 2) {
      assert.equal(record.dead, after[2], `death after ${where}`);
    }
    assert.equal(record.minute, minute, `game minute after ${where}`);
    assert.equal(record.paused, paused, `paused after ${where}`);
    assert.equal(record.carry, carry, `real time carried over after ${where}`);
    assert.equal(record.discovery, discovery, `discovery held after ${where}`);
  });
}

test("whole unpaused seconds move the run on", () => {
  // invariant: player-map-run-pace
  runAndCompare(SCENARIO);
});

test("control: the paused inputs would move an unpaused run", () => {
  // invariant: player-map-run-pace
  runAndCompare(CONTROL);
});

test("a game minute of discovery stops the run and drops the real time beyond it", () => {
  // invariant: player-map-run-pace
  runAndCompareDiscovery(BARE_START, DISCOVERY_SCENARIO);
});

test("control: a game that knows everything is not stopped", () => {
  // invariant: player-map-run-pace
  runAndCompareDiscovery(START, KNOWING_CONTROL);
});

test("a chosen pace scales the real time and stays until changed", () => {
  // invariant: player-map-run-pace
  runAndCompareDiscovery(START, PACE_SCENARIO);
});

test("control: the same real time at the pace one moves the run less", () => {
  // invariant: player-map-run-pace
  runAndCompareDiscovery(START, PACE_CONTROL);
});

test("a discovery inside one real second at 16x stops the run", () => {
  // invariant: player-map-run-pace
  runAndCompareDiscovery(BARE_START, DISCOVERY_PACE_SCENARIO);
});

test("a completion ends the run unpaused and drops the real time beyond it", () => {
  // invariant: player-map-run-pace
  runAndCompareDiscovery(START, COMPLETION_SCENARIO);
});

test("control: the same real time at a streak of 100 is not stopped", () => {
  // invariant: player-map-run-pace
  runAndCompareDiscovery(START, COMPLETION_CONTROL);
});

test("a death in the minute of a discovery ends the run unpaused and keeps the discovery", () => {
  // invariant: player-map-run-pace
  runAndCompareDiscovery(BARE_START, DEATH_SCENARIO);
});

test("a death in the minute of a discovery at 16x drops the real time beyond it", () => {
  // invariant: player-map-run-pace
  runAndCompareDiscovery(BARE_START, DEATH_PACE_SCENARIO);
});

test("control: the same inputs without the health patch stop the run paused", () => {
  // invariant: player-map-run-pace
  runAndCompareDiscovery(BARE_START, DEATH_CONTROL);
});
