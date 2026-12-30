// The variables in the editing of a rule of a function (D-1203) on jsdom through
// tests/view/page-document.mjs: a function unfolded in a program on Programy, whose rule is edited over the
// real acts of the program panel. The look, the phone layout and the walk of a player belong to the browser.
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import {
  ALWAYS,
  functionOf,
  gameWith,
  listedFunction,
  number,
  numberVariable,
  programOf,
  rule,
  saved,
  thing,
  thingVariable,
  withVariables,
} from "../sim/function-fixture.mjs";
import { button, wired } from "./function-panel.mjs";

const STOCK = { kind: "itemBelow", item: "stick", value: 3 };
const GATHER = { kind: "gather", resource: "stick" };

const PROCESS = withVariables(
  functionOf(5, "Przerób", [
    rule(1, STOCK, thing(1, GATHER)),
    rule(2, ALWAYS, { kind: "eat", item: "berry" }),
    rule(3, ALWAYS, thing(2, { kind: "tend", item: "bandage" })),
  ]),
  thingVariable(1, "stick", "surowiec"),
  thingVariable(2, "bandage", "lek"),
  numberVariable(3, "itemBelow", 3, "ile naraz"),
);
const USE = { use: 5, values: { 1: "moss", 2: "bandage", 3: 7 } };

const game = () =>
  gameWith(
    [saved(1, "A", programOf([rule(1, ALWAYS, USE)]))],
    [structuredClone(PROCESS)],
  );
const rowOf = (root, own) =>
  root.querySelector(`[data-rule="${innerRuleId({ user: 1, inner: own })}"]`);
const ownRule = (held, own) =>
  listedFunction(held.state, 5).rules.find((each) => each.id === own);
const panel = (root) => root.querySelector(".rule-panel");

/** The panel on Programy with the function unfolded and the editing of its rule `own` open. */
async function editing(page, own = 1) {
  const held = await wired(page, game(), "programs");
  await inAct(() =>
    press(held.root.querySelector('[data-rule="1"] .collapser')),
  );
  await inAct(() => press(rowOf(held.root, own)));
  return held;
}

const openAction = (root) =>
  inAct(() => press(root.querySelector(".rule-panel-action-row > .button")));
const openCondition = (root) =>
  inAct(() => press(root.querySelector(".condition-body > .button")));
const variableGrid = (root, field) =>
  root.querySelector(`.rule-panel-pick[aria-label="Zmienne: ${field}"]`);
const variableCells = (root, field) =>
  [...variableGrid(root, field).querySelectorAll(".pick-cell")].map((cell) => [
    cell.querySelector(".pick-cell-name").textContent,
    cell.getAttribute("aria-pressed") === "true",
    cell.querySelector(".pick-cell-reason")?.textContent ?? null,
  ]);
const variableCell = (root, field, name) =>
  [...variableGrid(root, field).querySelectorAll(".pick-cell")].find((cell) =>
    cell.textContent.startsWith(name),
  );
const targetCell = (root, field, text) =>
  button(root.querySelector(`.rule-panel-pick[aria-label="${field}"]`), text);

const NO_FIT = "żadna rzecz nie pasuje do wszystkich reguł z tą zmienną";

test("the pick of „Zbierz” offers the thing variables of the function before the things, with the value of the use", async () =>
  // decision: D-1203 "Where the function is unfolded in a program, the value of that use stands beside the name of the variable."
  withPage(async (page) => {
    // decision: D-1203 "In the editing of a rule of a function (D-306) the variables that are things stand before the things to pick"
    // decision: D-1203 "A variable that no thing would then fit in all the rules that hold it stands greyed with „żadna rzecz nie pasuje do wszystkich reguł z tą zmienną”."
    const { root } = await editing(page);
    await openAction(root);
    assert.deepEqual(variableCells(root, "Cel czynności"), [
      ["surowiec — Mech", true, null],
      ["lek — Opatrunek", false, NO_FIT],
    ]);
    const picks = [...root.querySelectorAll(".rule-panel-pick")].map((each) =>
      each.getAttribute("aria-label"),
    );
    assert.ok(
      picks.indexOf("Zmienne: Cel czynności") < picks.indexOf("Cel czynności"),
    );
    assert.equal(
      targetCell(root, "Cel czynności", "Patyk").getAttribute("aria-pressed"),
      "false",
    );
  }));

