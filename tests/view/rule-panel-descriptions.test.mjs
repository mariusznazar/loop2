// The switch „Objaśnienia” of the header of the program (D-486) on jsdom through
// tests/view/page-document.mjs (D-264): that it stands in the header of the screen of a map run and of
// Programy and in no editing of a rule, what it says of its state, which cells of a pick show the
// description of their data under their name while it is on, and that turning it changes no rule. The
// header is the program panel as the game view builds it; the editings are the rule panel drawn over the
// same setting. The look, the layout of a cell and the touch of the phone layout are the browser check's
// (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { openDescriptionsSetting } from "../../dist/browser/view/descriptions-setting.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { RulePanelView } from "../../dist/browser/view/rule-panel.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const SWITCH = "Objaśnienia";
const REAL_MS = 1760000000000;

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
 * Editings of the rule panel drawn on the page, each open on its own `open` over `program`, all with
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

/**
 * The program panels of the screen of a map run and of Programy, built as the game view builds them
 * over `descriptions`, each over a game whose program holds „Zawsze → Eksploruj”, with the calls their
 * controls receive kept in `calls`.
 */
async function mountPanels({ root }, descriptions) {
  const calls = [];
  const controls = {
    editCopy: () => calls.push(["editCopy"]),
    editProgram: () => calls.push(["editProgram"]),
    createProgram: () => calls.push(["createProgram"]),
    renameProgram: () => calls.push(["renameProgram"]),
    deleteProgram: () => calls.push(["deleteProgram"]),
    saveCopy: () => calls.push(["saveCopy"]),
    saveCopyAsNew: () => calls.push(["saveCopyAsNew"]),
    discardCopy: () => calls.push(["discardCopy"]),
    switchProgram: () => calls.push(["switchProgram"]),
    descriptions,
  };
  const idle = createCharacter(
    setProgram(
      withEdgeSolved(newKnowingGame()),
      programFromRules({ condition: ALWAYS, action: { kind: "explore" } }),
    ).state,
    "Ala",
  ).state;
  const running = send(
    idle,
    { mapId: "forest", characterId: 1, programId: 1 },
    REAL_MS,
  ).state;
  const panels = {};
  for (const [mode, state] of [
    ["run", running],
    ["programs", idle],
  ]) {
    const panel = createProgramPanel(controls, mode);
    root.append(panel.element);
    await inAct(() => panel.update(state, []));
    panels[mode] = panel.element;
  }
  return { panels, calls };
}

/** The switches „Objaśnienia” a program panel draws outside the editings of its rules. */
const headerSwitchesOf = (element) =>
  [...element.querySelectorAll("button")].filter(
    (button) =>
      button.textContent === SWITCH && button.closest(".rule-panel") === null,
  );

/** The texts of the buttons in the bar at the top of an editing. */
const topOf = (element) =>
  [...element.querySelectorAll(".rule-panel-top button")].map(
    (button) => button.textContent,
  );

/** Each cell of the open pick of an editing, as its name and the description under it, or null. */
const cellsOf = (element) =>
  [...element.querySelectorAll(".pick-cell")].map((cell) => [
    cell.querySelector(".pick-cell-name").textContent,
    cell.querySelector(".pick-cell-description")?.textContent ?? null,
  ]);

/** The button of the group `name` of the pick open in `element`, which is no cell. */
const pillOf = (element, name) =>
  [...element.querySelectorAll("button")].find(
    (button) => !button.matches(".pick-cell") && button.textContent === name,
  );

/** The pick of the target of a condition in an editing. */
const conditionTargetsOf = (element) =>
  element.querySelector('.rule-panel-pick[aria-label="Cel warunku"]');

/** The description of the cell named `name` in an editing. */
const descriptionOf = (element, name) =>
  cellsOf(element).find(([cellName]) => cellName === name)?.[1];

// Breaks: a header with no switch on one of the two screens, a second switch on one screen, a switch
// that stands under the list of rules and not in the header over it, one that still stands in an editing
// of a rule, and a setting that starts off, so the cells of a new player show no description.
test("the header of the program holds the switch „Objaśnienia” on the screen of a map run and on Programy, over the rules and pressed while the setting is on, and no editing of a rule holds one", async () => {
  // decision: D-486 "The header of the program, on the screen of a map run and on the screen Programy, holds the switch „Objaśnienia”, one setting for both screens, which is on by default and which the browser remembers across reloads of the page."
  await withPage(async (page) => {
    const setting = openDescriptionsSetting(mapStorage());
    const { panels } = await mountPanels(page, setting);
    for (const mode of ["run", "programs"]) {
      const switches = headerSwitchesOf(panels[mode]);
      assert.equal(switches.length, 1, `one switch stands on ${mode}`);
      assert.equal(switches[0].getAttribute("aria-pressed"), "true");
      const firstOfList = panels[mode].querySelector(
        ".rule-list-header, .rule-list-row",
      );
      assert.ok(firstOfList, "precondition: the list of rules stands");
      assert.ok(
        switches[0].compareDocumentPosition(firstOfList) &
          page.root.ownerDocument.defaultView.Node.DOCUMENT_POSITION_FOLLOWING,
        `the switch of ${mode} stands before the list of rules`,
      );
    }

    const { windows } = await mountWindows(
      page,
      programOf(ALWAYS, { kind: "explore" }),
      [
        { groupId: 1, ruleId: 1 },
        { groupId: 1, ruleId: null },
      ],
      setting,
    );
    for (const element of windows) {
      assert.deepEqual(topOf(element), ["← Program"]);
      assert.equal(headerSwitchesOf(element).length, 0);
      assert.equal(
        [...element.querySelectorAll("button")].some(
          (button) => button.textContent === SWITCH,
        ),
        false,
        "no switch anywhere in an editing",
      );
    }
  });
});

