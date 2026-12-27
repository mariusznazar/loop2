// The field „Warunek” of the editing of a rule and of a rule group as a list (D-288, D-306, D-516) on
// jsdom through tests/view/page-document.mjs (D-264): the switch „wszystkie / którykolwiek”, the rows
// of the conditions, each with its „⋯” and the menu under it, the bracket, the one open row with its
// pick, which a click on a row opens and which no pick moves on from by itself (D-306). The frames
// of the lists, their top line and the marks beside the conditions are the cases of
// tests/view/condition-frames.test.mjs. jsdom lays nothing out, so the phone layout, the touch and the
// measure at a page area 360 px wide are the browser check's (D-88).
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { RulePanelView } from "../../dist/browser/view/rule-panel.js";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const GATHER_STICK = { kind: "gather", resource: "stick" };
const COLD = { kind: "temperatureBelow", value: 36.5 };
const FIRE_LOW = { kind: "campfireLeftBelow", value: 20 };
const ONE_STICK = {
  kind: "itemBelow",
  item: "stick",
  value: 1,
  opposite: true,
};
const HUNGRY = { kind: "satietyBelow", value: 40 };
const FIVE_STICKS = {
  kind: "itemBelow",
  item: "stick",
  value: 5,
  opposite: true,
};
const TWO_BERRIES = {
  kind: "itemBelow",
  item: "berry",
  value: 2,
  opposite: true,
};
const CRAFT_FANG_KNIFE = { kind: "craft", item: "fangKnife" };
/** „Temperatura poniżej 36,5 °C i (Czas palenia ogniska poniżej 20 min lub Sytość poniżej 40 %) i Zapas co najmniej 1 szt. · Patyk”. */
const ROW_BRACKET_ROW = {
  connective: "all",
  parts: [COLD, { connective: "any", parts: [FIRE_LOW, HUNGRY] }, ONE_STICK],
};
/** „(Temperatura poniżej 36,5 °C lub Czas palenia ogniska poniżej 20 min) i Zapas co najmniej 1 szt. · Patyk”. */
const COLD_OR_FIRE_AND_STICK = {
  connective: "all",
  parts: [{ connective: "any", parts: [COLD, FIRE_LOW] }, ONE_STICK],
};

