// How a manual map run counts the 15 real seconds of a fault of a rule (D-305): when the count begins,
// how it goes on, and what a change of the program does to it.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  passRealTime,
  send,
  setPace,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { judgeAndRecord } from "../../dist/browser/sim/judging.js";
import { startLoop, catchUp } from "../../dist/browser/sim/loop.js";
import {
  assertLoads,
  CONTRADICTORY,
  COVERED,
  EXPLORE,
  gatherBelow,
  marks,
  programOf,
  ready,
  REAL_MS,
  rule,
  sent,
  SENT,
  THRESHOLD,
  toWolves,
  WANDER,
  withSticks,
} from "./fault-marks-fixture.mjs";
import { completedByAll } from "./understanding-fixture.mjs";

const covered = (waitedMs) => ({ reason: "covered", waitedMs });
const contradictory = (waitedMs) => ({ reason: "contradictory", waitedMs });
const threshold = (waitedMs) => ({ reason: "threshold", waitedMs });
const notBrought = (waitedMs) => ({ reason: "notBrought", waitedMs });

/** „Zawsze → Wędruj” below the rule „Eksploruj”, which has no fault then. */
const UNCOVERED = programOf(rule(2, EXPLORE), rule(1, WANDER));

// decision: D-305 "A problem is in sight from the start of the map run for conditions that cannot hold together, or from the change that made them so, for a covered rule once it would start but for the rule above, and for a threshold once no rule gathers a missing item any more and the rule would start but for the missing pieces alone."
test("a covered rule that could start at minute 0 begins its count at 0 with the send", () => {
  const state = sent(COVERED);
  assert.deepEqual(marks(state), { 2: covered(0) });
  assert.equal(state.ruleFaults.outing, null);
  assertLoads(state);
});

test("a threshold begins only once the gathering has stopped, and counts on out of sight", () => {
  const start = sent(THRESHOLD);
  assert.deepEqual(marks(advanceMinutes(start, 1).state), {});
  const stocked = advanceMinutes(withSticks(start, 4), 1).state;
  assert.deepEqual(marks(stocked), { 2: threshold(0) });
  const gone = advanceMinutes(withSticks(stocked, 0), 3).state;
  assert.deepEqual(marks(gone), { 2: threshold(3000) });
  assertLoads(gone);
});

test("a contradiction begins with the send, and for a rule changed in the run at the change", () => {
  const program = programOf(rule(1, EXPLORE, CONTRADICTORY), rule(2, WANDER));
  assert.deepEqual(marks(sent(program)), { 1: contradictory(0) });

  const paused = setPaused(sent(UNCOVERED), true).state;
  assert.deepEqual(marks(paused), {}, "precondition: no fault at the start");
  const changed = setProgram(paused, program).state;
  assert.deepEqual(marks(changed), { 1: contradictory(0) });
  assertLoads(changed);
});

// decision: D-305 "The mark comes 15 real seconds, at any pace, after the first moment of the map run at which the problem was in sight, a pause holding the count and the problem going out of sight for a while not setting it back, and where the map run ends earlier, in a death, a completion or „Zakończ”, it comes at once at each rule whose problem was in sight in it."
test("each game minute adds its real milliseconds at the pace, up to 15 000", () => {
  const start = sent(COVERED);
  const one = advanceMinutes(start, 1).state;
  assert.deepEqual(marks(one), { 2: covered(1000) });
  const fast = advanceMinutes(setPace(one, 8).state, 3).state;
  assert.deepEqual(marks(fast), { 2: covered(1375) });
  assert.deepEqual(marks(advanceMinutes(start, 14).state), {
    2: covered(14_000),
  });
  assert.deepEqual(marks(advanceMinutes(start, 40).state), {
    2: covered(15_000),
  });
});

test("paces 1 and 16 reach the mark after the same real time, and it stops no map run", async (t) => {
  for (const pace of [1, 16])
    await t.test(`pace ${pace}`, () => {
      const start = setPace(sent(COVERED), pace).state;
      const before = passRealTime(start, 14_999).state;
      assert.ok(marks(before)[2].waitedMs < 15_000);
      const after = passRealTime(start, 15_000).state;
      assert.deepEqual(marks(after), { 2: covered(15_000) });
      assert.equal(after.paused, false);
      assertLoads(after);
    });
});

