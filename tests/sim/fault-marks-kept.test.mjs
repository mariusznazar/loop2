// What keeps and removes the entries of the faults (D-305): the changes of the program and of what its
// faults rest on, the end of a map run, and what starts a map run with none.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  end,
  restart,
  send,
  setPaused,
  setProgram,
  settleDeath,
} from "../../dist/browser/sim/game.js";
import { standingMarks } from "../../dist/browser/sim/fault-marks.js";
import {
  createProgram,
  deleteProgram,
  discardCopyChanges,
  editProgram,
  switchProgram,
} from "../../dist/browser/sim/programs.js";
import { resetByScope } from "../../dist/browser/sim/reset-scope.js";
import {
  buyBranch,
  takeBackBranch,
} from "../../dist/browser/sim/branch-ranks.js";
import { writeFirstRule } from "../../dist/browser/sim/tutorial.js";
import { startJourney } from "../../dist/browser/sim/journey.js";
import {
  assertLoads,
  CONTRADICTORY,
  COVERED,
  dying,
  EXPLORE,
  GATHER,
  gatherBelow,
  marks,
  PATROL,
  programOf,
  REAL_MS,
  rule,
  sent,
  SENT,
  THRESHOLD,
  WANDER,
  withSticks,
} from "./fault-marks-fixture.mjs";

const COPY = { kind: "copy" };
const SAVED = { kind: "saved", programId: 1 };
const NONE = { rules: {}, outing: null };
const OUTING = { map: "forestEdge", character: 1 };
const covered = (waitedMs) => ({ reason: "covered", waitedMs });
const contradictory = (waitedMs) => ({ reason: "contradictory", waitedMs });

/** The covered rule counting for 5 game minutes. */
const counting = () => advanceMinutes(sent(COVERED), 5).state;

// decision: D-305 "It goes earlier, at once, when the rule starts or when its cause is gone, by a change of that rule or of anything else the cause rests on, such as another rule, the trip plan or a bought branch, while a change that leaves the cause leaves the mark."
test("an entry goes at once with a change that takes its cause", async (t) => {
  const changes = {
    "of the rule": programOf(
      rule(1, WANDER),
      rule(2, EXPLORE, { kind: "satietyBelow", value: 0 }),
    ),
    "of the rule above": programOf(rule(1, EXPLORE), rule(2, EXPLORE)),
    "of the order": programOf(rule(2, EXPLORE), rule(1, WANDER)),
    "of the group": {
      ...COVERED,
      groups: [
        { ...COVERED.groups[0], rules: [COVERED.groups[0].rules[0]] },
        {
          id: 2,
          name: "Druga",
          condition: { kind: "satietyBelow", value: 0 },
          rules: [COVERED.groups[0].rules[1]],
        },
      ],
      nextGroupId: 3,
    },
  };
  for (const [name, program] of Object.entries(changes))
    await t.test(name, () => {
      const changed = setProgram(counting(), program).state;
      assert.deepEqual(marks(changed), {});
      assertLoads(changed);
    });
});

test("„Zabierz” with the pieces the rule asks for takes a threshold entry away", () => {
  const start = advanceMinutes(withSticks(sent(THRESHOLD), 4), 3).state;
  assert.ok(marks(start)[2], "precondition: counting");
  const changed = setProgram(start, {
    ...THRESHOLD,
    tripPlan: { take: [{ item: "stick", count: 6 }], bring: [] },
  }).state;
  assert.deepEqual(marks(changed), {});
  assertLoads(changed);
});

test("discarding the changes of the copy judges its entries anew", () => {
  const start = setProgram(sent(COVERED), programOf(rule(1, EXPLORE))).state;
  assert.deepEqual(marks(start), {}, "precondition: no fault in the copy");
  const edited = setProgram(
    start,
    programOf(rule(1, WANDER), rule(2, EXPLORE, CONTRADICTORY)),
  ).state;
  assert.deepEqual(marks(edited), { 2: contradictory(0) });
  assert.deepEqual(marks(discardCopyChanges(edited).state), {});
});

test("the first rule the game writes keeps the entries of the rules of the copy", () => {
  const start = setPaused(
    sent(programOf(rule(1, WANDER), rule(2, GATHER, CONTRADICTORY))),
    true,
  ).state;
  assert.deepEqual(marks(start), { 2: contradictory(0) });
  const written = writeFirstRule(start).state;
  assert.deepEqual(marks(written), { 2: contradictory(0) });
  assertLoads(written);
});