/** One group „Ogień” whose condition is `groupCondition`, with rule 1 „`condition` → `action`” and rule 2. */
function programWith(condition, action, groupCondition = ALWAYS) {
  return {
    groups: [
      {
        id: 1,
        name: "Ogień",
        condition: groupCondition,
        rules: [
          { id: 1, condition, action },
          { id: 2, condition: ALWAYS, action: EXPLORE },
        ],
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 2,
    nextRuleId: 3,
  };
}

/**
 * The editing drawn in a root of its own and opened on `open`, as the program panel opens it, with a
 * page that takes each program the editing hands over and draws the editing again with it; `commits`
 * keeps those programs in order. With `later`, the page draws the new program a moment after the
 * editing hands it over, as the screen of a map run does, so the editing is drawn once more with the
 * program before the change.
 */
async function mountWindow({ root }, program, open, { later = false } = {}) {
  const page = { program, commits: [], closed: 0 };
  const element = root.ownerDocument.createElement("div");
  const reactRoot = createRoot(element);
  const draw = (shown) =>
    flushSync(() =>
      reactRoot.render(
        createElement(RulePanelView, {
          state: newKnowingGame(),
          program: page.program,
          open: shown,
          copy: false,
          onCommit(next) {
            page.commits.push(next);
            page.program = next;
            if (later) setTimeout(() => draw(open));
            else draw(open);
          },
          onClose() {
            page.closed += 1;
          },
        }),
      ),
    );
  await inAct(() => {
    draw(null);
    root.append(element);
  });
  await inAct(() => draw(open));
  return page;
}

/**
 * `mountWindow`, and then the pick of the first row in the order the rows read opened by a click on
 * it: the editing opens with no pick open (D-306), so a case that reads the controls of an open row
 * starts here.
 */
async function mountOpen(page, program, open, options) {
  const shown = await mountWindow(page, program, open, options);
  await showRow(page.root, rowsOf(page.root)[0].textContent);
  return shown;
}

/** Opens the pick of the row reading `text` by a click on it, as the player does; a row already open stays open. */
async function showRow(root, text) {
  const row = rowNamed(root, text);
  assert.ok(row, `the row „${text}” stands`);
  if (row.getAttribute("aria-pressed") !== "true") await press(row);
}

const windowOf = (root) => root.querySelector(".rule-panel");
function conditionField(root) {
  const field = [...windowOf(root).querySelectorAll(".rule-panel-field")].find(
    (each) =>
      each.querySelector(".rule-panel-label")?.textContent === "Warunek",
  );
  assert.ok(field, "the editing holds the field „Warunek”");
  return field;
}
/** The rows of the conditions, in the order the field draws them. */
const rowsOf = (root) => [
  ...conditionField(root).querySelectorAll(".condition-body > .button"),
];
const rowNamed = (root, text) =>
  rowsOf(root).find((row) => row.textContent === text);
const openRows = (root) =>
  rowsOf(root).filter((row) => row.getAttribute("aria-pressed") === "true");
/** What of `list` stands in it and in no list within it, by `selector`. */
const ownIn = (list, selector) =>
  [...list.querySelectorAll(selector)].filter(
    (found) => found.closest(".condition-list") === list,
  );
/** The switch of joined buttons over the list `list`, its own and not one of a bracket in it. */
const switchOf = (list) => ownIn(list, ".joined-switch")[0];
/** The top line of the frame of the list `list`; null where the list has none. */
const topLineOf = (list) => ownIn(list, ".condition-top-line")[0] ?? null;
/** The words before the parts of the list `list`, its own items alone. */
const connectivesOf = (list) =>
  ownIn(list, ".condition-item").map(
    (item) => item.querySelector(".condition-connective").textContent,
  );
const cellsIn = (element) => [...element.querySelectorAll(".pick-cell")];
const nameOf = (cell) => cell.querySelector(".pick-cell-name").textContent;
const cellNamed = (element, name) =>
  cellsIn(element).find((cell) => nameOf(cell) === name);
const chosenCell = (element) =>
  cellsIn(element).find((cell) => cell.getAttribute("aria-pressed") === "true");
/** Shows the cells of the group `name` in the open pick, by a click on its name, as the player does. */
const showGroup = (root, name) =>
  press(
    [...openPart(root).querySelectorAll("button")].find(
      (button) => !button.matches(".pick-cell") && button.textContent === name,
    ),
  );
const labelsIn = (element) =>
  [...element.querySelectorAll(".rule-panel-label")].map(
    (label) => label.textContent,
  );
/** The button `text` of the switch of the direction of a condition in `element`. */
const directionButton = (element, text) =>
  [
    ...element.querySelectorAll(
      '[role="group"][aria-label="Kiedy spełniony"] button',
    ),
  ].find((button) => button.textContent === text);
const numberIn = (element) => element.querySelector('input[type="number"]');
/** The part that stands open under the open row: its pick, its number and its target. */
const openPart = (root) =>
  conditionField(root).querySelector(".condition-open");
/** The list at the top of the field: the whole condition. */
const topList = (root) => conditionField(root).querySelector(".condition-list");
/** The brackets of the field in the order they stand, those within brackets included. */
const bracketsOf = (root) => [
  ...conditionField(root).querySelectorAll(".condition-bracket"),
];
/** „+ warunek” and „+ nawias” of the list `list`, its own pair and not one of a bracket in it. */
function addsOf(list) {
  const adds = [...list.children].find((child) =>
    child.matches(".condition-adds"),
  );
  assert.ok(adds, "the list has its own „+ warunek” and „+ nawias”");
  return adds;
}
const addButton = (list, text) =>
  [...addsOf(list).querySelectorAll("button")].find(
    (button) => button.textContent === text,
  );
/** A button of `element` by its accessible name: its label where it has one, else its text. */
const named = (element, name) =>
  [...(element?.querySelectorAll("button") ?? [])].find(
    (button) =>
      (button.getAttribute("aria-label") ?? button.textContent) === name,
  );
/** The item of a condition that holds the row `row`. */
const itemOf = (row) => row.closest(".condition-item");
/** The shared button „⋯” of the row `row`, closed or open. */
function moreOf(row) {
  const more = itemOf(row).querySelector(".more-menu > .button");
  assert.ok(more, `the row „${row.textContent}” has its „⋯”`);
  return more;
}
/** The menu the „⋯” of the row `row` has open; null while it stands closed. */
const menuOf = (row) => itemOf(row).querySelector(".more-menu-block");
/** The action named `name` of the open menu of the row `row`. */
const menuAction = (row, name) =>
  [...(menuOf(row)?.querySelectorAll("button") ?? [])].find(
    (button) => button.textContent === name,
  );
/** Opens the menu of the row reading `text` by a click on its „⋯”, as the player does; one open stays open. */
async function openMenu(root, text) {
  const row = rowNamed(root, text);
  assert.ok(row, `the row „${text}” stands`);
  if (menuOf(row) === null) await press(moreOf(row));
  assert.ok(menuOf(row), `the menu of „${text}” stands open`);
  return row;
}
/** Picks the action `name` from the menu of the row reading `text`, opening the menu where it stands closed. */
async function pickAction(root, text, name) {
  const row = await openMenu(root, text);
  const action = menuAction(row, name);
  assert.ok(action, `the menu of „${text}” holds „${name}”`);
  await press(action);
}
/**
 * The buttons of the top line of the list `list` besides the halves of its switch: its own „W nawias”
 * and „Usuń nawias”, and not those of a bracket in it; none where the list has no top line.
 */
const controlsOf = (list) =>
  [...(topLineOf(list)?.querySelectorAll("button") ?? [])].filter(
    (button) => !button.closest(".joined-switch"),
  );
/** A control of the list `list` by its accessible name, from its top line. */
const listControl = (list, name) => named(topLineOf(list), name);
/** What a case reads of a control: its text, its label, whether it is off and its classes. */
const shape = (button) => [
  button.textContent,
  button.getAttribute("aria-label"),
  button.disabled,
  button.className,
];
/** The words of a row of the field: the sentence of its condition. */
const textsOf = (rows) => rows.map((row) => row.textContent);
/** The condition of rule 1 in the last program the editing handed the page. */
function changedCondition(shown) {
  assert.ok(shown.commits.length > 0, "the editing handed the page a program");
  return shown.commits.at(-1).groups[0].rules[0].condition;
}

function key(target, name) {
  assert.ok(target, "what the case presses a key on stands");
  const { Event } = target.ownerDocument.defaultView;
  const event = new Event("keydown", { bubbles: true, cancelable: true });
  Object.defineProperty(event, "key", { value: name });
  return inAct(() => target.dispatchEvent(event));
}

/**
 * The value of `property` the game's stylesheets declare for `element`: that of the last rule whose
 * selector matches it. jsdom drops a `var()` standing in a shorthand from the computed style, so the
 * declaration is read from the rules themselves.
 */
function declared(page, element, property) {
  const style = page.document.createElement("style");
  style.textContent = gameStylesheetText();
  page.document.head.append(style);
  return (
    [...style.sheet.cssRules]
      .filter(
        (rule) =>
          rule.selectorText !== undefined &&
          element.matches(rule.selectorText) &&
          rule.style.getPropertyValue(property) !== "",
      )
      .at(-1)
      ?.style.getPropertyValue(property) ?? ""
  );
}

// Breaks: a joined condition drawn with no rows, as the window drew it before; the switch missing
// over a list of two parts or standing over a list of one; the chosen half not selected in its group;
// the word of the connective missing before a row after the first, or standing before the first; a
// bracket drawn flat among the rows, outside the list it is in; the switch drawn as two pills of the
// shared button in place of the shared switch of joined buttons; the fields of the action gone from
// under the condition.
test("the field „Warunek” of a joined condition: the shared switch of joined buttons over each list of two parts, its rows with their sentences, the connective's word before each part after the first, a bracket in the list it is in, and the action under it", async () => {
  // decision: D-516 "The switch „wszystkie / którykolwiek” of a list of a condition is the shared switch of joined buttons, and „⋯” of a row of a condition is the shared button „⋯” with its menu (D-501)."
  // decision: D-288 "In the section „Kiedy” the condition is a frame on `highlight` with its edge in `divider` holding its list: at its top, over a list of two parts or more, the switch „wszystkie / którykolwiek” with the line „muszą być spełnione naraz” or „wystarczy jeden”, between its rows the word of the connective, „i” or „lub”, under them „+ warunek” and „+ nawias”"
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/`"
  await withPage(async (page) => {
    await mountWindow(page, programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK), {
      groupId: 1,
      ruleId: 1,
    });
    assert.deepEqual(
      rowsOf(page.root).map((row) => row.textContent),
      [
        "Temperatura poniżej 36,5 °C",
        "Czas palenia ogniska poniżej 20 min",
        "Zapas co najmniej 1 szt. · Patyk",
      ],
    );
    const top = conditionField(page.root).querySelector(".condition-list");
    const topSwitch = switchOf(top);
    assert.ok(topSwitch, "the list of two parts has its switch");
    assert.equal(topSwitch.getAttribute("role"), "group");
    assert.ok(
      topSwitch.getAttribute("aria-label"),
      "the group is named for a reader of the screen",
    );
    assert.deepEqual(
      [...topSwitch.querySelectorAll("button")].map((button) => [
        button.textContent,
        button.getAttribute("aria-pressed"),
      ]),
      [
        ["wszystkie", "true"],
        ["którykolwiek", "false"],
      ],
    );
    assert.deepEqual(
      [...topSwitch.querySelectorAll("button")].map((button) => [
        button.matches(".button.pace"),
        button.classList.contains("selected"),
      ]),
      [
        [true, true],
        [true, false],
      ],
      "the halves are the buttons of the shared switch of joined buttons, the chosen one selected",
    );
    assert.equal(
      conditionField(page.root).querySelector(".combiner-pill"),
      null,
      "no pill of the shared button stands in the field",
    );
    assert.deepEqual(connectivesOf(top), ["", "i"]);

    const bracket = top.querySelector(".condition-bracket");
    assert.ok(bracket, "the bracket is a list of its own");
    assert.ok(
      bracket.contains(rowNamed(page.root, "Temperatura poniżej 36,5 °C")) &&
        bracket.contains(
          rowNamed(page.root, "Czas palenia ogniska poniżej 20 min"),
        ),
      "both rows of the bracket stand in it",
    );
    assert.ok(
      !bracket.contains(
        rowNamed(page.root, "Zapas co najmniej 1 szt. · Patyk"),
      ),
    );
    assert.deepEqual(
      [...switchOf(bracket).querySelectorAll("button")].map((button) =>
        button.getAttribute("aria-pressed"),
      ),
      ["false", "true"],
      "the bracket's own switch stands at „którykolwiek”",
    );
    assert.deepEqual(connectivesOf(bracket), ["", "lub"]);
    assert.equal(
      bracket.parentElement.closest(".condition-list"),
      top,
      "the bracket stands in the list it is in",
    );

    const field = conditionField(page.root);
    const action = windowOf(page.root).querySelector(
      'button[aria-label^="Czynność"]',
    );
    assert.ok(action, "the row of the action stands");
    assert.ok(
      field.compareDocumentPosition(action) & 4,
      "the action stands after the condition",
    );
    assert.equal(
      windowOf(page.root).querySelector(".rule-panel-pick"),
      null,
      "no pick stands until a row is clicked",
    );
  });
  await withPage(async (page) => {
    await mountWindow(page, programWith(COLD, EXPLORE), {
      groupId: 1,
      ruleId: 1,
    });
    assert.deepEqual(
      rowsOf(page.root).map((row) => row.textContent),
      ["Temperatura poniżej 36,5 °C"],
      "a condition of one row is a list of that row",
    );
    assert.equal(
      conditionField(page.root).querySelector(".joined-switch"),
      null,
      "no switch over a single row",
    );
  });
});

// Breaks: a window that opens with a row already unfolded or the pick of the action open, as the window
// opened on its first row before; a click on a row that opens no pick, opens it away from its row, or
// leaves the focus on the page; one that lets two rows stand open.
test("the editing of a joined condition opens with no row open, and a click on a row unfolds its pick under it, one row at a time, with the focus on the chosen cell", async () => {
  // decision: D-306 "A click with no movement anywhere on a program rule's row, on its text and on its empty strip alike, opens the editing of the rule (D-288) with no pick open and moves no rule."
  // decision: D-306 "A click on a row of a condition opens under it the pick of that condition"
  await withPage(async (page) => {
    await mountWindow(page, programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK), {
      groupId: 1,
      ruleId: 1,
    });
    assert.deepEqual(openRows(page.root), [], "no row stands open");
    assert.equal(openPart(page.root), null, "no pick stands open");
    await press(rowNamed(page.root, "Temperatura poniżej 36,5 °C"));
    assert.deepEqual(
      openRows(page.root).map((row) => row.textContent),
      ["Temperatura poniżej 36,5 °C"],
    );
    const open = openPart(page.root);
    assert.ok(open, "its pick stands open");
    assert.equal(
      open.previousElementSibling,
      rowNamed(page.root, "Temperatura poniżej 36,5 °C"),
      "right under the open row",
    );
    assert.equal(
      conditionField(page.root).querySelectorAll(".condition-open").length,
      1,
      "one row open at a time",
    );
    assert.equal(nameOf(chosenCell(open)), "Temperatura");
    assert.equal(page.document.activeElement, chosenCell(open));
    assert.equal(
      declared(page, open, "border-left"),
      "var(--bar-width) solid var(--selected)",
      "a line in `selected` at the left of what the open row unfolds",
    );
  });
});

// Breaks: the pick of a second row changing the first row or the whole condition; a pick that leaves
// the open row for the first one; a pick that moves on by itself to the number, to the action or to
// another row, which D-306 names as a violation; a number that Enter drops.
test("a pick in a row changes that row alone and moves to no other field, and Enter confirms the number there", async () => {
  // decision: D-306 "Each pick changes the rule at once, while a pick of the value already picked changes nothing, Enter or leaving the number field confirms the number, and in the grid of a pick the arrow keys move between the cells, a greyed one included so that its reason can be read, Enter picking and doing nothing on a greyed cell."
  await withPage(async (page) => {
    const shown = await mountWindow(
      page,
      programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK),
      { groupId: 1, ruleId: 1 },
    );
    await press(rowNamed(page.root, "Czas palenia ogniska poniżej 20 min"));
    await showGroup(page.root, "Ciało");
    await press(cellNamed(openPart(page.root), "Sytość"));
    assert.equal(shown.commits.length, 1);
    assert.deepEqual(shown.commits[0].groups[0].rules[0].condition, {
      connective: "all",
      parts: [
        {
          connective: "any",
          parts: [COLD, { kind: "satietyBelow", value: 50 }],
        },
        ONE_STICK,
      ],
    });
    assert.deepEqual(
      openRows(page.root).map((row) => row.textContent),
      ["Sytość poniżej 50 %"],
      "the changed row stays open",
    );
    const number = numberIn(openPart(page.root));
    assert.ok(number, "its number stands in the pick");
    assert.notEqual(page.document.activeElement, number, "not moved on to it");
    await typeInto(number, "35");
    await key(number, "Enter");
    assert.deepEqual(
      shown.commits[1].groups[0].rules[0].condition.parts[0].parts,
      [COLD, { kind: "satietyBelow", value: 35 }],
    );
    assert.deepEqual(
      openRows(page.root).map((row) => row.textContent),
      ["Sytość poniżej 35 %"],
      "the row stays open after the number",
    );
    assert.equal(
      windowOf(page.root).querySelector(
        '.rule-panel-pick[aria-label="Czynność"]',
      ),
      null,
      "the action's pick did not open by itself",
    );
    assert.deepEqual(shown.program.groups[0].rules[0].action, GATHER_STICK);

    await showRow(page.root, "Zapas co najmniej 1 szt. · Patyk");
    await press(cellNamed(openPart(page.root), "Zapas"));
    const second = numberIn(openPart(page.root));
    assert.ok(second, "its number stands in the pick");
    await key(second, "Enter");
    const target = openPart(page.root).querySelector(
      '.rule-panel-pick[aria-label="Cel warunku"]',
    );
    assert.ok(target, "and its target");
    await press(cellNamed(target, "Patyk"));
    assert.equal(shown.commits.length, 2, "values held change nothing");
    assert.deepEqual(
      shown.program.groups[0].rules[0].condition.parts[1],
      ONE_STICK,
      "the values held leave the row as it was",
    );
    assert.ok(openPart(page.root), "the pick stays open");
    assert.equal(
      windowOf(page.root).querySelector(
        '.rule-panel-pick[aria-label="Czynność"]',
      ),
      null,
      "after the target the editing goes on to no other field",
    );
  });
});

// Breaks: the editing of a group moving to another row, or closing the open row, after a pick or a
// number; the pick of a group's row changing the group's other row; a group's editing opening with a
// row unfolded.
test("in the editing of a group a pick in a row changes that row alone and the editing stays on it", async () => {
  // decision: D-306 "Each pick changes the rule at once, while a pick of the value already picked changes nothing, Enter or leaving the number field confirms the number, and in the grid of a pick the arrow keys move between the cells, a greyed one included so that its reason can be read, Enter picking and doing nothing on a greyed cell."
  await withPage(async (page) => {
    const shown = await mountWindow(
      page,
      programWith(ALWAYS, EXPLORE, {
        connective: "any",
        parts: [HUNGRY, COLD],
      }),
      { groupId: 1, ruleId: null },
    );
    assert.deepEqual(openRows(page.root), [], "no row stands open");
    await press(rowNamed(page.root, "Temperatura poniżej 36,5 °C"));
    await press(cellNamed(openPart(page.root), "Temperatura"));
    const number = numberIn(openPart(page.root));
    assert.ok(number, "its number stands in the pick");
    await typeInto(number, "35");
    await key(number, "Enter");
    assert.deepEqual(shown.commits.at(-1).groups[0].condition, {
      connective: "any",
      parts: [HUNGRY, { kind: "temperatureBelow", value: 35 }],
    });
    assert.deepEqual(
      openRows(page.root).map((row) => row.textContent),
      ["Temperatura poniżej 35 °C"],
      "the editing stays on that row",
    );
    assert.ok(numberIn(openPart(page.root)), "its pick stays open");
    assert.equal(shown.closed, 0);
  });
});

// Breaks: a tap on another row that leaves the earlier row open beside it, or leaves the focus where it
// was.
test("a tap on another row opens its pick of a condition and folds the pick open before", async () => {
  // decision: D-306 "A click on a row of a condition opens under it the pick of that condition"
  // decision: D-288 "In the section „Kiedy” the condition is a frame on `highlight` with its edge in `divider` holding its list: at its top, over a list of two parts or more, the switch „wszystkie / którykolwiek” with the line „muszą być spełnione naraz” or „wystarczy jeden”, between its rows the word of the connective, „i” or „lub”, under them „+ warunek” and „+ nawias”"
  await withPage(async (page) => {
    await mountWindow(page, programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK), {
      groupId: 1,
      ruleId: 1,
    });
    await press(rowNamed(page.root, "Temperatura poniżej 36,5 °C"));
    assert.ok(
      numberIn(openPart(page.root)),
      "precondition: the first row open, its number standing",
    );
    await press(rowNamed(page.root, "Zapas co najmniej 1 szt. · Patyk"));
    assert.deepEqual(
      openRows(page.root).map((row) => row.textContent),
      ["Zapas co najmniej 1 szt. · Patyk"],
    );
    assert.equal(
      conditionField(page.root).querySelectorAll(".condition-open").length,
      1,
    );
    const open = openPart(page.root);
    assert.equal(
      open.querySelector(".rule-panel-pick")?.getAttribute("aria-label"),
      "Warunek",
      "on its pick of a condition",
    );
    assert.equal(page.document.activeElement, chosenCell(open));
    assert.equal(nameOf(chosenCell(open)), "Zapas");
    assert.equal(
      directionButton(open, "co najmniej").getAttribute("aria-pressed"),
      "true",
    );
    assert.deepEqual(labelsIn(open), [
      "Kiedy spełniony",
      "Liczba",
      "Cel warunku",
    ]);
  });
});

// Breaks: the switch whose other half changes nothing or the connective of another list; the chosen
// half committing a program that is the same; the words before the rows left as they were.
test("the other half of a switch joins its own list by the other connective, and the chosen half changes nothing", async () => {
  // decision: D-288 "In the section „Kiedy” the condition is a frame on `highlight` with its edge in `divider` holding its list: at its top, over a list of two parts or more, the switch „wszystkie / którykolwiek” with the line „muszą być spełnione naraz” or „wystarczy jeden”, between its rows the word of the connective, „i” or „lub”, under them „+ warunek” and „+ nawias”"
  await withPage(async (page) => {
    const shown = await mountWindow(
      page,
      programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK),
      { groupId: 1, ruleId: 1 },
    );
    const top = () =>
      conditionField(page.root).querySelector(".condition-list");
    const half = (list, text) =>
      [...(switchOf(list)?.querySelectorAll("button") ?? [])].find(
        (button) => button.textContent === text,
      );
    await press(half(top(), "wszystkie"));
    assert.equal(shown.commits.length, 0, "the chosen half changes nothing");
    await press(half(top(), "którykolwiek"));
    assert.deepEqual(shown.commits[0].groups[0].rules[0].condition, {
      connective: "any",
      parts: [{ connective: "any", parts: [COLD, FIRE_LOW] }, ONE_STICK],
    });
    assert.deepEqual(connectivesOf(top()), ["", "lub"]);
    assert.equal(
      half(top(), "którykolwiek").getAttribute("aria-pressed"),
      "true",
    );

    const bracket = top().querySelector(".condition-bracket");
    await press(half(bracket, "wszystkie"));
    assert.deepEqual(shown.commits[1].groups[0].rules[0].condition, {
      connective: "any",
      parts: [{ connective: "all", parts: [COLD, FIRE_LOW] }, ONE_STICK],
    });
    assert.deepEqual(connectivesOf(top().querySelector(".condition-bracket")), [
      "",
      "i",
    ]);
  });
});

// Breaks: „+ warunek” and „+ nawias” missing, standing under the whole condition alone or under the
// open row's list alone, standing before the parts of their list or outside its indent; a condition
// of one row left with none; the two drawn in the dashed look of „+ nowa postać” or as a button of the
// screen's own.
test("„+ warunek” and „+ nawias” stand under every list, the whole condition and each bracket, at its indent after its parts, as the small shared button", async () => {
  // decision: D-288 "In the section „Kiedy” the condition is a frame on `highlight` with its edge in `divider` holding its list: at its top, over a list of two parts or more, the switch „wszystkie / którykolwiek” with the line „muszą być spełnione naraz” or „wystarczy jeden”, between its rows the word of the connective, „i” or „lub”, under them „+ warunek” and „+ nawias”"
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/`"
  await withPage(async (page) => {
    await mountWindow(page, programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK), {
      groupId: 1,
      ruleId: 1,
    });
    const top = topList(page.root);
    const [bracket] = bracketsOf(page.root);
    for (const list of [top, bracket]) {
      const adds = addsOf(list);
      assert.equal(
        list.lastElementChild,
        adds,
        "the pair stands after the parts of its list",
      );
      assert.deepEqual(
        [...adds.querySelectorAll("button")].map((button) => [
          button.textContent,
          button.className,
          button.getAttribute("aria-pressed"),
        ]),
        [
          ["+ warunek", "button small", null],
          ["+ nawias", "button small", null],
        ],
      );
    }
    assert.ok(
      bracket.contains(addsOf(bracket)) && !bracket.contains(addsOf(top)),
      "the bracket's pair stands at its indent, past its line, and the whole condition's outside it",
    );
    assert.equal(
      conditionField(page.root).querySelectorAll(".condition-adds").length,
      2,
      "one pair for each list",
    );
  });
  await withPage(async (page) => {
    await mountWindow(page, programWith(COLD, EXPLORE), {
      groupId: 1,
      ruleId: 1,
    });
    assert.deepEqual(
      [...addsOf(topList(page.root)).querySelectorAll("button")].map(
        (button) => button.textContent,
      ),
      ["+ warunek", "+ nawias"],
      "a condition of one row has its pair under it",
    );
  });
});

// Breaks: „+ warunek” of a condition of one row that changes nothing or makes a list „którykolwiek”;
// the new row standing first or left closed, the row open before staying open, the focus left on the
// button; „+ nawias” of a list „wszystkie” giving a bracket „wszystkie”, or one with no row.
test("„+ warunek” at a condition of one row makes it a list „wszystkie” of that row and „Zawsze”, and „+ nawias” appends a bracket „którykolwiek” of „Zawsze”; the new row stands open at the end on its pick of a condition, with the focus there", async () => {
  // decision: D-491 "A condition of several is a list with one connective, „wszystkie” for AND or „którykolwiek” for OR, each part of which is a condition of the closed list or another such list."
  // decision: D-491 "A list within a list is a bracket, to any depth, and AND and OR do not mix at one level."
  await withPage(async (page) => {
    const shown = await mountWindow(page, programWith(COLD, EXPLORE), {
      groupId: 1,
      ruleId: 1,
    });
    await press(addButton(topList(page.root), "+ warunek"));
    assert.equal(shown.commits.length, 1);
    assert.deepEqual(shown.commits[0].groups[0].rules[0].condition, {
      connective: "all",
      parts: [COLD, ALWAYS],
    });
    assert.deepEqual(
      rowsOf(page.root).map((row) => row.textContent),
      ["Temperatura poniżej 36,5 °C", "Zawsze"],
    );
    assert.deepEqual(
      openRows(page.root).map((row) => row.textContent),
      ["Zawsze"],
      "the new row stands open, and the one open before is closed",
    );
    const open = openPart(page.root);
    assert.equal(open.previousElementSibling, rowsOf(page.root)[1]);
    assert.equal(
      open.querySelector(".rule-panel-pick")?.getAttribute("aria-label"),
      "Warunek",
      "on its pick of a condition",
    );
    assert.equal(nameOf(chosenCell(open)), "Zawsze");
    assert.equal(page.document.activeElement, chosenCell(open));

    await press(addButton(topList(page.root), "+ nawias"));
    assert.equal(shown.commits.length, 2);
    assert.deepEqual(shown.commits[1].groups[0].rules[0].condition, {
      connective: "all",
      parts: [COLD, ALWAYS, { connective: "any", parts: [ALWAYS] }],
    });
    const [bracket] = bracketsOf(page.root);
    assert.ok(bracket, "the new bracket stands");
    const [newRow] = openRows(page.root);
    assert.ok(
      newRow !== undefined && bracket.contains(newRow),
      "the row of the new bracket stands open",
    );
    assert.equal(openRows(page.root).length, 1);
    assert.equal(
      page.document.activeElement,
      chosenCell(openPart(page.root)),
      "the focus on its pick of a condition",
    );
  });
});

// Breaks: the pair of a bracket appending to the whole condition, or at the start of the bracket; „+
// nawias” of a bracket „którykolwiek” giving a bracket of the same connective.
test("„+ warunek” and „+ nawias” under a bracket append at the end of that bracket, and those under the whole condition at its end", async () => {
  // decision: D-491 "A list within a list is a bracket, to any depth, and AND and OR do not mix at one level."
  await withPage(async (page) => {
    const shown = await mountWindow(
      page,
      programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK),
      { groupId: 1, ruleId: 1 },
    );
    await press(addButton(bracketsOf(page.root)[0], "+ warunek"));
    assert.deepEqual(shown.commits.at(-1).groups[0].rules[0].condition, {
      connective: "all",
      parts: [
        { connective: "any", parts: [COLD, FIRE_LOW, ALWAYS] },
        ONE_STICK,
      ],
    });
    assert.deepEqual(
      rowsOf(page.root).map((row) => row.textContent),
      [
        "Temperatura poniżej 36,5 °C",
        "Czas palenia ogniska poniżej 20 min",
        "Zawsze",
        "Zapas co najmniej 1 szt. · Patyk",
      ],
    );
    assert.equal(openRows(page.root)[0], rowsOf(page.root)[2]);
    assert.equal(page.document.activeElement, chosenCell(openPart(page.root)));

    await press(addButton(bracketsOf(page.root)[0], "+ nawias"));
    assert.deepEqual(shown.commits.at(-1).groups[0].rules[0].condition, {
      connective: "all",
      parts: [
        {
          connective: "any",
          parts: [
            COLD,
            FIRE_LOW,
            ALWAYS,
            { connective: "all", parts: [ALWAYS] },
          ],
        },
        ONE_STICK,
      ],
    });
    assert.equal(openRows(page.root)[0], rowsOf(page.root)[3]);

    await press(addButton(topList(page.root), "+ warunek"));
    assert.deepEqual(
      shown.commits.at(-1).groups[0].rules[0].condition.parts.at(-1),
      ALWAYS,
    );
    assert.deepEqual(
      openRows(page.root).map((row) => row.textContent),
      ["Zawsze"],
    );
    assert.equal(openRows(page.root)[0], rowsOf(page.root).at(-1));
    assert.equal(shown.commits.length, 3);
  });
});

