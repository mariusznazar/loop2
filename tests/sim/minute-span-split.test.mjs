// Invariant minute-span-split: A map run advanced by a span of game minutes reaches the same game
// state, with the same events in the same order, at every game minute, however the span is split
// into calls of the simulation, up to and including the game minute in which the map run ends or
// something is discovered.
//
// The simulation is driven through its public functions of the built game: `setProgram`,
// `createCharacter`, `send`, `advanceMinutes` and `passRealTime` of `game.js`, each returning
// `{state, events}`. After every call the check records the JSON of the whole game state and the
// events that call gave. The new game of each sent character is one whose Understanding holds
// everything the built data modules list, as `newKnowingGame` of `understanding-fixture.mjs`
// gives it, so that the rules of the program stay what the check drives and no game minute
// discovers anything; the scenario DISCOVERS alone starts from `newGame()`, which knows only the
// condition „Zawsze”, the action „Eksploruj” and the archetype of the mage, with Skraj lasu solved
// so that Las can be sent to.
//
// Reading of the sentence:
// - a span of game minutes: the SPAN minutes after a send to the map Las (`forest`) of a
//   character created in a new game, of the archetype `elementalMage`, at the real time and with
//   the program of a scenario below;
// - calls of the simulation: the calls that pass game minutes, `advanceMinutes(state, n)` and
//   `passRealTime(state, ms)` (1000 ms of real time is one game minute);
// - the same game state at every game minute: one minute a call is the reference; for every other
//   split, after each call the state equals the reference's state at the game minute the call
//   reached, and the events of the call are, in order, the reference's events of the game minutes
//   from the one after the previous call's to that one. A split of real time into pieces that are
//   not whole seconds leaves real time not yet turned into a game minute in `realMsCarry`; that
//   carry belongs to the split, not to a game minute, so for such a split the state is compared
//   less `realMsCarry`; everything else is compared whole;
// - up to and including the game minute in which the map run ends: in the scenarios where the
//   character dies, the spans reach past the death minute; in the scenario COMPLETES, the span
//   reaches past the game minute of the completion; every call from there on must give the state
//   of that minute and no events;
// - up to and including the game minute of a discovery: in the scenario DISCOVERS, whose first
//   discovery is the first chill, a call whose span reaches past that game minute ends in it, and
//   the comparison covers the game minutes up to and including it; each split, called with spans
//   or real time that reach past it, must have ended a call in that game minute, with the
//   reference's state and events there (the game minute of the first chill is 84, D-121).
//
// Scenarios (the program ACCEPTANCE is the one of `tests/sim/acceptance.test.mjs`):
// - ALIVE: ACCEPTANCE sent at ALIVE_REAL_MS, 480 game minutes; it gathers, eats, builds, lights
//   and feeds a campfire and stays alive;
// - DIES_IDLE: the empty program sent at ALIVE_REAL_MS, 300 game minutes; it dies in minute 243;
// - DIES_BUSY: ACCEPTANCE sent at T, 400 game minutes; it gathers, eats and builds a campfire and
//   dies before minute 400;
// - COMPLETES: ACCEPTANCE sent at ALIVE_REAL_MS with the streak of its map run replaced by 460 in
//   the game state at game minute 0 (explicit state: the scenarios above reach 480 minutes
//   without a loss in none), 40 game minutes; no loss to cold or hunger happens before minute 84,
//   so the streak reaches 480, the solving condition of Las (D-133, D-136), in game minute 20,
//   where the map run completes;
// - DISCOVERS: the program of a new game (one empty group) sent at ALIVE_REAL_MS from
//   `newGame()`, a game that knows only the start, 100 game minutes; its first chill, in game
//   minute 84, is a discovery.
//
// Splits, written out below: one call for the whole span; calls of 2 minutes, 1 then 2 minutes, 3,
// 7 and 60 minutes; calls of growing sizes 1, 2, 3, 5, 8, ...; passRealTime in whole seconds of
// uneven sizes; passRealTime in pieces of 1500 ms.
//
// Controls, so the check can fail: the comparison flags made-up records with a changed field of
// the state, an event left out, two events swapped, an event added and a changed carry where the
// carry is compared; the splits together end a call at every game minute of each span; ALIVE ends
// a gathering, an eating, a crafting, a lighting and a feeding of a campfire and is alive at its
// last minute; DIES_IDLE dies in minute 243 and DIES_BUSY before its span ends, after a gathering,
// an eating and a crafting; in DISCOVERS the reference's state in game minute 84 is paused and
// holds a discovery, every split ends a call there, and one call of the whole span, which is 100
// minutes, reaches game minute 84 and no further; in COMPLETES the reference completes once, in
// game minute 20, unpaused, adds Las to the solved maps and stands from there on, every split
// ends a call at each game minute up to 20, and one call of the whole span, which is 40 minutes,
// reaches game minute 20 and no further.
//
// Does NOT cover: maps, archetypes, programs and seeds other than these; a program changed, a
// pause or a restart within the span; the browser view's clock.
import assert from "node:assert/strict";
import { test } from "node:test";
import { isDeepStrictEqual } from "node:util";
import * as game from "../../dist/browser/sim/game.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

