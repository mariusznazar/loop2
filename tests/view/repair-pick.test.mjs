// „Napraw — {rzecz}” and „Uderz — {rzecz}” in the pick of the rule panel: the group and the place of each
// cell, the price at the cell and at the targets, the targets themselves, and the action chosen. The
// view computes these from the data; the expected words are written out here, not read from the code
// under test.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import {
  actionFieldValue,
  actionPriceText,
} from "../../dist/browser/view/program-editor.js";
import {
  actionPickGroups,
  actionTargetStep,
} from "../../dist/browser/view/rule-picks.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const T0 = 1_760_000_000_000;
const EXPLORE = { kind: "explore" };
const REPAIR = { kind: "repair", item: "club" };
const STRIKE = { kind: "strike", item: "stick" };

/** The cells of the group of the pick that bears `name`, by their labels. */
function groupLabels(groups, name) {
  const group = groups.find((named) => named.label === name);
  assert.ok(group, `the group „${name}” is in the pick`);
  return group.cells.map((cell) => cell.label);
}

/** Every cell of a pick, flat, by its value. */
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

/**
 * A map run of a new craftsman, which holds the Understanding of everything the data lists. „Napraw”
 * is open to the craftsman alone among the archetypes (D-120): the tree of its branch is one of its
 * predispositions.
 */
function runningGame() {
  return send(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala", "craftsman").state,
    SENT,
    T0,
  ).state;
}

/** The map run's character with the branch „Naprawa” of „Wytwarzanie broni” bought: 3 points of 35 practice. */
function withRepairBought(state) {
  return {
    ...state,
    run: {
      ...state.run,
      character: {
        ...state.run.character,
        skills: { weaponCrafting: { practice: 35, ranks: { repair: 1 } } },
      },
    },
  };
}

test("„Napraw” stands in „Wytwarzanie” right after „Wytwórz”, and „Uderz” stands in „Walka” first, each as one cell", () => {
  // decision: D-290 "The pick of an action sets the actions in seven named groups: Ruch — „Eksploruj”, „Wędruj”, „Idź”, „Idź — ognisko”; Zbieranie — „Zbierz”, „Obchód”, „Odłup”, „Rozłup”, „Wyrzuć”; Ogień — „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal”, „Skrzesaj — ognisko”, „Skrzesaj”, „Zasil”; Żywność — „Zjedz”; Walka — „Uderz”, „Kopnij”, „Odskocz”, „Iskra”, „Podmuch”, „Zawierucha”, „Żar”, „Szron”, „Ucisk”, „Opatrz”, „Załóż”; Wytwarzanie — „Wytwórz”, „Napraw”, „Naostrz”, „Załataj”; and Czary — „Otul”, „Wyczuj”, „Odnów”, „Zaklnij płomykiem”, „Zaklnij żarem”, „Zaklnij szronem”, „Zaklnij ciepłem”."
  const groups = actionPickGroups(newKnowingGame(), EXPLORE);
  const crafting = groupLabels(groups, "Wytwarzanie");
  assert.equal(crafting[crafting.indexOf("Wytwórz") + 1], "Napraw");
  assert.deepEqual(crafting, [
    "Wytwórz",
    "Napraw",
    "Naostrz",
    "Załataj",
    "Przekuj",
  ]);
  const combat = groupLabels(groups, "Walka");
  assert.equal(combat[0], "Uderz");
  assert.ok(
    !combat.includes("Napraw"),
    "„Napraw” does not stand beside the strike",
  );
  const labels = groups.flatMap((group) =>
    group.cells.map((cell) => cell.label),
  );
  assert.equal(
    labels.filter((label) => label.startsWith("Uderz")).length,
    1,
    "the strike is one cell, not one for each weapon",
  );
  assert.equal(
    labels.filter((label) => label.startsWith("Napraw")).length,
    1,
    "the repair is one cell, not one for each target",
  );
});