// Breaks: the pair of the editing of a group changing a rule, or missing there; the editing of a group
// leaving the new row closed.
test("in the editing of a group „+ warunek” appends to the group's condition and opens the new row", async () => {
  // decision: D-288 "In the section „Kiedy” the condition is a frame on `highlight` with its edge in `divider` holding its list: at its top, over a list of two parts or more, the switch „wszystkie / którykolwiek” with the line „muszą być spełnione naraz” or „wystarczy jeden”, between its rows the word of the connective, „i” or „lub”, under them „+ warunek” and „+ nawias”"
  await withPage(async (page) => {
    const shown = await mountWindow(
      page,
      programWith(ALWAYS, EXPLORE, {
        connective: "any",
        parts: [HUNGRY, COLD],
      }),
      { groupId: 1, ruleId: null },
    );
    await press(addButton(topList(page.root), "+ warunek"));
    assert.deepEqual(shown.commits[0].groups[0].condition, {
      connective: "any",
      parts: [HUNGRY, COLD, ALWAYS],
    });
    assert.deepEqual(shown.commits[0].groups[0].rules[0].condition, ALWAYS);
    assert.deepEqual(
      openRows(page.root).map((row) => row.textContent),
      ["Zawsze"],
    );
    assert.equal(page.document.activeElement, chosenCell(openPart(page.root)));
  });
});

