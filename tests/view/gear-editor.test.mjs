// The program editor's cases of the gear (D-458, D-459, D-443, D-363): the condition „Miejsce wyposażenia” and its
// places, and the action „Załóż” with its targets, tested without a browser. The picks are read from
// rule-picks.ts, the sentences from rule-sentence.ts, and the time and price of „Załóż” from the
// editor's pure functions; the orders of the pick stand in program-editor.test.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { newGame } from "../../dist/browser/sim/game.js";
import {
  actionPriceText,
  actionTime,
  addRule,
  withActionKind,
} from "../../dist/browser/view/program-editor.js";
import {
  withConditionKind,
  withConditionPlace,
} from "../../dist/browser/view/condition-edits.js";
import {
  actionSentence,
  conditionSentence,
} from "../../dist/browser/view/rule-sentence.js";
import {
  actionPickGroups,
  actionTargetStep,
  conditionPickGroups,
  conditionTargetPick,
} from "../../dist/browser/view/rule-picks.js";
import { withNoItemFitting, WORN_PLACES } from "../sim/unfitted-fixture.mjs";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";

const RESOURCES_NONE = [];

/** A program of the new game with one more rule of group 1, and that rule's index in the group. */
function withNewRule() {
  const program = addRule(newGame().programs[0].program, 1);
  return { program, index: program.groups[0].rules.length - 1 };
}

/** The cells of a pick, by their value, as the editor's pick groups hold them. */
function cellsOf(groups) {
  return Object.fromEntries(
    groups.flatMap((group) => group.cells.map((cell) => [cell.value, cell])),
  );
}

/** The cells of the second step of an action's pick, or null where the action names no target (D-306). */
function targetCells(state, held) {
  const step = actionTargetStep(state, held);
  return step.takesTarget ? step.cells : null;
}

test("the condition „Miejsce wyposażenia” is offered once the Understanding holds it, and not before", () => {
  // decision: D-459 "The condition „Miejsce wyposażenia puste — {miejsce}” holds when the place it names holds nothing"
  const always = { kind: "always" };
  assert.equal(
    cellsOf(conditionPickGroups(newGame(), always)).emptyPlace,
    undefined,
  );
  const cell = cellsOf(
    conditionPickGroups(newKnowingGame(), always),
  ).emptyPlace;
  assert.equal(cell.label, "Miejsce wyposażenia");
  assert.equal(cell.greyed, false);
  assert.equal(cell.reason, null);
});

test("a new condition „Miejsce wyposażenia” starts with the first place an item fits, the main hand", () => {
  const { program, index } = withNewRule();
  const next = withConditionKind(
    program,
    1,
    index,
    "emptyPlace",
    RESOURCES_NONE,
    ["stick"],
  );
  assert.deepEqual(next.groups[0].rules[index].condition, {
    kind: "emptyPlace",
    place: "mainHand",
  });
});

test("the targets of „Miejsce wyposażenia” are the places some item fits, each place of the gear", () => {
  // decision: D-459 "A program names a place of the gear only by its kind, never by the number or the position of a pocket, and the targets of the condition are the places some item of the data fits, a place gaining its target when the first item starts to fit it."
  // „Plecy” comes last, as the last place of the data, because the item of „Plecy” fits it.
  const picks = conditionTargetPick(newKnowingGame(), {
    kind: "emptyPlace",
    place: "pocket",
  });
  assert.deepEqual(
    picks.map((cell) => cell.label),
    ["Ręka główna", "Druga ręka", "Głowa", "Tułów", "Nogi", "Kieszeń", "Plecy"],
  );
  assert.deepEqual(
    picks.map((cell) => cell.chosen),
    [false, false, false, false, false, true, false],
  );
  assert.ok(picks.every((cell) => !cell.greyed && cell.reason === null));
});

test("a place no item of the data fits is no target of „Miejsce wyposażenia”", async () => {
  // decision: D-459 "A program names a place of the gear only by its kind, never by the number or the position of a pocket, and the targets of the condition are the places some item of the data fits, a place gaining its target when the first item starts to fit it."
  await withNoItemFitting(WORN_PLACES, () => {
    const picks = conditionTargetPick(newKnowingGame(), {
      kind: "emptyPlace",
      place: "pocket",
    });
    assert.deepEqual(
      picks.map((cell) => cell.label),
      ["Ręka główna", "Kieszeń"],
    );
  });
});