test("a pause adds nothing to the count", () => {
  const paused = setPaused(advanceMinutes(sent(COVERED), 2).state, true).state;
  const later = passRealTime(paused, 60_000).state;
  assert.deepEqual(marks(later), { 2: covered(2000) });
});

test("a reload in the middle of the count goes on from the same count", () => {
  const loaded = assertLoads(advanceMinutes(sent(COVERED), 6).state);
  const resumed = advanceMinutes(setPaused(loaded, false).state, 1).state;
  assert.deepEqual(marks(resumed), { 2: covered(7000) });
});

test("a change after which the reason is the same keeps the count", () => {
  const counting = advanceMinutes(sent(COVERED), 4).state;
  const changed = setProgram(
    counting,
    programOf(
      rule(1, WANDER),
      rule(2, EXPLORE, { kind: "satietyBelow", value: 100 }),
    ),
  ).state;
  assert.deepEqual(marks(changed), { 2: covered(4000) });
});

test("another reason begins again at 0 once it is in sight", () => {
  const counting = advanceMinutes(sent(COVERED), 4).state;
  const changed = setProgram(
    counting,
    programOf(rule(1, WANDER), rule(2, EXPLORE, CONTRADICTORY)),
  ).state;
  assert.deepEqual(marks(changed), { 2: contradictory(0) });

  const thresholdFirst = advanceMinutes(
    withSticks(sent(THRESHOLD), 4),
    4,
  ).state;
  assert.deepEqual(marks(thresholdFirst), { 2: threshold(3000) });
  const covering = setProgram(
    thresholdFirst,
    programOf(rule(5, WANDER), ...THRESHOLD.groups[0].rules),
  ).state;
  assert.deepEqual(marks(covering)[2], undefined);
  const begun = advanceMinutes(withSticks(covering, 6), 1).state;
  assert.deepEqual(marks(begun)[2], covered(0));
});

test("on a standing mark another reason takes its place at once", () => {
  const standing = advanceMinutes(sent(COVERED), 20).state;
  const changed = setProgram(
    standing,
    programOf(rule(1, WANDER), rule(2, EXPLORE, CONTRADICTORY)),
  ).state;
  assert.deepEqual(marks(changed), { 2: contradictory(15_000) });
  assertLoads(changed);
});

// decision: D-305 "A rule that has started in this map run with its present condition and action gets no mark, nor does one that names a reason of a rule outside the repertoire or of an element that does not work in this version (D-310)."
test("a rule that has started gets no entry until its content changes", () => {
  const start = sent(UNCOVERED);
  assert.equal(start.ruleCounts[2], 1, "precondition: the rule has started");
  const covering = advanceMinutes(setProgram(start, COVERED).state, 3).state;
  assert.deepEqual(marks(covering), {});

  const rewritten = setProgram(
    covering,
    programOf(
      rule(1, WANDER),
      rule(2, EXPLORE, { kind: "satietyBelow", value: 100 }),
    ),
  ).state;
  assert.deepEqual(
    marks(advanceMinutes(rewritten, 40).state)[2],
    covered(15_000),
  );
});

// decision: D-305 "It goes earlier, at once, when the rule starts or when its cause is gone, by a change of that rule or of anything else the cause rests on, such as another rule, the trip plan or a bought branch, while a change that leaves the cause leaves the mark."
test("an entry goes in the game minute in which its rule starts", () => {
  const counting = advanceMinutes(withSticks(sent(THRESHOLD), 4), 30).state;
  assert.deepEqual(marks(counting), { 2: threshold(15_000) });
  let state = withSticks(counting, 6);
  while (state.ruleCounts[2] === 0 && state.run.minute < 200) {
    state = advanceMinutes(state, 1).state;
    if (state.ruleCounts[2] === 0) assert.ok(marks(state)[2]);
  }
  assert.ok(state.ruleCounts[2] > 0, "precondition: the rule has started");
  assert.deepEqual(marks(state), {});
  assertLoads(state);
});

