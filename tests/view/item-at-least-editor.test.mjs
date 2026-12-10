// The editor's rules of the condition „Mam co najmniej” (D-376, D-423, D-289, D-290), tested without a
// browser: its start, its number, its targets, its greyed pick and its sentence. The pick and the rows
// that draw them stand in program-editor.test.mjs and rule-editor.test.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import {
  conditionFields,
  conditionPick,
  conditionSentence,
  conditionTargetPick,
  offeredItems,
  readNumberField,
  ruleSentence,
  withConditionItem,
  withConditionKind,
  withConditionValue,
} from "../../dist/browser/view/program-editor.js";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";

const LAS = ["stick", "berry", "moss", "fiber"];
const ALWAYS_EXPLORE = {
  id: 1,
  condition: { kind: "always" },
  action: { kind: "explore" },
};
const THREE = {
  groups: [
    {
      id: 1,
      name: "Program",
      condition: { kind: "always" },
      rules: [ALWAYS_EXPLORE],
    },
  ],
  tripPlan: { take: [], bring: [] },
  nextGroupId: 2,
  nextRuleId: 2,
};
const ALWAYS = { kind: "always" };
const NO_TARGET = "nie znasz jeszcze celu";

/** The state with the given items in the Understanding, the rest of the knowledge as a new knowing game has it. */
function knowing(items) {
  const state = newKnowingGame();
  return { ...state, understanding: { ...state.understanding, items } };
}

/** The condition of the first rule of the only group, after the edit. */
function ruleCondition(program) {
  return program.groups[0].rules[0].condition;
}

/** Every cell of a pick, flat, by its value. */
function cellsOf(sections) {
  return Object.fromEntries(
    sections.flatMap((section) =>
      section.cells.map((cell) => [cell.value, cell]),
    ),
  );
}

// Written by hand, from the data's definition of the condition: a condition whose item is the
// first known one, with its number 1 at the start (D-376, D-423).
test("„Mam co najmniej” starts with 1 piece of Patyk where the character knows Patyk", () => {
  // decision: D-423 "A new condition „Mam co najmniej” starts with Patyk, beside the number 1, where the character knows Patyk, and else with the first item the character knows, in the order of the game's data."
  // decision: D-376 "It is „Mam co najmniej”, from 1 to 50 pieces in steps of 1, with 1 at first."
  const started = withConditionKind(THREE, 1, 0, "itemAtLeast", LAS, [
    "stick",
    "berry",
  ]);
  assert.deepEqual(ruleCondition(started), {
    kind: "itemAtLeast",
    item: "stick",
    value: 1,
  });
  // Patyk wherever it stands among the items offered, not the first of them.
  const later = withConditionKind(THREE, 1, 0, "itemAtLeast", LAS, [
    "berry",
    "stick",
  ]);
  assert.equal(ruleCondition(later).item, "stick");
});

test("„Mam co najmniej” without Patyk among the known items starts with the first of them in the data's order", () => {
  // decision: D-423 "A new condition „Mam co najmniej” starts with Patyk, beside the number 1, where the character knows Patyk, and else with the first item the character knows, in the order of the game's data."
  const startedWith = (items) =>
    ruleCondition(withConditionKind(THREE, 1, 0, "itemAtLeast", LAS, items))
      .item;
  assert.equal(startedWith(["berry", "moss"]), "berry");
  assert.equal(startedWith(["fiber", "moss"]), "fiber");
});

test("„Mam co najmniej” is not chosen while the character knows no item to name", () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  assert.equal(withConditionKind(THREE, 1, 0, "itemAtLeast", LAS, []), null);
});

test("a switch between „Mam co najmniej” and „Zapas poniżej” builds a fresh condition of the kind picked", () => {
  // decision: D-376 "It is „Mam co najmniej”, from 1 to 50 pieces in steps of 1, with 1 at first."
  // decision: D-423 "A new condition „Zapas poniżej” starts with the item the game's data names as its default, Patyk, beside its default number 8, where the character knows that item"
  const below = withConditionKind(THREE, 1, 0, "itemBelow", LAS, ["berry"]);
  assert.deepEqual(ruleCondition(below), {
    kind: "itemBelow",
    item: "berry",
    value: 8,
  });
  const atLeast = withConditionKind(below, 1, 0, "itemAtLeast", LAS, ["berry"]);
  assert.deepEqual(ruleCondition(atLeast), {
    kind: "itemAtLeast",
    item: "berry",
    value: 1,
  });
  const backAgain = withConditionKind(atLeast, 1, 0, "itemBelow", LAS, [
    "berry",
  ]);
  assert.deepEqual(ruleCondition(backAgain), {
    kind: "itemBelow",
    item: "berry",
    value: 8,
  });
});

