// What the simulation gives the tutorial: the start of a map run the player makes, which begins in
// the pause when the window of the first map run is not yet shown, marked so until the pause ends or the
// hints are brought back, and the step of the first rule, which writes „Zawsze → Eksploruj” as the game writes the rule of the first chill. Expectations
// come from D-519, D-482, D-123, D-442, D-440 and the invariant player-map-run-pace in
// foundations/; every expected number is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  passRealTime,
  restart,
  send,
  setPaused,
} from "../../dist/browser/sim/game.js";
import { nowAndNext, ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import { markHintShown, restoreHints } from "../../dist/browser/sim/hints.js";
import {
  copyHasUnsavedChanges,
  deleteProgram,
  programHasChangesCopyLacks,
} from "../../dist/browser/sim/programs.js";
import { sendPlayer, writeFirstRule } from "../../dist/browser/sim/tutorial.js";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const REAL_MS = 1_760_000_000_000;
const SENT = { mapId: "forest", characterId: 1 };
const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };

const deepFreeze = (value) => {
  if (value !== null && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value);
    Object.values(value).forEach(deepFreeze);
  }
  return value;
};

/** A game with the character „Ala”, Las open to her, and a program of one empty group. */
function newTeamGame() {
  return createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
}

/** The game with `program` as the content of its first program, with the content revision 3. */
function withFirstProgram(state, program) {
  return {
    ...state,
    programs: [{ ...state.programs[0], program, contentRevision: 3 }],
  };
}

const EMPTY_PROGRAM = {
  tripPlan: { take: [], bring: [] },
  groups: [{ id: 1, name: "Grupa 1", condition: ALWAYS, rules: [] }],
  nextGroupId: 2,
  nextRuleId: 1,
};

// The start of a map run the player makes.

test("the first map run of a game begins at minute 0 in the pause of „Pauza” and no real time moves it until „Wznów”", () => {
  // decision: D-519 "The first map run the player starts in a game begins at its first game minute in the same pause as after „Pauza” and passes no game minute until the player clicks „Wznów”"
  const { state } = sendPlayer(newTeamGame(), SENT, REAL_MS);
  assert.equal(state.run.minute, 0);
  assert.equal(state.paused, true);
  const waited = passRealTime(state, 600_000).state;
  assert.equal(waited.run.minute, 0, "ten real minutes pass no game minute");
  const resumed = setPaused(waited, false).state;
  assert.equal(
    passRealTime(resumed, 3_000).state.run.minute,
    3,
    "after „Wznów” one game minute passes for each real second at pace 1",
  );
});

test("the start is the start of `send` but for the pause, with its events", () => {
  // decision: D-519 "Every other map run the player starts, a map run restart of the first included, begins running."
  const state = newTeamGame();
  const sent = send(state, SENT, REAL_MS);
  const started = sendPlayer(state, SENT, REAL_MS);
  assert.deepEqual(started.state, {
    ...sent.state,
    paused: true,
    run: { ...sent.state.run, pausedForTutorial: true },
  });
  assert.deepEqual(started.events, sent.events);
});

// The mark of a map run begun paused for the tutorial, which the saved game keeps, so that after a reload
// the tutorial tells the first map run from a later one the player paused at once.

// Catches a start that marks no map run, or marks one that begins running.
test("the player's start marks the map run it begins paused for the tutorial, and no other", () => {
  // decision: D-519 "A map run that the player's start began in the pause of the first paragraph carries a mark of it"
  assert.equal(
    sendPlayer(newTeamGame(), SENT, REAL_MS).state.run.pausedForTutorial,
    true,
  );
  assert.equal(
    send(newTeamGame(), SENT, REAL_MS).state.run.pausedForTutorial,
    false,
  );
  const shown = markHintShown(newTeamGame(), "firstRunWindow");
  assert.equal(
    sendPlayer(shown, SENT, REAL_MS).state.run.pausedForTutorial,
    false,
  );
  const brought = restoreHints(shown);
  assert.equal(
    sendPlayer(brought, SENT, REAL_MS).state.run.pausedForTutorial,
    true,
    "the first map run after the hints are brought back",
  );
});