// Breaks: a cell of a condition, an action, an item as a target or a resource as a target that shows
// no description, or another thing's, while the switch is on; and a description asked for a place of the
// gear or a move, whose data hold none.
test("while the switch is on, each cell of the pick of a condition, an action and an item shows under its name the description of its data", async () => {
  // decision: D-486 "While it is on, the legend of the colours of the rules stands over the list of rules of the program of the screen of a map run, going and coming back with that list, so that it does not stand while the editing of a rule or a rule group takes the place of the list (D-288), and each cell of the pick of an action, a condition and an item in the editing of a rule or a rule group (D-288), an item as the target of an action or of a condition included, shows under its name the description its data give; while it is off, neither the legend nor a description stands, and the notes under the targets of an action (D-306) stand either way."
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
    await press(pillOf(conditionWindow, "Plecak"));
    assert.equal(
      descriptionOf(conditionWindow, "Zapas"),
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
    const placeCells = cellsOf(conditionTargetsOf(places.windows[0]));
    assert.ok(placeCells.length > 0, "precondition: the places stand");
    assert.deepEqual(
      placeCells.map(([, description]) => description),
      placeCells.map(() => null),
    );

    const moves = await mountWindows(
      page,
      programOf(
        { kind: "opponentPrepares", move: "guard" },
        { kind: "explore" },
      ),
      [{ groupId: 1, ruleId: 1, field: "conditionTarget" }],
      setting,
    );
    const moveCells = cellsOf(conditionTargetsOf(moves.windows[0]));
    assert.ok(moveCells.length > 0, "precondition: the moves stand");
    assert.deepEqual(
      moveCells.map(([, description]) => description),
      moveCells.map(() => null),
    );
  });
});

// Breaks: a switch that changes the rule or moves an editing to another field, a switch of one screen
// that the other screen and the editings do not follow, and a change that the browser does not keep for
// the next page.
test("turning the switch off in the header takes the descriptions out of the cells of every editing and moves the other header with it, changes no rule, and is kept for the next page", async () => {
  // decision: D-486 "While it is on, the legend of the colours of the rules stands over the list of rules of the program of the screen of a map run, going and coming back with that list, so that it does not stand while the editing of a rule or a rule group takes the place of the list (D-288), and each cell of the pick of an action, a condition and an item in the editing of a rule or a rule group (D-288), an item as the target of an action or of a condition included, shows under its name the description its data give; while it is off, neither the legend nor a description stands, and the notes under the targets of an action (D-306) stand either way."
  // decision: D-486 "The switch works alike in the computer layout and in the phone layout, so that the player reads a description before a pick, with no pointer over a cell and with no change of the rule."
  await withPage(async (page) => {
    const storage = mapStorage();
    const setting = openDescriptionsSetting(storage);
    const { panels, calls: panelCalls } = await mountPanels(page, setting);
    const { windows, calls } = await mountWindows(
      page,
      programOf(ALWAYS, { kind: "explore" }),
      [
        { groupId: 1, ruleId: 1, field: "action" },
        { groupId: 1, ruleId: null },
      ],
      setting,
    );
    const [ruleWindow] = windows;
    const labels = (element) =>
      [...element.querySelectorAll(".rule-panel-field .rule-panel-pick")].map(
        (pick) => pick.getAttribute("aria-label"),
      );
    const openBefore = labels(ruleWindow);
    assert.ok(openBefore.length > 0, "precondition: a field stands open");
    const [onRun] = headerSwitchesOf(panels.run);
    const [onPrograms] = headerSwitchesOf(panels.programs);

    await inAct(() => onRun.click());
    for (const mode of ["run", "programs"])
      assert.equal(
        headerSwitchesOf(panels[mode])[0].getAttribute("aria-pressed"),
        "false",
        `the header of ${mode} follows`,
      );
    for (const element of windows)
      assert.ok(
        cellsOf(element).every(([, description]) => description === null),
        "no cell is described",
      );
    assert.deepEqual(labels(ruleWindow), openBefore, "the same field is open");
    assert.deepEqual(calls, [], "no rule changed and no editing closed");
    assert.deepEqual(panelCalls, [], "no program changed");
    assert.equal(openDescriptionsSetting(storage).on(), false);

    await inAct(() => onPrograms.click());
    assert.equal(
      descriptionOf(ruleWindow, "Eksploruj"),
      ACTIONS.explore.description,
    );
    assert.equal(
      headerSwitchesOf(panels.run)[0].getAttribute("aria-pressed"),
      "true",
    );
    assert.equal(openDescriptionsSetting(storage).on(), true);
    assert.deepEqual(calls, []);
    assert.deepEqual(panelCalls, []);
  });
});

// Breaks: a header that draws a switch it cannot keep, where the page gives its panel no setting, and
// an editing that shows descriptions with no setting.
test("a program panel given no setting draws no switch, and an editing given none shows no description", async () => {
  await withPage(async (page) => {
    const { panels } = await mountPanels(page, undefined);
    for (const mode of ["run", "programs"])
      assert.equal(headerSwitchesOf(panels[mode]).length, 0);
    const { windows } = await mountWindows(
      page,
      programOf(ALWAYS, { kind: "explore" }),
      [{ groupId: 1, ruleId: 1, field: "action" }],
      undefined,
    );
    assert.ok(
      cellsOf(windows[0]).every(([, description]) => description === null),
    );
  });
});