// The map sent to, as the data files name it (D-18), and the character sent: the first one a new
// game creates, which takes the id 1.
const SENT = { mapId: "forest", characterId: 1 };

// Real times, in ms, given to `send`; the seed derives from them.
const ALIVE_REAL_MS = 1760000800000;
const T = 1760000000000;

function rule(condition, action) {
  return { condition, action };
}

function below(kind, value) {
  return { kind, value };
}

function itemBelow(item, value) {
  return { kind: "itemBelow", item, value };
}

const ALWAYS = { kind: "always" };
const AWAY = { kind: "awayFromCampfire" };

function gather(resource) {
  return { kind: "gather", resource };
}

function walkTo(resource) {
  return { kind: "walkTo", resource };
}

// The acceptance program: eats when hungry, keeps a campfire, keeps a berry and 8 sticks at hand.
const ACCEPTANCE = programFromRules(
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
  rule({ kind: "hereBelow", resource: "berry", value: 1 }, { kind: "explore" }),
  rule(itemBelow("berry", 1), { kind: "wander" }),
  rule(itemBelow("stick", 8), gather("stick")),
  rule(itemBelow("stick", 8), walkTo("stick")),
  rule(below("temperatureBelow", 36), { kind: "lightItem", item: "stick" }),
  rule(ALWAYS, { kind: "explore" }),
  rule(AWAY, { kind: "walkToCampfire" }),
  rule(ALWAYS, gather("stick")),
  rule(ALWAYS, gather("berry")),
  rule(ALWAYS, { kind: "wander" }),
);
const EMPTY = programFromRules();

// name: [program, real time of the send, span in game minutes]
const SCENARIOS = {
  ALIVE: [ACCEPTANCE, ALIVE_REAL_MS, 480],
  DIES_IDLE: [EMPTY, ALIVE_REAL_MS, 300],
  DIES_BUSY: [ACCEPTANCE, T, 400],
};
const IDLE_DEATH_MINUTE = 243;
// The scenario of a new game that knows only the start: the real time of the send, the span in
// game minutes, the game minute of its first discovery, the first chill.
const DISCOVERS = {
  name: "DISCOVERS",
  realMs: ALIVE_REAL_MS,
  span: 100,
  discoveryMinute: 84,
};
// The scenario whose map run completes: the program, the real time of the send, the span in game
// minutes, the fields of the map run replaced at game minute 0, the game minute of the completion.
// A streak of 460 plus one for each of the minutes 1 to 20 is 480, the solving condition of Las
// (D-133, D-136).
const COMPLETES = {
  name: "COMPLETES",
  program: ACCEPTANCE,
  realMs: ALIVE_REAL_MS,
  span: 40,
  patch: { streak: 460 },
  completionMinute: 20,
};

const REFERENCE = "one minute a call";

/** The sizes, repeated in order, until they add up to `total`; the last one cut to fit. */
function cut(sizes, total) {
  const found = [];
  let reached = 0;
  while (reached < total) {
    for (const size of sizes) {
      if (reached >= total) break;
      const piece = Math.min(size, total - reached);
      found.push(piece);
      reached += piece;
    }
  }
  return found;
}