// Catches a mark left on a map run the player has resumed, which a „Pauza” at its first minute would then
// pass for the pause of the tutorial.
test("„Wznów” takes the mark off, and „Pauza” at the first game minute does not put it back", () => {
  // decision: D-519 "A map run that the player's start began in the pause of the first paragraph carries a mark of it, which the saved game keeps, until „Wznów” or a game minute passed takes it out of that pause."
  const first = sendPlayer(newTeamGame(), SENT, REAL_MS).state;
  const resumed = setPaused(first, false).state;
  assert.equal(resumed.run.pausedForTutorial, false);
  const pausedAgain = setPaused(resumed, true).state;
  assert.equal(
    pausedAgain.run.minute,
    0,
    "precondition: still its first minute",
  );
  assert.equal(pausedAgain.run.pausedForTutorial, false);
  assert.equal(
    setPaused(first, true).state.run.pausedForTutorial,
    true,
    "a „Pauza” in the pause keeps it",
  );
});

// Catches a mark carried past the first game minute, or into the map run a „Restart” begins.
test("a game minute passed and „Restart” each leave the map run unmarked", () => {
  // decision: D-519 "A map run that the player's start began in the pause of the first paragraph carries a mark of it, which the saved game keeps, until „Wznów” or a game minute passed takes it out of that pause."
  const first = sendPlayer(newTeamGame(), SENT, REAL_MS).state;
  const passed = advanceMinutes(first, 1).state;
  assert.equal(passed.run.minute, 1, "precondition: a game minute passed");
  assert.equal(passed.run.pausedForTutorial, false);
  assert.equal(restart(first).state.run.pausedForTutorial, false);
});

// Catches a mark taken off by a span of game time in which no game minute passed.
test("a span of zero game minutes leaves the map run marked", () => {
  // decision: D-519 "A map run that the player's start began in the pause of the first paragraph carries a mark of it, which the saved game keeps, until „Wznów” or a game minute passed takes it out of that pause."
  const first = sendPlayer(newTeamGame(), SENT, REAL_MS).state;
  const none = advanceMinutes(first, 0).state;
  assert.equal(none.run.minute, 0, "precondition: no game minute passed");
  assert.equal(none.run.pausedForTutorial, true);
});

test("the start takes the program the player names, as `send` does", () => {
  const state = newTeamGame();
  const second = {
    ...state.programs[0],
    id: 2,
    name: "Drugi",
    contentRevision: 0,
  };
  const two = {
    ...state,
    programs: [...state.programs, second],
    nextProgramId: 3,
  };
  const { state: started } = sendPlayer(
    two,
    { ...SENT, programId: 2 },
    REAL_MS,
  );
  assert.equal(started.run.copy.programId, 2);
  assert.equal(started.lastEnteredProgram, 2);
});

test("a map run begins running once the window of the first map run has been shown", () => {
  // decision: D-519 "Every other map run the player starts, a map run restart of the first included, begins running."
  const shown = markHintShown(newTeamGame(), "firstRunWindow");
  const { state } = sendPlayer(shown, SENT, REAL_MS);
  assert.equal(state.paused, false);
  assert.equal(passRealTime(state, 3_000).state.run.minute, 3);
});

test("the hints shown beside the window of the first map run do not make a map run begin running", () => {
  // decision: D-519 "Every other map run the player starts, a map run restart of the first included, begins running."
  const others = ["headquartersSteps", "characterSteps", "mapsSteps"].reduce(
    markHintShown,
    newTeamGame(),
  );
  assert.equal(sendPlayer(others, SENT, REAL_MS).state.paused, true);
});

test("the first map run after the hints are brought back begins paused again", () => {
  // decision: D-519 "The first map run the player starts in a game begins at its first game minute in the same pause as after „Pauza” and passes no game minute until the player clicks „Wznów”, whether the steps of the tutorial stand on it or the player has skipped them, and so does the first map run the player starts after bringing the hints back (D-280), at which the steps of the first map run return (D-482)"
  const shown = markHintShown(newTeamGame(), "firstRunWindow");
  assert.equal(sendPlayer(shown, SENT, REAL_MS).state.paused, false);
  const brought = restoreHints(shown);
  assert.equal(sendPlayer(brought, SENT, REAL_MS).state.paused, true);
});

test("„Restart” of the paused first map run begins running", () => {
  // decision: D-519 "Every other map run the player starts, a map run restart of the first included, begins running."
  const first = sendPlayer(newTeamGame(), SENT, REAL_MS).state;
  assert.equal(first.paused, true, "precondition: the first map run waits");
  const restarted = restart(first).state;
  assert.equal(restarted.paused, false);
  assert.equal(passRealTime(restarted, 2_000).state.run.minute, 2);
});

test("the start refuses what `send` refuses, whether or not the window is shown", () => {
  const running = sendPlayer(newTeamGame(), SENT, REAL_MS).state;
  assert.throws(
    () => sendPlayer(running, SENT, REAL_MS),
    /map run is in progress/,
  );
  assert.throws(
    () => sendPlayer(newTeamGame(), { ...SENT, mapId: "nowhere" }, REAL_MS),
    /no map nowhere/,
  );
  assert.throws(
    () => sendPlayer(newTeamGame(), { ...SENT, characterId: 9 }, REAL_MS),
    /no character 9/,
  );
});

