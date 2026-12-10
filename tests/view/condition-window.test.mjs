// The field „Warunek” of the window of a rule and of a rule group as a list (D-288, D-306) on jsdom
// through tests/view/page-document.mjs (D-264): the switch „wszystkie / którykolwiek”, the rows of the
// conditions, the bracket, the one open row with its pick, and where the window goes after a row's
// last field. jsdom lays nothing out, so the phone layout, the touch and the measure at a page area
// 360 px wide are the browser check's (D-88).
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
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
const ONE_STICK = { kind: "itemAtLeast", item: "stick", value: 1 };
const HUNGRY = { kind: "satietyBelow", value: 40 };
/** „(Temperatura poniżej 36,5 °C lub Zostało mniej niż — ognisko 20 min) i Mam co najmniej 1 szt. · Patyk”. */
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
 * The window drawn in a root of its own and opened on `open`, as the program panel opens it, with a
 * page that takes each program the window hands over and draws the window again with it; `commits`
 * keeps those programs in order.
 */
async function mountWindow({ root }, program, open) {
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
            draw(open);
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

const windowOf = (root) => root.querySelector(".rule-panel");
function conditionField(root) {
  const field = [...windowOf(root).querySelectorAll(".rule-panel-field")].find(
    (each) =>
      each.querySelector(".rule-panel-label")?.textContent === "Warunek",
  );
  assert.ok(field, "the window holds the field „Warunek”");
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
/** The switch over the list `list`, its own and not one of a bracket in it. */
const switchOf = (list) =>
  [...list.children].find((child) => child.matches(".condition-switch"));
/** The words before the parts of the list `list`, its own items alone. */
const connectivesOf = (list) =>
  [...list.children]
    .filter((child) => child.matches(".condition-item"))
    .map((item) => item.querySelector(".condition-connective").textContent);
const cellsIn = (element) => [...element.querySelectorAll(".pick-cell")];
const nameOf = (cell) => cell.querySelector(".pick-cell-name").textContent;
const cellNamed = (element, name) =>
  cellsIn(element).find((cell) => nameOf(cell) === name);
const chosenCell = (element) =>
  cellsIn(element).find((cell) => cell.getAttribute("aria-pressed") === "true");
const labelsIn = (element) =>
  [...element.querySelectorAll(".rule-panel-label")].map(
    (label) => label.textContent,
  );
const numberIn = (element) => element.querySelector('input[type="number"]');
/** The part that stands open under the open row: its pick, its number and its target. */
const openPart = (root) =>
  conditionField(root).querySelector(".condition-open");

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
// bracket drawn flat among the rows, with no indent and no line at its left; the fields of the action
// gone from under the condition.
test("the field „Warunek” of a joined condition: the switch over each list of two parts, its rows with their sentences, the connective's word before each part after the first, a bracket indented with a line at its left, and the action under it", async () => {
  // decision: D-288 "In the window of a rule and of a rule group the field „Warunek” is a list: the rows of conditions, with the switch „wszystkie / którykolwiek” over the rows it joins"
  // decision: D-288 "In the window of a rule and of a rule group the field „Warunek” is a list"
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
        "Zostało mniej niż — ognisko 20 min",
        "Mam co najmniej 1 szt. · Patyk",
      ],
    );
    const top = conditionField(page.root).querySelector(".condition-list");
    const topSwitch = switchOf(top);
    assert.ok(topSwitch, "the list of two parts has its switch");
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
    assert.ok(
      [...topSwitch.querySelectorAll("button")].every((button) =>
        button.matches(".button"),
      ),
      "the halves are the shared button",
    );
    assert.deepEqual(connectivesOf(top), ["", "i"]);

    const bracket = top.querySelector(".condition-bracket");
    assert.ok(bracket, "the bracket is a list of its own");
    assert.ok(
      bracket.contains(rowNamed(page.root, "Temperatura poniżej 36,5 °C")) &&
        bracket.contains(
          rowNamed(page.root, "Zostało mniej niż — ognisko 20 min"),
        ),
      "both rows of the bracket stand in it",
    );
    assert.ok(
      !bracket.contains(rowNamed(page.root, "Mam co najmniej 1 szt. · Patyk")),
    );
    assert.deepEqual(
      [...switchOf(bracket).querySelectorAll("button")].map((button) =>
        button.getAttribute("aria-pressed"),
      ),
      ["false", "true"],
      "the bracket's own switch stands at „którykolwiek”",
    );
    assert.deepEqual(connectivesOf(bracket), ["", "lub"]);
    assert.match(
      declared(page, bracket, "border-left"),
      /var\(--bar-width\) solid var\(--/,
      "a line at the bracket's left",
    );
    assert.match(
      declared(page, bracket, "padding-left"),
      /var\(--space-/,
      "the bracket's rows set in",
    );

    const field = conditionField(page.root);
    const after = [...windowOf(page.root).querySelectorAll(".rule-panel-field")]
      .filter((each) => !field.contains(each) && each !== field)
      .map((each) => each.querySelector(".rule-panel-label").textContent);
    assert.deepEqual(after, ["Czynność", "Cel czynności"]);
    assert.ok(
      field.compareDocumentPosition(
        windowOf(page.root).querySelector('button[aria-label^="Czynność"]'),
      ) & 4,
      "the action stands after the condition",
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
      conditionField(page.root).querySelector(".condition-switch"),
      null,
      "no switch over a single row",
    );
  });
});

