// „Ucisk — {rzecz}” in the pick of the rule panel: its group and its place in it, its icon, its price
// at the cell and at its target, the chosen action's field, its time, its greyed reasons, and its amber
// sign outside the minutes of an attack. The view computes these from the data; the expected words are
// written out here, not read from the code under test.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import {
  actionFieldValue,
  actionPriceText,
  actionTime,
} from "../../dist/browser/view/program-editor.js";
import {
  actionPickGroups,
  actionTargetStep,
} from "../../dist/browser/view/rule-picks.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const T0 = 1_760_000_000_000;
const EXPLORE = { kind: "explore" };
const ALWAYS = { kind: "always" };
const PRESSURE = { kind: "pressure", item: "bandage" };
const NOT_BOUGHT = "gałąź niewykupiona";
const NO_RUN = "wybierzesz w przejściu postaci, która ją kupiła";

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

/** A map run of the new character, which holds the Understanding of everything the data lists. */
function runningGame() {
  return send(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
    SENT,
    T0,
  ).state;
}

/** The map run's character with the branch „Ucisk” of „Opatrywanie małych ran” bought: 3 points of 60 practice. */
function withPressureBought(state) {
  return {
    ...state,
    run: {
      ...state.run,
      character: {
        ...state.run.character,
        skills: { tending: { practice: 60, ranks: { pressure: 1 } } },
      },
    },
  };
}

test("„Ucisk” stands in „Walka” after the spells of combat and before „Opatrz” and „Załóż”, with the icon of „Opatrz”", () => {
  // decision: D-290 "The pick of an action sets the actions in seven named groups: Ruch — „Eksploruj”, „Wędruj”, „Idź”, „Idź — ognisko”; Zbieranie — „Zbierz”, „Obchód”, „Odłup”, „Rozłup”, „Wyrzuć”; Ogień — „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal”, „Skrzesaj — ognisko”, „Skrzesaj”, „Zasil”; Żywność — „Zjedz”; Walka — „Uderz”, „Kopnij”, „Odskocz”, „Iskra”, „Podmuch”, „Zawierucha”, „Żar”, „Szron”, „Ucisk”, „Opatrz”, „Załóż”; Wytwarzanie — „Wytwórz”, „Napraw”, „Naostrz”, „Załataj”; and Czary — „Otul”, „Wyczuj”, „Odnów”, „Zaklnij płomykiem”, „Zaklnij żarem”, „Zaklnij szronem”, „Zaklnij ciepłem”."
  const groups = actionPickGroups(newKnowingGame(), EXPLORE);
  const combat = groups.find((group) => group.label === "Walka");
  assert.ok(combat, "the group „Walka” is in the pick");
  const labels = combat.cells.map((cell) => cell.label);
  const at = labels.indexOf("Odskocz");
  // The spells of combat (D-290, D-363) stand between „Odskocz” and „Ucisk”; „Opatrz” and „Załóż” end the group.
  assert.deepEqual(labels.slice(at), [
    "Odskocz",
    "Iskra (10 energii natury)",
    "Podmuch (20 energii natury)",
    "Zawierucha (30 energii natury)",
    "Żar (15 energii natury)",
    "Szron (25 energii natury)",
    "Ucisk",
    "Opatrz",
    "Załóż",
  ]);
  // The view draws the icon from the action's data; the pick's cell carries none (see the report).
  assert.equal(ACTIONS.pressure.icon, ACTIONS.tend.icon);
});

test("„Ucisk” has no price at its cell, and its cell is picked once the branch is bought", () => {
  // decision: D-363 "„Ucisk” with an item as the target is such an action too, its cell showing no price"
  const bought = withPressureBought(runningGame());
  assert.equal(actionPriceText(bought, "pressure"), null);
  const cell = cellsOf(actionPickGroups(bought, EXPLORE)).pressure;
  assert.deepEqual(
    [cell.label, cell.greyed, cell.reason],
    ["Ucisk", false, null],
  );
  assert.equal(
    cellsOf(actionPickGroups(bought, PRESSURE)).pressure.chosen,
    true,
  );
});

test("at its target, „Ucisk” shows the bandage with its price: „Opatrunek (1 opatrunek)”", () => {
  // decision: D-363 "An action whose price its target gives, „Wytwórz” and „Opatrz” with an item as the target, shows no price at its cell of the pick of actions; the pick of its target shows at each target the price of the action with that target, in brackets after the target's name"
  const targets = targetCells(withPressureBought(runningGame()), PRESSURE);
  const bandage = targets.find((cell) => cell.value === "bandage");
  assert.ok(bandage, "the bandage is a target of „Ucisk”");
  assert.deepEqual(
    [bandage.label, bandage.chosen, bandage.greyed],
    ["Opatrunek (1 opatrunek)", true, false],
  );
});

test("the chosen „Ucisk” shows its target and its price: „Ucisk — Opatrunek (1 opatrunek)”", () => {
  // decision: D-363 "„Ucisk” with an item as the target is such an action too, its cell showing no price and its target and the action chosen showing it, such as „Ucisk — Opatrunek (1 opatrunek)”"
  assert.equal(
    actionFieldValue(withPressureBought(runningGame()), PRESSURE),
    "Ucisk — Opatrunek (1 opatrunek)",
  );
});

test("the time of „Ucisk” is „tura”, in a map run and outside one", () => {
  // decision: D-293 "Beside a program rule's action, in its row and in the rule panel, stands the time one carrying out of the action takes, such as „10 min”, „tura” for an action of combat"
  assert.equal(
    actionTime(withPressureBought(runningGame()), "pressure"),
    "tura",
  );
  assert.equal(actionTime(newKnowingGame(), "pressure"), "tura");
});

test("„Ucisk” stands greyed „gałąź niewykupiona” in a map run of a character without the branch, and „wybierzesz w przejściu postaci, która ją kupiła” with no map run", () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason: a branch action the character of the map run has not bought, „gałąź niewykupiona”; such an action while the game holds no map run, „wybierzesz w przejściu postaci, która ją kupiła”"
  const during = cellsOf(actionPickGroups(runningGame(), EXPLORE)).pressure;
  assert.deepEqual([during.greyed, during.reason], [true, NOT_BOUGHT]);
  const outside = cellsOf(actionPickGroups(newKnowingGame(), EXPLORE)).pressure;
  assert.deepEqual([outside.greyed, outside.reason], [true, NO_RUN]);
});

test("outside the minutes of an attack a rule of „Ucisk” is amber with „tylko w walce”", () => {
  // decision: D-309 "Outside those minutes a combat rule whose condition holds is amber with the reason „tylko w walce”."
  const created = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
  ).state;
  const set = setProgram(
    created,
    programFromRules({ condition: ALWAYS, action: PRESSURE }),
  ).state;
  const started = send(set, SENT, T0).state;
  const signs = ruleSigns(withPressureBought(started));
  assert.deepEqual(signs.judgement.rules[1], {
    bar: "blocked",
    reason: "tylko w walce",
  });
});