function minutesCalls(sizes, total) {
  return cut(sizes, total).map((size) => ["advanceMinutes", size]);
}

/** passRealTime calls of the pieces, repeated, whose real time adds up to `total` minutes. */
function realTimeCalls(piecesMs, total) {
  const calls = [];
  let reached = 0;
  while (reached < total * 1000) {
    for (const piece of piecesMs) {
      if (reached >= total * 1000) break;
      const cutPiece = Math.min(piece, total * 1000 - reached);
      calls.push(["passRealTime", cutPiece]);
      reached += cutPiece;
    }
  }
  return calls;
}

const GROWING = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233];

// name: [calls for a span of `total` minutes, whether the carry of real time is compared]
const SPLITS = {
  [REFERENCE]: [(total) => minutesCalls([1], total), true],
  "one call": [(total) => minutesCalls([total], total), true],
  "two minutes a call": [(total) => minutesCalls([2], total), true],
  "one, then two minutes a call": [
    (total) => [["advanceMinutes", 1], ...minutesCalls([2], total - 1)],
    true,
  ],
  "three minutes a call": [(total) => minutesCalls([3], total), true],
  "seven minutes a call": [(total) => minutesCalls([7], total), true],
  "sixty minutes a call": [(total) => minutesCalls([60], total), true],
  "growing calls": [(total) => minutesCalls(GROWING, total), true],
  "real time in whole seconds": [
    (total) => realTimeCalls([3000, 1000, 11000, 4000], total),
    true,
  ],
  "real time in pieces of 1500 ms": [
    (total) => realTimeCalls([1500], total),
    false,
  ],
};
const OTHER_SPLITS = Object.entries(SPLITS).filter(
  ([name]) => name !== REFERENCE,
);

function plain(value) {
  return JSON.parse(JSON.stringify(value));
}

/**
 * The records of one run: the state after the send (and the patch of the map run, where there is
 * one) first, then one record, the state and the events of the call, after each call.
 */
function runRecords({ program, bare, realMs, calls, patch }) {
  let state = bare
    ? withEdgeSolved(game.newGame())
    : withEdgeSolved(newKnowingGame());
  if (program) state = game.setProgram(state, structuredClone(program)).state;
  state = game.createCharacter(state, "Ala").state;
  state = game.send(state, SENT, realMs).state;
  if (patch) state = { ...state, run: { ...state.run, ...patch } };
  const records = [{ state: plain(state), events: [] }];
  for (const [name, argument] of calls) {
    const result = game[name](state, argument);
    state = result.state;
    records.push({ state: plain(state), events: plain(result.events) });
  }
  return records;
}

function runKey(scenario, split) {
  return `${scenario} / ${split}`;
}

/** {run key: records} of every scenario under every split. */
function drive() {
  const runs = {};
  for (const [scenario, [program, realMs, span]] of Object.entries(SCENARIOS)) {
    for (const [split, [make]] of Object.entries(SPLITS)) {
      runs[runKey(scenario, split)] = runRecords({
        program,
        realMs,
        calls: make(span),
      });
    }
  }
  for (const [split, [make]] of Object.entries(SPLITS)) {
    runs[runKey(DISCOVERS.name, split)] = runRecords({
      bare: true,
      realMs: DISCOVERS.realMs,
      calls: make(DISCOVERS.span),
    });
  }
  for (const [split, [make]] of Object.entries(SPLITS)) {
    runs[runKey(COMPLETES.name, split)] = runRecords({
      program: COMPLETES.program,
      realMs: COMPLETES.realMs,
      calls: make(COMPLETES.span),
      patch: COMPLETES.patch,
    });
  }
  return runs;
}

let driven;

function records() {
  driven ??= drive();
  return driven;
}

function minuteOf(record) {
  return record.state.run.minute;
}

/**
 * [{game minute: the reference's state when it first reached it}, {game minute: the events of the
 * call that reached it}], from the records of one minute a call.
 */
