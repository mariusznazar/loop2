// The switch „Opisy” of the window of a rule and of a rule group (D-486) on jsdom through
// tests/view/page-document.mjs (D-264): where it stands, what it says of its state, which cells of a
// pick show the description of their data under their name while it is on, and that turning it changes
// no rule. The look, the layout of a cell and the touch of the phone layout are the browser check's
// (D-88).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";
import { openDescriptionsSetting } from "../../dist/browser/view/descriptions-setting.js";
import { RulePanelView } from "../../dist/browser/view/rule-panel.js";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };

/** A program of one group „Grupa” holding the one rule given, numbered 1. */
function programOf(condition, action) {
  return {
    groups: [
      {
        id: 1,
        name: "Grupa",
        condition: ALWAYS,
        rules: [{ id: 1, condition, action }],
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 2,
    nextRuleId: 2,
  };
}

/** A storage backed by a map, as the browser's lasting storage holds what is written into it. */
function mapStorage() {
  const held = new Map();
  return {
    held,
    getItem: (key) => (held.has(key) ? held.get(key) : null),
    setItem: (key, value) => void held.set(key, String(value)),
  };
}

/**
 * Windows of the rule panel drawn on the page, each open on its own `open` over `program`, all with
 * `descriptions` where it is given, with what they hand the page kept in `calls`.
 */
async function mountWindows({ root }, program, opens, descriptions) {
  const calls = [];
  const windows = [];
  await inAct(() => {
    for (const open of opens) {
      const element = root.ownerDocument.createElement("div");
      const react = createRoot(element);
      flushSync(() =>
        react.render(
          createElement(RulePanelView, {
            state: newKnowingGame(),
            program,
            open,
            copy: false,
            descriptions,
            onCommit: (next) => calls.push(["commit", next]),
            onClose: () => calls.push(["close"]),
          }),
        ),
      );
      root.append(element);
      windows.push(element);
    }
  });
  return { windows, calls };
}

/** The switch „Opisy” of a window, or none. */
const switchOf = (element) =>
  [...element.querySelectorAll(".rule-panel-top button")].find(
    (button) => button.textContent === "Opisy",
  ) ?? null;

/** Each cell of the open pick of a window, as its name and the description under it, or null. */
const cellsOf = (element) =>
  [...element.querySelectorAll(".pick-cell")].map((cell) => [
    cell.querySelector(".pick-cell-name").textContent,
    cell.querySelector(".pick-cell-description")?.textContent ?? null,
  ]);

/** The description of the cell named `name` in a window. */
const descriptionOf = (element, name) =>
  cellsOf(element).find(([cellName]) => cellName === name)?.[1];

// Breaks: a window with no switch, a switch after „✕” or outside the heading, and a setting that starts
// off, so the cells of a new player show no description.
test("the window of a rule and of a rule group hold the switch „Opisy” before „✕”, pressed while the setting is on", async () => {
  // decision: D-486 "The window of a rule and the window of a rule group hold the switch „Opisy”, one setting for both windows, which is on by default and which the browser remembers across reloads of the page."
  await withPage(async (page) => {
    const setting = openDescriptionsSetting(mapStorage());
    const program = programOf(ALWAYS, { kind: "explore" });
    const { windows } = await mountWindows(
      page,
      program,
      [
        { groupId: 1, ruleId: 1 },
        { groupId: 1, ruleId: null },
      ],
      setting,
    );
    for (const element of windows) {
      const top = [...element.querySelectorAll(".rule-panel-top button")];
      assert.deepEqual(
        top.map((button) => button.textContent),
        ["Opisy", "✕"],
      );
      assert.equal(switchOf(element).getAttribute("aria-pressed"), "true");
    }
  });
});

// Breaks: a cell of a condition, an action, an item as a target or a resource as a target that shows
// no description, or another thing's, while the switch is on; and a description given to a place of the
// gear, whose data hold none.
test("while the switch is on, each cell of the pick of a condition, an action and an item shows under its name the description of its data", async () => {
  // decision: D-486 "While it is on, each cell of the pick of an action, a condition and an item, an item as the target of an action or of a condition included, shows under its name the description its data give; while it is off, the cells show no description."
  await withPage(async (page) => {
    const setting = openDescriptionsSetting(mapStorage());
    const conditions = await mountWindows(
      page,
      programOf(ALWAYS, { kind: "explore" }),
      [{ groupId: 1, ruleId: 1, field: "condition" }],
      setting,
    );
    const [conditionWindow] = conditions.windows;
    assert.equal(
      descriptionOf(conditionWindow, "Zawsze"),
      CONDITIONS.always.description,
    );
    assert.equal(
      descriptionOf(conditionWindow, "Zapas poniżej"),
      CONDITIONS.itemBelow.description,
    );
    assert.ok(
      cellsOf(conditionWindow).every(([, description]) => description !== null),
      "every condition is described",
    );

    const actions = await mountWindows(
      page,
      programOf(ALWAYS, { kind: "explore" }),
      [{ groupId: 1, ruleId: 1, field: "action" }],
      setting,
    );
    const [actionWindow] = actions.windows;
    assert.equal(
      descriptionOf(actionWindow, "Eksploruj"),
      ACTIONS.explore.description,
    );
    assert.equal(
      descriptionOf(actionWindow, "Wędruj"),
      ACTIONS.wander.description,
    );
    assert.ok(
      cellsOf(actionWindow).every(([, description]) => description !== null),
      "every action is described",
    );

    const items = await mountWindows(
      page,
      programOf(ALWAYS, { kind: "craft", item: "bandage" }),
      [{ groupId: 1, ruleId: 1, field: "actionTarget" }],
      setting,
    );
    assert.equal(
      descriptionOf(items.windows[0], "Opatrunek (2 mchy)"),
      ITEMS.bandage.description,
    );

    const resources = await mountWindows(
      page,
      programOf(
        { kind: "hereBelow", resource: "stick", value: 1 },
        {
          kind: "gather",
          resource: "berry",
        },
      ),
      [
        { groupId: 1, ruleId: 1, field: "conditionTarget" },
        { groupId: 1, ruleId: 1, field: "actionTarget" },
      ],
      setting,
    );
    for (const element of resources.windows)
      assert.equal(
        descriptionOf(element, "Patyk"),
        RESOURCES.stick.description,
      );

    const places = await mountWindows(
      page,
      programOf({ kind: "emptyPlace", place: "mainHand" }, { kind: "explore" }),
      [{ groupId: 1, ruleId: 1, field: "conditionTarget" }],
      setting,
    );
    assert.deepEqual(
      cellsOf(places.windows[0]).map(([, description]) => description),
      cellsOf(places.windows[0]).map(() => null),
    );
  });
});

// Breaks: a switch that changes the rule or moves the window to another field, a switch of one window
// that the other does not follow, and a change that the browser does not keep for the next page.
test("turning the switch off takes the descriptions out of the cells of every window, changes no rule, and is kept for the next page", async () => {
  // decision: D-486 "While it is on, each cell of the pick of an action, a condition and an item, an item as the target of an action or of a condition included, shows under its name the description its data give; while it is off, the cells show no description."
  // decision: D-486 "The switch works alike in the computer layout and in the phone layout, so that the player reads a description before a pick, with no pointer over a cell and with no change of the rule."
  await withPage(async (page) => {
    const storage = mapStorage();
    const setting = openDescriptionsSetting(storage);
    const { windows, calls } = await mountWindows(
      page,
      programOf(ALWAYS, { kind: "explore" }),
      [
        { groupId: 1, ruleId: 1, field: "action" },
        { groupId: 1, ruleId: null },
      ],
      setting,
    );
    const [ruleWindow, groupWindow] = windows;
    const labels = (element) =>
      [...element.querySelectorAll(".rule-panel-field .rule-panel-pick")].map(
        (pick) => pick.getAttribute("aria-label"),
      );
    const openBefore = labels(ruleWindow);
    await inAct(() => switchOf(ruleWindow).click());
    for (const element of windows) {
      assert.equal(switchOf(element).getAttribute("aria-pressed"), "false");
      assert.ok(
        cellsOf(element).every(([, description]) => description === null),
        "no cell is described",
      );
    }
    assert.deepEqual(labels(ruleWindow), openBefore, "the same field is open");
    assert.deepEqual(calls, [], "no rule changed and no window closed");
    assert.equal(openDescriptionsSetting(storage).on(), false);

    await inAct(() => switchOf(groupWindow).click());
    assert.equal(
      descriptionOf(ruleWindow, "Eksploruj"),
      ACTIONS.explore.description,
    );
    assert.equal(openDescriptionsSetting(storage).on(), true);
    assert.deepEqual(calls, []);
  });
});

// Breaks: a window that draws a switch it cannot keep, where the page gives it no setting.
test("a window given no setting draws no switch and no description", async () => {
  await withPage(async (page) => {
    const { windows } = await mountWindows(
      page,
      programOf(ALWAYS, { kind: "explore" }),
      [{ groupId: 1, ruleId: 1, field: "action" }],
      undefined,
    );
    assert.equal(switchOf(windows[0]), null);
    assert.ok(
      cellsOf(windows[0]).every(([, description]) => description === null),
    );
  });
});
