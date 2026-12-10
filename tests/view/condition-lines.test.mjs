// A condition of several in lines (D-288): the lines `conditionLines` of rule-sentence.ts gives, and
// the row of a rule and the header of a rule group of the list drawn in them, on jsdom through
// tests/view/page-document.mjs (D-264), the signs of the copy of a map run still at their rows
// (D-308). Where the lines stand on the screen, the indent of a bracket and its line, is the browser
// check's (D-88). Every comparison is of plain data (D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { RuleListView } from "../../dist/browser/view/rule-list.js";
import {
  conditionLines,
  conditionSentence,
} from "../../dist/browser/view/rule-sentence.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const all = (...parts) => ({ connective: "all", parts });
const any = (...parts) => ({ connective: "any", parts });
const ALWAYS = { kind: "always" };
const STICKS = { kind: "itemAtLeast", item: "stick", value: 5 };
const BERRIES = { kind: "itemAtLeast", item: "berry", value: 2 };
const FANG = { kind: "itemAtLeast", item: "wolfFang", value: 1 };
const COLD = { kind: "temperatureBelow", value: 36.5 };
const FIRE_LOW = { kind: "campfireLeftBelow", value: 20 };
const HUNGRY = { kind: "satietyBelow", value: 40 };
const FIREWOOD = { kind: "itemAtLeast", item: "firewood", value: 1 };
const FEW_STICKS = { kind: "itemBelow", item: "stick", value: 8 };

/** Each line as its columns, then its text: the form the cases write the lines in. */
const written = (lines) => lines.map((line) => [...line.cells, line.text]);

// Catches the text of a condition of one row changed in the lines, and a column word put before it.
test("a condition of one row is one line, its one column empty", () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several in lines: each condition on a line of its own, a line after the first of its list starting with the word of the connective, „i” or „lub”, a bracket indented and in parentheses"
  assert.deepEqual(written(conditionLines(FEW_STICKS)), [
    ["", "Zapas poniżej 8 szt. · Patyk"],
  ]);
});

// Catches a word of the connective on the first line, a line after it without its word, and the word
// of the other connective.
test("„wszystkie” puts „i” at the start of each line after the first, „którykolwiek” „lub”", () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several in lines: each condition on a line of its own, a line after the first of its list starting with the word of the connective, „i” or „lub”, a bracket indented and in parentheses"
  assert.deepEqual(written(conditionLines(all(STICKS, BERRIES, FANG))), [
    ["", "Mam co najmniej 5 szt. · Patyk"],
    ["i", "Mam co najmniej 2 szt. · Jagoda"],
    ["i", "Mam co najmniej 1 szt. · Kieł wilka"],
  ]);
  assert.deepEqual(written(conditionLines(any(COLD, HUNGRY))), [
    ["", "Temperatura poniżej 36,5 °C"],
    ["lub", "Sytość poniżej 40 %"],
  ]);
});

// Catches a bracket standing at the column of the list it is in, a missing „(” or „)”, a „)” of an
// inner bracket lost where two end on one line, and the word of an inner list put in an outer column.
test("a bracket stands one column in, opening with „(” in its column and closing with „)” after its last text, a bracket in a bracket one more", () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several in lines: each condition on a line of its own, a line after the first of its list starting with the word of the connective, „i” or „lub”, a bracket indented and in parentheses"
  // decision: D-288 "The chronicle gives the same sentence in one string."
  const condition = all(any(COLD, all(FIRE_LOW, HUNGRY)), FIREWOOD);
  assert.deepEqual(written(conditionLines(condition)), [
    ["", "(", "Temperatura poniżej 36,5 °C"],
    ["", "lub", "(", "Zostało mniej niż — ognisko 20 min"],
    ["", "", "i", "Sytość poniżej 40 %))"],
    ["i", "Mam co najmniej 1 szt. · Szczapa"],
  ]);
  assert.equal(
    conditionSentence(condition),
    "(Temperatura poniżej 36,5 °C lub (Zostało mniej niż — ognisko 20 min i Sytość poniżej 40 %)) i Mam co najmniej 1 szt. · Szczapa",
  );
  assert.deepEqual(written(conditionLines(all(STICKS, any(BERRIES)))), [
    ["", "Mam co najmniej 5 szt. · Patyk"],
    ["i", "(", "Mam co najmniej 2 szt. · Jagoda)"],
  ]);
});