function byMinute(reference) {
  const states = new Map();
  const events = new Map();
  for (const record of reference) {
    const reached = minuteOf(record);
    if (!states.has(reached)) {
      states.set(reached, record.state);
      events.set(reached, record.events);
    }
  }
  return [states, events];
}

function lessCarry(state) {
  const rest = { ...state };
  delete rest.realMsCarry;
  return rest;
}

/** What breaks the sentence in one split's records against the reference's: a list. */
function findings(reference, split, compareCarry) {
  const found = [];
  const [states, events] = byMinute(reference);
  let previous = minuteOf(split[0]);
  if (!isDeepStrictEqual(split[0].state, states.get(previous))) {
    found.push("the sent states differ");
  }
  for (let index = 1; index < split.length; index += 1) {
    const record = split[index];
    const reached = minuteOf(record);
    if (!states.has(reached)) {
      found.push(
        `call ${index} reached game minute ${reached}, which one minute a call never reached`,
      );
      break;
    }
    let expectedState = states.get(reached);
    let { state } = record;
    if (!compareCarry) {
      expectedState = lessCarry(expectedState);
      state = lessCarry(state);
    }
    if (!isDeepStrictEqual(state, expectedState)) {
      found.push(
        `call ${index}: the state at game minute ${reached} differs:\n` +
          `split:     ${JSON.stringify(state).slice(0, 1500)}\n` +
          `reference: ${JSON.stringify(expectedState).slice(0, 1500)}`,
      );
    }
    const expectedEvents = [];
    for (let minute = previous + 1; minute <= reached; minute += 1) {
      expectedEvents.push(...events.get(minute));
    }
    if (!isDeepStrictEqual(record.events, expectedEvents)) {
      found.push(
        `call ${index}: the events of game minutes ${previous + 1} to ${reached} differ:\n` +
          `split:     ${JSON.stringify(record.events).slice(0, 1500)}\n` +
          `reference: ${JSON.stringify(expectedEvents).slice(0, 1500)}`,
      );
    }
    previous = reached;
  }
  return found;
}

/**
 * The records up to and including the first one that reaches the game minute of the first
 * discovery or goes past it.
 */
function upToDiscovery(runRecordsOfScenario) {
  const index = runRecordsOfScenario.findIndex(
    (record) => minuteOf(record) >= DISCOVERS.discoveryMinute,
  );
  return index === -1
    ? runRecordsOfScenario
    : runRecordsOfScenario.slice(0, index + 1);
}

function finishedKinds(runRecordsOfScenario) {
  const kinds = new Set();
  for (const record of runRecordsOfScenario) {
    for (const event of record.events) {
      if (event.kind === "activityFinished" && event.activity.kind === "rule") {
        kinds.add(event.activity.action.kind);
      }
    }
  }
  return kinds;
}

function deaths(runRecordsOfScenario) {
  return runRecordsOfScenario.flatMap((record) =>
    record.events.filter((event) => event.kind === "characterDied"),
  );
}

/** The game minutes 1 to `last` at which no split other than the reference ended a call. */
function minutesNoSplitEnded(scenario, last) {
  const ended = new Set();
  for (const [split] of OTHER_SPLITS) {
    for (const record of records()[runKey(scenario, split)].slice(1)) {
      ended.add(minuteOf(record));
    }
  }
  const missing = [];
  for (let minute = 1; minute <= last; minute += 1) {
    if (!ended.has(minute)) missing.push(minute);
  }
  return missing;
}

test("every split reaches the same state and events at every minute", () => {
  // invariant: minute-span-split
  const result = records();
  for (const scenario of Object.keys(SCENARIOS)) {
    const reference = result[runKey(scenario, REFERENCE)];
    for (const [split, [, carry]] of OTHER_SPLITS) {
      assert.deepEqual(
        findings(reference, result[runKey(scenario, split)], carry),
        [],
        `${scenario} / ${split}`,
      );
    }
  }
});

test("every split reaches the same state and events through a completion", () => {
  // invariant: minute-span-split
  const result = records();
  const reference = result[runKey(COMPLETES.name, REFERENCE)];
  for (const [split, [, carry]] of OTHER_SPLITS) {
    assert.deepEqual(
      findings(reference, result[runKey(COMPLETES.name, split)], carry),
      [],
      split,
    );
  }
});