// Breaks: a window that opens with no row open and no pick standing, as a saved game holding a joined
// condition opened it; one that opens on the first part at the top that is a row and so passes over
// the bracket; the focus left on the page.
test("the window of a joined condition opens on the first row in the order the row reads, into the bracket, on its pick of a condition with the focus on the chosen cell", async () => {
  // decision: D-306 "A click on a program rule's row opens the window of the rule on the condition"
  // decision: D-306 "Each row of a condition in the field „Warunek” opens the pick of condition, number and target"
  await withPage(async (page) => {
    await mountWindow(page, programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK), {
      groupId: 1,
      ruleId: 1,
    });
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
    assert.equal(nameOf(chosenCell(open)), "Temperatura poniżej");
    assert.equal(page.document.activeElement, chosenCell(open));
    assert.equal(
      declared(page, open, "border-left"),
      "var(--bar-width) solid var(--selected)",
      "a line in `selected` at the left of what the open row unfolds",
    );
  });
});

// Breaks: the pick of a second row changing the first row or the whole condition; a pick that leaves
// the open row for the first one; the window going from the last field of a row to the next row of the
// condition, which D-306 names as a violation, rather than to the action.
test("a pick in a row changes that row alone, and after the last field of a row the window of a rule goes on to the action", async () => {
  // decision: D-306 "Each row of a condition in the field „Warunek” opens the pick of condition, number and target, the number and the target only where the condition has them, and in the window of a rule the window goes on from the last of these fields to the action and its target."
  await withPage(async (page) => {
    const shown = await mountWindow(
      page,
      programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK),
      { groupId: 1, ruleId: 1 },
    );
    await press(rowNamed(page.root, "Zostało mniej niż — ognisko 20 min"));
    await press(cellNamed(openPart(page.root), "Sytość poniżej"));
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
    assert.equal(page.document.activeElement, number, "on to its number");
    await typeInto(number, "35");
    await key(number, "Enter");
    assert.deepEqual(
      shown.commits[1].groups[0].rules[0].condition.parts[0].parts,
      [COLD, { kind: "satietyBelow", value: 35 }],
    );
    const action = windowOf(page.root).querySelector(
      '.rule-panel-pick[aria-label="Czynność"]',
    );
    assert.ok(
      action,
      "after the number, the last field of this row, the action",
    );
    assert.equal(page.document.activeElement, chosenCell(action));
    assert.equal(nameOf(chosenCell(action)), "Zbierz");

    await press(rowNamed(page.root, "Mam co najmniej 1 szt. · Patyk"));
    await press(cellNamed(openPart(page.root), "Mam co najmniej"));
    const second = numberIn(openPart(page.root));
    assert.equal(page.document.activeElement, second);
    await key(second, "Enter");
    const target = openPart(page.root).querySelector(
      '.rule-panel-pick[aria-label="Cel warunku"]',
    );
    assert.ok(target, "then its target");
    await press(cellNamed(target, "Patyk"));
    assert.equal(shown.commits.length, 2, "values held change nothing");
    assert.equal(
      page.document.activeElement,
      chosenCell(
        windowOf(page.root).querySelector(
          '.rule-panel-pick[aria-label="Czynność"]',
        ),
      ),
      "after the target the window goes on to the action, not to another row",
    );
  });
});

