// Invariant map-run-repeatability: two simulations of one program from one starting game state with
// one seed give the same map run, game minute by game minute, when they receive the same real-time
// inputs.
//
// The simulation is driven through its public functions in `dist/browser/sim/game.js`:
// `createCharacter`, `setProgram`, `send`, `passRealTime`, `setPaused` and `restart`, each returning
// `{state, events}`. After every input the JSON of the whole game state and the events that input
// gave are recorded. The new game starts with an Understanding that holds everything the data
// lists and its first map solved, so that the rules of the program stay what the check drives.
//
// Reading of the sentence:
// - one program, one starting game state, one seed: a new game given the program P1 below and sent
//   to the map with the real time T below, so that both simulations take the seed the send derives
//   from the same game state and the same T;
// - the same real-time inputs: one fixed list of inputs written out below — 1000 ms passes of real
//   time covering more than 230 game minutes and fewer than 240, a pause with real time passed
//   while paused and a resume, four 250 ms passes, and a change of the program to P2 in the
//   middle;
// - the same map run game minute by game minute: the recorded state and events after each input
//   are equal, input by input, which with 1000 ms inputs is minute by minute.
//
// Covers:
// - two simulations, each from a new game, in two separate Node processes: this test's and a second
//   one started with its program on the command line, not written to a file, so that a hidden use
//   of state that is the same within one process and differs between processes, such as
//   process-wide randomness or the clock, shows as a difference;
// - a replay inside one run: after the scenario the program P1 is set again and the map run is
//   restarted (a restart keeps the run's seed and starts at minute 0 with the program in force),
//   then the same inputs are fed, the change to P2 included; the replay's map run and events must
//   equal the first run's from minute 0;
// - controls, so the check can fail: a send with another real time T_OTHER gives a different
//   layout of tiles; the scenario reveals more than one tile, moves the character to more than one
//   tile and reaches game minute 230, so the compared runs are not trivial.
//
// Does NOT cover: inputs other than the scenario's; maps, archetypes and programs other than those
// below; the view's clock; a seed reached otherwise than by these sends.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { isDeepStrictEqual } from "node:util";
import * as game from "../../dist/browser/sim/game.js";
import { programWithRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

// The map sent to, as the data files name it, and the character sent: the first one a new game
// creates, which takes the id 1.
const SENT = { mapId: "forest", characterId: 1 };
const CREATE = ["createCharacter", "Ala"];

// Real time, in ms, given to `send`; the seed derives from it and the game state.
const T = 1760000000000;
const T_OTHER = 1760000123456;

function rule(condition, action) {
  return { condition, action };
}

const ALWAYS = { kind: "always" };
const AWAY = { kind: "awayFromCampfire" };

function hereBelow(resource, value) {
  return { kind: "hereBelow", resource, value };
}

function below(kind, value) {
  return { kind, value };
}

function itemBelow(item, value) {
  return { kind: "itemBelow", item, value };
}

const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };

function walkTo(resource) {
  return { kind: "walkTo", resource };
}

function gather(resource) {
  return { kind: "gather", resource };
}