test("the number of „Mam co najmniej” runs from 1 to 50 by 1, starts at 1, and the field clamps to that", () => {
  // decision: D-376 "It is „Mam co najmniej”, from 1 to 50 pieces in steps of 1, with 1 at first."
  const number = CONDITIONS.itemAtLeast;
  assert.equal(number.min, 1);
  assert.equal(number.max, 50);
  assert.equal(number.step, 1);
  assert.equal(number.defaultValue, 1);
  assert.deepEqual(readNumberField("0", 1, number), {
    value: 1,
    commit: false,
  });
  assert.deepEqual(readNumberField("-7", 1, number), {
    value: 1,
    commit: false,
  });
  assert.deepEqual(readNumberField("51", 1, number), {
    value: 50,
    commit: true,
  });
  assert.deepEqual(readNumberField("7", 1, number), {
    value: 7,
    commit: true,
  });
  const atStart = withConditionKind(THREE, 1, 0, "itemAtLeast", LAS, ["stick"]);
  assert.deepEqual(ruleCondition(withConditionValue(atStart, 1, 0, 5)), {
    kind: "itemAtLeast",
    item: "stick",
    value: 5,
  });
});

test("the targets of „Mam co najmniej” are the backpack items the character knows, as those of „Zapas poniżej”", () => {
  // decision: D-423 "Its targets are the items of the backpack that the character knows, as those of „Zapas poniżej”."
  const held = { kind: "itemAtLeast", item: "stick", value: 3 };
  const state = knowing(["stick", "berry", "moss"]);
  assert.deepEqual(offeredItems(state), ["stick", "berry", "moss"]);
  const targets = conditionTargetPick(state, held);
  assert.deepEqual(
    targets.map((cell) => [cell.value, cell.chosen, cell.greyed]),
    [
      ["stick", true, false],
      ["berry", false, false],
      ["moss", false, false],
    ],
  );
  const atLeast = withConditionKind(THREE, 1, 0, "itemAtLeast", LAS, ["stick"]);
  assert.deepEqual(ruleCondition(withConditionItem(atLeast, 1, 0, "berry")), {
    kind: "itemAtLeast",
    item: "berry",
    value: 1,
  });
  assert.equal(withConditionItem(atLeast, 1, 0, "stick"), null);
});

test("„Mam co najmniej” has a number and a target in its fields, as „Zapas poniżej” has", () => {
  assert.deepEqual(
    conditionFields({ kind: "itemAtLeast", item: "stick", value: 1 }),
    ["condition", "number", "conditionTarget"],
  );
});

test("with no target to point at, „Mam co najmniej” stands greyed: „nie znasz jeszcze celu”", () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  // decision: D-289 "„Mam co najmniej” with no target to point at stands greyed with „nie znasz jeszcze celu”, as „Zapas poniżej” does."
  const bare = cellsOf(conditionPick(knowing([]), ALWAYS));
  assert.equal(bare.itemAtLeast.greyed, true);
  assert.equal(bare.itemAtLeast.reason, NO_TARGET);
  const one = cellsOf(conditionPick(knowing(["stick"]), ALWAYS));
  assert.equal(one.itemAtLeast.greyed, false);
  assert.equal(one.itemAtLeast.reason, null);
});

test("„Mam co najmniej” stands in the pick right after „Zapas poniżej”", () => {
  // decision: D-290 "It sets the conditions in two columns, in sections with no names set apart by a line: Zawsze; Temperatura, Sytość, Zdrowie, Energia natury, Puste; Zapas, Mam co najmniej, Tu leży"
  const world = conditionPick(knowing(["stick"]), ALWAYS).find((section) =>
    section.cells.some((cell) => cell.value === "itemBelow"),
  );
  assert.deepEqual(
    world.cells.map((cell) => cell.label),
    [
      "Zapas poniżej",
      "Mam co najmniej",
      "Tu leży mniej niż",
      "Zostało mniej niż — ognisko",
      "Z dala od — ognisko",
    ],
  );
});

test("a row reads „Mam co najmniej 5 szt. · Patyk”, with the item as its target", () => {
  // decision: D-288 "A rule's row reads as a sentence and the window of the rule changes it"
  const condition = { kind: "itemAtLeast", item: "stick", value: 5 };
  assert.equal(conditionSentence(condition), "Mam co najmniej 5 szt. · Patyk");
  assert.deepEqual(
    ruleSentence({
      id: 1,
      condition,
      action: { kind: "explore" },
    }).condition,
    "Mam co najmniej 5 szt. · Patyk",
  );
  assert.equal(conditionSentence(ALWAYS), CONDITIONS.always.label);
});
