// The part „Zmienne” of the editing of a rule that uses a function (D-1206, D-289, D-1201) on jsdom
// through tests/view/page-document.mjs. The look, the phone layout and the walk of a player belong to
// the browser.
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { send } from "../../dist/browser/sim/game.js";
import { variableThingCells } from "../../dist/browser/view/function-picks.js";
import {
  ALWAYS,
  EXPLORE,
  functionOf,
  gameWith,
  listed,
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

const GATHER = { kind: "gather", resource: "stick" };
const STOCK = { kind: "itemBelow", item: "stick", value: 3 };
/** One variable, standing in „Zapas” and in „Zbierz”. */
const PROCESS = withVariables(
  functionOf(5, "Przerób", [rule(1, thing(1, STOCK), thing(1, GATHER))]),
  thingVariable(1, "stick", "surowiec"),
);
const values = (cells) => cells.map((each) => each.value);

test("the pick of a variable in „Zbierz” and „Zapas” offers the discovered things that fit both", () => {
  // decision: D-1206 "For a thing the pick shows only the things the player has discovered that fit every place where the variable stands in the rules of the function"
  const discovered = ["stick", "bandage", "berry"];
  const cells = variableThingCells(PROCESS, 1, "stick", discovered, null);
  assert.deepEqual(values(cells).sort(), ["berry", "stick"]);
  assert.ok(cells.every((each) => !each.greyed));
});

test("the value the use holds stays in the pick where it does not fit", () => {
  // decision: D-1206 "For a thing the pick shows only the things the player has discovered that fit every place where the variable stands in the rules of the function, and every discovered thing where it stands in none; a value the use already holds stays, also where it does not fit."
  const cells = variableThingCells(PROCESS, 1, "bandage", ["stick"], null);
  assert.deepEqual(
    cells.map(({ value, chosen, greyed }) => [value, chosen, greyed]),
    [
      ["stick", false, false],
      ["bandage", true, false],
    ],
  );
});

test("in a map run only a thing the map lacks stands greyed, the held one kept", () => {
  // decision: D-289 "In a map run a value for a variable (D-1206) that has to lie on the map and does not stands greyed with „nie ma go na tej mapie”, the only reason that greys one."
  const run = { mapId: "forestEdge" };
  const gather = withVariables(
    functionOf(5, "Zbieraj", [rule(1, ALWAYS, thing(1, GATHER))]),
    thingVariable(1, "stick"),
  );
  const cells = variableThingCells(gather, 1, "moss", ["stick", "fiber"], run);
  assert.deepEqual(
    cells.map(({ value, chosen, reason }) => [value, chosen, reason]),
    [
      ["stick", false, null],
      ["moss", true, "nie ma go na tej mapie"],
      ["fiber", false, "nie ma go na tej mapie"],
    ],
  );
});

test("a variable no rule holds takes any discovered thing", () => {
  // decision: D-1206 "For a thing the pick shows only the things the player has discovered that fit every place where the variable stands in the rules of the function, and every discovered thing where it stands in none"
  const cells = variableThingCells(
    PROCESS,
    2,
    "stick",
    ["stick", "bandage"],
    null,
  );
  assert.deepEqual(values(cells), ["stick", "bandage"]);
});

const COUNTED = withVariables(
  functionOf(5, "Przerób", [
    rule(1, number(3, thing(1, STOCK)), thing(1, GATHER)),
    rule(2, ALWAYS, thing(2, { kind: "craft", item: "firewood" })),
  ]),
  thingVariable(1, "stick", "surowiec"),
  thingVariable(2, "firewood", "wyrób"),
  numberVariable(3, "itemBelow", 3, "ile naraz"),
  thingVariable(4, "berry", "dodatek"),
);
const VALUES = { 1: "stick", 2: "firewood", 3: 3, 4: "berry" };

const programs = (action) => [
  saved(1, "A", programOf([rule(1, ALWAYS, action)])),
];
const using = (values = VALUES) => ({ use: 5, values });

const openRule = (root) => press(root.querySelector('[data-rule="1"]'));
const rowsOf = (root) =>
  [...root.querySelectorAll(".variable-row")].map((row) => [
    row.querySelector(".variable-name").textContent,
    row.querySelector(".variable-value")?.textContent ??
      row.querySelector("input").value,
  ]);
const valueButton = (root, name) =>
  [...root.querySelectorAll(".variable-value > button")].find((each) =>
    each.getAttribute("aria-label").startsWith(`${name}:`),
  );
const pickCell = (root, name, text) =>
  button(root.querySelector(`.rule-panel-pick[aria-label="${name}"]`), text);
const valuesOf = (state) =>
  listed(state, 1).program.groups[0].rules[0].action.values;

/** The panel on Programy, its rule open over the use of `used`. */
async function editing(page, action = using(), used = COUNTED) {
  const held = await wired(
    page,
    gameWith(programs(action), [used]),
    "programs",
  );
  await openRule(held.root);
  return held;
}

test("under the action stand the variables with their values, and the sentence reads them all", async () =>
  // decision: D-1206 "In the editing of a rule that uses a function, under the action, stands the part „Zmienne”: each variable with its name and its value, which the player changes there."
  withPage(async (page) => {
    const { root } = await editing(page);
    assert.deepEqual(rowsOf(root), [
      ["surowiec", "Patyk ▾"],
      ["wyrób", "Szczapa ▾"],
      ["ile naraz", "3"],
      ["dodatek", "Jagoda ▾"],
    ]);
    assert.equal(
      root.querySelector(".rule-panel-sentence").textContent,
      "Gdy zawsze, postać robi: Przerób — Patyk · Szczapa · 3 szt. · Jagoda.",
    );
  }));

test("a sentence that ends on a unit takes no second full stop", async () =>
  withPage(async (page) => {
    const counted = {
      ...COUNTED,
      variables: COUNTED.variables.slice(0, 3),
    };
    const { root } = await editing(
      page,
      using({ 1: "stick", 2: "firewood", 3: 3 }),
      counted,
    );
    assert.equal(
      root.querySelector(".rule-panel-sentence").textContent,
      "Gdy zawsze, postać robi: Przerób — Patyk · Szczapa · 3 szt.",
    );
  }));

test("a thing picked changes the value alone, and its pick stays open", async () =>
  withPage(async (page) => {
    const held = await editing(page);
    await inAct(() => press(valueButton(held.root, "surowiec")));
    await inAct(() => press(pickCell(held.root, "surowiec", "Jagoda")));
    assert.deepEqual(valuesOf(held.state), { ...VALUES, 1: "berry" });
    assert.ok(pickCell(held.root, "surowiec", "Jagoda") !== undefined);
    await inAct(() => press(valueButton(held.root, "surowiec")));
    assert.equal(held.root.querySelector(".variable-pick"), null);
  }));

test("a number is committed as typed and held in the range of its condition", async () =>
  // decision: D-1206 "A number takes the unit, the range and the step of its condition (D-1205)"
  withPage(async (page) => {
    const held = await editing(page);
    const field = held.root.querySelector(".variable-row input");
    await inAct(() => field.focus());
    await typeInto(field, "5");
    const { KeyboardEvent } = field.ownerDocument.defaultView;
    const enter = new KeyboardEvent("keydown", {
      key: "Enter",
      bubbles: true,
    });
    await inAct(() => field.dispatchEvent(enter));
    assert.equal(valuesOf(held.state)[3], 5);
    await typeInto(field, "-4");
    await inAct(() => field.blur());
    assert.equal(valuesOf(held.state)[3], 0);
    assert.equal(
      held.root.querySelector(".variable-row .rule-panel-unit").textContent,
      "szt.",
    );
  }));

test("a function picked comes with its initial values, and picked again keeps the values", async () =>
  withPage(async (page) => {
    // decision: D-1201 "A use of a function just picked in a rule holds at once in each variable its initial value"
    const held = await editing(page, EXPLORE);
    const pickPrzerob = async () => {
      await inAct(() =>
        press(held.root.querySelector(".rule-panel-action-row > .button")),
      );
      await inAct(() =>
        press(
          button(
            held.root.querySelector('[aria-label="Grupy czynności"]'),
            "Funkcje",
          ),
        ),
      );
      await inAct(() => press(pickCell(held.root, "Czynność", "Przerób")));
    };
    await pickPrzerob();
    assert.deepEqual(valuesOf(held.state), VALUES);
    await inAct(() => press(valueButton(held.root, "surowiec")));
    await inAct(() => press(pickCell(held.root, "surowiec", "Jagoda")));
    await pickPrzerob();
    assert.deepEqual(valuesOf(held.state), { ...VALUES, 1: "berry" });
  }));

test("in a map run the pick greys what its map lacks, and Programy greys nothing", async () => {
  const lacked = using({ ...VALUES, 1: "mushroom" });
  const start = gameWith(programs(lacked), [COUNTED]);
  const run = send(
    start,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
  const reasonShown = async (state, mode) => {
    let shown;
    await withPage(async (page) => {
      const { root } = await wired(page, state, mode);
      await openRule(root);
      await inAct(() => press(valueButton(root, "surowiec")));
      const pick = root.querySelector(
        '.rule-panel-pick[aria-label="surowiec"]',
      );
      shown = pick.textContent.includes("nie ma go na tej mapie");
    });
    return shown;
  };
  assert.equal(await reasonShown(run, "run"), true);
  assert.equal(await reasonShown(start, "programs"), false);
});

test("a value the game no longer has stops the copy and the unfolding, each with its sentence", async () =>
  withPage(async (page) => {
    // decision: D-1143 "The button stands off, with a sentence why, also where a value of the use does not work in this version (D-547) or does not fit a rule of the function (D-1202)."
    const { root } = await editing(
      page,
      using({ ...VALUES, 1: { gone: "Stara rzecz" } }),
    );
    assert.equal(
      valueButton(root, "surowiec").textContent,
      "nie działa w tej wersji: Stara rzecz ▾",
    );
    assert.equal(button(root, "Kopiuj regułę").disabled, true);
    assert.equal(button(root, "Rozwiń na reguły").disabled, true);
    const notes = [...root.querySelectorAll(".rule-panel-note")].map(
      (each) => each.textContent,
    );
    assert.ok(notes.includes("Rzecz w zmiennej nie działa w tej wersji gry."));
  }));