// The starting program: every condition kind and every action kind (the acceptance program of
// tests/sim/acceptance.test.mjs).
const P1 = programWithRules([
  rule(below("satietyBelow", 35), { kind: "eat", item: "berry" }),
  rule(below("temperatureBelow", 36), { kind: "lightCampfire" }),
  rule(below("temperatureBelow", 36.5), {
    kind: "feedCampfire",
    item: "stick",
  }),
  rule(below("temperatureBelow", 35.2), { kind: "walkToCampfire" }),
  rule(below("campfireLeftBelow", 1), { kind: "craftCampfire" }),
  rule(itemBelow("berry", 1), gather("berry")),
  rule(itemBelow("berry", 1), walkTo("berry")),
  rule(hereBelow("berry", 1), EXPLORE),
  rule(itemBelow("berry", 1), WANDER),
  rule(itemBelow("stick", 8), gather("stick")),
  rule(itemBelow("stick", 8), walkTo("stick")),
  rule(below("temperatureBelow", 36), { kind: "lightItem", item: "stick" }),
  rule(ALWAYS, EXPLORE),
  rule(AWAY, { kind: "walkToCampfire" }),
  rule(ALWAYS, gather("stick")),
  rule(ALWAYS, gather("berry")),
  rule(ALWAYS, WANDER),
]);
// The program set in the middle of the scenario.
const P2 = programWithRules([
  rule(below("satietyBelow", 50), { kind: "eat", item: "berry" }),
  rule(itemBelow("stick", 3), gather("stick")),
  rule(hereBelow("fiber", 2), walkTo("stick")),
  rule(ALWAYS, WANDER),
  rule(ALWAYS, EXPLORE),
]);

const SECOND = ["passRealTime", 1000];
const SCENARIO_INPUTS = [
  ...Array(80).fill(SECOND),
  ["setProgram", P2],
  ...Array(40).fill(SECOND),
  ["setPaused", true],
  ...Array(5).fill(SECOND),
  ["setPaused", false],
  ...Array(4).fill(["passRealTime", 250]),
  ...Array(115).fill(SECOND),
];
const START = [["newGame"], CREATE, ["setProgram", P1], ["send", SENT, T]];
const REPLAY_START = [["setProgram", P1], ["restart"]];
const STEPS = [
  ...START,
  ...SCENARIO_INPUTS,
  ...REPLAY_START,
  ...SCENARIO_INPUTS,
];

const SEND_INDEX = START.length - 1;
const FIRST_INPUT = START.length;
const RESTART_INDEX =
  FIRST_INPUT + SCENARIO_INPUTS.length + REPLAY_START.length - 1;
const REPLAY_FIRST_INPUT = RESTART_INDEX + 1;

const MINIMUM_MINUTES = 230;

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

/**
 * Drives the public functions of the built game through a list of steps and records, after each
 * step, the JSON of the whole state and the events the step gave.
 */
function drive(steps) {
  let state;
  const records = [];
  for (const [name, ...args] of steps) {
    if (name === "newGame") {
      state = withEdgeSolved(newKnowingGame());
      records.push({ step: name, state: clone(state), events: [] });
      continue;
    }
    const result = game[name](state, ...args);
    state = result.state;
    records.push({
      step: name,
      state: clone(state),
      events: clone(result.events),
    });
  }
  return records;
}

const GAME_URL = new URL("../../dist/browser/sim/game.js", import.meta.url)
  .href;
const UNDERSTANDING_URL = new URL(
  "./understanding-fixture.mjs",
  import.meta.url,
).href;
// The second process runs the scenario once; past this it has hung, and the test fails instead of
// waiting for the whole run's limit.
const SECOND_PROCESS_LIMIT_MS = 120_000;

/**
 * The records of `drive(steps)`, made in a second Node process from the same `drive`, given with the
 * steps on its command line and its standard input.
 */
function driveInSecondProcess(steps) {
  const program = [
    `import * as game from ${JSON.stringify(GAME_URL)};`,
    `import { newKnowingGame, withEdgeSolved } from ${JSON.stringify(UNDERSTANDING_URL)};`,
    clone.toString(),
    drive.toString(),
    "process.stdin.setEncoding('utf8');",
    "let input = '';",
    "for await (const chunk of process.stdin) input += chunk;",
    "process.stdout.write(JSON.stringify(drive(JSON.parse(input))));",
  ].join("\n");
  const child = spawnSync(
    process.execPath,
    ["--input-type=module", "-e", program],
    {
      input: JSON.stringify(steps),
      encoding: "utf8",
      maxBuffer: 1024 ** 3,
      timeout: SECOND_PROCESS_LIMIT_MS,
    },
  );
  assert.equal(
    child.error,
    undefined,
    `the second process did not end: ${child.error}`,
  );
  assert.equal(child.status, 0, `the second process failed:\n${child.stderr}`);
  return JSON.parse(child.stdout);
}