test("control: the completion scenario completes once and the map run then stands", () => {
  // invariant: minute-span-split
  const result = records();
  const reference = result[runKey(COMPLETES.name, REFERENCE)];
  const completions = [];
  reference.forEach((record, index) => {
    for (const event of record.events) {
      if (event.kind === "mapRunCompleted") completions.push([index, event]);
    }
  });
  assert.deepEqual(
    completions.map(([, event]) => event.minute),
    [COMPLETES.completionMinute],
  );
  const atCompletion = reference[completions[0][0]];
  assert.equal(minuteOf(atCompletion), COMPLETES.completionMinute);
  assert.deepEqual(atCompletion.state.run.completion, {
    minute: COMPLETES.completionMinute,
  });
  assert.deepEqual(atCompletion.state.solvedMaps, ["forestEdge", SENT.mapId]);
  assert.equal(atCompletion.state.paused, false);
  assert.equal(atCompletion.events.at(-1).kind, "mapRunCompleted");
  assert.ok(
    COMPLETES.completionMinute < COMPLETES.span,
    "the span does not reach past the completion",
  );
  for (const later of reference.slice(completions[0][0] + 1)) {
    assert.deepEqual(later.events, []);
    assert.deepEqual(later.state, atCompletion.state);
  }
  const whole = result[runKey(COMPLETES.name, "one call")];
  assert.equal(
    minuteOf(whole.at(-1)),
    COMPLETES.completionMinute,
    "one call of the whole span went past the game minute of the completion",
  );
  assert.deepEqual(
    minutesNoSplitEnded(COMPLETES.name, COMPLETES.completionMinute),
    [],
    "no split other than one minute a call ends a call at these game minutes",
  );
});

test("a dead character stays dead and gives no events", () => {
  // invariant: minute-span-split
  const result = records();
  for (const scenario of ["DIES_IDLE", "DIES_BUSY"]) {
    for (const split of Object.keys(SPLITS)) {
      const where = `${scenario} / ${split}`;
      const runRecordsOfSplit = result[runKey(scenario, split)];
      const died = [];
      runRecordsOfSplit.forEach((record, index) => {
        if (record.events.some((event) => event.kind === "characterDied")) {
          died.push(index);
        }
      });
      assert.equal(
        died.length,
        1,
        `${where}: the character does not die exactly once`,
      );
      const atDeath = runRecordsOfSplit[died[0]];
      const deathMinute = minuteOf(atDeath);
      assert.equal(atDeath.state.run.death.minute, deathMinute, where);
      for (const later of runRecordsOfSplit.slice(died[0] + 1)) {
        assert.deepEqual(later.events, [], where);
        assert.equal(minuteOf(later), deathMinute, where);
        assert.deepEqual(later.state.run, atDeath.state.run, where);
      }
    }
  }
});

test("control: the scenarios are what they are meant to be", () => {
  // invariant: minute-span-split
  const result = records();
  const alive = result[runKey("ALIVE", REFERENCE)];
  assert.equal(minuteOf(alive.at(-1)), SCENARIOS.ALIVE[2]);
  assert.equal(alive.at(-1).state.run.death, null);
  const aliveKinds = finishedKinds(alive);
  for (const kind of [
    "gather",
    "eat",
    "craftCampfire",
    "lightCampfire",
    "feedCampfire",
  ]) {
    assert.ok(aliveKinds.has(kind), `ALIVE finished no ${kind}`);
  }
  const idle = result[runKey("DIES_IDLE", REFERENCE)];
  assert.deepEqual(
    deaths(idle).map((death) => death.minute),
    [IDLE_DEATH_MINUTE],
  );
  const busy = result[runKey("DIES_BUSY", REFERENCE)];
  assert.equal(
    deaths(busy).length,
    1,
    "DIES_BUSY does not die within its span",
  );
  assert.ok(deaths(busy)[0].minute < SCENARIOS.DIES_BUSY[2] - 10);
  const busyKinds = finishedKinds(busy);
  for (const kind of ["gather", "eat", "craftCampfire"]) {
    assert.ok(busyKinds.has(kind), `DIES_BUSY finished no ${kind}`);
  }
});