// Catches the columns going on past the limit asked for, a word or a „(” of a deeper list lost where
// its list has no column of its own, and a „(” put in the text where the last column stands empty.
test("past the columns asked for, the first word or „(” of a line stands in the last column and each further „(” before the text", () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several in lines: each condition on a line of its own, a line after the first of its list starting with the word of the connective, „i” or „lub”, a bracket indented and in parentheses"
  const condition = all(any(COLD, all(FIRE_LOW, HUNGRY)), FIREWOOD);
  assert.deepEqual(written(conditionLines(condition, 2)), [
    ["", "(", "Temperatura poniżej 36,5 °C"],
    ["", "lub", "(Zostało mniej niż — ognisko 20 min"],
    ["", "i", "Sytość poniżej 40 %))"],
    ["i", "Mam co najmniej 1 szt. · Szczapa"],
  ]);
  assert.deepEqual(written(conditionLines(condition, 1)), [
    ["(", "Temperatura poniżej 36,5 °C"],
    ["lub", "(Zostało mniej niż — ognisko 20 min"],
    ["i", "Sytość poniżej 40 %))"],
    ["i", "Mam co najmniej 1 szt. · Szczapa"],
  ]);
});

// --- the list -----------------------------------------------------------------------------------

const rule = (id, condition, action) => ({ id, condition, action });
const group = (id, name, condition, rules) => ({ id, name, condition, rules });
const program = (...groups) => ({
  tripPlan: { take: [], bring: [] },
  nextGroupId: 100,
  nextRuleId: 1000,
  groups,
});
const KNIFE = { kind: "craft", item: "fangKnife" };
const EXPLORE = { kind: "explore" };
const EAT = { kind: "eat", item: "berry" };

/**
 * Draws the list of rules of `shown` in a root of its own, as the program panel draws it, with the
 * counts `counts` beside the rules, or none.
 */
async function mount({ root }, shown, counts = null) {
  const element = root.ownerDocument.createElement("div");
  const list = createRoot(element);
  const ignore = () => {};
  await inAct(() => {
    flushSync(() =>
      list.render(
        createElement(RuleListView, {
          state: newKnowingGame(),
          program: shown,
          counts,
          folded: [],
          open: null,
          onCommit: ignore,
          onOpen: ignore,
          onFoldedChange: ignore,
        }),
      ),
    );
    root.append(element);
  });
  return element;
}

const rowOf = (root, id) => root.querySelector(`[data-rule="${id}"]`);
const headerOf = (root, id) =>
  root.querySelector(`[data-group="${id}"] .rule-list-header`);
const linesIn = (element) => [...element.querySelectorAll(".rule-line")];
/** A line as its columns, then its text: the action where the line holds it, else its whole text. */
const drawn = (line) => [
  ...[...line.querySelectorAll(":scope > .rule-line-cell")].map(
    (cell) => cell.textContent,
  ),
  (line.querySelector(".rule-action") ?? line.querySelector(".rule-line-text"))
    .textContent,
];
/** Whether `first` stands before `second` in the order of the page. */
const before = (first, second) =>
  (first.compareDocumentPosition(second) &
    first.ownerDocument.defaultView.Node.DOCUMENT_POSITION_FOLLOWING) !==
  0;

// Catches the row drawing a condition of several in one string, the action beside the last condition
// rather than under them, its arrow outside the column of the words, and the lines in another order.
test("the row of a rule of several conditions draws each on a line and the action „→ …” on the line under them", async () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several in lines: each condition on a line of its own, a line after the first of its list starting with the word of the connective, „i” or „lub”, a bracket indented and in parentheses, and in the row of a rule the action „→ …” under the conditions."
  await withPage(async (page) => {
    const root = await mount(
      page,
      program(
        group(1, "Rzemiosło", ALWAYS, [
          rule(1, all(STICKS, BERRIES, FANG), KNIFE),
          rule(2, all(any(COLD, all(FIRE_LOW, HUNGRY)), FIREWOOD), EXPLORE),
        ]),
      ),
    );
    assert.deepEqual(linesIn(rowOf(root, 1)).map(drawn), [
      ["", "Mam co najmniej 5 szt. · Patyk"],
      ["i", "Mam co najmniej 2 szt. · Jagoda"],
      ["i", "Mam co najmniej 1 szt. · Kieł wilka"],
      ["→", "Wytwórz — Nóż z kła"],
    ]);
    assert.deepEqual(linesIn(rowOf(root, 2)).map(drawn), [
      ["", "(", "Temperatura poniżej 36,5 °C"],
      ["", "lub", "(", "Zostało mniej niż — ognisko 20 min"],
      ["", "", "i", "Sytość poniżej 40 %))"],
      ["i", "Mam co najmniej 1 szt. · Szczapa"],
      ["→", "Eksploruj"],
    ]);
    const arrows = rowOf(root, 1).querySelectorAll(".rule-arrow");
    assert.equal(arrows.length, 1, "one arrow in the row");
    assert.ok(arrows[0].classList.contains("rule-line-cell"));
  });
});

