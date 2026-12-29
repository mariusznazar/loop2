// The pick of a thing in the editing of a rule (D-1018, D-299) on jsdom through
// tests/view/page-document.mjs (D-264): the field of the search, the names of the kinds, the things of
// one kind, and what the typed text keeps. The expected names are written out by hand from the data of
// the items. The look, the columns and the touch targets are the browser check's (D-88).
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { RulePanelView } from "../../dist/browser/view/rule-panel.js";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";

const EXPLORE = { kind: "explore" };
const KINDS = [
  "Jedzenie",
  "Leczenie",
  "Broń",
  "Narzędzia",
  "Ubrania i osłony",
  "Materiały i opał",
];
const stockOf = (item) => ({ kind: "itemBelow", item, value: 1 });
const craft = (item) => ({ kind: "craft", item });

/** A game whose Understanding holds everything, or, with `items`, those items alone. */
function game(items) {
  const state = newKnowingGame();
  if (items === undefined) return state;
  return { ...state, understanding: { ...state.understanding, items } };
}

/** The panel on the one rule „`condition` → `action`”, drawn again with each program it hands over. */
async function panel(page, condition, action, state = game()) {
  const shown = {
    program: {
      groups: [
        {
          id: 1,
          name: "Pierwsza",
          condition: { kind: "always" },
          rules: [{ id: 1, condition, action }],
        },
      ],
      tripPlan: { take: [], bring: [] },
      nextGroupId: 2,
      nextRuleId: 2,
    },
    commits: 0,
  };
  const element = page.document.createElement("div");
  const root = createRoot(element);
  const draw = (open) =>
    flushSync(() =>
      root.render(
        createElement(RulePanelView, {
          state,
          program: shown.program,
          open,
          copy: false,
          onCommit(next) {
            shown.commits += 1;
            shown.program = next;
            draw({ groupId: 1, ruleId: 1 });
          },
          onClose() {},
        }),
      ),
    );
  await inAct(() => {
    draw(null);
    page.root.append(element);
  });
  await inAct(() => draw({ groupId: 1, ruleId: 1 }));

  const rule = () => element.querySelector(".rule-panel");
  const buttons = () => [...rule().querySelectorAll("button")];
  /** The pick of a thing that stands open, with its field and its kinds. */
  const thing = () => rule().querySelector(".rule-panel-thing");
  const field = () => thing().querySelector('input[type="text"]');
  const kinds = () =>
    [...thing().querySelectorAll(".rule-panel-groups button")].map(
      (button) => button.textContent,
    );
  const shownKinds = () =>
    [
      ...thing().querySelectorAll(
        '.rule-panel-groups button[aria-pressed="true"]',
      ),
    ].map((button) => button.textContent);
  const cellsOf = (label) => [
    ...rule().querySelectorAll(
      `.rule-panel-pick[aria-label="${label}"] .pick-cell`,
    ),
  ];
  /** The names of the cells of the pick labelled `label`, each without its price in brackets. */
  const namesOf = (label) =>
    cellsOf(label).map((cell) =>
      cell.querySelector(".pick-cell-name").textContent.replace(/ \(.*\)$/, ""),
    );
  return {
    shown,
    rule,
    thing,
    field,
    kinds,
    shownKinds,
    cellsOf,
    namesOf,
    openCondition: () =>
      press(rule().querySelector(".condition-body > .button")),
    openAction: () =>
      press(rule().querySelector('button[aria-label^="Czynność"]')),
    press: (text) =>
      press(buttons().find((button) => button.textContent === text)),
    pressCell: (label, name) =>
      press(cellsOf(label)[namesOf(label).indexOf(name)]),
    type: (text) => typeInto(field(), text),
    rulesNow: () => shown.program.groups[0].rules[0],
  };
}

const ZAPAS = "Cel warunku";
const TARGET = "Cel czynności";

// Probe of the review of the whole change: what the pick of the next condition shows after the player
// deletes the condition whose pick stood open. Stock of a berry and of a spear, the berry's pick open.
const TWO = {
  connective: "all",
  parts: [stockOf("berry"), stockOf("spear")],
};
for (const [name, touch] of [
  ["control: nothing touched", async () => {}],
  ["a kind clicked", (at) => at.press("Leczenie")],
  ["a text typed", (at) => at.type("jag")],
])
  test(name, async () => {
    await withPage(async (page) => {
      const at = await panel(page, TWO, EXPLORE);
      await at.openCondition();
      await touch(at);
      await press(at.rule().querySelector(".more-menu > .button"));
      await at.press("Usuń warunek");
      const seen = {
        condition: at.rulesNow().condition,
        typed: at.field()?.value,
        kinds: at.shownKinds(),
        names: at.namesOf(ZAPAS),
      };
      console.log(name, JSON.stringify(seen));
      assert.equal(seen.typed, "");
      assert.deepEqual(seen.kinds, ["Broń"]);
    });
  });
