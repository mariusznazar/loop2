// The values and the names of the variables of a function in the rows of a program and on the page of
// the function (D-1147, D-1208, D-1202, D-310, D-547) on jsdom through tests/view/page-document.mjs.
// The panels stand on real simulation calls. The look and the layout of the phone is the browser walk's
// (D-88), which the rows take once a screen can make a variable.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { send } from "../../dist/browser/sim/game.js";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import { createProgramPanelActs } from "../../dist/browser/view/program-panel-acts.js";
import { createFolding } from "../../dist/browser/view/program-panel.js";
import { createProgramsEntry } from "../../dist/browser/view/programs-entry.js";
import { RuleListView } from "../../dist/browser/view/rule-list.js";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import {
  ALWAYS,
  EXPLORE,
  functionOf,
  gameWith,
  number,
  numberVariable,
  programOf,
  rule,
  saved,
  thing,
  thingVariable,
  withVariables,
} from "../sim/function-fixture.mjs";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";
import { wired } from "./function-panel.mjs";

const REAL_MS = 1760000000000;
const SENT = { mapId: "forest", characterId: 1 };
const BELOW = { kind: "itemBelow", item: "stick", value: 3 };
const GATHER = { kind: "gather", resource: "stick" };

const PROCESS = withVariables(
  functionOf(5, "Przerób", [
    rule(1, number(3, thing(1, BELOW)), thing(1, GATHER)),
    rule(2, ALWAYS, thing(2, { kind: "craft", item: "firewood" })),
  ]),
  thingVariable(1, "stick", "surowiec"),
  thingVariable(2, "firewood", "wyrób"),
  numberVariable(3, "itemBelow", 3, "ile naraz"),
);
const VALUES = { 1: "stick", 2: "firewood", 3: 3 };

/** The function of five variables, whose last two no rule holds. */
const FIVE = withVariables(
  PROCESS,
  ...PROCESS.variables,
  thingVariable(4, "berry", "dodatek"),
  thingVariable(5, "stick", "zapas"),
);
const FIVE_VALUES = { ...VALUES, 4: "berry", 5: "stick" };

/** A function whose second rule can always start, so that a misfit first rule does not stop it. */
const MEND = withVariables(
  functionOf(5, "Przerób", [
    rule(1, ALWAYS, thing(1, GATHER)),
    rule(2, ALWAYS, EXPLORE),
  ]),
  thingVariable(1, "stick", "surowiec"),
);
const MISFIT = { 1: "bandage" };
const REASON = "opatrunek tu nie pasuje";

const using = (values) => rule(1, ALWAYS, { use: 5, values });

const programs = (values) => [saved(1, "A", programOf([using(values)]))];

const rowOf = (root, id) => root.querySelector(`[data-rule="${id}"]`);
const inner = (own) => innerRuleId({ user: 1, inner: own });
const textOf = (row, selector) =>
  row.querySelector(selector)?.textContent ?? null;
const textsOf = (row, selector) =>
  [...row.querySelectorAll(selector)].map((each) => each.textContent);
const unfold = (root) =>
  inAct(() => press(rowOf(root, 1).querySelector(".collapser")));

/** The panel of Programy with the one program that uses `held` with `values`. */
const onProgramy = (page, held, values) =>
  wired(page, gameWith(programs(values), [held]), "programs");

test("the row of a use shows its values after the name, in the order of the variables, a number with its unit", async () =>
  withPage(async (page) => {
    // decision: D-1147 "On Programy as in a map run, the row of a rule with a function shows the values of the use right after the name, in the order of the variables, a number with its unit, such as „Przerób — Patyk · Szczapa · 3 szt.”."
    const { root } = await onProgramy(page, PROCESS, VALUES);
    assert.equal(
      textOf(rowOf(root, 1), ".rule-action"),
      "Przerób — Patyk · Szczapa · 3 szt.",
    );
  }));

test("a folded row gives three values and how many more, the unfolded row all with their names", async () =>
  withPage(async (page) => {
    // decision: D-1147 "Where the variables are more than three, the folded row gives the first three values and „+ {n} więcej”, and the unfolded row and the editing of the rule give all, with the names of the variables."
    const { root } = await onProgramy(page, FIVE, FIVE_VALUES);
    assert.equal(
      textOf(rowOf(root, 1), ".rule-action"),
      "Przerób — Patyk · Szczapa · 3 szt. · + 2 więcej",
    );
    await unfold(root);
    assert.equal(
      textOf(rowOf(root, 1), ".rule-action"),
      "Przerób — surowiec: Patyk · wyrób: Szczapa · ile naraz: 3 szt. · dodatek: Jagoda · zapas: Patyk",
    );
  }));

