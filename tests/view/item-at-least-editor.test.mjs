// The editor's rules of the condition „Zapas” in its direction „co najmniej” (D-376, D-423, D-289,
// D-290), tested without a browser: its start, its number, its targets, its greyed pick and its
// sentence. The pick is read from rule-picks.ts, the sentences from rule-sentence.ts, and the rows that
// draw them stand in program-editor.test.mjs and rule-editor.test.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import {
  offeredItems,
  readNumberField,
} from "../../dist/browser/view/program-editor.js";
import {
  withConditionDirection,
  withConditionItem,
  withConditionKind,
  withConditionValue,
} from "../../dist/browser/view/condition-edits.js";
import {
  conditionSentence,
  ruleSentence,
} from "../../dist/browser/view/rule-sentence.js";
import {
  conditionPickGroups,
  conditionTargetPick,
} from "../../dist/browser/view/rule-picks.js";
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
function cellsOf(groups) {
  return Object.fromEntries(
    groups.flatMap((group) => group.cells.map((cell) => [cell.value, cell])),
  );
}

/** „Zapas” picked over the first rule, then switched to „co najmniej”. */
function pickedAtLeast(items) {
  const picked = withConditionKind(THREE, 1, 0, "itemBelow", LAS, items);
  return withConditionDirection(picked, 1, 0, true);
}

// Written by hand, from the data's definition of the condition: a condition whose item is the
// first known one, with its number 8 at the start in both directions (D-376, D-423).
test("„Zapas” starts with 8 pieces of Patyk where the character knows Patyk, in „poniżej” and in „co najmniej”", () => {
  // decision: D-423 "A new condition „Zapas” starts with the item the game's data names as its default, Patyk, beside its default number 8, where the character knows that item"
  // decision: D-423 "„Zapas” is one condition with the directions „poniżej” and „co najmniej”, known from the first finished exploration (D-121), and it starts with the number 8 in both."
  const picked = withConditionKind(THREE, 1, 0, "itemBelow", LAS, [
    "stick",
    "berry",
  ]);
  assert.deepEqual(ruleCondition(picked), {
    kind: "itemBelow",
    item: "stick",
    value: 8,
  });
  assert.deepEqual(ruleCondition(pickedAtLeast(["stick", "berry"])), {
    kind: "itemBelow",
    item: "stick",
    value: 8,
    opposite: true,
  });
  // Patyk wherever it stands among the items offered, not the first of them.
  assert.equal(ruleCondition(pickedAtLeast(["berry", "stick"])).item, "stick");
});

test("„Zapas co najmniej” without Patyk among the known items starts with the first of them in the data's order", () => {
  // decision: D-423 "Where the character does not know it, the condition starts with the first item the character knows, in the order of the game's data."
  const startedWith = (items) => ruleCondition(pickedAtLeast(items)).item;
  assert.equal(startedWith(["berry", "moss"]), "berry");
  assert.equal(startedWith(["fiber", "moss"]), "fiber");
});

test("„Zapas” is not chosen while the character knows no item to name", () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  assert.equal(withConditionKind(THREE, 1, 0, "itemBelow", LAS, []), null);
});

test("a switch between „poniżej” and „co najmniej” keeps the item and the number, and a fresh pick of „Zapas” starts in „poniżej”", () => {
  // decision: D-306 "Where a condition has two directions, „poniżej” and „co najmniej” or a pair of its own such as „jest” and „nie ma”, its pick holds the switch of the direction under the list of the conditions and above the number field and the target, and a change of the direction keeps the number and the target."
  // decision: D-306 "A condition freshly picked stands in the direction „poniżej” where it takes a number"
  // decision: D-423 "A new condition „Zapas” starts with the item the game's data names as its default, Patyk, beside its default number 8, where the character knows that item"
  const picked = withConditionKind(THREE, 1, 0, "itemBelow", LAS, ["berry"]);
  const below = withConditionValue(picked, 1, 0, 3);
  const atLeast = withConditionDirection(below, 1, 0, true);
  assert.deepEqual(ruleCondition(atLeast), {
    kind: "itemBelow",
    item: "berry",
    value: 3,
    opposite: true,
  });
  assert.deepEqual(
    ruleCondition(withConditionDirection(atLeast, 1, 0, false)),
    { kind: "itemBelow", item: "berry", value: 3 },
  );
  const other = withConditionKind(atLeast, 1, 0, "satietyBelow", LAS, [
    "berry",
  ]);
  const again = withConditionKind(other, 1, 0, "itemBelow", LAS, ["berry"]);
  assert.deepEqual(ruleCondition(again), {
    kind: "itemBelow",
    item: "berry",
    value: 8,
  });
});

