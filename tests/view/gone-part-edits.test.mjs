// The picks and the pure edits around an element the game no longer has (D-547, D-491): the groups
// of a pick hold today's choices with none chosen and the first group shown, a gone action or
// condition is replaced by the choice made, and the moving, wrapping, deleting and connective
// edits keep a gone part as it stands. The programs are written by hand; the expected values are
// written out, since the edits give a condition in the form the program check gives back.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  withConditionConnective,
  withConditionItem,
  withConditionKind,
  withConditionRow,
  withConditionRowMoved,
  withConditionValue,
  withConditionWrapped,
  withoutConditionBracket,
  withoutConditionRow,
} from "../../dist/browser/view/condition-edits.js";
import {
  withActionItem,
  withActionKind,
  withActionResource,
} from "../../dist/browser/view/program-editor.js";
import {
  actionPickGroups,
  actionTargetStep,
  conditionPickGroups,
  conditionTargetPick,
} from "../../dist/browser/view/rule-picks.js";
import { programFromRules, programRules } from "../sim/program-fixture.mjs";
import { all } from "../sim/reference-programs.mjs";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const STICK = { kind: "itemBelow", item: "stick", value: 5, opposite: true };
const GONE_ACTION = { gone: "Wytwórz — tłuk" };
const GONE_CONDITION = { gone: "Zbierz — Mech" };

/** A program of one group „Program” with one rule „{condition} → Eksploruj”, its group's condition given. */
function programOf(condition, groupCondition = ALWAYS) {
  const program = programFromRules({ condition, action: EXPLORE });
  return {
    ...program,
    groups: [{ ...program.groups[0], condition: groupCondition }],
  };
}

/** The condition of the one group of a program. */
const groupCondition = (program) => program.groups[0].condition;

/** The values of the cells of every group of a pick, in order. */
const cellValues = (groups) =>
  groups.flatMap((group) => group.cells.map((cell) => cell.value));

/** A program of one group with two rules, each „{action}” with the condition always. */
function programWithActions(first, second) {
  return programFromRules(
    { condition: ALWAYS, action: first },
    { condition: ALWAYS, action: second },
  );
}

test("a pick of a gone action holds the cells of today with none chosen, and the first group shown", () => {
  const state = newKnowingGame();
  const groups = actionPickGroups(state, GONE_ACTION);
  const held = actionPickGroups(state, EXPLORE);
  assert.deepEqual(cellValues(groups), cellValues(held));
  assert.equal(
    groups.flatMap((group) => group.cells).some((cell) => cell.chosen),
    false,
  );
  assert.deepEqual(
    groups.filter((group) => group.shown).map((group) => group.id),
    [groups[0].id],
  );
  assert.equal(JSON.stringify(groups).includes("tłuk"), false);
});

test("a pick of a gone condition holds the cells of today with none chosen, and the first group shown", () => {
  const state = newKnowingGame();
  const groups = conditionPickGroups(state, GONE_CONDITION);
  const held = conditionPickGroups(state, ALWAYS);
  assert.deepEqual(cellValues(groups), cellValues(held));
  assert.equal(
    groups.flatMap((group) => group.cells).some((cell) => cell.chosen),
    false,
  );
  assert.deepEqual(
    groups.filter((group) => group.shown).map((group) => group.id),
    [groups[0].id],
  );
  assert.equal(JSON.stringify(groups).includes("Mech"), false);
});

test("a gone action and a gone condition have no target to pick", () => {
  const state = newKnowingGame();
  assert.equal(conditionTargetPick(state, GONE_CONDITION), null);
  assert.equal(actionTargetStep(state, GONE_ACTION).takesTarget, false);
});

test("a pick of „Zbierz” over a gone action gives a rule that gathers, and the rule beside it stays gone", () => {
  const program = programWithActions(GONE_ACTION, GONE_ACTION);
  const result = withActionKind(program, 1, 0, "gather", ["stick"], []);
  assert.deepEqual(
    programRules(result).map((rule) => rule.action),
    [{ kind: "gather", resource: "stick" }, GONE_ACTION],
  );
});

test("a gone action keeps no resource or item of its own to change (refused, the edit gives null)", () => {
  const program = programWithActions(GONE_ACTION, EXPLORE);
  assert.equal(withActionResource(program, 1, 0, "berry"), null);
  assert.equal(withActionItem(program, 1, 0, "stick"), null);
});

test("a gone condition of the whole group is replaced by the kind chosen", () => {
  const program = programOf(ALWAYS, GONE_CONDITION);
  const result = withConditionKind(program, 1, null, "always", [], []);
  assert.deepEqual(groupCondition(result), ALWAYS);
});

test("a gone row inside a list is replaced by the kind chosen, the row beside it untouched", () => {
  const program = programOf(all(STICK, GONE_CONDITION));
  const result = withConditionKind(
    program,
    1,
    0,
    "awayFromCampfire",
    [],
    [],
    [1],
  );
  assert.deepEqual(
    programRules(result)[0].condition,
    all(STICK, { kind: "awayFromCampfire" }),
  );
});

test("moving a gone row swaps it with its neighbour and keeps it as it stands", () => {
  const program = programOf(all(GONE_CONDITION, STICK));
  const result = withConditionRowMoved(program, 1, 0, [0], 1);
  assert.deepEqual(
    programRules(result)[0].condition,
    all(STICK, GONE_CONDITION),
  );
});

test("wrapping a gone row puts it in a bracket of the other connective and keeps it", () => {
  const program = programOf(all(STICK, GONE_CONDITION));
  const result = withConditionWrapped(program, 1, 0, [1]);
  assert.deepEqual(
    programRules(result)[0].condition,
    all(STICK, {
      connective: "any",
      parts: [GONE_CONDITION],
    }),
  );
});

test("deleting a gone row takes it out, and the list left with one row collapses to that row", () => {
  const program = programOf(all(STICK, GONE_CONDITION));
  const result = withoutConditionRow(program, 1, 0, [1]);
  assert.deepEqual(programRules(result)[0].condition, STICK);
});

test("changing the connective of a list holding a gone part keeps the part", () => {
  const program = programOf(all(STICK, GONE_CONDITION));
  const result = withConditionConnective(program, 1, 0, [], "any");
  assert.deepEqual(programRules(result)[0].condition, {
    connective: "any",
    parts: [STICK, GONE_CONDITION],
  });
});

test("the fields of a gone row, its number and its item, are refused (the edit gives null)", () => {
  const program = programOf(all(STICK, GONE_CONDITION));
  assert.equal(withConditionValue(program, 1, 0, 5, [1]), null);
  assert.equal(withConditionItem(program, 1, 0, "berry", [1]), null);
});

test("a row added under a gone part, and a bracket taken off a gone row, are refused", () => {
  assert.equal(withConditionRow(programOf(GONE_CONDITION), 1, 0, []), null);
  assert.equal(
    withoutConditionBracket(programOf(all(STICK, GONE_CONDITION)), 1, 0, [1]),
    null,
  );
});