test("a gone value stands in its place in the warning role", async () =>
  withPage(async (page) => {
    const { root } = await onProgramy(page, PROCESS, {
      ...VALUES,
      1: { gone: "bursztyn" },
    });
    const row = rowOf(root, 1);
    assert.equal(
      textOf(row, ".rule-action"),
      "Przerób — nie działa w tej wersji: bursztyn · Szczapa · 3 szt.",
    );
    assert.deepEqual(textsOf(row, ".rule-action .rule-gone"), [
      "nie działa w tej wersji: bursztyn",
    ]);
    await unfold(root);
    const gathering = rowOf(root, inner(1));
    assert.equal(
      textOf(gathering, ".rule-action"),
      "Zbierz — nie działa w tej wersji: bursztyn",
    );
    assert.equal(gathering.querySelector(".rule-reason"), null);
  }));

test("the rules of an unfolded function stand with the values of the use written in and underlined", async () =>
  withPage(async (page) => {
    // decision: D-1147 "The rules of the unfolded function stand with the values of that use written in and underlined."
    const { root } = await onProgramy(page, PROCESS, {
      1: "berry",
      2: "firewood",
      3: 7,
    });
    await unfold(root);
    const row = rowOf(root, inner(1));
    assert.equal(
      textOf(row, ".rule-condition"),
      "Zapas poniżej 7 szt. · Jagoda",
    );
    assert.equal(textOf(row, ".rule-action"), "Zbierz — Jagoda");
    assert.deepEqual(textsOf(row, ".rule-variable-value"), [
      "7 szt.",
      "Jagoda",
      "Jagoda",
    ]);
    assert.equal(row.querySelector(".rule-variable-name"), null);
    // decision: D-293 "In the row of such a rule unfolded in a use stands the time for the value of that use."
    assert.notEqual(textOf(rowOf(root, inner(2)), ".rule-time"), null);
  }));

test("on the page of a function the names of the variables stand on their field, the unit outside it", async () =>
  withPage(async ({ root }) => {
    // decision: D-1208 "In the rules of a function on its page, and in the rules on which variables are chosen (D-1207), the name of a variable stands in place of the thing or the number, in `text-strong` on the turquoise background `variable-field`, which means that here stands the name of a variable of a function and stands for nothing else."
    const held = { state: gameWith(programs(VALUES), [PROCESS]) };
    const store = {
      get: () => held.state,
      act: () => assert.fail("the case changes nothing"),
      halted: () => false,
      hints: { report() {} },
    };
    const screen = { kind: "function", functionId: 5 };
    const entry = createProgramsEntry({
      store,
      acts: createProgramPanelActs(store, {
        on: () => false,
        set() {},
        subscribe: () => () => {},
      }),
      folding: createFolding(),
    });
    const port = {
      current: () => screen,
      show() {},
      focusShown() {},
      focusIfLost() {},
    };
    await inAct(() => {
      const instance = entry.build(port, screen);
      root.append(instance.element);
      instance.drawResult([]);
      instance.placed(screen);
    });
    const row = rowOf(root, innerRuleId({ user: 0, inner: 1 }));
    assert.equal(
      textOf(row, ".rule-condition"),
      "Zapas poniżej ile naraz szt. · surowiec",
    );
    assert.deepEqual(textsOf(row, ".rule-variable-name"), [
      "ile naraz",
      "surowiec",
      "surowiec",
    ]);
    assert.equal(textOf(row, ".rule-action"), "Zbierz — surowiec");
    assert.equal(row.querySelector(".rule-variable-value"), null);
    // decision: D-293 "At a rule whose action is a use of a function no time stands, and each rule of the function shows the time of its action."
    assert.equal(textOf(row, ".rule-time"), "10 min");
    // The recipe of the thing gives the time of a making, and each use holds another thing.
    // decision: D-293 "Where a variable stands in the place of the target, the row of the rule on the page of a function and the editing of the rule show the time of the action alone, and none where the target gives the time."
    const making = rowOf(root, innerRuleId({ user: 0, inner: 2 }));
    assert.equal(textOf(making, ".rule-action"), "Wytwórz — wyrób");
    assert.equal(making.querySelector(".rule-time"), null);
  }));

