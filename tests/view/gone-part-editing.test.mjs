// The editing of a rule and of a group where an element the game no longer has stands (D-547, D-491):
// the field of a gone action or condition shows its marked text as its present value; opened, it
// offers today's choices with none chosen and the first group shown; a gone condition keeps the menu
// every line has but draws no number, target or description; the marked text is never a choice of
// another field; and a choice replaces the gone part. The programs are written by hand and the page
// is drawn on jsdom through tests/view/page-document.mjs (D-264); the look of the marked text is the
// browser check's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { ACTION_GROUPS, ACTIONS } from "../../dist/browser/sim/data/actions.js";
import {
  CONDITION_GROUPS,
  CONDITIONS,
} from "../../dist/browser/sim/data/conditions.js";
import { RulePanelView } from "../../dist/browser/view/rule-panel.js";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const GONE_ACTION = { gone: "Wytwórz — tłuk" };
const GONE_CONDITION = { gone: "Stary warunek" };
const GONE_ACTION_TEXT = "nie działa w tej wersji: Wytwórz — tłuk";
const GONE_CONDITION_TEXT = "nie działa w tej wersji: Stary warunek";

/**
 * One group „Pierwsza” holding rule 1 `condition` → `action`, the group's own condition being
 * `groupCondition`, all three by hand.
 */