// Catches a rule of one condition drawing its action beside the condition, out of the column of the
// actions of the rules of several, and a header of one condition drawing it beside the name.
test("a rule of one condition draws it on a line and „→ …” under it, and a header of one condition draws it under the name", async () => {
  // decision: D-288 "A rule's row reads as a sentence"
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several in lines: each condition on a line of its own, a line after the first of its list starting with the word of the connective, „i” or „lub”, a bracket indented and in parentheses, and in the row of a rule the action „→ …” under the conditions."
  await withPage(async (page) => {
    const root = await mount(
      page,
      program(
        group(1, "Zwiad", ALWAYS, [
          rule(1, FEW_STICKS, { kind: "gather", resource: "stick" }),
        ]),
      ),
    );
    assert.deepEqual(linesIn(rowOf(root, 1)).map(drawn), [
      ["", "Zapas poniżej 8 szt. · Patyk"],
      ["→", "Zbierz — Patyk"],
    ]);
    const header = headerOf(root, 1);
    const lines = linesIn(header);
    assert.deepEqual(lines.map(drawn), [["", "Zawsze"]]);
    assert.ok(before(header.querySelector(".rule-list-size"), lines[0]));
  });
});

// Catches the indent of a deep bracket growing without end: the lines of two brackets past the limit
// standing one column apart; and the indent stopping at another list than the fourth.
test("in the row the indent stops growing: the lines of brackets past the limit share the columns of the one before", async () => {
  // decision: D-288 "From the fifth list on, the whole condition counting as the first, the indent grows no more: such a list stands at the indent of the list it is in"
  // decision: D-396 "In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch."
  await withPage(async (page) => {
    let deep = all(STICKS, BERRIES);
    for (let level = 0; level < 7; level += 1)
      deep = any(level % 2 === 0 ? COLD : HUNGRY, deep);
    const root = await mount(
      page,
      program(group(1, "Głęboka", ALWAYS, [rule(1, deep, EXPLORE)])),
    );
    const widths = linesIn(rowOf(root, 1))
      .slice(0, -1)
      .map((line) => line.querySelectorAll(":scope > .rule-line-cell").length);
    assert.ok(
      widths.at(-1) < 8,
      "the deepest line has fewer columns than lists",
    );
    assert.equal(widths.at(-1), widths.at(-3), "two levels apart, one column");
    assert.deepEqual(
      widths,
      [1, 2, 3, 4, 4, 4, 4, 4, 4],
      "the first row of each of eight lists, then the second of the last: a column for each list up to the fourth, none past it",
    );
    assert.match(
      drawn(linesIn(rowOf(root, 1)).at(-3)).at(-1),
      /^\(/,
      "the „(” past the columns opens the text",
    );
  });
});

// Catches the header drawing a condition of several in one string or beside the name, and the header
// of a group with a condition of several losing its name or its number of rules.
test("the header of a group of several conditions keeps its name and draws its condition in lines under it", async () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several in lines"
  // decision: D-295 "A folded rule group shows its name, its condition and the number of its program rules"
  await withPage(async (page) => {
    const root = await mount(
      page,
      program(
        group(1, "Przetrwanie", any(COLD, HUNGRY), [rule(1, ALWAYS, EXPLORE)]),
      ),
    );
    const header = headerOf(root, 1);
    const name = header.querySelector(".rule-list-name");
    assert.equal(name.textContent, "Przetrwanie");
    assert.equal(
      header.querySelector(".rule-list-size").textContent,
      "1 reguła",
    );
    const lines = linesIn(header);
    assert.deepEqual(lines.map(drawn), [
      ["", "Temperatura poniżej 36,5 °C"],
      ["lub", "Sytość poniżej 40 %"],
    ]);
    assert.ok(before(name, lines[0]), "the lines stand after the name");
  });
});