test("the start leaves the game it is given as it was", () => {
  const state = deepFreeze(newTeamGame());
  assert.doesNotThrow(() => sendPlayer(state, SENT, REAL_MS));
  assert.equal(state.run, null);
  assert.equal(state.paused, false);
});

// The step of the first rule.

/** The first map run of the game, paused, of a program with no rule, its content revision 3. */
function pausedWithNoRule() {
  const state = withFirstProgram(newTeamGame(), EMPTY_PROGRAM);
  return sendPlayer(state, SENT, REAL_MS).state;
}

const FIRST_RULE = { id: 1, condition: ALWAYS, action: EXPLORE };

test("the step writes „Zawsze → Eksploruj” into the first group of the copy, of its base and of its program", () => {
  // decision: D-482 "The steps then go over the scene, „Teraz” and „Potem”, the body row, the solving condition with the streak and the program, and, where the copy holds no program rule, a step offers „Zawsze → Eksploruj”, whose button writes that rule into the copy and its program as D-123 writes its rule; the last step resumes the map run, which waits paused until then"
  // decision: D-123 "A program rule the game writes at a discovery goes into the first rule group of the copy the map run carries out and into the first rule group of the program the copy belongs to"
  const { state, events } = writeFirstRule(pausedWithNoRule());
  assert.deepEqual(state.run.copy.program.groups[0].rules, [FIRST_RULE]);
  assert.deepEqual(state.run.copy.base.groups[0].rules, [FIRST_RULE]);
  assert.deepEqual(state.programs[0].program.groups[0].rules, [FIRST_RULE]);
  assert.equal(state.run.copy.program.nextRuleId, 2);
  assert.deepEqual(events, []);
});

test("the rule the step writes is no unsaved change of the copy and no change of its program that a save announces", () => {
  // decision: D-123 "The rule so written counts neither as an unsaved change of the copy nor as a change of the program that a save of the copy announces"
  const { state } = writeFirstRule(pausedWithNoRule());
  assert.equal(copyHasUnsavedChanges(state), false);
  assert.equal(programHasChangesCopyLacks(state), false);
});

test("the step raises the content revision of the program by one and no other program's", () => {
  // decision: D-442 "Each program of the player's list carries a content revision, a whole number kept with its number, its name and its content: 0 when the program is made — the first program of a new game, a program created, a program „Kopiuj” appends (D-167), a copy saved or kept as a new program (D-546) and a program carried from a saved game state (D-206) — and one higher at each save into the program after which its rules, its rule groups with their order or its trip plan differ from what they were, the rule the game writes at the first chill (D-123) and the rule the step of the first rule of the tutorial writes (D-482) included"
  // decision: D-440 "A change of the rules, the rule groups or the trip plan of a program erases the judgings remembered for it"
  const base = pausedWithNoRule();
  const other = {
    ...base.programs[0],
    id: 2,
    name: "Drugi",
    contentRevision: 7,
  };
  const two = {
    ...base,
    programs: [...base.programs, other],
    nextProgramId: 3,
  };
  const { state } = writeFirstRule(two);
  assert.deepEqual(
    state.programs.map((program) => [program.id, program.contentRevision]),
    [
      [1, 4],
      [2, 7],
    ],
  );
  assert.deepEqual(
    state.programs[1],
    other,
    "the other program stays as it was",
  );
});

test("the counts of the rules are reconciled: the new rule stands at 0", () => {
  const before = pausedWithNoRule();
  assert.deepEqual(before.ruleCounts, {}, "precondition: no rule, no count");
  assert.deepEqual(writeFirstRule(before).state.ruleCounts, { 1: 0 });
});

test("the map run carries out the new rule: the pick reads the copy as it stands", () => {
  // decision: D-482 "The steps then go over the scene, „Teraz” and „Potem”, the body row, the solving condition with the streak and the program, and, where the copy holds no program rule, a step offers „Zawsze → Eksploruj”, whose button writes that rule into the copy and its program as D-123 writes its rule; the last step resumes the map run, which waits paused until then"
  const before = pausedWithNoRule();
  const resume = (state) =>
    advanceMinutes(setPaused(state, false).state, 10).state;
  assert.equal(
    resume(before).run.minutesByAction.explore ?? 0,
    0,
    "precondition: with no rule the character explores no minute",
  );
  const written = writeFirstRule(before).state;
  assert.equal(ruleSigns(written).judgement.winner.id, 1);
  assert.equal(nowAndNext(written).next.ruleId, 1);
  assert.ok(resume(written).run.minutesByAction.explore > 0);
});