function programWith({
  condition = ALWAYS,
  action = EXPLORE,
  groupCondition = ALWAYS,
}) {
  return {
    groups: [
      {
        id: 1,
        name: "Pierwsza",
        condition: groupCondition,
        rules: [{ id: 1, condition, action }],
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 2,
    nextRuleId: 2,
  };
}

/**
 * The panel drawn in a root of its own and opened on `open`, which takes each program handed over and
 * draws it again with it; `shown.commits` holds the programs in order.
 */
async function mountPanel({ root }, program, open = { groupId: 1, ruleId: 1 }) {
  const shown = { program, commits: [] };
  const element = root.ownerDocument.createElement("div");
  const reactRoot = createRoot(element);
  const draw = (target) =>
    flushSync(() =>
      reactRoot.render(
        createElement(RulePanelView, {
          state: newKnowingGame(),
          program: shown.program,
          open: target,
          copy: false,
          onCommit(next) {
            shown.commits.push(next);
            shown.program = next;
            draw(open);
          },
          onClose() {},
        }),
      ),
    );
  await inAct(() => {
    draw(null);
    root.append(element);
  });
  await inAct(() => draw(open));
  return shown;
}

const panelOf = (root) => root.querySelector(".rule-panel");
const actionButton = (root) =>
  panelOf(root).querySelector('button[aria-label^="Czynność"]');
const rowButtons = (root) => [
  ...panelOf(root).querySelectorAll(".condition-body > .button"),
];
const cellsIn = (root) => [...panelOf(root).querySelectorAll(".pick-cell")];
const nameOf = (cell) => cell.querySelector(".pick-cell-name").textContent;
const chosenCells = (root) =>
  cellsIn(root).filter((cell) => cell.getAttribute("aria-pressed") === "true");
const groupLabels = (root, label) =>
  [
    ...panelOf(root).querySelectorAll(
      `.rule-panel-groups[aria-label="${label}"] > .button`,
    ),
  ].map((button) => button.textContent);
const shownGroups = (root, label) =>
  [
    ...panelOf(root).querySelectorAll(
      `.rule-panel-groups[aria-label="${label}"] > .button`,
    ),
  ]
    .filter((button) => button.getAttribute("aria-pressed") === "true")
    .map((button) => button.textContent);
const labelsIn = (root) =>
  [...panelOf(root).querySelectorAll(".rule-panel-label")].map(
    (label) => label.textContent,
  );
const groupNames = (table) => Object.values(table).map((group) => group.label);

// decision: D-547 "An action, a condition or a part of one, a list of conditions whose connective is gone, or an item of the trip plan that the game's data no longer hold stays in its place in a carried program as an element that does not work in this version: it holds its former name alone, in the trip plan with its count, and its place always reads „nie działa w tej wersji: {name}”."
test("a rule with a gone action shows its marked text on the button, with no time or description", async () => {
  await withPage(async (page) => {
    await mountPanel(page, programWith({ action: GONE_ACTION }));
    const button = actionButton(page.root);
    assert.ok(button, "the action row stands");
    assert.equal(button.textContent, `${GONE_ACTION_TEXT} zmień ▾`);
    assert.equal(panelOf(page.root).querySelector(".rule-panel-time"), null);
    assert.equal(
      panelOf(page.root).querySelector(".rule-panel-action-description"),
      null,
    );
  });
});

test("the pick of a gone action opens on the seven groups of today's actions, with no cell chosen and no second step", async () => {
  await withPage(async (page) => {
    await mountPanel(page, programWith({ action: GONE_ACTION }));
    await press(actionButton(page.root));
    const labels = groupNames(ACTION_GROUPS);
    assert.equal(labels.length, 7);
    assert.deepEqual(groupLabels(page.root, "Grupy czynności"), labels);
    assert.deepEqual(shownGroups(page.root, "Grupy czynności"), [labels[0]]);
    assert.ok(cellsIn(page.root).length > 0, "the group shown has cells");
    assert.deepEqual(chosenCells(page.root), []);
    assert.equal(
      panelOf(page.root).querySelector(
        '.rule-panel-pick[aria-label="Cel czynności"]',
      ),
      null,
    );
    assert.ok(
      cellsIn(page.root).every((cell) => !nameOf(cell).includes("nie działa")),
      "the marked text is no choice of the pick",
    );
  });
});

test("a choice in the pick of a gone action replaces it with the action chosen", async () => {
  await withPage(async (page) => {
    const shown = await mountPanel(page, programWith({ action: GONE_ACTION }));
    await press(actionButton(page.root));
    const explore = cellsIn(page.root).find(
      (cell) => nameOf(cell) === ACTIONS.explore.label,
    );
    assert.ok(explore, "the action explore is offered");
    await press(explore);
    const next = shown.commits.at(-1);
    assert.ok(next, "the choice hands a program over");
    const action = next.groups[0].rules[0].action;
    assert.equal(action.kind, "explore");
    assert.ok(!("gone" in action), "the gone action is gone");
  });
});

test("the row of a gone condition shows its marked text, the menu of a row, and no number or target", async () => {
  await withPage(async (page) => {
    await mountPanel(page, programWith({ condition: GONE_CONDITION }));
    const rows = rowButtons(page.root);
    assert.equal(rows.length, 1);
    assert.equal(rows[0].textContent, GONE_CONDITION_TEXT);
    assert.ok(
      panelOf(page.root).querySelector(".condition-item .more-menu"),
      "the line of the gone condition has its menu",
    );
    await press(rows[0]);
    assert.equal(
      panelOf(page.root).querySelector('input[type="number"]'),
      null,
      "no number is drawn",
    );
    assert.ok(!labelsIn(page.root).includes("Cel warunku"), "no target");
  });
});

test("the pick of a gone condition opens on the groups of conditions with no cell chosen, and a choice replaces it", async () => {
  await withPage(async (page) => {
    const shown = await mountPanel(
      page,
      programWith({ condition: GONE_CONDITION }),
    );
    await press(rowButtons(page.root)[0]);
    const labels = groupNames(CONDITION_GROUPS);
    assert.deepEqual(groupLabels(page.root, "Grupy warunków"), labels);
    assert.deepEqual(shownGroups(page.root, "Grupy warunków"), [labels[0]]);
    assert.deepEqual(chosenCells(page.root), []);
    assert.ok(
      cellsIn(page.root).every((cell) => !nameOf(cell).includes("nie działa")),
      "the marked text is no choice of the pick",
    );
    const offered = cellsIn(page.root).find(
      (cell) => cell.getAttribute("aria-disabled") !== "true",
    );
    assert.ok(offered, "a choice of the group shown is open");
    await press(offered);
    const condition = shown.commits.at(-1).groups[0].rules[0].condition;
    assert.ok(
      Object.keys(CONDITIONS).includes(condition.kind),
      "the gone condition is replaced by a condition of today",
    );
    assert.ok(!("gone" in condition));
  });
});

test("a gone part in a list stands as one line beside the rows of the list, each with its menu", async () => {
  await withPage(async (page) => {
    await mountPanel(
      page,
      programWith({
        condition: { connective: "all", parts: [ALWAYS, GONE_CONDITION] },
      }),
    );
    const rows = rowButtons(page.root);
    assert.equal(rows.length, 2);
    assert.equal(rows[1].textContent, GONE_CONDITION_TEXT);
    const items = [...panelOf(page.root).querySelectorAll(".condition-item")];
    const goneItem = items.find((item) =>
      item.textContent.includes(GONE_CONDITION_TEXT),
    );
    assert.ok(
      goneItem?.querySelector(".more-menu"),
      "the gone line has a menu",
    );
  });
});

test("the condition of a group that is gone stands as its line, with the name field of the group", async () => {
  await withPage(async (page) => {
    await mountPanel(page, programWith({ groupCondition: GONE_CONDITION }), {
      groupId: 1,
      ruleId: null,
    });
    const rows = rowButtons(page.root);
    assert.equal(rows.length, 1);
    assert.equal(rows[0].textContent, GONE_CONDITION_TEXT);
    assert.ok(labelsIn(page.root).includes("Nazwa grupy"));
  });
});

test("a condition that is gone as a whole has no „+ warunek” and no „+ nawias”, which could add nothing", async () => {
  await withPage(async (page) => {
    await mountPanel(page, programWith({ condition: GONE_CONDITION }));
    assert.equal(panelOf(page.root).querySelector(".condition-adds"), null);
  });
});
