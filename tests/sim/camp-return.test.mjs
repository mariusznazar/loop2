// What a character takes to a map from the camp and brings back to it: the satiety and the nature
// energy of a completed map run, the action it breaks off, and the full body a map run starts with.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  end,
  restart,
  send,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import {
  catchUp,
  passLoops,
  startLoop,
  stopLoop,
} from "../../dist/browser/sim/loop.js";
import { resetByScope } from "../../dist/browser/sim/reset-scope.js";
import { programFromRules, programWithRules } from "./program-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const MIN = 60_000;
const S = 1_760_000_800_000;
const FAR = S + 100_000 * MIN;
const FEED = { kind: "feedCampfire", item: "stick" };

/** What a character leaves the camp with: below 60 satiety, so no nature energy comes back. */
const LEFT = { satiety: 55, natureEnergy: 10 };
/** What a map run is set to hold before its last minute, and what it holds after it. */
const ON_MAP = { satiety: 50, natureEnergy: 40 };
const COMPLETED = { satiety: 49.4, natureEnergy: 40 };

/**
 * A mage who completed Las, at the camp by a program that feeds the campfire, four minutes short of
 * one feeding, with sticks for it and a fire that outlasts the test; no use of the resurrection is
 * left.
 */
function atCamp(entry = LEFT) {
  let state = setProgram(newKnowingGame(), programFromRules()).state;
  state = createCharacter(state, "Ala", "elementalMage").state;
  state = completedByAll({ ...state, solvedMaps: ["forestEdge", "forest"] });
  const [mage] = state.team.characters;
  const skills = Object.fromEntries(
    Object.entries(mage.skills).map(([id, skill]) => [
      id,
      { ...skill, practice: 1 },
    ]),
  );
  return withSaveTime(
    {
      ...state,
      programs: [
        ...state.programs,
        {
          id: 20,
          name: "Obóz",
          kind: "camp",
          program: programWithRules([
            { condition: { kind: "always" }, action: FEED },
          ]),
          contentRevision: 1,
        },
      ],
      nextProgramId: 21,
      campPrograms: { 1: 20 },
      camp: {
        campfireMinutes: 9999,
        leaveAtLeast: {},
        characters: {
          1: {
            ...entry,
            seed: 1,
            pieceRandom: 11,
            flintRandom: 13,
            dish: null,
            current: { action: FEED, minutes: 5, minutesLeft: 4 },
            stop: null,
          },
        },
        report: [],
      },
      team: {
        ...state.team,
        characters: [{ ...mage, skills }],
        chest: { pieces: { stick: 9 } },
        resurrectionUsesSpent: 3,
        resurrectionNextReturnAtMs: FAR,
      },
    },
    S,
  );
}

/** A map run of Las that completes it in its next game minute. */
const completing = (run) => ({
  ...run,
  body: { temperature: 37, satiety: ON_MAP.satiety, health: 100 },
  natureEnergy: ON_MAP.natureEnergy,
  streak: 479,
  current: {
    activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
    startMinute: 0,
    endMinute: 1,
    stepTo: null,
  },
});

/** A map run that dies of cold in its next game minute. */
const dying = (run) => ({
  ...completing(run),
  streak: 0,
  body: { temperature: 30, satiety: ON_MAP.satiety, health: 0.1 },
});

const sent = (state) =>
  send(state, { mapId: "forest", characterId: 1 }, S).state;

/** The manual map run after one more minute of the run `change` makes of it. */
const played = (state, change) =>
  advanceMinutes({ ...state, run: change(state.run) }, 1).state;

const looping = (state) =>
  startLoop(state, { mapId: "forest", characterId: 1 }, S).state;

const loopRun = (state, change) => ({
  ...state,
  loops: {
    1: { ...state.loops[1], run: change(state.loops[1].run) },
  },
});

const body = ({ camp }) => ({
  satiety: camp.characters[1].satiety,
  natureEnergy: camp.characters[1].natureEnergy,
});

/** The ways the game passes `minutes` minutes of an earning loop from the save time, by name. */
const passing = [
  [
    "the open game",
    (state, minutes) => passLoops(state, S, S + minutes * MIN).state,
  ],
  ["the catch-up", (state, minutes) => catchUp(state, S + minutes * MIN).state],
];

// Catches a character that keeps an action, or loses its chest or its body, as it leaves the camp.
test("a character sent to a map or into an earning loop leaves with its action broken off and nothing else changed", () => {
  const state = atCamp();
  const entry = state.camp.characters[1];
  for (const [way, after] of [
    ["sent", sent(state)],
    ["earning loop", looping(state)],
  ]) {
    assert.deepEqual(
      after.camp.characters[1],
      { ...entry, current: null, stop: null },
      way,
    );
    assert.deepEqual(after.team.chest, { pieces: { stick: 9 } }, way);
  }
});

// Catches a map run that starts with what the camp says of the character.
test("every map run starts with a full body and full nature energy, whatever the camp says", () => {
  // decision: D-1005 "A character enters every map run with full satiety, body temperature and health, whatever its state at the camp was."
  const state = atCamp({ satiety: 10, natureEnergy: 0 });
  const full = { temperature: 37, satiety: 100, health: 100 };
  const manual = sent(state).run;
  assert.deepEqual(manual.body, full);
  assert.equal(manual.natureEnergy, 100);
  const again = restart(played(sent(state), completing)).state.run;
  assert.deepEqual(again.body, full);
  assert.equal(again.natureEnergy, 100);
  const loop = looping(state);
  const next = passLoops(loopRun(loop, completing), S, S + MIN).state;
  assert.equal(next.loops[1].runNumber, 2, "precondition: the next map run");
  for (const { run } of [loop.loops[1], next.loops[1]]) {
    assert.deepEqual(run.body, full);
    assert.equal(run.natureEnergy, 100);
  }
});

