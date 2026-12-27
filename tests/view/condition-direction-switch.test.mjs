// The switch of the direction of a condition in the editing of a rule and of a rule group (D-306,
// D-376) on jsdom through tests/view/page-document.mjs (D-264): under the list of the conditions and
// above the number and the target, absent for a condition of one direction, changing the rule at once.
// Where it stands on the screen and what it looks like are the browser check's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { RulePanelView } from "../../dist/browser/view/rule-panel.js";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };

/** One group of `groupCondition` holding the rule „`condition` → Eksploruj”. */
function programWith(condition, groupCondition = ALWAYS) {
  return {
    groups: [
      {
        id: 1,
        name: "Pierwsza",
        condition: groupCondition,
        rules: [{ id: 1, condition, action: EXPLORE }],
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 2,
    nextRuleId: 2,
  };
}

/**
 * The panel opened on the rule, or with a null rule on the group, the pick of its first row open;
 * `shown.program` is the program now and `shown.commits` the programs handed over.
 */
async function openPick({ root }, program, ruleId = 1) {
  const shown = { program, commits: [] };
  const element = root.ownerDocument.createElement("div");
  const reactRoot = createRoot(element);
  const open = { groupId: 1, ruleId };
  const state = newKnowingGame();
  const draw = () =>
    flushSync(() =>
      reactRoot.render(
        createElement(RulePanelView, {
          state,
          program: shown.program,
          open,
          copy: false,
          onCommit(next) {
            shown.commits.push(next);
            shown.program = next;
            draw();
          },
          onClose() {},
        }),
      ),
    );
  await inAct(() => {
    root.append(element);
    draw();
  });
  await press(rows(root)[0]);
  return shown;
}

const rows = (root) => [...root.querySelectorAll(".condition-body > .button")];
const pickOf = (root) => root.querySelector(".condition-open");
const switches = (root) => [
  ...root.querySelectorAll('[role="group"][aria-label="Kiedy spełniony"]'),
];
const buttonsOf = (root) => [...switches(root)[0].querySelectorAll("button")];
const textsOf = (root) => buttonsOf(root).map((button) => button.textContent);
const inForce = (root) =>
  buttonsOf(root)
    .filter((button) => button.getAttribute("aria-pressed") === "true")
    .map((button) => button.textContent);
const direction = (root, text) =>
  buttonsOf(root).find((button) => button.textContent === text);
const labelsIn = (element) =>
  [...element.querySelectorAll(".rule-panel-label")].map(
    (label) => label.textContent,
  );
const cell = (root, name) =>
  [...pickOf(root).querySelectorAll(".pick-cell")].find(
    (each) => each.querySelector(".pick-cell-name").textContent === name,
  );
const ruleCondition = (shown) => shown.program.groups[0].rules[0].condition;

// Breaks: a switch missing, over the list or under the number; a change of the direction that puts the
// first number back or drops the target; `opposite: false` left in the rule; a commit for the button in
// force.
test("the switch of the direction stands under the list and above the number and the target, and changes the rule at once, keeping both", async () => {
  // decision: D-306 "Where a condition has two directions, „poniżej” and „co najmniej” or a pair of its own such as „jest” and „nie ma”, its pick holds the switch of the direction under the list of the conditions and above the number field and the target, and a change of the direction keeps the number and the target."
  const held = { kind: "itemBelow", item: "stick", value: 5 };
  await withPage(async (page) => {
    const shown = await openPick(page, programWith(held));
    const open = pickOf(page.root);
    assert.deepEqual(labelsIn(open), [
      "Kiedy spełniony",
      "Liczba",
      "Cel warunku",
    ]);
    const grid = open.querySelector('.rule-panel-pick[aria-label="Warunek"]');
    assert.ok(
      grid.compareDocumentPosition(switches(page.root)[0]) & 4,
      "the switch stands under the list",
    );
    assert.deepEqual(textsOf(page.root), ["poniżej", "co najmniej"]);
    assert.deepEqual(inForce(page.root), ["poniżej"]);

    await press(direction(page.root, "poniżej"));
    assert.equal(shown.commits.length, 0, "the button in force");

    await press(direction(page.root, "co najmniej"));
    assert.equal(shown.commits.length, 1);
    assert.deepEqual(ruleCondition(shown), { ...held, opposite: true });
    assert.deepEqual(inForce(page.root), ["co najmniej"]);
    assert.equal(
      rows(page.root)[0].textContent,
      "Zapas co najmniej 5 szt. · Patyk",
    );

    await press(direction(page.root, "poniżej"));
    assert.equal(shown.commits.length, 2);
    assert.deepEqual(ruleCondition(shown), held);
  });
});

// Breaks: the two buttons of a pair of its own in the wrong words or order, or the second direction
// shown where the condition holds the first.
test("a pair of its own stands in the words and the order of its data", async () => {
  // decision: D-306 "Where a condition has two directions, „poniżej” and „co najmniej” or a pair of its own such as „jest” and „nie ma”, its pick holds the switch of the direction under the list of the conditions and above the number field and the target"
  for (const [held, texts, pressed] of [
    [{ kind: "awayFromCampfire" }, ["jest", "nie ma"], ["nie ma"]],
    [
      { kind: "awayFromCampfire", opposite: true },
      ["jest", "nie ma"],
      ["jest"],
    ],
    [{ kind: "emptyPlace", place: "pocket" }, ["puste", "zajęte"], ["puste"]],
    [
      { kind: "hereBelow", resource: "stick", value: 1 },
      ["mniej niż", "co najmniej"],
      ["mniej niż"],
    ],
  ]) {
    await withPage(async (page) => {
      await openPick(page, programWith(held));
      assert.deepEqual(textsOf(page.root), texts);
      assert.deepEqual(inForce(page.root), pressed);
    });
  }
});

// Breaks: a switch at a condition of one direction; a condition freshly picked that takes over the
// direction of the one it replaces.
test("a condition of one direction has no switch, and a condition freshly picked starts in today's direction", async () => {
  // decision: D-306 "A condition freshly picked stands in the direction „poniżej” where it takes a number"
  await withPage(async (page) => {
    await openPick(page, programWith(ALWAYS));
    assert.ok(pickOf(page.root), "the pick stands open");
    assert.equal(switches(page.root).length, 0);
  });
  await withPage(async (page) => {
    const shown = await openPick(
      page,
      programWith({ kind: "healthBelow", value: 30, opposite: true }),
    );
    await press(cell(page.root, "Sytość"));
    assert.equal(ruleCondition(shown).kind, "satietyBelow");
    assert.ok(!("opposite" in ruleCondition(shown)));
    assert.deepEqual(inForce(page.root), ["poniżej"]);
  });
});

// Breaks: a switch of a bracket beside the switch of its row, or a change that turns another row of
// the bracket.
test("in a bracket the switch belongs to the open row alone", async () => {
  // decision: D-491 "A single condition of the closed list that has two directions is reversed by the choice of its other direction, and it is then a part of a condition as any other; a list of conditions, a bracket included, is not reversed."
  const cold = { kind: "temperatureBelow", value: 36.5 };
  const hurt = { kind: "healthBelow", value: 40 };
  const condition = {
    connective: "all",
    parts: [{ connective: "any", parts: [cold, hurt] }, ALWAYS],
  };
  await withPage(async (page) => {
    const shown = await openPick(page, programWith(condition));
    assert.equal(switches(page.root).length, 1);
    assert.ok(pickOf(page.root).contains(switches(page.root)[0]));
    await press(direction(page.root, "co najmniej"));
    assert.deepEqual(ruleCondition(shown), {
      connective: "all",
      parts: [
        { connective: "any", parts: [{ ...cold, opposite: true }, hurt] },
        ALWAYS,
      ],
    });
  });
});

// Breaks: no switch in the editing of a group, or one that changes the rule and not the group.
test("the editing of a group switches the direction of the group's condition", async () => {
  // decision: D-306 "Where a condition has two directions, „poniżej” and „co najmniej” or a pair of its own such as „jest” and „nie ma”, its pick holds the switch of the direction"
  const held = { kind: "satietyBelow", value: 20 };
  await withPage(async (page) => {
    const shown = await openPick(page, programWith(ALWAYS, held), null);
    assert.deepEqual(inForce(page.root), ["poniżej"]);
    await press(direction(page.root, "co najmniej"));
    assert.deepEqual(shown.program.groups[0].condition, {
      ...held,
      opposite: true,
    });
    assert.deepEqual(shown.program.groups[0].rules[0].condition, ALWAYS);
  });
});