// Catches the count of a rule drawn apart from its time, so that in a narrow row the two break onto
// lines of their own; the time and the count put before the action or off the line of the action; the
// number of a rule put into the text of its first line, so that a second line goes back under the
// number; and the number of rules of a group or its count drawn apart from each other or before its
// name.
test("the number of a rule stands before its lines, its time and count together after its action on the action's line, and a group's number of rules and count together after its name", async () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several in lines: each condition on a line of its own, a line after the first of its list starting with the word of the connective, „i” or „lub”, a bracket indented and in parentheses, and in the row of a rule the action „→ …” under the conditions."
  // decision: D-292 "In the program editor each rule group bears its number in the program, such as „2”, and each program rule the number of its group and its own number in that group, such as „2.1”."
  await withPage(async (page) => {
    const root = await mount(
      page,
      program(
        group(1, "Rzemiosło", ALWAYS, [rule(1, all(STICKS, BERRIES), EXPLORE)]),
      ),
      { 1: 3 },
    );
    const row = rowOf(root, 1);
    const number = row.querySelector(".rule-number");
    assert.equal(number.textContent, "1.1");
    const sentence = row.querySelector(".rule-sentence");
    assert.ok(
      !sentence.contains(number),
      "the number stands outside the lines",
    );
    assert.ok(before(number, sentence), "the number stands before the lines");

    const last = linesIn(row).at(-1);
    const meta = last.querySelector(".rule-meta");
    assert.ok(meta !== null, "the time and the count stand in one element");
    assert.deepEqual(
      [...meta.children].map((part) => [part.className, part.textContent]),
      [
        ["rule-time", "20 min"],
        ["rule-count", "Wykonano 3×"],
      ],
    );
    assert.ok(before(last.querySelector(".rule-action"), meta));

    const title = headerOf(root, 1).querySelector(".rule-list-title");
    const groupMeta = title.querySelector(".rule-list-meta");
    assert.ok(groupMeta !== null, "the number of rules and the count together");
    assert.deepEqual(
      [...groupMeta.children].map((part) => [part.className, part.textContent]),
      [
        ["rule-list-size", "1 reguła"],
        ["rule-list-count", "Wykonano 3×"],
      ],
    );
    assert.ok(before(title.querySelector(".rule-list-name"), groupMeta));
  });
});

// --- the signs ----------------------------------------------------------------------------------

/** The panel of the screen of a map run, its copy edits being real simulation calls. */
async function wired({ root }, start) {
  const refused = () => {
    throw new Error("the case calls no control");
  };
  const panel = createProgramPanel(
    {
      editCopy: refused,
      editProgram: refused,
      createProgram: refused,
      renameProgram: refused,
      deleteProgram: refused,
      saveCopy: refused,
      saveCopyAsNew: refused,
      discardCopy: refused,
      switchProgram: refused,
    },
    "run",
  );
  root.append(panel.element);
  await inAct(() => panel.update(start, []));
  return panel.element;
}

/** A game whose program 1 holds `groups`, the character Ala sent to the forest. */
function sentWith(...groups) {
  const created = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
  ).state;
  const set = setProgram(created, program(...groups)).state;
  return send(set, { mapId: "forest", characterId: 1 }, 1760000000000).state;
}

// Catches the background or the bar of a row moved off the row onto one of its lines, and the reason
// of a rule that cannot start put beside its conditions rather than on its action's line.
test("a row and a header in lines keep the signs of the copy: the background and the bar at the row, the reason on the line of the action", async () => {
  // decision: D-308 "During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, the rule of the copy that wins now stands on the background `rule-winning`"
  // decision: D-308 "A rule whose condition holds and whose action cannot be carried out names the reason, such as „tu nie leży mech”, and a bar at each program rule and rule group of the copy, below the winning rule too"
  await withPage(async (page) => {
    const root = await wired(
      page,
      sentWith(
        group(1, "Pierwsza", all(ALWAYS, ALWAYS), [
          rule(9, all(ALWAYS, ALWAYS), EAT),
          rule(7, any(ALWAYS, ALWAYS), EXPLORE),
        ]),
      ),
    );
    const blocked = rowOf(root, 9);
    assert.deepEqual([...blocked.classList].sort(), [
      "bar-blocked",
      "rule-list-row",
    ]);
    const reason = blocked.querySelector(".rule-reason");
    assert.equal(reason.textContent, "brakuje 1 × jagoda");
    assert.ok(
      linesIn(blocked).at(-1)?.contains(reason) === true,
      "the reason stands on the line of the action",
    );
    assert.deepEqual([...rowOf(root, 7).classList].sort(), [
      "bar-go",
      "rule-list-row",
      "winning",
    ]);
    assert.equal(
      root.querySelectorAll(".rule-line.winning, .rule-line[class*='bar-']")
        .length,
      0,
      "no line carries a sign of its own",
    );
    assert.deepEqual([...headerOf(root, 1).classList].sort(), [
      "bar-go",
      "rule-list-header",
    ]);
    assert.equal(linesIn(headerOf(root, 1)).length, 2);
  });
});