// decision: D-305 "The mark stands in the game state, so that a reload of the page keeps it, as long and beside the same program as the counts „Wykonano {n}×” (D-93): until the next send, map run restart or switch of the character to another program."
test("a send, „Restart” and a switch to another program begin with no entry", () => {
  const standing = advanceMinutes(sent(COVERED), 20).state;
  assert.deepEqual(marks(standing), { 2: covered(15_000) });
  assert.deepEqual(marks(restart(standing).state), { 2: covered(0) });

  const ended = end(standing).state;
  assert.deepEqual(marks(send(ended, SENT, REAL_MS + 1).state), {
    2: covered(0),
  });

  const other = createProgram(standing).state;
  const switched = switchProgram(other, 2).state;
  assert.deepEqual(switched.ruleFaults, NONE);
  assertLoads(switched);

  const twice = editProgram(
    other,
    2,
    programOf(rule(1, EXPLORE, CONTRADICTORY)),
  ).state;
  assert.deepEqual(marks(switchProgram(twice, 2).state), {
    1: contradictory(0),
  });
});

// decision: D-305 "The mark comes 15 real seconds, at any pace, after the first moment of the map run at which the problem was in sight, a pause holding the count and the problem going out of sight for a while not setting it back, and where the map run ends earlier, in a death, a completion or „Zakończ”, it comes at once at each rule whose problem was in sight in it."
test("a death stands every begun entry and no entry begins after it", () => {
  const died = advanceMinutes(dying(counting()), 1).state;
  assert.ok(died.run.death, "precondition: dead");
  assert.deepEqual(marks(died), { 2: covered(15_000) });
  assert.deepEqual(died.ruleFaults.outing, OUTING);
  const settled = settleDeath(died, REAL_MS).state;
  assertLoads(settled);

  const edited = setProgram(
    settled,
    programOf(
      rule(1, WANDER),
      rule(2, EXPLORE),
      rule(3, EXPLORE, CONTRADICTORY),
    ),
  ).state;
  assert.deepEqual(marks(edited), { 2: covered(15_000) });
  assertLoads(edited);
});

test("a completion stands every begun entry", () => {
  const start = sent(COVERED, {}, { mapId: "forest", characterId: 1 });
  const { run } = start;
  const oneShort = {
    ...start,
    run: {
      ...run,
      minute: 479,
      body: { temperature: 37, satiety: 100, health: 100 },
      streak: 479,
      longestStreak: 479,
      minutesByAction: { ...run.minutesByAction, wait: 479 },
      current: {
        activity: { kind: "wait" },
        startMinute: 479,
        endMinute: 480,
        stepTo: null,
      },
    },
  };
  const done = advanceMinutes(oneShort, 1).state;
  assert.ok(done.run.completion, "precondition: completed");
  assert.deepEqual(marks(done), { 2: covered(15_000) });
  assert.deepEqual(done.ruleFaults.outing, { map: "forest", character: 1 });
  assertLoads(done);
});

test("„Zakończ” stands the entries beside the program, judged by the saved rule", () => {
  const ended = end(counting()).state;
  assert.deepEqual(marks(ended), { 2: covered(15_000) });
  assert.deepEqual(ended.ruleFaults.outing, OUTING);
  assert.equal(ended.countsProgram, 1);
  assertLoads(ended);

  const unsaved = setProgram(
    sent(programOf(rule(1, EXPLORE), rule(2, EXPLORE))),
    COVERED,
  ).state;
  const contradicted = setProgram(
    unsaved,
    programOf(rule(1, WANDER), rule(2, EXPLORE, CONTRADICTORY)),
  ).state;
  assert.ok(marks(contradicted)[2], "precondition: an entry in the copy");
  assert.deepEqual(end(contradicted).state.ruleFaults, NONE);
});

test("„Zakończ” with the program gone leaves no entry", () => {
  const two = createProgram(counting()).state;
  const orphan = deleteProgram(two, 1).state;
  assert.deepEqual(marks(orphan), { 2: covered(5000) });
  assert.deepEqual(end(orphan).state.ruleFaults, NONE);
});

test("after „Zakończ” an edit or a deletion of the program judges the entries", () => {
  const ended = createProgram(end(counting()).state).state;
  const same = editProgram(
    ended,
    1,
    programOf(rule(1, WANDER), rule(2, EXPLORE), rule(3, EXPLORE)),
  ).state;
  assert.deepEqual(marks(same), { 2: covered(15_000) });
  assertLoads(same);
  const fixed = editProgram(ended, 1, programOf(rule(2, EXPLORE))).state;
  assert.deepEqual(fixed.ruleFaults, NONE);
  assertLoads(fixed);
  assert.deepEqual(deleteProgram(ended, 1).state.ruleFaults, NONE);
  const unsent = setProgram(ended, programOf(rule(2, EXPLORE))).state;
  assert.deepEqual(unsent.ruleFaults, NONE);
});