test("a program with no rule group gets the group „Grupa” with its next number under „Zawsze” with the rule, in the copy and in its program", () => {
  // decision: D-123 "A program rule the game writes at a discovery goes into the first rule group of the copy the map run carries out and into the first rule group of the program the copy belongs to, while that program is on the player's list, and where either holds no rule group, the game adds a rule group with the condition „Zawsze”, named „Grupa” with its number as „+ grupa” names one"
  const none = { ...EMPTY_PROGRAM, groups: [], nextGroupId: 5, nextRuleId: 8 };
  const started = sendPlayer(
    withFirstProgram(newTeamGame(), none),
    SENT,
    REAL_MS,
  ).state;
  const { state } = writeFirstRule(started);
  const written = [
    {
      id: 5,
      name: "Grupa 5",
      condition: ALWAYS,
      rules: [{ id: 8, condition: ALWAYS, action: EXPLORE }],
    },
  ];
  assert.deepEqual(state.run.copy.program.groups, written);
  assert.deepEqual(state.run.copy.base.groups, written);
  assert.deepEqual(state.programs[0].program.groups, written);
  assert.equal(state.run.copy.program.nextGroupId, 6);
  assert.equal(state.run.copy.program.nextRuleId, 9);
});

test("the rule goes into the first group, after the rules it holds, as the game writes it", () => {
  // decision: D-123 "A program rule the game writes at a discovery goes into the first rule group of the copy"
  const wander = { id: 4, condition: ALWAYS, action: { kind: "wander" } };
  const program = {
    ...EMPTY_PROGRAM,
    groups: [
      { id: 1, name: "Pierwsza", condition: ALWAYS, rules: [wander] },
      { id: 2, name: "Druga", condition: ALWAYS, rules: [] },
    ],
    nextRuleId: 5,
  };
  const started = sendPlayer(
    withFirstProgram(newTeamGame(), program),
    SENT,
    REAL_MS,
  ).state;
  const { state } = writeFirstRule(started);
  assert.deepEqual(state.run.copy.program.groups[0].rules, [
    wander,
    { id: 5, condition: ALWAYS, action: EXPLORE },
  ]);
  assert.deepEqual(state.run.copy.program.groups[1].rules, []);
});

test("a copy whose program is gone from the list gets the rule and the list stays as it was", () => {
  // decision: D-123 "A program rule the game writes at a discovery goes into the first rule group of the copy the map run carries out and into the first rule group of the program the copy belongs to, while that program is on the player's list"
  const base = withFirstProgram(newTeamGame(), EMPTY_PROGRAM);
  const two = {
    ...base,
    programs: [
      ...base.programs,
      { ...base.programs[0], id: 2, name: "Drugi", contentRevision: 0 },
    ],
    nextProgramId: 3,
  };
  const started = sendPlayer(two, { ...SENT, programId: 2 }, REAL_MS).state;
  const gone = deleteProgram(started, 2).state;
  assert.equal(gone.programs.length, 1, "precondition: its program is gone");
  const { state } = writeFirstRule(gone);
  assert.deepEqual(state.run.copy.program.groups[0].rules, [FIRST_RULE]);
  assert.deepEqual(state.programs, gone.programs);
});

test("where the copy holds a rule „Eksploruj” already, the step writes nothing", () => {
  // decision: D-123 "The game writes one such rule, „Zawsze → Eksploruj”, at the first chill, and only where the copy holds no rule with the action „Eksploruj”"
  const program = {
    ...EMPTY_PROGRAM,
    groups: [{ ...EMPTY_PROGRAM.groups[0], rules: [FIRST_RULE] }],
    nextRuleId: 2,
  };
  const started = sendPlayer(
    withFirstProgram(newTeamGame(), program),
    SENT,
    REAL_MS,
  ).state;
  assert.deepEqual(writeFirstRule(started).state, started);
});

test("the step needs a map run and leaves the game it is given as it was", () => {
  assert.throws(() => writeFirstRule(newTeamGame()), /no map run/);
  const state = deepFreeze(pausedWithNoRule());
  assert.doesNotThrow(() => writeFirstRule(state));
});

test("the step leaves the pause of the map run and its minute as they stood", () => {
  const { state } = writeFirstRule(pausedWithNoRule());
  assert.equal(state.paused, true);
  assert.equal(state.run.minute, 0);
});
