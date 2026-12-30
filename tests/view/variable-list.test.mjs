// „+ zmienna” under the rules of a function and the list „Zmienne” of its page (D-1204, D-1148) on jsdom
// through tests/view/page-document.mjs: the program panels stand over the acts the game gives, so a
// change goes to the list or to the copy of a map run as in the game. The look, the phone layout and the
// menu at the edge of the screen are the browser walk's.
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { send } from "../../dist/browser/sim/game.js";
import { createProgramPanelActs } from "../../dist/browser/view/program-panel-acts.js";
import { createFolding } from "../../dist/browser/view/program-panel.js";
import { createProgramsEntry } from "../../dist/browser/view/programs-entry.js";
import { button, wired } from "./function-panel.mjs";
import {
  ALWAYS,
  EXPLORE,
  functionOf,
  gameWith,
  listed,
  listedFunction,
  programOf,
  rule,
  saved,
  thing,
  thingVariable,
  withVariables,
} from "../sim/function-fixture.mjs";

const use = (values) => ({ use: 5, ...(values && { values }) });
const gather = (resource) => ({ kind: "gather", resource });
const PLAIN = functionOf(5, "Zdobądź", [rule(1, ALWAYS, gather("berry"))]);
const VARIED = withVariables(
  functionOf(5, "Zdobądź", [rule(1, ALWAYS, thing(1, gather("berry")))]),
  thingVariable(1, "berry", "surowiec"),
  thingVariable(2, "stick", "zapas"),
);

const game = (held, action = use()) =>
  gameWith(
    [
      saved(1, "A", programOf([rule(1, ALWAYS, action)])),
      saved(2, "B", programOf([rule(1, ALWAYS, action)])),
    ],
    [held],
  );

/**
 * The page of the function 5 on Programy over `start`. With `held.later` set, an act waits for
 * `held.apply()`, as in the game, where the reading of the clock comes before it.
 */
async function page({ root }, start) {
  const held = { state: start };
  const screen = { kind: "function", functionId: 5 };
  const store = {
    get: () => held.state,
    act: (body) => {
      held.apply = () =>
        body((result) => {
          held.state = result.state;
          held.instance.drawResult(result.events);
        });
      if (!held.later) held.apply();
    },
    halted: () => false,
    hints: { report() {} },
  };
  const entry = createProgramsEntry({
    store,
    acts: createProgramPanelActs(store, {
      on: () => false,
      set() {},
      subscribe: () => () => {},
    }),
    folding: createFolding(),
  });
  await inAct(() => {
    held.instance = entry.build(
      { current: () => screen, show() {}, focusShown() {}, focusIfLost() {} },
      screen,
    );
    root.append(held.instance.element);
    held.instance.drawResult([]);
    held.instance.placed(screen);
  });
  held.root = held.instance.element.children[1];
  return held;
}

const texts = (scope, selector) =>
  [...scope.querySelectorAll(selector)].map((each) => each.textContent);
const variables = (root) => texts(root, ".function-variable");
const menu = (root, at) =>
  press(root.querySelectorAll(".function-variable .more-menu > button")[at]);
const inMenu = (root, text) =>
  button(root.querySelector(".more-menu-block"), text);
const sentence = (root) =>
  root.querySelector(".rule-function-users").textContent;
const focused = (root) => root.ownerDocument.activeElement;
const add = (root) => button(root, "+ zmienna");

test("„+ zmienna” leaves every use acting as before", async () =>
  withPage(async (view) => {
    // decision: D-1204 "„+ zmienna”, beside „+ reguła” under the rules of a function on Programy and in a map run, adds variables to a finished function by the choice of D-1207, and each present use gets the initial value, so every program acts as before."
    const held = await page(view, game(PLAIN));
    assert.ok(add(held.root), "„+ zmienna” stands under the rules");
    await press(add(held.root));
    assert.equal(button(held.root, "+ reguła"), undefined);
    await press(button(held.root, "Jagoda"));
    await press(button(held.root, "Dodaj zmienne"));
    assert.deepEqual(listedFunction(held.state, 5).variables, [
      { id: 1, name: "rzecz", kind: "thing", initial: "berry" },
    ]);
    for (const id of [1, 2])
      assert.deepEqual(
        listed(held.state, id).program.groups[0].rules[0].action,
        { use: 5, values: { 1: "berry" } },
      );
    assert.deepEqual(variables(held.root), ["rzeczrzecz⋯"]);
    assert.equal(add(held.root).disabled, true, "nothing is left to choose");
    assert.ok(
      held.root.textContent.includes(
        "Nie dodasz: w regułach nie ma rzeczy ani liczby do wybrania.",
      ),
    );
    assert.ok(focused(held.root) === button(held.root, "+ reguła"));
  }));

test("a choice given up changes nothing and gives the focus back to „+ zmienna”", async () =>
  withPage(async (view) => {
    const start = game(PLAIN);
    const held = await page(view, start);
    await press(add(held.root));
    await press(button(held.root, "Jagoda"));
    await press(button(held.root, "Anuluj"));
    assert.equal(held.state, start);
    assert.ok(focused(held.root) === add(held.root));
  }));