test("the purchase of a branch after „Zakończ” takes a threshold away", () => {
  const program = programOf(
    gatherBelow(1, 5),
    rule(2, EXPLORE, {
      kind: "itemBelow",
      item: "stick",
      value: 6,
      opposite: true,
    }),
  );
  const skills = { smallItemGathering: { practice: 100_000, ranks: {} } };
  const started = advanceMinutes(withSticks(sent(program, skills), 5), 2).state;
  const ended = end(started).state;
  assert.ok(marks(ended)[2], "precondition: a standing mark");
  const bought = buyBranch(ended, 1, "fullHand").state;
  assert.notEqual(bought, ended, "precondition: bought");
  assert.deepEqual(bought.ruleFaults, NONE);
  assertLoads(bought);
});

test("a purchase while the character travels takes the threshold of its ended map run away too", () => {
  const program = programOf(
    gatherBelow(1, 5),
    rule(2, EXPLORE, {
      kind: "itemBelow",
      item: "stick",
      value: 6,
      opposite: true,
    }),
  );
  const skills = { smallItemGathering: { practice: 100_000, ranks: {} } };
  const started = advanceMinutes(withSticks(sent(program, skills), 5), 2).state;
  const ended = end(started).state;
  const open = { ...ended, solvedMaps: ["forestEdge", "forest", "forestDeep"] };
  const travelling = startJourney(open, { characterId: 1 }, REAL_MS).state;
  assert.ok(travelling.journey, "precondition: set off");
  assert.ok(marks(travelling)[2], "precondition: a standing mark");
  const bought = buyBranch(travelling, 1, "fullHand").state;
  assert.notEqual(bought, travelling, "precondition: bought");
  assert.deepEqual(bought.ruleFaults, NONE);
  assertLoads(bought);
});

test("the return of a branch takes the entry of a rule that needs it", () => {
  const skills = {
    smallItemGathering: { practice: 100_000, ranks: { patrol: 1 } },
  };
  const program = programOf(rule(1, WANDER), rule(2, PATROL, CONTRADICTORY));
  const ended = end(sent(program, skills)).state;
  assert.ok(marks(ended)[2], "precondition: a standing mark");
  const returned = takeBackBranch(ended, 1, "patrol").state;
  assert.deepEqual(returned.ruleFaults, NONE);
  assertLoads(returned);
});

test("a reset takes the entries where it takes the counts or the characters", () => {
  const none = {
    characters: false,
    chest: false,
    maps: false,
    discoveries: false,
    programs: false,
  };
  const ended = end(counting()).state;
  for (const scope of ["programs", "characters"]) {
    const reset = resetByScope(
      ended,
      { ...none, [scope]: true },
      REAL_MS,
    ).state;
    assert.deepEqual(reset.ruleFaults, NONE, scope);
    assertLoads(reset);
  }
  const kept = resetByScope(ended, { ...none, chest: true }, REAL_MS).state;
  assert.deepEqual(marks(kept), { 2: covered(15_000) });
  const going = resetByScope(counting(), { ...none, programs: true }, REAL_MS);
  assert.deepEqual(marks(going.state), { 2: covered(5000) });
  assertLoads(going.state);
});

test("the screens read a standing mark with the numbers of the present program", () => {
  const start = advanceMinutes(withSticks(sent(THRESHOLD), 4), 3).state;
  assert.deepEqual(standingMarks(start, COPY), {}, "not standing yet");
  const standing = advanceMinutes(start, 20).state;
  const found = {
    kind: "threshold",
    item: "stick",
    needed: 6,
    neededBy: "rule",
    gatherer: 1,
    below: 4,
  };
  assert.deepEqual(standingMarks(standing, COPY), { 2: found });
  assert.deepEqual(standingMarks(standing, SAVED), {});

  const edited = setProgram(
    standing,
    programOf(gatherBelow(1, 3), ...THRESHOLD.groups[0].rules.slice(1)),
  ).state;
  assert.deepEqual(standingMarks(edited, COPY), {
    2: { ...found, below: 3 },
  });

  const ended = end(standing).state;
  assert.deepEqual(standingMarks(ended, SAVED), { 2: found });
  assert.deepEqual(standingMarks(ended, { ...SAVED, programId: 2 }), {});
});
