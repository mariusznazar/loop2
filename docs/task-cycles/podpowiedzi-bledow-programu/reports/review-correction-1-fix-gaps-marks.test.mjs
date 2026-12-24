// The survivors in fault-marks.ts that change what D-305 asks for: what the code answers there today.
import assert from "node:assert/strict";
import { test } from "node:test";
import { advanceMinutes, createCharacter, end, send, setProgram } from "../../dist/browser/sim/game.js";
import { buyBranch, takeBackBranch } from "../../dist/browser/sim/skills.js";
import { standingMarks } from "../../dist/browser/sim/fault-marks.js";
import { assertLoads, dying, EXPLORE, gatherBelow, marks, PATROL, programOf, ready, REAL_MS, rule, sent, SENT, WANDER, withSticks } from "../../tests/sim/fault-marks-fixture.mjs";

const COPY = { kind: "copy" };
const wants6 = programOf(gatherBelow(1, 5), rule(2, EXPLORE, { kind: "itemAtLeast", item: "stick", value: 6 }));
const practised = { smallItemGathering: { practice: 100_000, ranks: {} } };

test("263: one of two standing marks goes after the run, the other keeps its outing and the save loads", () => {
  const two = programOf(rule(1, WANDER), rule(2, EXPLORE), rule(3, EXPLORE));
  const ended = end(advanceMinutes(sent(two), 5).state).state;
  assert.deepEqual(Object.keys(marks(ended)), ["2", "3"]);
  const one = setProgram(ended, programOf(rule(1, WANDER), rule(2, EXPLORE))).state;
  assert.deepEqual(Object.keys(marks(one)), ["2"]);
  assert.deepEqual(one.ruleFaults.outing, { map: "forestEdge", character: 1 });
  assertLoads(one);
});

test("81: a branch bought in the paused run leaves the mark through an edit; after a death it takes it", () => {
  const going = advanceMinutes(withSticks(sent(wants6, practised), 5), 30).state;
  const bought = buyBranch(going, 1, "fullHand").state;
  const edited = setProgram(bought, programOf(...wants6.groups[0].rules, rule(3, EXPLORE))).state;
  assert.ok(marks(edited)[2], "the run keeps the skills of its start (D-200)");
  const dead = advanceMinutes(dying(going), 1).state;
  assert.ok(dead.run.death && marks(dead)[2], "precondition");
  assert.equal(marks(buyBranch(dead, 1, "fullHand").state)[2], undefined);
});

test("77: the mark of the second character is judged by its own skills", () => {
  const first = ready(wants6, { smallItemGathering: { practice: 100_000, ranks: { fullHand: 1 } } });
  const two = createCharacter(first, "Bob").state;
  const bob = two.team.characters[1].id;
  const state = advanceMinutes(withSticks(send(two, { ...SENT, characterId: bob }, REAL_MS).state, 5), 30).state;
  const ended = end(state).state;
  assert.ok(marks(ended)[2]);
  assert.ok(standingMarks(ended, { kind: "saved", programId: 1 })[2]);
});

test("112: the faults of a next run of the same program follow the branches of that run", () => {
  const skilled = ready(wants6, { smallItemGathering: { practice: 100_000, ranks: { fullHand: 1 } } });
  const run1 = send(skilled, SENT, REAL_MS).state;
  assert.deepEqual(marks(advanceMinutes(withSticks(run1, 5), 30).state), {});
  const back = takeBackBranch(end(run1).state, 1, "fullHand").state;
  const run2 = advanceMinutes(withSticks(send(back, SENT, REAL_MS).state, 5), 30).state;
  assert.ok(marks(run2)[2]);
});