test("the sentence of „Miejsce wyposażenia” names its place: „Miejsce wyposażenia puste — Ręka główna”, „Miejsce wyposażenia puste — Kieszeń”", () => {
  assert.equal(
    conditionSentence({ kind: "emptyPlace", place: "mainHand" }),
    "Miejsce wyposażenia puste — Ręka główna",
  );
  assert.equal(
    conditionSentence({ kind: "emptyPlace", place: "pocket" }),
    "Miejsce wyposażenia puste — Kieszeń",
  );
});

test("choosing another place changes only the place; the same place commits nothing", () => {
  const { program, index } = withNewRule();
  const set = withConditionKind(
    program,
    1,
    index,
    "emptyPlace",
    RESOURCES_NONE,
    ["stick"],
  );
  assert.deepEqual(
    withConditionPlace(set, 1, index, "pocket").groups[0].rules[index]
      .condition,
    { kind: "emptyPlace", place: "pocket" },
  );
  assert.equal(withConditionPlace(set, 1, index, "mainHand"), null);
  // A condition of another kind takes no place.
  assert.equal(withConditionPlace(program, 1, index, "pocket"), null);
});

test("the action „Załóż” takes the items whose row names a place, and no others", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  const picks = targetCells(newKnowingGame(), {
    kind: "equip",
    item: "bandage",
  });
  // The club holds the main hand too, so „Załóż” takes it as a target (D-458, the data's row), and the
  // poultice takes a pocket beside the bandage (D-456). Every item whose row names a place is a target,
  // in the order of the data: the stone knife, the spear, the fang knife, the clothing, the shield
  // and the breastplate among them, and the hatchet after them, then the carrier of „Plecy”, the last
  // row of the data, which fits the back and so is a target too.
  assert.deepEqual(
    picks.map((cell) => cell.label),
    [
      "Patyk",
      "Tłuk",
      "Opatrunek",
      "Okład z ziół",
      "Kamienny nóż",
      "Włócznia",
      "Nóż z kła",
      "Miecz",
      "Czapka z włókna",
      "Kaftan z włókna",
      "Nogawice z włókna",
      "Kaftan ze skóry",
      "Kaftan z futra",
      "Tarcza ze skóry",
      "Napierśnik",
      "Toporek",
      "Kilof",
      "Żelazny kilof",
      "Nosidło ze skóry",
    ],
  );
  assert.deepEqual(
    picks.map((cell) => cell.chosen),
    [
      false,
      false,
      true,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
      false,
    ],
  );
  assert.equal(ITEMS.stick.fits, "mainHand");
  assert.equal(ITEMS.bandage.fits, "pocket");
});

test("„Załóż” sits at the end of „Walka”, after „Odskocz” and the spells of combat", () => {
  const group = actionPickGroups(newKnowingGame(), { kind: "explore" }).find(
    (named) => named.label === "Walka",
  );
  assert.deepEqual(
    group.cells.map((cell) => cell.label),
    [
      "Uderz",
      "Rzuć",
      "Kopnij",
      "Kopnij w łapę",
      "Odskocz",
      "Iskra (10 energii natury)",
      "Podmuch (20 energii natury)",
      "Zawierucha (30 energii natury)",
      "Żar (15 energii natury)",
      "Szron (25 energii natury)",
      "Ucisk",
      "Opatrz",
      "Załóż",
    ],
  );
});

test("„Załóż” takes 1 min and no price; its sentence names the item it puts on", () => {
  const state = newKnowingGame();
  assert.equal(actionTime(state, "equip"), "1 min");
  assert.equal(actionPriceText(state, "equip", "stick"), null);
  assert.equal(
    actionSentence({ kind: "equip", item: "stick" }),
    "Załóż — Patyk",
  );
});

test("choosing „Załóż” takes its first target the Understanding holds, and the target changes the rule", () => {
  const { program, index } = withNewRule();
  assert.deepEqual(
    withActionKind(program, 1, index, "equip", RESOURCES_NONE, ["bandage"])
      .groups[0].rules[index].action,
    { kind: "equip", item: "bandage" },
  );
  assert.equal(
    withActionKind(program, 1, index, "equip", RESOURCES_NONE, []),
    null,
  );
});