test("the focus stays on a button where the change is drawn after the click", async () =>
  withPage(async (view) => {
    const held = await page(view, game(PLAIN));
    await press(add(held.root));
    await press(button(held.root, "Jagoda"));
    held.later = true;
    await press(button(held.root, "Dodaj zmienne"));
    await inAct(() => held.apply());
    assert.equal(listedFunction(held.state, 5).variables.length, 1);
    assert.ok(focused(held.root) === button(held.root, "+ reguła"));
  }));

test("an edit of the rules of a function keeps its variables", async () =>
  withPage(async (view) => {
    const held = await page(view, game(VARIED));
    await press(button(held.root, "+ reguła"));
    const kept = listedFunction(held.state, 5);
    assert.equal(kept.rules.length, 2);
    assert.deepEqual(kept.variables, VARIED.variables);
  }));

test("in an unfolded use of a map run „+ zmienna” adds the variable to the copy alone", async () =>
  withPage(async (view) => {
    const start = send(
      game(PLAIN),
      { mapId: "forest", characterId: 1 },
      1760000000000,
    ).state;
    const held = await wired(view, start, "run");
    await inAct(() =>
      press(held.root.querySelector("[data-rule='1'] .collapser")),
    );
    await press(add(held.root));
    await press(button(held.root, "Jagoda"));
    await press(button(held.root, "Dodaj zmienne"));
    assert.equal(held.state.run.copy.functions[0].variables.length, 1);
    assert.ok(focused(held.root) === button(held.root, "+ reguła"));
    assert.equal(listedFunction(held.state, 5).variables, undefined);
  }));

test("„Usuń” of a variable a rule uses stands off with why, and another is deleted", async () =>
  // decision: D-1148 "The page of a function holds the list of its variables, each with its name and „rzecz” or „liczba”, where the player renames and deletes them (D-1204)."
  withPage(async (view) => {
    // decision: D-1204 "A variable is deleted only where no rule of the function holds it; otherwise „Usuń” stands off, with a sentence why."
    const held = await page(
      view,
      game(VARIED, use({ 1: "berry", 2: "stick" })),
    );
    assert.deepEqual(variables(held.root), ["surowiecrzecz⋯", "zapasrzecz⋯"]);
    await menu(held.root, 0);
    assert.equal(inMenu(held.root, "Usuń").disabled, true);
    assert.deepEqual(texts(held.root, ".more-menu-reason"), [
      "Nie usuniesz: używa jej reguła funkcji.",
    ]);
    await menu(held.root, 0);
    await menu(held.root, 1);
    await press(inMenu(held.root, "Usuń"));
    assert.deepEqual(variables(held.root), ["surowiecrzecz⋯"]);
    assert.deepEqual(
      listed(held.state, 2).program.groups[0].rules[0].action.values,
      { 1: "berry" },
    );
    assert.equal(
      focused(held.root).getAttribute("aria-label"),
      "Więcej: surowiec",
    );
  }));

test("a variable is renamed, and a name another one bears is refused", async () =>
  withPage(async (view) => {
    const held = await page(view, game(VARIED));
    await menu(held.root, 1);
    await press(inMenu(held.root, "Zmień nazwę"));
    const field = held.root.querySelector(".program-name input");
    assert.ok(focused(held.root) === field);
    const save = () =>
      button(held.root.querySelector(".program-name"), "Zapisz");
    await typeInto(field, "SUROWIEC");
    await press(save());
    assert.equal(listedFunction(held.state, 5).variables[1].name, "zapas");
    assert.ok(
      held.root.textContent.includes("Zmienna o tej nazwie już istnieje."),
    );
    await typeInto(field, " reszta ");
    await press(save());
    assert.equal(listedFunction(held.state, 5).variables[1].name, "reszta");
    assert.equal(
      focused(held.root).getAttribute("aria-label"),
      "Więcej: reszta",
    );
  }));

test("the sentence of the users names the uses in which a rule will not work", async () =>
  withPage(async (view) => {
    // decision: D-1148 "The sentence „Używają jej: …” goes on with the uses in which a rule of the function will not work because a thing does not fit it (D-1202)"
    const eaten = withVariables(
      functionOf(5, "Zjedz", [
        rule(1, ALWAYS, EXPLORE),
        rule(2, ALWAYS, thing(1, { kind: "eat", item: "berry" })),
      ]),
      thingVariable(1, "berry"),
    );
    const held = await page(view, game(eaten, use({ 1: "stick" })));
    assert.equal(
      sentence(held.root),
      "Używają jej: A (reguła 1.1), B (reguła 1.1). Zmiana działa w obu. " +
        "Nie zadziała: reguła 2 w programie A (reguła 1.1) — patyk tu nie pasuje. " +
        "Nie zadziała: reguła 2 w programie B (reguła 1.1) — patyk tu nie pasuje.",
    );
  }));

test("at ten variables „+ zmienna” stands off with why", async () =>
  // decision: D-1204 "The button stands off, with a sentence why, at ten variables and where the rules hold nothing to choose."
  withPage(async (view) => {
    const ten = withVariables(
      PLAIN,
      ...Array.from({ length: 10 }, (_, at) =>
        thingVariable(at + 1, "stick", `rzecz (${at + 1})`),
      ),
    );
    const held = await page(view, game(ten));
    assert.equal(add(held.root).disabled, true);
    assert.ok(
      held.root.textContent.includes(
        "Nie dodasz: funkcja ma już dziesięć zmiennych.",
      ),
    );
  }));