test("a thing that does not fit gives its reason on the folded row, also while the group does not hold", async () =>
  withPage(async (page) => {
    // decision: D-310 "The reason „{rzecz} tu nie pasuje” of a rule that the thing of the use does not fit (D-1202), such as „patyk tu nie pasuje”, is the exception: it stands at that rule in place of its mark of D-305 and always on the folded row, also while another rule of the function can start or is being carried out, the first such rule from the top giving it."
    const program = programOf([using(MISFIT)]);
    program.groups[0].condition = {
      kind: "hereBelow",
      resource: "stick",
      value: 0,
    };
    const { root } = await wired(
      page,
      gameWith([saved(1, "A", program)], [MEND]),
      "programs",
    );
    assert.equal(textOf(rowOf(root, 1), ".rule-reason"), REASON);
  }));

test("while another rule of the function acts, the folded row still gives the reason, the unfolded rule gives it at its rule", async () =>
  withPage(async (page) => {
    const game = gameWith(programs(MISFIT), [MEND]);
    const state = send(game, SENT, REAL_MS).state;
    const { root } = await wired(page, state, "run");
    assert.ok(rowOf(root, 1).classList.contains("winning"), "rule 2 wins");
    assert.equal(textOf(rowOf(root, 1), ".rule-reason"), REASON);
    await unfold(root);
    assert.equal(rowOf(root, 1).querySelector(".rule-reason"), null);
    const misfit = rowOf(root, inner(1));
    assert.equal(textOf(misfit, ".rule-reason"), REASON);
    assert.equal(textOf(misfit, ".rule-action"), "Zbierz — Opatrunek");
    assert.equal(rowOf(root, inner(2)).querySelector(".rule-reason"), null);
  }));

test("the reason stands in place of the mark of its rule, on the folded row and unfolded", async () =>
  withPage(async ({ root }) => {
    const element = root.ownerDocument.createElement("div");
    root.append(element);
    const reactRoot = createRoot(element);
    let unfolded = [];
    const draw = () =>
      flushSync(() =>
        reactRoot.render(
          createElement(RuleListView, {
            state: newKnowingGame(),
            program: programOf([using(MISFIT)]),
            functions: [MEND],
            counts: null,
            folded: [],
            unfolded,
            faults: { [inner(1)]: { kind: "covered", by: inner(2) } },
            name: "Ala",
            onUnfoldedChange: () => {},
            onCommit: () => {},
            onOpen: () => {},
            onFoldedChange: () => {},
          }),
        ),
      );
    await inAct(draw);
    assert.equal(rowOf(element, 1).querySelector(".rule-fault-mark"), null);
    unfolded = [1];
    await inAct(draw);
    const row = rowOf(element, inner(1));
    assert.equal(row.querySelector(".rule-fault-mark"), null);
    assert.equal(textOf(row, ".rule-reason"), REASON);
  }));

test("the line of the rule that acts gives its action with the value of the use", async () =>
  withPage(async (page) => {
    const game = gameWith(programs({ 1: "berry" }), [MEND]);
    const { state } = send(game, SENT, REAL_MS);
    const { current } = state.run;
    // The first map tile holds nothing to gather, so the gathering under way is set by hand.
    const gathering = {
      ...current,
      activity: {
        kind: "rule",
        ruleId: inner(1),
        action: { kind: "gather", resource: "berry" },
      },
    };
    const { root } = await wired(
      page,
      { ...state, run: { ...state.run, current: gathering } },
      "run",
    );
    assert.deepEqual(textsOf(rowOf(root, 1), ".rule-use-line"), [
      "1. Zbierz — Jagoda",
    ]);
  }));

// Breaks: a name of a variable on another background or in another colour of text, in the rules of a
// function or at a chosen place, and a value of a use with no line under it.
test("the stylesheet puts a name of a variable on its field and underlines a value of a use", () => {
  const sheets = gameStylesheetText();
  const look = (selector) =>
    sheets.split(`\n${selector} {`)[1]?.split("}")[0] ?? "";
  // decision: D-1208 "In the rules of a function on its page, and in the rules on which variables are chosen (D-1207), the name of a variable stands in place of the thing or the number, in `text-strong` on the turquoise background `variable-field`, which means that here stands the name of a variable of a function and stands for nothing else."
  for (const selector of [
    ".rule-variable-name",
    ".variable-choice-place.chosen > .button",
  ]) {
    assert.match(look(selector), /\bbackground: var\(--variable-field\);/);
    assert.match(look(selector), /\bcolor: var\(--text-strong\);/);
  }
  // decision: D-1147 "The rules of the unfolded function stand with the values of that use written in and underlined."
  assert.match(
    look(".rule-variable-value"),
    /text-decoration: underline solid/,
  );
});