const recorded = new Map();

/** The records of one named run of steps, run once per test run. */
function records(name, steps) {
  if (!recorded.has(name)) recorded.set(name, drive(steps));
  return recorded.get(name);
}

function minute(record) {
  return record.state.run?.minute ?? null;
}

test("two simulations of one program from one new game, in two processes, give the same run minute by minute", () => {
  // invariant: map-run-repeatability
  const first = records("first", STEPS);
  const second = driveInSecondProcess(STEPS);
  assert.equal(first.length, STEPS.length);
  assert.equal(second.length, STEPS.length);
  assert.notEqual(
    minute(first[SEND_INDEX]),
    null,
    "the send started no map run",
  );
  for (let index = 0; index < first.length; index += 1) {
    if (!isDeepStrictEqual(first[index], second[index])) {
      assert.fail(
        `the two simulations differ at step ${index} (${STEPS[index][0]}), game minute ${minute(first[index])} against ${minute(second[index])}:\nfirst:  ${JSON.stringify(first[index]).slice(0, 2000)}\nsecond: ${JSON.stringify(second[index]).slice(0, 2000)}`,
      );
    }
  }
});

test("a restart under the same program replays the map run and its events from minute 0", () => {
  // invariant: map-run-repeatability
  const run = records("first", STEPS);
  const sent = run[SEND_INDEX];
  const restarted = run[RESTART_INDEX];
  assert.deepEqual(
    restarted.state.run,
    sent.state.run,
    "the restarted map run at minute 0 is not the sent map run at minute 0",
  );
  const tail =
    sent.events.length > 0 ? restarted.events.slice(-sent.events.length) : [];
  assert.deepEqual(
    tail,
    sent.events,
    "the restart does not end with the events the send gave",
  );
  for (let offset = 0; offset < SCENARIO_INPUTS.length; offset += 1) {
    const a = run[FIRST_INPUT + offset];
    const b = run[REPLAY_FIRST_INPUT + offset];
    if (
      !isDeepStrictEqual(a.state.run, b.state.run) ||
      !isDeepStrictEqual(a.events, b.events)
    ) {
      assert.fail(
        `the replay differs at input ${offset} (${SCENARIO_INPUTS[offset][0]}), game minute ${minute(a)} against ${minute(b)}:\nfirst:  ${JSON.stringify(a).slice(0, 2000)}\nreplay: ${JSON.stringify(b).slice(0, 2000)}`,
      );
    }
  }
});

test("the compared runs can differ: another real time gives another layout and the scenario is not trivial", () => {
  // invariant: map-run-repeatability
  const run = records("first", STEPS);
  const other = records("other-seed", [
    ["newGame"],
    CREATE,
    ["setProgram", P1],
    ["send", SENT, T_OTHER],
  ]);
  assert.notDeepEqual(
    other.at(-1).state.run.tiles,
    run[SEND_INDEX].state.run.tiles,
    `a send with real time ${T_OTHER} gives the same layout as one with ${T}, so a difference of seeds would not show`,
  );
  const scenario = run.slice(FIRST_INPUT, RESTART_INDEX - 1);
  const last = scenario.at(-1).state.run;
  assert.ok(
    last.minute >= MINIMUM_MINUTES,
    "the scenario does not cover the minutes it is meant to",
  );
  const revealed = last.tiles.filter((tile) => tile.revealed);
  assert.ok(revealed.length > 1, "the scenario reveals at most one tile");
  const positions = new Set(
    [run[SEND_INDEX], ...scenario].map((record) =>
      JSON.stringify(record.state.run.character.at),
    ),
  );
  assert.ok(positions.size > 1, "the scenario never moves the character");
});