// decision: D-305 "The mark never stops the map run, and a map run of an earning loop and a judging give none."
test("an earning loop and a judging give no entry", () => {
  const completed = completedByAll(ready(COVERED));
  const ids = { characterId: 1, programId: 1, mapId: "forestEdge" };
  const judged = judgeAndRecord(completed, ids).state;
  assert.deepEqual(judged.ruleFaults, { rules: {}, outing: null });
  const looping = startLoop(completed, SENT, REAL_MS).state;
  const later = catchUp(
    { ...looping, saveTimeMs: REAL_MS },
    REAL_MS + 3_600_000,
  ).state;
  assert.deepEqual(later.ruleFaults, { rules: {}, outing: null });
});

test("a rule the Understanding comes to hold is judged in the next game minute", () => {
  const program = programOf(rule(1, EXPLORE, CONTRADICTORY), rule(2, WANDER));
  const state = ready(program);
  const actions = state.understanding.actions.filter((id) => id !== "explore");
  const unknowing = send(
    { ...state, understanding: { ...state.understanding, actions } },
    SENT,
    REAL_MS,
  ).state;
  const before = advanceMinutes(unknowing, 1).state;
  assert.deepEqual(marks(before), {}, "precondition: outside the repertoire");
  const after = advanceMinutes(
    { ...before, understanding: state.understanding },
    1,
  ).state;
  assert.deepEqual(marks(after), { 1: contradictory(0) });
});

// decision: D-1315 "The mark reads the lists as they stand in the program now, and not the list frozen at the start (D-179), so it goes at once when the carcass is written on either of them."
// decision: D-1315 "The problem is in sight from the start of the map run, or from the change that made it so, as that of conditions that can never hold together is, and all else about the mark is as D-305 gives."
test("a dressing with no carcass on a list begins at once, and its entry goes with the listing", () => {
  const program = programOf(
    rule(1, { kind: "dress", item: "wolfCarcass" }),
    rule(2, WANDER),
  );
  const listed = (list) => ({
    ...program,
    tripPlan: {
      ...program.tripPlan,
      [list]: [{ item: "wolfCarcass", count: 1 }],
    },
  });
  const start = toWolves(program);
  assert.deepEqual(marks(start), { 1: notBrought(0) });
  const standing = advanceMinutes(start, 20).state;
  assert.deepEqual(marks(standing), { 1: notBrought(15_000) });
  assertLoads(standing);
  for (const list of ["bring", "take"])
    assert.deepEqual(marks(setProgram(standing, listed(list)).state), {}, list);

  const paused = setPaused(toWolves(listed("bring")), true).state;
  assert.deepEqual(marks(paused), {}, "precondition: listed at the start");
  const unlisted = setProgram(paused, program).state;
  assert.deepEqual(marks(unlisted), { 1: notBrought(0) });
  assertLoads(unlisted);
});

// Catches the reason taken from the search of a span, which judges with an empty backpack and so takes
// a dressing whose carcass is held off both lists for one not brought.
test("an entry begins with the reason in sight where a carcass is held off both lists", () => {
  const program = programOf(
    gatherBelow(1, 4),
    rule(
      2,
      { kind: "dress", item: "wolfCarcass" },
      { kind: "itemBelow", item: "stick", value: 6, opposite: true },
    ),
    rule(3, WANDER),
  );
  const start = toWolves(program);
  const { character } = start.run;
  const held = {
    ...start,
    ruleFaults: { rules: {}, outing: null },
    run: {
      ...start.run,
      character: {
        ...character,
        backpack: { ...character.backpack, wolfCarcass: 1, stick: 4 },
      },
    },
  };
  const begun = advanceMinutes(held, 1).state;
  assert.deepEqual(marks(begun), { 2: threshold(0) });
  const later = advanceMinutes(begun, 6).state;
  assert.deepEqual(marks(later), { 2: threshold(6000) });
  const renamed = { ...program.groups[0], name: "Inna" };
  const edited = setProgram(setPaused(later, true).state, {
    ...program,
    groups: [renamed],
  }).state;
  assert.deepEqual(marks(edited), { 2: threshold(6000) });
});