// Breaks: the „⋯” missing at a row, standing at the open row alone, drawn as a button the screen made for
// itself and not the shared one, or named „Więcej” for each row, so that a reader of the screen cannot
// tell the rows apart; the old controls left in what the open row unfolds; a menu that does not hold
// the four actions in their order, or names them „W górę”, „W dół” or „Usuń” as those of the rule,
// which stand in one editing with them in the phone layout; „Usuń warunek” not destructive; an arrow at
// an end of its list left on; the deletion of the only row of a condition left on.
test("every row of a condition has the shared „⋯” named for its sentence, and its menu holds „Przesuń w górę”, „Przesuń w dół”, „W nawias” and the destructive „Usuń warunek”, a move at an end of its list and the deletion of the only row standing off", async () => {
  // decision: D-288 "Under „⋯” of a row of a condition stand its moves one place up and down within its list, „W nawias” and „Usuń warunek”, so that a row, or a list of two parts or more, goes into a new bracket, and a row moves or is deleted, without picking a condition again"
  // decision: D-516 "The switch „wszystkie / którykolwiek” of a list of a condition is the shared switch of joined buttons, and „⋯” of a row of a condition is the shared button „⋯” with its menu (D-501)."
  // decision: D-507 "So are „Usuń warunek” and „Usuń nawias” (D-288)."
  await withPage(async (page) => {
    await mountOpen(page, programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK), {
      groupId: 1,
      ruleId: 1,
    });
    assert.deepEqual(
      rowsOf(page.root).map((row) => [
        moreOf(row).textContent,
        moreOf(row).getAttribute("aria-label"),
        moreOf(row).getAttribute("aria-expanded"),
      ]),
      [
        ["⋯", "Działania warunku: Temperatura poniżej 36,5 °C", "false"],
        [
          "⋯",
          "Działania warunku: Czas palenia ogniska poniżej 20 min",
          "false",
        ],
        ["⋯", "Działania warunku: Zapas co najmniej 1 szt. · Patyk", "false"],
      ],
      "each row has its „⋯”, closed, named for the sentence of its row",
    );
    assert.ok(
      rowsOf(page.root).every((row) => moreOf(row).matches(".button")),
      "the shared button",
    );
    assert.equal(
      conditionField(page.root).querySelectorAll(".more-menu-block").length,
      0,
      "no menu stands open until a „⋯” is pressed",
    );
    assert.equal(
      conditionField(page.root).querySelector(".condition-row-controls"),
      null,
      "no controls of a row stand in what the open row unfolds",
    );

    const first = await openMenu(page.root, "Temperatura poniżej 36,5 °C");
    assert.equal(moreOf(first).getAttribute("aria-expanded"), "true");
    assert.deepEqual(
      [...menuOf(first).querySelectorAll("button")].map((button) => [
        button.textContent,
        button.disabled,
        button.classList.contains("destructive"),
      ]),
      [
        ["Przesuń w górę", true, false],
        ["Przesuń w dół", false, false],
        ["W nawias", false, false],
        ["Usuń warunek", false, true],
      ],
      "the first row of the bracket: its move up is off",
    );
    await press(moreOf(first));
    assert.equal(menuOf(first), null, "a second click on „⋯” closes the menu");

    const last = await openMenu(page.root, "Zapas co najmniej 1 szt. · Patyk");
    assert.deepEqual(
      ["Przesuń w górę", "Przesuń w dół"].map(
        (name) => menuAction(last, name).disabled,
      ),
      [false, true],
      "the last part of the whole condition: its move down is off",
    );
    const names = [...conditionField(page.root).querySelectorAll("button")].map(
      (button) => button.getAttribute("aria-label") ?? button.textContent,
    );
    for (const ruleName of ["W górę", "W dół", "Usuń", "↑", "↓"])
      assert.ok(!names.includes(ruleName), `no control named „${ruleName}”`);
  });
  await withPage(async (page) => {
    await mountOpen(page, programWith(COLD, EXPLORE), {
      groupId: 1,
      ruleId: 1,
    });
    const row = await openMenu(page.root, "Temperatura poniżej 36,5 °C");
    assert.deepEqual(
      [...menuOf(row).querySelectorAll("button")].map((button) => [
        button.textContent,
        button.disabled,
      ]),
      [
        ["Przesuń w górę", true],
        ["Przesuń w dół", true],
        ["W nawias", false],
        ["Usuń warunek", true],
      ],
      "the only row: both moves and its deletion off, „W nawias” on",
    );
    assert.equal(
      topLineOf(topList(page.root)),
      null,
      "a condition of one row has no top line of a list",
    );
  });
});