// Breaks: the window of a group moving to another row, or closing the open row, after the row's last
// field; the pick of a group's row changing the group's other row.
test("in the window of a group the window stays on the row after its last field", async () => {
  // decision: D-306 "Each row of a condition in the field „Warunek” opens the pick of condition, number and target, the number and the target only where the condition has them"
  await withPage(async (page) => {
    const shown = await mountWindow(
      page,
      programWith(ALWAYS, EXPLORE, {
        connective: "any",
        parts: [HUNGRY, COLD],
      }),
      { groupId: 1, ruleId: null },
    );
    assert.deepEqual(
      openRows(page.root).map((row) => row.textContent),
      ["Sytość poniżej 40 %"],
    );
    await press(rowNamed(page.root, "Temperatura poniżej 36,5 °C"));
    await press(cellNamed(openPart(page.root), "Temperatura poniżej"));
    const number = numberIn(openPart(page.root));
    assert.equal(page.document.activeElement, number);
    await typeInto(number, "35");
    await key(number, "Enter");
    assert.deepEqual(shown.commits.at(-1).groups[0].condition, {
      connective: "any",
      parts: [HUNGRY, { kind: "temperatureBelow", value: 35 }],
    });
    assert.deepEqual(
      openRows(page.root).map((row) => row.textContent),
      ["Temperatura poniżej 35 °C"],
      "the window stays on that row",
    );
    assert.equal(
      page.document.activeElement,
      numberIn(openPart(page.root)),
      "on its last field",
    );
    assert.equal(shown.closed, 0);
  });
});

// Breaks: a tap on another row that leaves the earlier row open beside it, opens the new one on the
// field the earlier one stood on, or leaves the focus where it was.
test("a tap on another row opens it on its pick of a condition and closes the row open before", async () => {
  // decision: D-306 "Each row of a condition in the field „Warunek” opens the pick of condition, number and target"
  // decision: D-288 "In the window of a rule and of a rule group the field „Warunek” is a list: the rows of conditions"
  await withPage(async (page) => {
    await mountWindow(page, programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK), {
      groupId: 1,
      ruleId: 1,
      field: "number",
    });
    assert.equal(
      page.document.activeElement,
      numberIn(openPart(page.root)),
      "precondition: the first row open on its number",
    );
    await press(rowNamed(page.root, "Mam co najmniej 1 szt. · Patyk"));
    assert.deepEqual(
      openRows(page.root).map((row) => row.textContent),
      ["Mam co najmniej 1 szt. · Patyk"],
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
    assert.equal(nameOf(chosenCell(open)), "Mam co najmniej");
    assert.deepEqual(labelsIn(open), ["Liczba", "Cel warunku"]);
  });
});

// Breaks: the switch whose other half changes nothing or the connective of another list; the chosen
// half committing a program that is the same; the words before the rows left as they were.
test("the other half of a switch joins its own list by the other connective, and the chosen half changes nothing", async () => {
  // decision: D-288 "In the window of a rule and of a rule group the field „Warunek” is a list: the rows of conditions, with the switch „wszystkie / którykolwiek” over the rows it joins"
  await withPage(async (page) => {
    const shown = await mountWindow(
      page,
      programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK),
      { groupId: 1, ruleId: 1 },
    );
    const top = () =>
      conditionField(page.root).querySelector(".condition-list");
    const half = (list, text) =>
      [...switchOf(list).querySelectorAll("button")].find(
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