test("control: the splits end a call at every minute", () => {
  // invariant: minute-span-split
  const result = records();
  for (const [scenario, [, , span]] of Object.entries(SCENARIOS)) {
    const last = minuteOf(result[runKey(scenario, REFERENCE)].at(-1));
    assert.deepEqual(
      minutesNoSplitEnded(scenario, last),
      [],
      `${scenario}: no split other than one minute a call ends a call at these game minutes`,
    );
    assert.ok(last > 200, `${scenario} passes too few game minutes`);
    if (scenario === "ALIVE") assert.equal(last, span);
  }
});

test("every split ends a call in the minute of the discovery with the reference state", () => {
  // invariant: minute-span-split
  const result = records();
  const reference = upToDiscovery(result[runKey(DISCOVERS.name, REFERENCE)]);
  for (const [split, [, carry]] of OTHER_SPLITS) {
    const covered = upToDiscovery(result[runKey(DISCOVERS.name, split)]);
    assert.equal(
      minuteOf(covered.at(-1)),
      DISCOVERS.discoveryMinute,
      `${split}: no call ended in the game minute of the discovery`,
    );
    assert.deepEqual(findings(reference, covered, carry), [], split);
  }
});

test("control: the discovery scenario stops at a discovery", () => {
  // invariant: minute-span-split
  const result = records();
  const reference = upToDiscovery(result[runKey(DISCOVERS.name, REFERENCE)]);
  assert.equal(minuteOf(reference.at(-1)), DISCOVERS.discoveryMinute);
  const stopped = reference.at(-1).state;
  assert.equal(
    stopped.paused,
    true,
    "the game minute of the discovery leaves no pause",
  );
  assert.notEqual(stopped.discovery, null, "the stop holds no discovery");
  assert.deepEqual(
    reference
      .at(-1)
      .events.filter((event) => event.kind === "discovered")
      .map((event) => event.kind),
    ["discovered"],
  );
  const whole = result[runKey(DISCOVERS.name, "one call")];
  assert.equal(whole.length, 2);
  assert.equal(
    minuteOf(whole.at(-1)),
    DISCOVERS.discoveryMinute,
    "one call of the whole span went past the game minute of the discovery",
  );
  assert.ok(DISCOVERS.discoveryMinute < DISCOVERS.span);
});

test("control: the comparison flags breaks", () => {
  // invariant: minute-span-split
  const result = records();
  const reference = result[runKey("ALIVE", REFERENCE)];
  const split = result[runKey("ALIVE", "seven minutes a call")];
  assert.deepEqual(findings(reference, split, true), []);
  const busy = split.findIndex(
    (record, index) => record.events.length >= 2 && index > 1,
  );
  assert.notEqual(busy, -1, "no call of the split holds two events");

  const changed = structuredClone(split);
  changed[busy].state.run.body.health += 0.05;
  assert.notEqual(
    findings(reference, changed, true).length,
    0,
    "a changed state goes unseen",
  );
  const leftOut = structuredClone(split);
  leftOut[busy].events.shift();
  assert.notEqual(
    findings(reference, leftOut, true).length,
    0,
    "an event left out goes unseen",
  );
  const swapped = structuredClone(split);
  const [first, second] = swapped[busy].events;
  swapped[busy].events.splice(0, 2, second, first);
  assert.notEqual(
    findings(reference, swapped, true).length,
    0,
    "two swapped events go unseen",
  );
  const added = structuredClone(split);
  added[busy].events.push(added[busy].events[0]);
  assert.notEqual(
    findings(reference, added, true).length,
    0,
    "an event added goes unseen",
  );
  const carried = structuredClone(split);
  carried[busy].state.realMsCarry = 500;
  assert.notEqual(
    findings(reference, carried, true).length,
    0,
    "a changed carry goes unseen",
  );
  assert.deepEqual(
    findings(reference, carried, false),
    [],
    "the carry is compared where it is meant to be left out",
  );
});