// Catches values taken from a run that did not complete, or none from one that did.
test("„Zakończ” gives the camp the satiety and nature energy of a completed map run alone", () => {
  // decision: D-1010 "A character comes back from a manual map run that is closed as completed, by „Zakończ”, a reset (D-402) or a carried game (D-206) of a saved game state that holds a camp, with the satiety and nature energy at the end of that run, and from an earning loop with those at the end of its last completed map run."
  // decision: D-1010 "Where it has no such end, as after a death or „Zakończ” before the end of a map run, it comes back with those it left the camp with."
  const left = sent(atCamp());
  const completed = played(left, completing);
  assert.ok(completed.run.completion, "precondition: completed");
  assert.deepEqual(body(end(completed).state), COMPLETED);

  const dead = played(left, dying);
  assert.ok(dead.run.death, "precondition: dead");
  const going = advanceMinutes(left, 5).state;
  const restarted = restart(completed).state;
  for (const [name, state] of [
    ["after a death", dead],
    ["before an end", going],
    ["restarted after a completion", restarted],
  ])
    assert.deepEqual(body(end(state).state), LEFT, name);

  assert.deepEqual(body(restarted), LEFT, "„Restart” writes nothing");
  assert.deepEqual(
    body(end(played(restarted, completing)).state),
    COMPLETED,
    "completed after „Restart”",
  );
});

// Catches a stop that writes the run going on, and one that forgets the completed runs before it.
test("an earning loop stopped by the player leaves the camp the values of its last completed run, or those it left with", () => {
  // decision: D-1010 "A character comes back from a manual map run that is closed as completed, by „Zakończ”, a reset (D-402) or a carried game (D-206) of a saved game state that holds a camp, with the satiety and nature energy at the end of that run, and from an earning loop with those at the end of its last completed map run."
  // decision: D-1010 "Where it has no such end, as after a death or „Zakończ” before the end of a map run, it comes back with those it left the camp with."
  const loop = looping(atCamp());
  assert.deepEqual(body(stopLoop(loop, 1).state), LEFT);
  for (const [way, pass] of passing) {
    const after = pass(loopRun(loop, completing), 3);
    assert.equal(after.loops[1].completed, 1, "precondition");
    assert.deepEqual(body(stopLoop(after, 1).state), COMPLETED, way);
  }
});

// Catches a death that writes the body of the run that died.
test("an earning loop stopped by a death leaves the camp the values of its last completed run, or those it left with", () => {
  // decision: D-1010 "A character comes back from a manual map run that is closed as completed, by „Zakończ”, a reset (D-402) or a carried game (D-206) of a saved game state that holds a camp, with the satiety and nature energy at the end of that run, and from an earning loop with those at the end of its last completed map run."
  // decision: D-1010 "Where it has no such end, as after a death or „Zakończ” before the end of a map run, it comes back with those it left the camp with."
  const loop = looping(atCamp());
  for (const [way, pass] of passing) {
    const without = pass(loopRun(loop, dying), 1);
    assert.equal(without.loops[1], undefined, "precondition: stopped");
    assert.deepEqual(body(without), LEFT, way);

    const completed = pass(loopRun(loop, completing), 1);
    const after = pass(loopRun(completed, dying), 1);
    assert.equal(after.loops[1], undefined, "precondition: stopped");
    assert.deepEqual(body(after), COMPLETED, way);
  }
});

// Catches the camp working on with the values from before the loop when both end in one pass.
test("work starts in the minute after an earning loop ends in the same pass, from the values of its last completed run", () => {
  const loop = loopRun(looping(atCamp()), completing);
  for (const [way, pass] of passing) {
    // The run after the completed one has the empty program and dies of cold within 300 minutes.
    let minutes = 2;
    while (pass(loop, minutes).loops[1] !== undefined) minutes += 1;
    const stopped = pass(loop, minutes);
    assert.deepEqual(body(stopped), COMPLETED, way);
    assert.equal(stopped.camp.characters[1].current, null, way);
    const after = pass(loop, minutes + 1).camp.characters[1];
    assert.deepEqual(
      after.current,
      { action: FEED, minutes: 5, minutesLeft: 5 },
      way,
    );
    assert.equal(after.satiety, 48.8, way);
    assert.equal(after.natureEnergy, 40, way);
  }
});

// Catches work that waits for a later minute after „Zakończ”.
test("work starts in the first minute after „Zakończ”, in a catch-up too", () => {
  const back = end(played(sent(atCamp()), completing)).state;
  for (const [way, pass] of passing) {
    const after = pass(back, 1).camp.characters[1];
    assert.deepEqual(
      after.current,
      { action: FEED, minutes: 5, minutesLeft: 5 },
      way,
    );
    assert.equal(after.satiety, 48.8, way);
  }
});

// Catches a reset of the maps that closes a completed run and drops what it brought back.
test("a reset of „Mapy” gives the camp the values of a completed run waiting for „Zakończ”, and of no other", () => {
  // decision: D-1010 "A character comes back from a manual map run that is closed as completed, by „Zakończ”, a reset (D-402) or a carried game (D-206) of a saved game state that holds a camp, with the satiety and nature energy at the end of that run, and from an earning loop with those at the end of its last completed map run."
  const scope = {
    characters: false,
    chest: false,
    maps: true,
    discoveries: false,
    programs: false,
  };
  const left = sent(atCamp());
  for (const [name, state, expected] of [
    ["completed", played(left, completing), COMPLETED],
    ["going", advanceMinutes(left, 5).state, LEFT],
    ["dead", played(left, dying), LEFT],
  ])
    assert.deepEqual(body(resetByScope(state, scope, S).state), expected, name);
});
