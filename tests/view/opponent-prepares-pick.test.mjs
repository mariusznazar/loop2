// The editing of a rule with the conditions „Przeciwnik szykuje” and „Wytrzymałość” on jsdom through
// tests/view/page-document.mjs (D-264): the pick of the announced move under „Cel warunku” with the
// signs of the data, what a new condition asks for and what a pick changes, the words of the condition
// (D-1242, D-1243), and where „Wytrzymałość” stands in the pick of a condition of each kind of program
// (D-290). The look of the cells is the browser check's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { setProgram } from "../../dist/browser/sim/game.js";
import { RulePanelView } from "../../dist/browser/view/rule-panel.js";
import { conditionPickGroups } from "../../dist/browser/view/rule-picks.js";
import { conditionSentence } from "../../dist/browser/view/rule-sentence.js";
import {
  completeUnderstanding,
  newKnowingGame,
} from "../sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const prepares = (move) => ({ kind: "opponentPrepares", move });
const all = (...parts) => ({ connective: "all", parts });
const any = (...parts) => ({ connective: "any", parts });

function programOf(condition) {
  return {
    groups: [
      {
        id: 1,
        name: "Grupa",
        condition: ALWAYS,
        rules: [{ id: 1, condition, action: { kind: "explore" } }],
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 2,
    nextRuleId: 2,
  };
}

/**
 * The editing of the one rule of `condition`, open on the pick of its condition and drawn anew after
 * each change it hands the page; `program()` is what stands then.
 */
async function edit({ root }, condition) {
  let program = programOf(condition);
  const element = root.ownerDocument.createElement("div");
  root.append(element);
  const react = createRoot(element);
  const draw = () =>
    flushSync(() =>
      react.render(
        createElement(RulePanelView, {
          state: newKnowingGame(),
          program,
          open: { groupId: 1, ruleId: 1, field: "condition" },
          copy: false,
          onCommit: (next) => {
            program = next;
            draw();
          },
          onClose: () => {},
        }),
      ),
    );
  await inAct(draw);
  return {
    element,
    program: () => program,
    condition: () => program.groups[0].rules[0].condition,
  };
}

const targetPick = (element) =>
  element.querySelector('.rule-panel-pick[aria-label="Cel warunku"]');

/** Each cell of „Cel warunku” as its name, the file of its icon, its plate and whether it is marked. */
const targetsOf = (element) =>
  [...targetPick(element).querySelectorAll(".pick-cell")].map((cell) => {
    const icon = cell.querySelector(".game-icon");
    return [
      cell.querySelector(".pick-cell-name").textContent,
      icon?.getAttribute("style") ?? null,
      icon?.classList.contains("plate") ?? null,
      cell.getAttribute("aria-pressed"),
    ];
  });

const targetCell = (element, name) =>
  [...targetPick(element).querySelectorAll(".pick-cell")].find(
    (cell) => cell.querySelector(".pick-cell-name").textContent === name,
  );

const conditionCell = (element, name) =>
  [
    ...element.querySelectorAll(
      '.rule-panel-pick[aria-label="Warunek"] .pick-cell',
    ),
  ].find((cell) => cell.querySelector(".pick-cell-name").textContent === name);

const rowButton = (element, path) =>
  element.querySelector(
    `.condition-item[data-path="${path}"] > .condition-body > .button`,
  );

const icon = (file) => `--icon: url("/icons/${file}.svg");`;

// Breaks: a pick of the move left out, in another order, without the sign of the data or with a plate
// under it, or with another cell marked than the one the rule holds.
test("„Cel warunku” offers the ordinary blow, the strong blow and the defence, each with its sign and no plate, the held one marked", async () => {
  await withPage(async (page) => {
    const editing = await edit(page, prepares("strongBlow"));
    assert.deepEqual(targetsOf(editing.element), [
      ["zwykły cios", icon("blow-sign"), false, "false"],
      ["mocny cios", icon("strong-blow-sign"), false, "true"],
      ["obronę", icon("guard-sign"), false, "false"],
    ]);
  });
});

// Breaks: a new condition that starts with another kind, a pick that writes nothing, and a pick that
// changes another row than the open one.
test("a new condition asks for the ordinary blow, and a pick changes the kind of the open condition", async () => {
  await withPage(async (page) => {
    const editing = await edit(page, ALWAYS);
    await press(
      [...editing.element.querySelectorAll("button")].find(
        (button) => button.textContent === "Inne",
      ),
    );
    await press(conditionCell(editing.element, "Przeciwnik szykuje"));
    assert.deepEqual(editing.condition(), prepares("blow"));
    await press(targetCell(editing.element, "obronę"));
    assert.deepEqual(editing.condition(), prepares("guard"));
    assert.equal(
      editing.element.querySelector(".rule-panel-sentence").textContent,
      "Gdy przeciwnik szykuje: obronę, postać robi: eksploruj.",
    );
  });
});

// Breaks: a pick that rewrites the first row or the whole list in place of the open one.
test("in a list and in a bracket a pick changes the open condition alone", async () => {
  await withPage(async (page) => {
    const held = all(
      prepares("blow"),
      any(prepares("blow"), prepares("guard")),
    );
    const editing = await edit(page, held);
    await press(rowButton(editing.element, "1.0"));
    await press(targetCell(editing.element, "mocny cios"));
    assert.deepEqual(
      editing.condition(),
      all(prepares("blow"), any(prepares("strongBlow"), prepares("guard"))),
    );
    // What the program check gives back is what the editing wrote.
    const stored = setProgram(newKnowingGame(), editing.program()).state;
    assert.deepEqual(stored.programs[0].program, editing.program());
  });
});

// Breaks: a sentence with no words for the move, or with the words of the label and the move joined
// otherwise.
test("the sentence of the condition names the move after a colon, alone and in a list", () => {
  assert.equal(
    conditionSentence(prepares("guard")),
    "Przeciwnik szykuje: obronę",
  );
  assert.equal(
    conditionSentence(any(prepares("blow"), prepares("strongBlow"))),
    "Przeciwnik szykuje: zwykły cios lub Przeciwnik szykuje: mocny cios",
  );
});

// Breaks: a description that does not say which defences „obronę” covers.
test("the description of the condition says that „obronę” covers a dodge and a counterattack", () => {
  // decision: D-1243 "The condition keeps the shield for its pick „obronę”, whose description says that it covers both, and a later kind of defence gets no sign of its own by that alone."
  const { description } = CONDITIONS.opponentPrepares;
  assert.match(description, /„obronę”.*unik.*kontratak/);
});

const groupsFor = (conditions, programKind = "map") =>
  conditionPickGroups(
    {
      ...newKnowingGame(),
      understanding: completeUnderstanding({ conditions }),
    },
    ALWAYS,
    programKind,
  );

const BODY = ["always", "natureEnergyBelow", "staminaBelow"];

// Breaks: „Wytrzymałość” offered before it is revealed, in another group or before „Energia natury”,
// or in a camp program; „Przeciwnik szykuje” offered in a camp program.
test("„Wytrzymałość” stands right after „Energia natury” in „Ciało” once known, and a camp program offers neither it nor „Przeciwnik szykuje”", () => {
  const body = groupsFor(BODY).find((group) => group.label === "Ciało");
  assert.deepEqual(
    body.cells.map((cell) => [cell.label, cell.greyed]),
    [
      ["Energia natury", false],
      ["Wytrzymałość", false],
    ],
  );
  const unrevealed = groupsFor(["always", "natureEnergyBelow"]);
  const camp = groupsFor([...BODY, "opponentPrepares"], "camp");
  const labels = (groups) =>
    groups.flatMap((group) => group.cells.map((cell) => cell.label));
  assert.equal(labels(unrevealed).includes("Wytrzymałość"), false);
  assert.equal(labels(camp).includes("Wytrzymałość"), false);
  assert.equal(labels(camp).includes("Przeciwnik szykuje"), false);
});

// Breaks: no number field or no switch of the direction for „Wytrzymałość”.
test("„Wytrzymałość” has its number with the unit and its direction, as „Energia natury” has", async () => {
  await withPage(async (page) => {
    for (const kind of ["natureEnergyBelow", "staminaBelow"]) {
      const { element } = await edit(page, { kind, value: 50 });
      assert.equal(
        element.querySelector('input[aria-label="Liczba"]')?.value,
        "50",
        kind,
      );
      assert.equal(
        element.querySelector(".rule-panel-unit")?.textContent,
        "pkt",
        kind,
      );
      const direction = element.querySelector('[aria-label="Kiedy spełniony"]');
      assert.deepEqual(
        [...direction.querySelectorAll("button")].map(
          (button) => button.textContent,
        ),
        ["poniżej", "co najmniej"],
        kind,
      );
    }
  });
});
