// The choice of what becomes a variable of a function (D-1207, D-1142) on jsdom through
// tests/view/page-document.mjs. The look, the phone layout and the touch sizes belong to the browser.
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { test } from "node:test";
import { groupContent } from "../../dist/browser/sim/variable-edits.js";
import { VariableChoice } from "../../dist/browser/view/variable-choice.js";
import {
  ALWAYS,
  EXPLORE,
  all,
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
import { send } from "../../dist/browser/sim/game.js";
import { createProgramPanelActs } from "../../dist/browser/view/program-panel-acts.js";
import { button } from "./function-panel.mjs";

const stock = (item, value) => ({ kind: "itemBelow", item, value });
const gather = (resource) => ({ kind: "gather", resource });
const RULES = [
  rule(1, stock("berry", 3), gather("berry")),
  rule(2, ALWAYS, gather("berry")),
];

/** The choice over the group of `rules`, or over the function `given`, with what its buttons gave. */
async function opened({ root }, rules, given) {
  const held = { made: [], gaveUp: 0, root };
  const before = given ?? groupContent(programOf(rules).groups[0]);
  await inAct(() =>
    createRoot(root).render(
      createElement(VariableChoice, {
        before,
        back: "Grupa",
        title: "Nowa funkcja „Przerób”",
        make: "Utwórz funkcję",
        onMake: (content) => held.made.push(content),
        onGiveUp: () => (held.gaveUp += 1),
      }),
    ),
  );
  return held;
}

const rows = (root) =>
  [...root.querySelectorAll(".variable-choice-words")].map(
    (each) => each.textContent,
  );
const places = (root) => [
  ...root.querySelectorAll(".variable-choice-place > button"),
];
const place = (root, text, nth = 0) =>
  places(root).filter((each) => each.textContent === text)[nth];

test("a click on a thing puts the name of one variable in its place everywhere in the rules", async () =>
  withPage(async (page) => {
    // decision: D-1207 "A chosen thing becomes the variable everywhere in the rules"
    const { root } = await opened(page, RULES);
    await press(place(root, "Jagoda"));
    assert.deepEqual(rows(root), [
      "Zapas poniżej 3 szt. · rzecz → Zbierz — rzecz",
      "Zawsze → Zbierz — rzecz",
    ]);
  }));

test("a click on a number makes a variable of the numbers of its kind, thing and value alone", async () =>
  withPage(async (page) => {
    // decision: D-1207 "A chosen thing becomes the variable everywhere in the rules, and a chosen number wherever it stands in a condition of the same kind, about the same thing and with the same value."
    const { root } = await opened(page, [
      rule(1, all(stock("berry", 3), stock("stick", 3)), EXPLORE),
      rule(2, all(stock("berry", 3), stock("berry", 4)), EXPLORE),
    ]);
    await press(place(root, "3 szt."));
    assert.deepEqual(rows(root), [
      "Zapas poniżej liczba szt. · Jagoda i Zapas poniżej 3 szt. · Patyk → Eksploruj",
      "Zapas poniżej liczba szt. · Jagoda i Zapas poniżej 4 szt. · Jagoda → Eksploruj",
    ]);
  }));

// Breaks: a place for the first thing of „Idź” alone, and one that shows the first thing at each place.
test("each thing of „Idź” is a place of its own to choose", async () =>
  withPage(async (page) => {
    const { root } = await opened(page, [
      rule(1, ALWAYS, {
        kind: "walkTo",
        resource: "stick",
        besides: [{ resource: "berry" }],
      }),
    ]);
    assert.deepEqual(rows(root), ["Zawsze → Idź — Patyk i Jagoda"]);
    await press(place(root, "Jagoda"));
    assert.deepEqual(rows(root), ["Zawsze → Idź — Patyk i rzecz"]);
    await press(place(root, "Patyk"));
    assert.deepEqual(rows(root), ["Zawsze → Idź — rzecz (2) i rzecz"]);
  }));

const fields = (root) => [...root.querySelectorAll(".variable-choice-field")];
const heading = (root) =>
  root.querySelector(".rule-panel-section-heading").textContent;
const main = (root) => button(root, "Utwórz funkcję");
const focused = (root) => root.ownerDocument.activeElement;
const PLAIN = [
  "Zapas poniżej 3 szt. · Jagoda → Zbierz — Jagoda",
  "Zawsze → Zbierz — Jagoda",
];

test("each chosen variable has a field labelled with what it stands for", async () =>
  withPage(async (page) => {
    // decision: D-1207 "Under the rules each chosen variable has a field for its name, labelled with what it stands for, such as „Nazwa dla: Jagoda” or „Nazwa dla: Zapas · Jagoda, 3 szt.”."
    const { root } = await opened(page, RULES);
    assert.equal(heading(root), "Wybrane zmienne: 0 z 10");
    await press(place(root, "Jagoda"));
    await press(place(root, "3 szt."));
    assert.equal(heading(root), "Wybrane zmienne: 2 z 10");
    assert.deepEqual(
      fields(root).map((each) => [
        each.querySelector(".variable-choice-label").textContent,
        each.querySelector("input").value,
      ]),
      [
        ["Nazwa dla: Jagoda", "rzecz"],
        ["Nazwa dla: Zapas · Jagoda, 3 szt.", "liczba"],
      ],
    );
  }));

test("a typed name stands in the rules at once and goes trimmed to the content made", async () =>
  withPage(async (page) => {
    // decision: D-1207 "The player chooses variables by clicking the things and numbers in the rules themselves, where those that can be chosen are underlined, both when a function is made (D-1142) and in a finished one (D-1204); the name of the variable stands in the rules at once, and a second click or „Cofnij wybór” takes the choice back."
    const held = await opened(page, RULES);
    const { root } = held;
    await press(place(root, "Jagoda"));
    await typeInto(root.querySelector("input"), "surowiec ");
    assert.equal(root.querySelector("input").value, "surowiec ");
    assert.equal(rows(root)[1], "Zawsze → Zbierz — surowiec");
    await press(main(root));
    assert.deepEqual(held.made, [
      {
        rules: [
          rule(1, thing(1, stock("berry", 3)), thing(1, gather("berry"))),
          rule(2, ALWAYS, thing(1, gather("berry"))),
        ],
        nextRuleId: 3,
        variables: [thingVariable(1, "berry", "surowiec")],
        nextVariableId: 2,
      },
    ]);
  }));

test("a second click and „Cofnij wybór” take the choice back, the focus staying at the place", async () =>
  withPage(async (page) => {
    // decision: D-1207 "The player chooses variables by clicking the things and numbers in the rules themselves, where those that can be chosen are underlined, both when a function is made (D-1142) and in a finished one (D-1204); the name of the variable stands in the rules at once, and a second click or „Cofnij wybór” takes the choice back."
    const { root } = await opened(page, RULES);
    const second = place(root, "Jagoda", 1);
    second.focus();
    await press(second);
    assert.equal(second.textContent, "rzecz");
    assert.ok(focused(root) === second);
    await press(second);
    assert.deepEqual(rows(root), PLAIN);
    assert.ok(focused(root) === second);

    await press(second);
    button(root, "Cofnij wybór").focus();
    await press(button(root, "Cofnij wybór"));
    assert.deepEqual(rows(root), PLAIN);
    assert.equal(fields(root).length, 0);
    assert.ok(focused(root) === place(root, "Jagoda"));
  }));

test("an empty name and a repeated one keep the main button off and say why", async () =>
  withPage(async (page) => {
    // decision: D-1200 "The name of a variable is not empty and repeats no other of the same function, letter case ignored"
    const { root } = await opened(page, RULES);
    await press(place(root, "Jagoda"));
    await press(place(root, "3 szt."));
    const said = () =>
      fields(root).map(
        (each) => each.querySelector(".input-field-message").textContent,
      );
    const input = root.querySelector("input");
    assert.equal(main(root).disabled, false);
    await typeInto(input, "  ");
    assert.equal(main(root).disabled, true);
    assert.deepEqual(said(), ["Wpisz nazwę zmiennej.", ""]);
    // The place keeps words, so that it can still be clicked.
    assert.equal(rows(root)[1], "Zawsze → Zbierz — Jagoda");
    await typeInto(input, " LICZBA");
    assert.equal(main(root).disabled, true);
    const taken = "Zmienna o tej nazwie już istnieje.";
    assert.deepEqual(said(), [taken, taken]);
    await typeInto(input, "surowiec");
    assert.equal(main(root).disabled, false);
  }));

test("at ten variables no other place can be chosen, until one choice is taken back", async () =>
  withPage(async (page) => {
    // decision: D-1207 "At ten variables no other place can be chosen, and a sentence says why."
    const limit =
      "Funkcja ma już dziesięć zmiennych, więc nie da się wybrać kolejnej.";
    const { root } = await opened(
      page,
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((value) =>
        rule(value, { kind: "healthBelow", value }, EXPLORE),
      ),
    );
    const all = places(root);
    for (const each of all.slice(0, 9)) await press(each);
    assert.equal(all[10].disabled, false);
    assert.doesNotMatch(root.textContent, new RegExp(limit));
    await press(all[9]);
    assert.equal(heading(root), "Wybrane zmienne: 10 z 10");
    assert.equal(all[10].disabled, true);
    assert.match(root.textContent, new RegExp(limit));
    assert.equal(main(root).disabled, false);
    await press(all[0]);
    assert.equal(all[10].disabled, false);
  }));

test("a variable of a finished function stands under its name and is no place to click", async () =>
  withPage(async (page) => {
    // decision: D-1207 "What is already a variable of a finished function stands under its name and cannot be clicked, and a thing or a number that stands plainly makes a variable of its own, also where it equals the value of another."
    const held = await opened(
      page,
      null,
      withVariables(
        functionOf(5, "Przerób", [
          rule(1, thing(1, stock("berry", 3)), gather("berry")),
        ]),
        thingVariable(1, "berry", "surowiec"),
      ),
    );
    const { root } = held;
    assert.deepEqual(
      places(root).map((each) => each.textContent),
      ["3 szt.", "Jagoda"],
    );
    assert.equal(
      root.querySelector(".rule-variable-name").textContent,
      "surowiec",
    );
    await press(place(root, "Jagoda"));
    await press(place(root, "3 szt."));
    assert.deepEqual(rows(root), [
      "Zapas poniżej liczba szt. · surowiec → Zbierz — rzecz",
    ]);
    assert.deepEqual(
      fields(root).map(
        (each) => each.querySelector(".variable-choice-label").textContent,
      ),
      ["Nazwa dla: Jagoda", "Nazwa dla: Zapas · surowiec, 3 szt."],
    );
    // The name of the variable that was there is taken too.
    await typeInto(root.querySelector("input"), "surowiec");
    assert.equal(main(root).disabled, true);
  }));

test("the choice takes the focus as it opens, and its three ways out give up", async () =>
  withPage(async (page) => {
    // decision: D-1142 "Before the function is made, the player chooses its variables (D-1207) on the rules of the group, in the place of the editing of the group, and then makes the function, with no variable too, or gives up, which leaves the group as it was."
    const held = await opened(page, RULES);
    const { root } = held;
    assert.ok(focused(root) === button(root, "← Grupa"));
    await press(place(root, "Jagoda"));
    await press(button(root, "← Grupa"));
    await press(button(root, "Anuluj"));
    await inAct(() =>
      root.querySelector("input").dispatchEvent(
        new page.window.KeyboardEvent("keydown", {
          key: "Escape",
          bubbles: true,
        }),
      ),
    );
    assert.equal(held.gaveUp, 3);
    assert.deepEqual(held.made, []);
  }));

test("the acts of the panel make the function with the chosen variables, or with none, in a program and in the copy", () => {
  // decision: D-1142 "Before the function is made, the player chooses its variables (D-1207) on the rules of the group, in the place of the editing of the group, and then makes the function, with no variable too"
  const start = gameWith([saved(1, "A", programOf(RULES))]);
  const chosen = {
    rules: [
      rule(1, number(1, stock("berry", 3)), gather("berry")),
      rule(2, ALWAYS, gather("berry")),
    ],
    nextRuleId: 3,
    variables: [numberVariable(1, "itemBelow", 3, "ile naraz")],
    nextVariableId: 2,
  };
  const acted = (from, act) => {
    let state = from;
    const store = {
      get: () => state,
      act: (body) => body((result) => (state = result.state)),
      hints: { report() {} },
    };
    act(createProgramPanelActs(store, {}));
    return state;
  };
  const inProgram = (content) => {
    const state = acted(start, (acts) => acts.makeFunction(1, 1, content));
    return {
      made: state.functions[0],
      action: listed(state, 1).program.groups[0].rules[0].action,
    };
  };
  const inCopy = (content) => {
    const sent = send(
      start,
      { mapId: "forest", characterId: 1 },
      1760000000000,
    );
    const { copy } = acted(sent.state, (acts) =>
      acts.makeFunctionInCopy(1, content),
    ).run;
    return {
      made: copy.functions[0],
      action: copy.program.groups[0].rules[0].action,
    };
  };
  for (const make of [inProgram, inCopy]) {
    const given = make(chosen);
    assert.deepEqual(given.made.variables, chosen.variables);
    assert.deepEqual(given.made.rules, chosen.rules);
    assert.deepEqual(given.action.values, { 1: 3 });
    const none = make(undefined);
    assert.equal(none.made.variables, undefined);
    assert.deepEqual(none.made.rules, RULES);
  }
});