test("„Napraw” has no price at its cell, and its cell is picked once the branch is bought", () => {
  // decision: D-363 "An action whose price its target gives, „Wytwórz” and „Opatrz” with an item as the target, shows no price at its cell of the pick of actions; the pick of its target shows at each target the price of the action with that target, in brackets after the target's name"
  const bought = withRepairBought(runningGame());
  assert.equal(actionPriceText(bought, "repair"), null);
  const cell = cellsOf(actionPickGroups(bought, EXPLORE)).repair;
  assert.deepEqual(
    [cell.label, cell.greyed, cell.reason],
    ["Napraw", false, null],
  );
  assert.equal(cellsOf(actionPickGroups(bought, REPAIR)).repair.chosen, true);
});

test("at its target, „Napraw” shows the club with its price, „Tłuk (1 sznur)”, and the stick, which has no mark of repair, is no target", () => {
  // decision: D-363 "An action whose price its target gives, „Wytwórz” and „Opatrz” with an item as the target, shows no price at its cell of the pick of actions; the pick of its target shows at each target the price of the action with that target, in brackets after the target's name"
  const targets = targetCells(withRepairBought(runningGame()), REPAIR);
  const club = targets.find((cell) => cell.value === "club");
  assert.ok(club, "the club is a target of „Napraw”");
  assert.deepEqual(
    [club.label, club.chosen, club.greyed],
    ["Tłuk (1 sznur)", true, false],
  );
  assert.equal(
    targets.find((cell) => cell.value === "stick"),
    undefined,
    "the stick carries no mark of repair, so it is no target",
  );
});

test("the chosen „Napraw” shows its target and its price: „Napraw — Tłuk (1 sznur)”", () => {
  // decision: D-363 "„Ucisk” with an item as the target is such an action too, its cell showing no price and its target and the action chosen showing it, such as „Ucisk — Opatrunek (1 opatrunek)”, and so is „Napraw”, whose price with each target is one rope, such as „Napraw — Tłuk (1 sznur)”"
  assert.equal(
    actionFieldValue(withRepairBought(runningGame()), REPAIR),
    "Napraw — Tłuk (1 sznur)",
  );
});

test("„Uderz” has no price at its cell, and its targets are the weapons of the data, „Patyk”, „Tłuk”, „Kamienny nóż”, „Włócznia”, „Nóż z kła” and „Miecz”, each with no price", () => {
  // decision: D-363 "The rule panel shows beside an action what it costs, read from the game's data, in brackets after the action's name, in the same text as the name, so that it takes the name's role and dims with a greyed cell"
  // decision: D-290 "The pick of an action sets the actions in seven named groups: Ruch — „Eksploruj”, „Wędruj”, „Idź”, „Idź — ognisko”; Zbieranie — „Zbierz”, „Obchód”, „Odłup”, „Rozłup”, „Wyrzuć”; Ogień — „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal”, „Skrzesaj — ognisko”, „Skrzesaj”, „Zasil”; Żywność — „Zjedz”; Walka — „Uderz”, „Kopnij”, „Odskocz”, „Iskra”, „Podmuch”, „Zawierucha”, „Żar”, „Szron”, „Ucisk”, „Opatrz”, „Załóż”; Wytwarzanie — „Wytwórz”, „Napraw”, „Naostrz”, „Załataj”; and Czary — „Otul”, „Wyczuj”, „Odnów”, „Zaklnij płomykiem”, „Zaklnij żarem”, „Zaklnij szronem”, „Zaklnij ciepłem”."
  const state = newKnowingGame();
  assert.equal(actionPriceText(state, "strike"), null);
  assert.equal(actionPriceText(state, "strike", "stick"), null);
  assert.equal(actionPriceText(state, "strike", "club"), null);
  const cell = cellsOf(actionPickGroups(state, EXPLORE)).strike;
  assert.deepEqual(
    [cell.label, cell.greyed, cell.reason],
    ["Uderz", false, null],
  );
  const targets = targetCells(state, STRIKE);
  assert.deepEqual(
    targets.map((target) => [target.label, target.greyed]),
    [
      ["Patyk", false],
      ["Tłuk", false],
      ["Kamienny nóż", false],
      ["Włócznia", false],
      ["Nóż z kła", false],
      ["Miecz", false],
    ],
  );
  assert.deepEqual(
    targets.map((target) => target.chosen),
    [true, false, false, false, false, false],
    "the held target, the stick, is the chosen one",
  );
  assert.equal(actionFieldValue(state, STRIKE), "Uderz — Patyk");
});