test("a plain thing, the one under the mark included, takes the variable away, and a variable comes back", async () =>
  // decision: D-1203 "In the editing of a rule of a function (D-306) the variables that are things stand before the things to pick, and at the number of a condition stand the variables that are numbers of that kind of condition (D-1205); the player picks one in place of a thing or a number, and a thing or a number in place of a variable in the same way."
  withPage(async (page) => {
    const held = await editing(page);
    await openAction(held.root);
    await inAct(() => press(targetCell(held.root, "Cel czynności", "Patyk")));
    assert.deepEqual(ownRule(held, 1).action, GATHER);
    await inAct(() =>
      press(variableCell(held.root, "Cel czynności", "surowiec")),
    );
    assert.deepEqual(ownRule(held, 1).action, thing(1, GATHER));
  }));

test("a number variable of the condition's kind stands at the number, and a typed number takes it away", async () =>
  withPage(async (page) => {
    // decision: D-1203 "In the editing of a rule of a function (D-306) the variables that are things stand before the things to pick, and at the number of a condition stand the variables that are numbers of that kind of condition (D-1205)"
    const held = await editing(page);
    await openCondition(held.root);
    assert.deepEqual(variableCells(held.root, "Liczba"), [
      ["ile naraz — 7 szt.", false, null],
    ]);
    await inAct(() => press(variableCell(held.root, "Liczba", "ile naraz")));
    assert.deepEqual(ownRule(held, 1).condition, number(3, STOCK));

    const field = held.root.querySelector('input[aria-label="Liczba"]');
    await inAct(() => field.focus());
    assert.equal(field.value, "", "no number stands where a variable does");
    await typeInto(field, "3");
    await inAct(() => field.blur());
    assert.deepEqual(ownRule(held, 1).condition, STOCK);
  }));

test("the rows of the condition and of the action and the sentence show the names", async () =>
  withPage(async (page) => {
    const held = await editing(page);
    await openCondition(held.root);
    await inAct(() => press(variableCell(held.root, "Liczba", "ile naraz")));
    const { root } = held;
    assert.equal(
      root.querySelector(".condition-body > .button").textContent,
      "Zapas poniżej ile naraz szt. · Patyk",
    );
    assert.ok(
      root
        .querySelector(".rule-panel-action-row > .button")
        .textContent.startsWith("Zbierz — surowiec"),
    );
    assert.deepEqual(
      [
        ...panel(root).querySelectorAll(
          ".rule-panel-sentence .rule-variable-name",
        ),
      ].map((each) => each.textContent),
      ["ile naraz", "surowiec"],
    );
  }));

test("a change of the kind of the action or of the condition drops the mark", async () =>
  withPage(async (page) => {
    const held = await editing(page);
    await openAction(held.root);
    await inAct(() => press(button(held.root, "Ruch")));
    await inAct(() => press(targetCell(held.root, "Czynność", "Idź")));
    assert.equal("thingVariable" in ownRule(held, 1).action, false);

    await openCondition(held.root);
    await inAct(() => press(variableCell(held.root, "Liczba", "ile naraz")));
    await inAct(() => press(button(held.root, "Ciało")));
    await inAct(() => press(targetCell(held.root, "Warunek", "Zdrowie")));
    assert.equal(ownRule(held, 1).condition.kind, "healthBelow");
    assert.equal("numberVariable" in ownRule(held, 1).condition, false);
  }));

test("the editing of a rule of a program shows no variable", async () =>
  withPage(async (page) => {
    const held = await wired(
      page,
      gameWith(
        [saved(1, "A", programOf([rule(1, STOCK, GATHER)]))],
        [structuredClone(PROCESS)],
      ),
      "programs",
    );
    await inAct(() => press(held.root.querySelector('[data-rule="1"]')));
    await openAction(held.root);
    assert.equal(held.root.querySelector(".variable-cells"), null);
    await openCondition(held.root);
    assert.equal(held.root.querySelector(".variable-cells"), null);
  }));
