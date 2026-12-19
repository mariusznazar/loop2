// The mark beside each condition of a program rule and rule group, from the one function that judges
// the program: whether the condition holds now, in the shape of the condition, every part counted as
// the pick counts it, a part after one that already decided its list included (D-300, D-491).
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { judgeProgram } from "../../dist/browser/sim/program.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const map = MAPS.forest;
const ALWAYS = { kind: "always" };
const NEVER = { kind: "hereBelow", resource: "stick", value: 0 };
const all = (...parts) => ({ connective: "all", parts });
const any = (...parts) => ({ connective: "any", parts });
const rule = (id, condition, action) => ({ id, condition, action });
const group = (id, condition, rules) => ({
  id,
  name: `Group ${id}`,
  condition,
  rules,
});
const program = (...groups) => ({
  tripPlan: { take: [], bring: [] },
  nextGroupId: 100,
  nextRuleId: 1000,
  groups,
});
const WAIT = { kind: "explore" };

/** A fresh map run of the forest at minute 0, the character on a tile not yet revealed. */
function freshRun() {
  return newMapRun(map, 3, programFromRules(), {
    mapId: "forest",
    characterId: 1,
  }).run;
}

/** The marks of a judgement, which must carry them. */
function marksOf(judged) {
  assert.ok(judged.marks, "the judgement carries the marks of its conditions");
  return judged.marks;
}

test("a condition of the closed list is marked by whether it holds now", () => {
  // decision: D-300 "In the editing of a rule or rule group of the copy, during a manual map run and on its screen after its end"
  const marks = marksOf(
    judgeProgram(
      freshRun(),
      program(
        group(1, ALWAYS, [rule(11, ALWAYS, WAIT), rule(12, NEVER, WAIT)]),
      ),
    ),
  );
  assert.equal(marks.groups[1], true, "the group's condition holds");
  assert.equal(marks.rules[11], true, "the rule's condition holds");
  assert.equal(marks.rules[12], false, "the rule's condition does not");
});

test("a list is marked in its shape, the parts after one that decided it included", () => {
  // decision: D-300 "In the editing of a rule or rule group of the copy, during a manual map run and on its screen after its end"
  // decision: D-491 "A condition of several is a list with one connective, „wszystkie” for AND or „którykolwiek” for OR"
  const judged = judgeProgram(
    freshRun(),
    program(
      group(1, ALWAYS, [
        rule(11, all(NEVER, ALWAYS), WAIT),
        rule(12, any(ALWAYS, NEVER), WAIT),
        rule(13, all(ALWAYS, any(NEVER, ALWAYS)), WAIT),
      ]),
    ),
  );
  const marks = marksOf(judged);
  assert.deepEqual(marks.rules[11], { parts: [false, true] });
  assert.deepEqual(marks.rules[12], { parts: [true, false] });
  assert.deepEqual(marks.rules[13], {
    parts: [true, { parts: [false, true] }],
  });
  assert.equal(judged.winner?.id, 12, "the marks leave the pick as it was");
});

test("the marks of a group and of its rules stand where the group does not hold, the bar staying unmet", () => {
  // decision: D-300 "In the editing of a rule or rule group of the copy, during a manual map run and on its screen after its end"
  const judged = judgeProgram(
    freshRun(),
    program(group(1, all(ALWAYS, NEVER), [rule(11, ALWAYS, WAIT)])),
  );
  assert.equal(judged.groups[1], "unmet");
  const marks = marksOf(judged);
  assert.deepEqual(marks.groups[1], { parts: [true, false] });
  assert.equal(marks.rules[11], true);
});

test("a condition on the health of the side that picks is marked in the context it is judged in", () => {
  // decision: D-300 "In the editing of a rule or rule group of the copy, during a manual map run and on its screen after its end"
  const healthBelow = { kind: "healthBelow", value: 50 };
  const hurt = judgeProgram(
    freshRun(),
    program(group(1, ALWAYS, [rule(11, healthBelow, WAIT)])),
    { combat: { health: 40, opponentHealth: 24 } },
  );
  assert.equal(marksOf(hurt).rules[11], true, "40 is below 50");
  const healthy = judgeProgram(
    freshRun(),
    program(group(1, ALWAYS, [rule(12, healthBelow, WAIT)])),
    { combat: { health: 60, opponentHealth: 24 } },
  );
  assert.equal(marksOf(healthy).rules[12], false, "60 is not below 50");
});