// Breaks: the top line missing from a list of two parts or more, or its „W nawias” left under „⋯” of
// each row or beside „+ warunek”; „Usuń nawias” missing from a bracket, not destructive, left on where
// it would leave the condition empty — it takes off the parentheses there; a list of one part given a
// „W nawias”; a control of the list named as the one of a row.
test("the top line of each list of two parts or more holds its „W nawias”, that of each bracket also its destructive „Usuń nawias”, and a list of one part holds none of „W nawias”", async () => {
  // decision: D-516 "„W nawias” of a list of two parts or more stands in the top line of the frame of that list, after its switch „wszystkie / którykolwiek” and its line, where „Usuń nawias” stands in the frame of a bracket (D-288)."
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/`"
  // decision: D-507 "So are „Usuń warunek” and „Usuń nawias” (D-288)."
  await withPage(async (page) => {
    await mountOpen(page, programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK), {
      groupId: 1,
      ruleId: 1,
    });
    const top = topList(page.root);
    const [bracket] = bracketsOf(page.root);
    assert.deepEqual(
      controlsOf(top).map(shape),
      [["W nawias", "Lista w nawias", false, "button small"]],
      "the whole condition, which is no bracket, has no „Usuń nawias”",
    );
    assert.deepEqual(controlsOf(bracket).map(shape), [
      ["W nawias", "Lista w nawias", false, "button small"],
      ["Usuń nawias", null, false, "button destructive small"],
    ]);
    const names = [...conditionField(page.root).querySelectorAll("button")].map(
      (button) => button.getAttribute("aria-label") ?? button.textContent,
    );
    assert.equal(
      names.filter((name) => name === "Lista w nawias").length,
      2,
      "one „W nawias” of a list for each list of two parts, not one for each row",
    );
  });
  await withPage(async (page) => {
    await mountOpen(
      page,
      programWith(ALWAYS, EXPLORE, {
        connective: "all",
        parts: [{ connective: "any", parts: [COLD, HUNGRY] }],
      }),
      { groupId: 1, ruleId: null },
    );
    assert.equal(
      topLineOf(topList(page.root)),
      null,
      "the editing of a group too; a list of one part has no „W nawias”",
    );
    const [bracket] = bracketsOf(page.root);
    assert.deepEqual(
      controlsOf(bracket).map((button) => [
        button.textContent,
        button.disabled,
      ]),
      [
        ["W nawias", false],
        ["Usuń nawias", false],
      ],
      "the bracket that holds the whole condition loses its parentheses",
    );
    assert.ok(
      moreOf(rowsOf(page.root)[0]),
      "the rows of a group have their „⋯” too",
    );
  });
  await withPage(async (page) => {
    await mountOpen(page, programWith(COLD, EXPLORE), {
      groupId: 1,
      ruleId: 1,
    });
    await pickAction(page.root, "Temperatura poniżej 36,5 °C", "W nawias");
    const [bracket] = bracketsOf(page.root);
    assert.deepEqual(
      controlsOf(bracket).map((button) => button.textContent),
      ["Usuń nawias"],
      "a bracket of one row holds „Usuń nawias” and no „W nawias”",
    );
  });
});

// Breaks: „W nawias” at a row that takes its list or the whole condition, gives the bracket the
// connective of the list it stands in, or leaves a list „wszystkie” around a single row missing; the
// open row closed or left at its old address; the menu left open; the focus dropped on the page.
test("„W nawias” of the menu of a row puts it alone into a bracket of the other connective, the row staying open and the focus on its „⋯”", async () => {
  // decision: D-288 "Under „⋯” of a row of a condition stand its moves one place up and down within its list, „W nawias” and „Usuń warunek”, so that a row, or a list of two parts or more, goes into a new bracket, and a row moves or is deleted, without picking a condition again"
  // decision: D-491 "A list within a list is a bracket, to any depth, and AND and OR do not mix at one level."
  await withPage(async (page) => {
    const shown = await mountOpen(
      page,
      programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK),
      { groupId: 1, ruleId: 1 },
    );
    await pickAction(page.root, "Temperatura poniżej 36,5 °C", "W nawias");
    assert.deepEqual(changedCondition(shown), {
      connective: "all",
      parts: [
        {
          connective: "any",
          parts: [{ connective: "all", parts: [COLD] }, FIRE_LOW],
        },
        ONE_STICK,
      ],
    });
    assert.equal(shown.commits.length, 1);
    const [, inner] = bracketsOf(page.root);
    assert.deepEqual(textsOf(openRows(page.root)), [
      "Temperatura poniżej 36,5 °C",
    ]);
    assert.ok(inner.contains(openRows(page.root)[0]), "the row in its bracket");
    assert.ok(numberIn(openPart(page.root)), "its number still stands");
    const row = rowNamed(page.root, "Temperatura poniżej 36,5 °C");
    assert.equal(menuOf(row), null, "the menu closed at the pick");
    assert.equal(page.document.activeElement, moreOf(row));
  });
  await withPage(async (page) => {
    const shown = await mountOpen(page, programWith(COLD, EXPLORE), {
      groupId: 1,
      ruleId: 1,
    });
    await pickAction(page.root, "Temperatura poniżej 36,5 °C", "W nawias");
    assert.deepEqual(changedCondition(shown), {
      connective: "all",
      parts: [{ connective: "any", parts: [COLD] }],
    });
    const [bracket] = bracketsOf(page.root);
    assert.ok(bracket.contains(openRows(page.root)[0]));
    assert.equal(
      openPart(page.root)
        .querySelector(".rule-panel-pick")
        ?.getAttribute("aria-label"),
      "Warunek",
      "its pick of a condition still stands",
    );
    const row = rowNamed(page.root, "Temperatura poniżej 36,5 °C");
    assert.equal(page.document.activeElement, moreOf(row));
    await openMenu(page.root, "Temperatura poniżej 36,5 °C");
    assert.equal(
      menuAction(row, "Usuń warunek").disabled,
      true,
      "the one row in the one bracket cannot go",
    );
    assert.equal(
      listControl(bracket, "Usuń nawias").disabled,
      false,
      "and the bracket loses its parentheses: the condition is never left empty",
    );
  });
});

// Breaks: „W nawias” of a list that takes a single row or leaves the list where it stood, gives the
// new list the connective of the list it takes in, or moves the open row elsewhere; „+ warunek” of
// the new list that adds into the bracket and not beside it; the focus lost from the top line.
test("„W nawias” of the top line of the whole condition „Zapas co najmniej 5 szt. · Patyk i Zapas co najmniej 2 szt. · Jagoda” puts it into a list „którykolwiek”, and „+ warunek” of that list adds „Zapas co najmniej 1 szt. · Szczapa” beside the bracket at once", async () => {
  // decision: D-516 "„W nawias” of a list of two parts or more stands in the top line of the frame of that list, after its switch „wszystkie / którykolwiek” and its line, where „Usuń nawias” stands in the frame of a bracket (D-288)."
  // decision: D-288 "Under „⋯” of a row of a condition stand its moves one place up and down within its list, „W nawias” and „Usuń warunek”, so that a row, or a list of two parts or more, goes into a new bracket, and a row moves or is deleted, without picking a condition again"
  await withPage(async (page) => {
    const shown = await mountOpen(
      page,
      programWith(
        { connective: "all", parts: [FIVE_STICKS, TWO_BERRIES] },
        CRAFT_FANG_KNIFE,
      ),
      { groupId: 1, ruleId: 1 },
    );
    await press(listControl(topList(page.root), "Lista w nawias"));
    assert.deepEqual(changedCondition(shown), {
      connective: "any",
      parts: [{ connective: "all", parts: [FIVE_STICKS, TWO_BERRIES] }],
    });
    const [bracket] = bracketsOf(page.root);
    assert.deepEqual(textsOf(openRows(page.root)), [
      "Zapas co najmniej 5 szt. · Patyk",
    ]);
    assert.ok(bracket.contains(openRows(page.root)[0]), "the open row with it");
    assert.equal(
      page.document.activeElement,
      listControl(bracket, "Lista w nawias"),
      "the focus on „W nawias” of the list taken in",
    );

    await press(addButton(topList(page.root), "+ warunek"));
    await showGroup(page.root, "Plecak");
    await press(cellNamed(openPart(page.root), "Zapas"));
    await press(directionButton(openPart(page.root), "co najmniej"));
    const number = numberIn(openPart(page.root));
    await typeInto(number, "1");
    await key(number, "Enter");
    await press(
      cellNamed(
        openPart(page.root).querySelector(
          '.rule-panel-pick[aria-label="Cel warunku"]',
        ),
        "Szczapa",
      ),
    );
    assert.deepEqual(changedCondition(shown), {
      connective: "any",
      parts: [
        { connective: "all", parts: [FIVE_STICKS, TWO_BERRIES] },
        { kind: "itemBelow", item: "firewood", value: 1, opposite: true },
      ],
    });
    assert.deepEqual(connectivesOf(topList(page.root)), ["", "lub"]);
    assert.deepEqual(
      shown.commits.at(-1).groups[0].rules[0].action,
      CRAFT_FANG_KNIFE,
      "the action stays",
    );
  });
  await withPage(async (page) => {
    const shown = await mountOpen(
      page,
      programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK),
      { groupId: 1, ruleId: 1 },
    );
    const [bracket] = bracketsOf(page.root);
    await press(listControl(bracket, "Lista w nawias"));
    assert.deepEqual(changedCondition(shown), {
      connective: "all",
      parts: [
        {
          connective: "all",
          parts: [{ connective: "any", parts: [COLD, FIRE_LOW] }],
        },
        ONE_STICK,
      ],
    });
    assert.deepEqual(textsOf(openRows(page.root)), [
      "Temperatura poniżej 36,5 °C",
    ]);
  });
});

// Breaks: a move that takes the row into a bracket, past one row of it, out of its own list or by more
// than one place; a move committed as no change; the open row left at its old address, or the focus
// dropped when the row stands in another place; the menu left open after the pick.
test("„Przesuń w dół” and „Przesuń w górę” of the menu move the row one place within its list, past a bracket whole, the row staying open and the focus on its „⋯” where it stands now", async () => {
  // decision: D-288 "Under „⋯” of a row of a condition stand its moves one place up and down within its list, „W nawias” and „Usuń warunek”, so that a row, or a list of two parts or more, goes into a new bracket, and a row moves or is deleted, without picking a condition again"
  await withPage(async (page) => {
    const shown = await mountOpen(
      page,
      programWith(ROW_BRACKET_ROW, GATHER_STICK),
      { groupId: 1, ruleId: 1 },
    );
    const condition = () => changedCondition(shown);
    const bracket = ROW_BRACKET_ROW.parts[1];
    const cold = "Temperatura poniżej 36,5 °C";
    await pickAction(page.root, cold, "Przesuń w dół");
    assert.deepEqual(condition(), {
      connective: "all",
      parts: [bracket, COLD, ONE_STICK],
    });
    assert.deepEqual(textsOf(openRows(page.root)), [cold]);
    assert.ok(numberIn(openPart(page.root)), "its number still stands");
    assert.equal(menuOf(rowNamed(page.root, cold)), null, "the menu closed");
    assert.equal(
      page.document.activeElement,
      moreOf(rowNamed(page.root, cold)),
    );
    await pickAction(page.root, cold, "Przesuń w dół");
    assert.deepEqual(condition().parts, [bracket, ONE_STICK, COLD]);
    assert.equal(
      menuAction(await openMenu(page.root, cold), "Przesuń w dół").disabled,
      true,
      "at the end of its list the move down stands off",
    );
    assert.equal(shown.commits.length, 2, "each move is a change of the rule");
    await press(moreOf(rowNamed(page.root, cold)));

    const fire = "Czas palenia ogniska poniżej 20 min";
    await showRow(page.root, fire);
    await pickAction(page.root, fire, "Przesuń w dół");
    assert.deepEqual(condition().parts[0], {
      connective: "any",
      parts: [HUNGRY, FIRE_LOW],
    });
    assert.deepEqual(condition().parts.slice(1), [ONE_STICK, COLD]);
    assert.equal(
      page.document.activeElement,
      moreOf(rowNamed(page.root, fire)),
    );
    assert.equal(
      menuAction(await openMenu(page.root, fire), "Przesuń w dół").disabled,
      true,
      "the last row of the bracket stands off at its end, not moving out of it",
    );
    await press(moreOf(rowNamed(page.root, fire)));

    const stick = "Zapas co najmniej 1 szt. · Patyk";
    await pickAction(page.root, stick, "Przesuń w górę");
    assert.deepEqual(
      condition().parts,
      [ONE_STICK, { connective: "any", parts: [HUNGRY, FIRE_LOW] }, COLD],
      "a move up goes past the bracket whole too",
    );
    assert.equal(
      page.document.activeElement,
      moreOf(rowNamed(page.root, stick)),
    );
  });
});

// Breaks: a deletion that asks first, closes the editing or deletes another part; a bracket left empty,
// or a list at the top left holding one row; the focus dropped on the page, or given to a part other
// than the row in the place of the one deleted, else the row before it, else „+ warunek” of its list.
test("„Usuń warunek” of the menu deletes the row at once, a bracket whose last row goes going with it and a top list left with one row leaving that row alone; the focus goes to the row now in its place, else to the row before it, else to „+ warunek” of its list", async () => {
  // decision: D-288 "Under „⋯” of a row of a condition stand its moves one place up and down within its list, „W nawias” and „Usuń warunek”, so that a row, or a list of two parts or more, goes into a new bracket, and a row moves or is deleted, without picking a condition again"
  await withPage(async (page) => {
    const shown = await mountWindow(
      page,
      programWith(ROW_BRACKET_ROW, GATHER_STICK),
      { groupId: 1, ruleId: 1 },
    );
    const condition = () => changedCondition(shown);
    const fire = "Czas palenia ogniska poniżej 20 min";
    await showRow(page.root, fire);
    await pickAction(page.root, fire, "Usuń warunek");
    assert.deepEqual(condition().parts[1], {
      connective: "any",
      parts: [HUNGRY],
    });
    assert.equal(shown.closed, 0, "the editing stays");
    const hungry = rowNamed(page.root, "Sytość poniżej 40 %");
    assert.equal(page.document.activeElement, hungry, "the row in its place");
    assert.deepEqual(textsOf(openRows(page.root)), ["Sytość poniżej 40 %"]);

    await pickAction(page.root, "Sytość poniżej 40 %", "Usuń warunek");
    assert.deepEqual(condition(), {
      connective: "all",
      parts: [COLD, ONE_STICK],
    });
    assert.equal(bracketsOf(page.root).length, 0, "the bracket went with it");
    assert.equal(
      page.document.activeElement,
      rowNamed(page.root, "Zapas co najmniej 1 szt. · Patyk"),
      "the row now in the bracket's place",
    );

    await showRow(page.root, "Zapas co najmniej 1 szt. · Patyk");
    await pickAction(
      page.root,
      "Zapas co najmniej 1 szt. · Patyk",
      "Usuń warunek",
    );
    assert.deepEqual(condition(), COLD, "one row left stands alone");
    assert.equal(
      page.document.activeElement,
      rowNamed(page.root, "Temperatura poniżej 36,5 °C"),
      "the row before it",
    );
    assert.equal(
      menuAction(
        await openMenu(page.root, "Temperatura poniżej 36,5 °C"),
        "Usuń warunek",
      ).disabled,
      true,
    );
    assert.equal(shown.commits.length, 3);
  });
  await withPage(async (page) => {
    const shown = await mountOpen(
      page,
      programWith(ROW_BRACKET_ROW, GATHER_STICK),
      { groupId: 1, ruleId: 1 },
    );
    assert.deepEqual(textsOf(openRows(page.root)), [
      "Temperatura poniżej 36,5 °C",
    ]);
    await pickAction(page.root, "Temperatura poniżej 36,5 °C", "Usuń warunek");
    assert.deepEqual(changedCondition(shown), {
      connective: "all",
      parts: [ROW_BRACKET_ROW.parts[1], ONE_STICK],
    });
    assert.equal(
      page.document.activeElement,
      addButton(topList(page.root), "+ warunek"),
      "a bracket in its place and nothing before it: „+ warunek” of its list",
    );
  });
});

// Breaks: „Usuń nawias” that keeps what the bracket holds, asks first, or leaves the focus on the
// page; the row open outside the bracket closed or left at its old address.
test("„Usuń nawias” of the top line deletes the bracket with what it holds at once, the row open outside it staying open, and the focus going to the row now in its place", async () => {
  // decision: D-288 "Under „⋯” of a row of a condition stand its moves one place up and down within its list, „W nawias” and „Usuń warunek”, so that a row, or a list of two parts or more, goes into a new bracket, and a row moves or is deleted, without picking a condition again"
  await withPage(async (page) => {
    const shown = await mountWindow(
      page,
      programWith(ROW_BRACKET_ROW, GATHER_STICK),
      { groupId: 1, ruleId: 1 },
    );
    await showRow(page.root, "Zapas co najmniej 1 szt. · Patyk");
    assert.ok(numberIn(openPart(page.root)), "precondition: its number stands");
    await press(listControl(bracketsOf(page.root)[0], "Usuń nawias"));
    assert.deepEqual(changedCondition(shown), {
      connective: "all",
      parts: [COLD, ONE_STICK],
    });
    assert.equal(shown.commits.length, 1);
    assert.deepEqual(textsOf(openRows(page.root)), [
      "Zapas co najmniej 1 szt. · Patyk",
    ]);
    assert.ok(numberIn(openPart(page.root)), "its number still stands");
    assert.equal(
      page.document.activeElement,
      rowNamed(page.root, "Zapas co najmniej 1 szt. · Patyk"),
    );
  });
});

// Breaks: „Usuń nawias” of a bracket that holds the whole condition left off, deleting its rows,
// asking first or giving them another connective; the open row closed or left at its old address; the
// focus left on the page.
test("„Usuń nawias” of a bracket holding the whole condition takes off its parentheses at once, the open row staying open and the focus going to the first row it held", async () => {
  // decision: D-288 "Under „⋯” of a row of a condition stand its moves one place up and down within its list, „W nawias” and „Usuń warunek”, so that a row, or a list of two parts or more, goes into a new bracket, and a row moves or is deleted, without picking a condition again, and „Usuń nawias” of a bracket holding the whole condition takes off only its parentheses."
  await withPage(async (page) => {
    const shown = await mountOpen(page, programWith(COLD, EXPLORE), {
      groupId: 1,
      ruleId: 1,
    });
    await pickAction(page.root, "Temperatura poniżej 36,5 °C", "W nawias");
    assert.equal(bracketsOf(page.root).length, 1, "precondition: one bracket");
    await press(listControl(bracketsOf(page.root)[0], "Usuń nawias"));
    assert.deepEqual(changedCondition(shown), COLD, "the row alone again");
    assert.equal(shown.commits.length, 2);
    assert.equal(bracketsOf(page.root).length, 0);
    assert.deepEqual(textsOf(openRows(page.root)), [
      "Temperatura poniżej 36,5 °C",
    ]);
    assert.ok(numberIn(openPart(page.root)), "its number still stands");
    assert.equal(
      page.document.activeElement,
      rowNamed(page.root, "Temperatura poniżej 36,5 °C"),
    );
  });
  await withPage(async (page) => {
    const shown = await mountWindow(
      page,
      programWith(
        { connective: "any", parts: [COLD_OR_FIRE_AND_STICK] },
        GATHER_STICK,
      ),
      { groupId: 1, ruleId: 1 },
    );
    await showRow(page.root, "Zapas co najmniej 1 szt. · Patyk");
    assert.ok(numberIn(openPart(page.root)), "precondition: its number stands");
    await press(listControl(bracketsOf(page.root)[0], "Usuń nawias"));
    assert.deepEqual(changedCondition(shown), COLD_OR_FIRE_AND_STICK);
    assert.equal(shown.commits.length, 1);
    assert.deepEqual(textsOf(openRows(page.root)), [
      "Zapas co najmniej 1 szt. · Patyk",
    ]);
    assert.ok(numberIn(openPart(page.root)), "its number still stands");
    assert.equal(
      page.document.activeElement,
      rowNamed(page.root, "Temperatura poniżej 36,5 °C"),
      "the first row the bracket held",
    );
  });
});

// Breaks: an editing whose page draws the new program a moment later, as the screen of a map run does,
// that loses the open row or the focus after „W nawias”, a move or a deletion of the menu, or gives the
// focus to a control of the program before the change.
test("where the page draws the new program a moment later, „W nawias”, a move and „Usuń warunek” of the menu keep the open row and give the focus where they do at once", async () => {
  await withPage(async (page) => {
    const shown = await mountOpen(
      page,
      programWith(ROW_BRACKET_ROW, GATHER_STICK),
      { groupId: 1, ruleId: 1 },
      { later: true },
    );
    const cold = "Temperatura poniżej 36,5 °C";
    await pickAction(page.root, cold, "W nawias");
    await drawnLater();
    assert.equal(bracketsOf(page.root).length, 2);
    assert.ok(bracketsOf(page.root)[0].contains(openRows(page.root)[0]));
    assert.equal(
      page.document.activeElement,
      moreOf(rowNamed(page.root, cold)),
    );

    const stick = "Zapas co najmniej 1 szt. · Patyk";
    await showRow(page.root, stick);
    await pickAction(page.root, stick, "Przesuń w górę");
    await drawnLater();
    assert.deepEqual(changedCondition(shown).parts[1], ONE_STICK);
    assert.deepEqual(textsOf(openRows(page.root)), [stick]);
    assert.equal(
      page.document.activeElement,
      moreOf(rowNamed(page.root, stick)),
    );

    const fire = "Czas palenia ogniska poniżej 20 min";
    await showRow(page.root, fire);
    await pickAction(page.root, fire, "Usuń warunek");
    await drawnLater();
    assert.deepEqual(changedCondition(shown).parts[2], {
      connective: "any",
      parts: [HUNGRY],
    });
    assert.equal(
      page.document.activeElement,
      rowNamed(page.root, "Sytość poniżej 40 %"),
      "the row now in its place",
    );
    assert.deepEqual(textsOf(openRows(page.root)), ["Sytość poniżej 40 %"]);
  });
});

/** A condition of `depth` lists one within another, the innermost of two rows, the others of one part each. */
function nested(depth) {
  let list = { connective: "any", parts: [COLD, HUNGRY] };
  for (let level = 1; level < depth; level += 1)
    list = { connective: "all", parts: [list] };
  return list;
}

// Breaks: „+ nawias” held back, greyed or gone at some depth, as the mockup's pairs might be at the
// third level of brackets; an edit past the bound of the check that still hands the page a program
// the check refuses; the bound held at another depth than 100 lists.
test("„+ warunek” and „+ nawias” stand under every list at any depth and are never off; at a condition 100 lists deep „+ nawias” of its innermost list changes nothing and „+ warunek” still adds", async () => {
  // decision: D-491 "A condition nested so deep that the game does not read it is refused by the program check, as any faulty program is, and the editor makes no such condition."
  await withPage(async (page) => {
    const shown = await mountWindow(page, programWith(nested(100), EXPLORE), {
      groupId: 1,
      ruleId: 1,
    });
    const pairs = [
      ...conditionField(page.root).querySelectorAll(".condition-adds"),
    ];
    assert.equal(pairs.length, 100, "one pair under each of the 100 lists");
    assert.ok(
      pairs.every((pair) =>
        [...pair.querySelectorAll("button")].every(
          (button) => !button.disabled,
        ),
      ),
      "no button of a pair is off",
    );
    const innermost = bracketsOf(page.root).at(-1);
    await press(addButton(innermost, "+ nawias"));
    assert.equal(
      shown.commits.length,
      0,
      "a bracket at the 101st level changes nothing",
    );
    await press(addButton(innermost, "+ warunek"));
    assert.equal(shown.commits.length, 1);
    let list = shown.commits[0].groups[0].rules[0].condition;
    for (let level = 1; level < 100; level += 1) list = list.parts[0];
    assert.deepEqual(list, {
      connective: "any",
      parts: [COLD, HUNGRY, ALWAYS],
    });
  });
});

/** Lists `depth` deep, each of a row and the next list, the innermost of two rows, the connectives alternating. */
function staircase(depth, level = 1) {
  const connective = level % 2 === 1 ? "all" : "any";
  return level === depth
    ? { connective, parts: [COLD, HUNGRY] }
    : { connective, parts: [FIRE_LOW, staircase(depth, level + 1)] };
}

// Breaks: a list past the fourth set in once more, which at a page area 360 px wide leaves its switch
// wider than its frame (measured, D-396); a deeper list that shows nothing of its depth; a list of the
// fourth level or above drawn as a deeper one; a deeper frame with the look of a bracket lost.
test("the indent of a list in a list grows to the fourth list and no further; a deeper list stands at the indent of the list it is in, its frame set back onto that list's frame, with its depth written at its top", async () => {
  // decision: D-288 "In the section „Kiedy” the condition is a frame on `highlight` with its edge in `divider` holding its list: at its top, over a list of two parts or more, the switch „wszystkie / którykolwiek” with the line „muszą być spełnione naraz” or „wystarczy jeden”, between its rows the word of the connective, „i” or „lub”, under them „+ warunek” and „+ nawias”"
  // decision: D-288 "From the fifth list on, the whole condition counting as the first, the indent grows no more: such a list stands at the indent of the list it is in, with „poziom {n}” at its top."
  // decision: D-396 "In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch."
  await withPage(async (page) => {
    await mountWindow(page, programWith(staircase(6), EXPLORE), {
      groupId: 1,
      ruleId: 1,
    });
    const brackets = bracketsOf(page.root);
    assert.equal(brackets.length, 5, "precondition: lists 2 to 6");
    const depthOf = (list) =>
      ownIn(list, ".condition-depth")[0]?.textContent.trim() ?? null;
    assert.deepEqual(brackets.map(depthOf), [
      null,
      null,
      null,
      "poziom 5",
      "poziom 6",
    ]);
    for (const list of brackets.slice(0, 3)) {
      assert.equal(
        declared(page, list, "margin-left"),
        "",
        "a list of the second to the fourth level is set in by its place",
      );
      assert.match(
        declared(page, list, "padding-left"),
        /var\(--space-/,
        "its parts are set in",
      );
    }
    for (const list of brackets.slice(3)) {
      assert.match(
        declared(page, list, "margin-left"),
        /^calc\(-1 \* \(/,
        "a deeper list goes back by its own padding and edge, onto the frame of the list it is in",
      );
      const item = list.parentElement.parentElement;
      assert.ok(item.matches(".condition-item"), "precondition: its item");
      assert.equal(
        declared(page, item, "flex-direction"),
        "column",
        "the word of its connective stands over it, not in a column beside it",
      );
    }
    assert.equal(
      frameLook(page, brackets[3]),
      frameLook(page, brackets[2]),
      "its frame is the frame of a bracket",
    );
  });
});

/** Lets a page that draws a moment later draw. */
const drawnLater = () =>
  inAct(() => new Promise((done) => setTimeout(done, 10)));

// Breaks: an editing whose page draws the new program a moment later, as the screen of a map run does,
// opening the first row in the meantime and keeping it open once the new row stands, so the pick that
// follows changes the first row; the focus going into the first row's pick and then to the page.
test("where the page draws the new program a moment later, „+ warunek” and „+ nawias” still open the new row with the focus on its pick, and the pick that follows changes the new row", async () => {
  // decision: D-491 "A condition of several is a list with one connective, „wszystkie” for AND or „którykolwiek” for OR, each part of which is a condition of the closed list or another such list."
  await withPage(async (page) => {
    const shown = await mountWindow(
      page,
      programWith(COLD, EXPLORE),
      { groupId: 1, ruleId: 1 },
      { later: true },
    );
    await press(addButton(topList(page.root), "+ warunek"));
    await drawnLater();
    assert.deepEqual(
      openRows(page.root).map((row) => row.textContent),
      ["Zawsze"],
    );
    assert.equal(openRows(page.root)[0], rowsOf(page.root)[1]);
    assert.equal(page.document.activeElement, chosenCell(openPart(page.root)));
    await showGroup(page.root, "Ciało");
    await press(cellNamed(openPart(page.root), "Sytość"));
    await drawnLater();
    assert.deepEqual(shown.commits.at(-1).groups[0].rules[0].condition, {
      connective: "all",
      parts: [COLD, { kind: "satietyBelow", value: 50 }],
    });

    await press(addButton(topList(page.root), "+ nawias"));
    await drawnLater();
    const [newRow] = openRows(page.root);
    assert.ok(
      newRow !== undefined && bracketsOf(page.root)[0].contains(newRow),
      "the row of the new bracket stands open",
    );
    assert.equal(page.document.activeElement, chosenCell(openPart(page.root)));
  });
});

/** The declarations of the stylesheets that make the frame of `element`: its edge and its background, joined. */
function frameLook(page, element) {
  return [
    "border",
    "border-color",
    "border-style",
    "background",
    "background-color",
  ]
    .map((property) => declared(page, element, property))
    .join(" | ");
}

/** The values of `property` the phone layout's blocks of the stylesheets give `element`, in the order they stand. */
function phoneValues(page, element, property) {
  const style = page.document.createElement("style");
  style.textContent = gameStylesheetText();
  page.document.head.append(style);
  return [...style.sheet.cssRules]
    .filter((rule) => rule.media?.mediaText === "(width < 1280px)")
    .flatMap((block) => [...block.cssRules])
    .filter(
      (rule) =>
        rule.selectorText !== undefined &&
        rule.style.getPropertyValue(property) !== "" &&
        rule.selectorText
          .split(/,(?![^()]*\))/)
          .some((part) => element.matches(part.trim())),
    )
    .map((rule) => rule.style.getPropertyValue(property));
}

// Breaks: the buttons of the lists left at the 40 px of a plain button or at the padding of a plain
// button where the field draws them small; the switch drawn as two pills in place of the shared
// switch of joined buttons; a „⋯” made as a button of the field's own; the padding of a row of a
// condition lost, or its place class left off the box of the row; the word of a connective set by a
// padding that fits one height of its row and not the other, in place of standing level with its
// row's first line; the row of the phone layout lower than the touch target's minimum.
test("the field „Warunek” draws the buttons of its lists small, its switch and „⋯” as the shared controls, its rows padded 6 px and 8 px, and the word of a connective level with the first line of its row", async () => {
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/`"
  // decision: D-396 "Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide"
  await withPage(async (page) => {
    await mountOpen(page, programWith(ROW_BRACKET_ROW, GATHER_STICK), {
      groupId: 1,
      ruleId: 1,
    });
    const top = topList(page.root);
    const [bracket] = bracketsOf(page.root);
    for (const button of [
      ...addsOf(top).querySelectorAll("button"),
      ...addsOf(bracket).querySelectorAll("button"),
      ...controlsOf(top),
      ...controlsOf(bracket),
    ]) {
      assert.ok(
        button.matches(".small"),
        `„${button.textContent}” is a small button`,
      );
      assert.equal(
        declared(page, button, "min-height"),
        "var(--control-height-small)",
      );
      assert.equal(
        declared(page, button, "font-size"),
        "var(--font-size-detail)",
      );
      assert.equal(
        declared(page, button, "padding-left"),
        "var(--button-padding-small)",
      );
    }

    assert.ok(
      switchOf(top) && switchOf(bracket),
      "each list of two parts has its switch of joined buttons",
    );
    for (const row of rowsOf(page.root))
      assert.ok(
        moreOf(row).closest(".more-menu"),
        "the „⋯” of each row is the shared one, with its menu",
      );

    const row = rowNamed(page.root, "Temperatura poniżej 36,5 °C");
    assert.ok(row.closest(".condition-row-place"));
    assert.ok(
      !bracket.closest(".condition-body").matches(".condition-row-place"),
      "the box of a bracket is no place of a row",
    );
    assert.equal(
      declared(page, row, "padding").replace(/\s+/g, " "),
      "var(--condition-row-padding-block) var(--condition-row-padding-inline)",
    );
    assert.equal(declared(page, row, "min-height"), "0px");
    assert.ok(
      phoneValues(page, row, "min-height").includes("var(--touch-target-min)"),
      "the row holds the touch target in the phone layout",
    );

    const item = row.closest(".condition-item");
    const word = item.querySelector(".condition-connective");
    assert.equal(
      declared(page, item, "align-items"),
      "baseline",
      "the word and the first line of the row stand on one baseline",
    );
    assert.equal(
      declared(page, word, "padding-top"),
      "",
      "no padding fits the word to one height of its row",
    );
    assert.deepEqual(phoneValues(page, word, "padding-top"), []);
  });
  const tokens = readFileSync(
    new URL("../../src/browser/tokens.css", import.meta.url),
    "utf8",
  );
  assert.match(tokens, /--condition-row-padding-block: 6px;/);
  assert.match(tokens, /--condition-row-padding-inline: 8px;/);
});