test("the number of „Zapas co najmniej” runs from 0 to 50 by 1, starts at 8, and the field clamps to that", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1"
  // decision: D-376 "It is „Zapas” in the direction „co najmniej”, with the range, the step and the first number of „Zapas”."
  const number = CONDITIONS.itemBelow;
  assert.equal(number.min, 0);
  assert.equal(number.max, 50);
  assert.equal(number.step, 1);
  assert.equal(number.defaultValue, 8);
  assert.deepEqual(readNumberField("0", 8, number), {
    value: 0,
    commit: true,
  });
  assert.deepEqual(readNumberField("-7", 0, number), {
    value: 0,
    commit: false,
  });
  assert.deepEqual(readNumberField("51", 8, number), {
    value: 50,
    commit: true,
  });
  assert.deepEqual(readNumberField("7", 8, number), {
    value: 7,
    commit: true,
  });
  const atStart = pickedAtLeast(["stick"]);
  assert.deepEqual(ruleCondition(withConditionValue(atStart, 1, 0, 5)), {
    kind: "itemBelow",
    item: "stick",
    value: 5,
    opposite: true,
  });
});

test("the targets of „Zapas co najmniej” are the backpack items the character knows", () => {
  // decision: D-423 "Its targets are the items of the backpack that the character knows."
  const held = { kind: "itemBelow", item: "stick", value: 3, opposite: true };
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
  const atLeast = pickedAtLeast(["stick"]);
  assert.deepEqual(ruleCondition(withConditionItem(atLeast, 1, 0, "berry")), {
    kind: "itemBelow",
    item: "berry",
    value: 8,
    opposite: true,
  });
  assert.equal(withConditionItem(atLeast, 1, 0, "stick"), null);
});

test("with no target to point at, „Zapas” stands greyed: „nie znasz jeszcze celu”", () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason: a branch action the character of the map run has not bought, „gałąź niewykupiona”; such an action while the game holds no map run, „wybierzesz w przejściu postaci, która ją kupiła”; „Idź”, „Zbierz”, „Obchód”, „Tu leży” and „Zapas” with no target to point at, „nie znasz jeszcze celu”"
  const bare = cellsOf(conditionPickGroups(knowing([]), ALWAYS));
  assert.equal(bare.itemBelow.greyed, true);
  assert.equal(bare.itemBelow.reason, NO_TARGET);
  const one = cellsOf(conditionPickGroups(knowing(["stick"]), ALWAYS));
  assert.equal(one.itemBelow.greyed, false);
  assert.equal(one.itemBelow.reason, null);
});

test("„Zapas” stands in the pick once, with „Wolne miejsca w plecaku” after it", () => {
  // decision: D-290 "The pick of a condition sets the conditions in four named groups: Ciało — Temperatura, Sytość, Zdrowie, Energia natury, Miejsce wyposażenia; Plecak — Zapas, Wolne miejsca w plecaku; Teren — Tu leży, Czas palenia ogniska, Ognisko tutaj; and Inne — Zawsze, Zdrowie przeciwnika."
  const backpack = conditionPickGroups(knowing(["stick"]), ALWAYS).find(
    (group) => group.label === "Plecak",
  );
  // The data still hold the old condition of the stock from a number up, which this case passes over.
  assert.deepEqual(
    backpack.cells
      .filter((cell) => cell.value !== "itemAtLeast")
      .map((cell) => cell.label),
    ["Zapas", "Wolne miejsca w plecaku"],
  );
});

test("a row reads „Zapas co najmniej 5 szt. · Patyk”, with the item as its target", () => {
  // decision: D-288 "A rule's row reads as a sentence"
  const condition = {
    kind: "itemBelow",
    item: "stick",
    value: 5,
    opposite: true,
  };
  assert.equal(
    conditionSentence(condition),
    "Zapas co najmniej 5 szt. · Patyk",
  );
  assert.deepEqual(
    ruleSentence({
      id: 1,
      condition,
      action: { kind: "explore" },
    }).condition,
    "Zapas co najmniej 5 szt. · Patyk",
  );
  assert.equal(conditionSentence(ALWAYS), CONDITIONS.always.label);
});
