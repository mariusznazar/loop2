// A condition of several as one sentence (D-288): the sentence `conditionSentence` of rule-sentence.ts
// gives, such as „A i (B lub C)”, and the row of a rule and the header of a rule group of the list
// drawn with it, on jsdom through tests/view/page-document.mjs (D-264), the signs of the copy of a map
// run still at their rows (D-308). The contract of the markup these cases hold: the condition of a
// row is the text of one element `.rule-condition`, that of a header of one `.rule-list-condition`,
// with no line or column in it, and the row's action stands under it on a `.rule-line` of its own,
// holding `.rule-arrow` and `.rule-action`; the time and the count stand in the column `.rule-side`
// at the right of the row, after the sentence. Where the sentence breaks on the screen is the browser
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
import { conditionSentence } from "../../dist/browser/view/rule-sentence.js";
import { discoveryText } from "../../dist/browser/view/status-row.js";
import { all, any } from "../sim/reference-programs.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const atLeast = (item, value) => ({
  kind: "itemBelow",
  item,
  value,
  opposite: true,
});
const STICKS = atLeast("stick", 5);
const BERRIES = atLeast("berry", 2);
const FANG = atLeast("wolfFang", 1);
const COLD = { kind: "temperatureBelow", value: 36.5 };
const FIRE_LOW = { kind: "campfireLeftBelow", value: 20 };
const HUNGRY = { kind: "satietyBelow", value: 40 };
const FIREWOOD = atLeast("firewood", 1);
const FEW_STICKS = { kind: "itemBelow", item: "stick", value: 8 };

// Catches a condition that reads under another name, without the word of its direction or with the
// word of the other one, with the colon of „Ognisko tutaj” dropped or put elsewhere, and with a
// number, a unit or a target lost or in another order.
test("the sentence of each condition reads its name, the word of its direction, its number and its target", () => {
  // decision: D-306 "The name of a condition holds no direction."
  const opposite = (condition) => ({ ...condition, opposite: true });
  const rows = [
    [ALWAYS, "Zawsze"],
    [COLD, "Temperatura poniżej 36,5 °C"],
    [opposite(COLD), "Temperatura co najmniej 36,5 °C"],
    [{ kind: "satietyBelow", value: 50 }, "Sytość poniżej 50 %"],
    [
      opposite({ kind: "healthBelow", value: 80 }),
      "Zdrowie co najmniej 80 pkt",
    ],
    [
      opposite({ kind: "natureEnergyBelow", value: 30 }),
      "Energia natury co najmniej 30 pkt",
    ],
    [
      { kind: "emptyPlace", place: "pocket" },
      "Miejsce wyposażenia puste — Kieszeń",
    ],
    [
      { kind: "emptyPlace", place: "pocket", opposite: true },
      "Miejsce wyposażenia zajęte — Kieszeń",
    ],
    [atLeast("stick", 3), "Zapas co najmniej 3 szt. · Patyk"],
    [FEW_STICKS, "Zapas poniżej 8 szt. · Patyk"],
    [
      { kind: "hereBelow", resource: "stick", value: 1 },
      "Tu leży mniej niż 1 szt. · Patyk",
    ],
    [
      { kind: "hereBelow", resource: "stick", value: 1, opposite: true },
      "Tu leży co najmniej 1 szt. · Patyk",
    ],
    [FIRE_LOW, "Czas palenia ogniska poniżej 20 min"],
    [{ kind: "awayFromCampfire" }, "Ognisko tutaj: nie ma"],
    [opposite({ kind: "awayFromCampfire" }), "Ognisko tutaj: jest"],
    [
      opposite({ kind: "opponentHealthBelow", value: 40 }),
      "Zdrowie przeciwnika co najmniej 40 pkt",
    ],
    [
      { kind: "attackPossibleWithin", value: 40 },
      "Czas do możliwej napaści poniżej 40 min",
    ],
  ];
  for (const [condition, sentence] of rows)
    assert.equal(conditionSentence(condition), sentence);
});

// Catches the band of a discovery, whose text the chronicle's entry repeats, naming a condition with
// its direction, its unit or the mark of the number it takes.
test("the band of a discovery names a condition alone", () => {
  // decision: D-306 "The name of a condition holds no direction."
  const text = discoveryText({
    actions: [],
    items: [],
    creatures: [],
    trees: [],
    archetypes: [],
    conditions: ["temperatureBelow", "itemBelow", "awayFromCampfire"],
  });
  assert.equal(
    text,
    "W regułach można teraz sprawdzić: Temperatura, Zapas, Ognisko tutaj.",
  );
});

// Catches the text of a condition of one row changed, and a word of a connective put before it.
test("a condition of one row is its sentence alone", () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several as one sentence that wraps with the width, such as „A i (B lub C)”, the word of the connective, „i” or „lub”, between its parts and a bracket in round brackets in the text, and in the row of a rule the action „→ …” under the condition."
  assert.equal(conditionSentence(FEW_STICKS), "Zapas poniżej 8 szt. · Patyk");
});

// Catches a word of the connective at the start or the end of the sentence, and the word of the other
// connective.
test("„wszystkie” puts „i” between the parts of the sentence, „którykolwiek” „lub”", () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several as one sentence that wraps with the width, such as „A i (B lub C)”, the word of the connective, „i” or „lub”, between its parts and a bracket in round brackets in the text, and in the row of a rule the action „→ …” under the condition."
  assert.equal(
    conditionSentence(all(STICKS, BERRIES, FANG)),
    "Zapas co najmniej 5 szt. · Patyk i Zapas co najmniej 2 szt. · Jagoda i Zapas co najmniej 1 szt. · Kieł wilka",
  );
  assert.equal(
    conditionSentence(any(COLD, HUNGRY)),
    "Temperatura poniżej 36,5 °C lub Sytość poniżej 40 %",
  );
});

// Catches the whole condition put in parentheses, a bracket left without them, and a bracket in a
// bracket whose inner parentheses are lost.
test("a bracket stands in round brackets in the sentence, the whole condition in none, a bracket in a bracket in two pairs", () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several as one sentence that wraps with the width, such as „A i (B lub C)”, the word of the connective, „i” or „lub”, between its parts and a bracket in round brackets in the text, and in the row of a rule the action „→ …” under the condition."
  // decision: D-288 "The sentence at the top of the editing and the chronicle give it in the same form."
  assert.equal(
    conditionSentence(all(any(COLD, all(FIRE_LOW, HUNGRY)), FIREWOOD)),
    "(Temperatura poniżej 36,5 °C lub (Czas palenia ogniska poniżej 20 min i Sytość poniżej 40 %)) i Zapas co najmniej 1 szt. · Szczapa",
  );
  assert.equal(
    conditionSentence(all(STICKS, any(BERRIES))),
    "Zapas co najmniej 5 szt. · Patyk i (Zapas co najmniej 2 szt. · Jagoda)",
  );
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
/** A row as its sentence, then its action line: the arrow and the action. */
const drawn = (row) => [
  row.querySelector(".rule-condition").textContent,
  [...[...row.querySelectorAll(".rule-line")].at(-1).children]
    .filter((part) => part.matches(".rule-arrow, .rule-line-text"))
    .map((part) =>
      part.matches(".rule-arrow")
        ? part.textContent
        : part.querySelector(".rule-action").textContent,
    ),
];
/** Whether `first` stands before `second` in the order of the page. */
const before = (first, second) =>
  (first.compareDocumentPosition(second) &
    first.ownerDocument.defaultView.Node.DOCUMENT_POSITION_FOLLOWING) !==
  0;

// Catches the row drawing a condition of several in lines, one for each condition, in place of one
// sentence; the action beside the last condition rather than under it; the sentence of a bracket
// drawn without its round brackets; and the lines in another order.
test("the row of a rule of several conditions draws them as one sentence and the action „→ …” on the line under it", async () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several as one sentence that wraps with the width, such as „A i (B lub C)”, the word of the connective, „i” or „lub”, between its parts and a bracket in round brackets in the text, and in the row of a rule the action „→ …” under the condition."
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
    assert.deepEqual(drawn(rowOf(root, 1)), [
      "Zapas co najmniej 5 szt. · Patyk i Zapas co najmniej 2 szt. · Jagoda i Zapas co najmniej 1 szt. · Kieł wilka",
      ["→", "Wytwórz — Nóż z kła"],
    ]);
    assert.deepEqual(drawn(rowOf(root, 2)), [
      "(Temperatura poniżej 36,5 °C lub (Czas palenia ogniska poniżej 20 min i Sytość poniżej 40 %)) i Zapas co najmniej 1 szt. · Szczapa",
      ["→", "Eksploruj"],
    ]);
    for (const id of [1, 2]) {
      const condition = rowOf(root, id).querySelector(".rule-condition");
      assert.equal(
        condition.querySelector(".rule-line, .rule-line-cell"),
        null,
        "the sentence is one piece of text, with no line or column in it",
      );
      assert.equal(
        linesIn(rowOf(root, id)).length,
        1,
        "one line, the action's",
      );
      assert.equal(
        rowOf(root, id).querySelectorAll(".rule-arrow").length,
        1,
        "one arrow in the row",
      );
    }
    assert.ok(
      before(
        rowOf(root, 1).querySelector(".rule-condition"),
        linesIn(rowOf(root, 1))[0],
      ),
      "the action stands under the condition",
    );
  });
});

// Catches a rule of one condition drawing its action beside the condition, and a header of one
// condition drawing it beside the name.
test("a rule of one condition draws it and „→ …” under it, and a header of one condition draws it under the name", async () => {
  // decision: D-288 "A rule's row reads as a sentence"
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several as one sentence that wraps with the width, such as „A i (B lub C)”, the word of the connective, „i” or „lub”, between its parts and a bracket in round brackets in the text, and in the row of a rule the action „→ …” under the condition."
  await withPage(async (page) => {
    const root = await mount(
      page,
      program(
        group(1, "Zwiad", ALWAYS, [
          rule(1, FEW_STICKS, { kind: "gather", resource: "stick" }),
        ]),
      ),
    );
    assert.deepEqual(drawn(rowOf(root, 1)), [
      "Zapas poniżej 8 szt. · Patyk",
      ["→", "Zbierz — Patyk"],
    ]);
    const header = headerOf(root, 1);
    const condition = header.querySelector(".rule-list-condition");
    assert.equal(condition.textContent, "Zawsze");
    assert.ok(before(header.querySelector(".rule-list-size"), condition));
  });
});

// Catches the sentence drawn in columns that grow with the depth of a bracket, and one that stops at
// another depth than none: the sentence of a deep condition is the same string at any depth, wrapped
// by the width.
test("the sentence of a deep condition is one string with a round bracket for each list in it, with no column of an indent", async () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several as one sentence that wraps with the width, such as „A i (B lub C)”, the word of the connective, „i” or „lub”, between its parts and a bracket in round brackets in the text, and in the row of a rule the action „→ …” under the condition."
  // decision: D-396 "In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch."
  await withPage(async (page) => {
    const deep = any(COLD, all(HUNGRY, any(FIRE_LOW, all(STICKS, BERRIES))));
    const root = await mount(
      page,
      program(group(1, "Głęboka", ALWAYS, [rule(1, deep, EXPLORE)])),
    );
    assert.equal(
      drawn(rowOf(root, 1))[0],
      "Temperatura poniżej 36,5 °C lub (Sytość poniżej 40 % i (Czas palenia ogniska poniżej 20 min lub (Zapas co najmniej 5 szt. · Patyk i Zapas co najmniej 2 szt. · Jagoda)))",
    );
    assert.equal(
      rowOf(root, 1)
        .querySelector(".rule-condition")
        .querySelector(".rule-line, .rule-line-cell"),
      null,
      "no line and no column of an indent in the sentence",
    );
  });
});

// Catches the header drawing a condition of several in lines or beside the name, and the header of a
// group with a condition of several losing its name or its number of rules.
test("the header of a group of several conditions keeps its name and draws its condition as one sentence under it", async () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several as one sentence that wraps with the width, such as „A i (B lub C)”, the word of the connective, „i” or „lub”, between its parts and a bracket in round brackets in the text, and in the row of a rule the action „→ …” under the condition."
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
    const condition = header.querySelector(".rule-list-condition");
    assert.equal(
      condition.textContent,
      "Temperatura poniżej 36,5 °C lub Sytość poniżej 40 %",
    );
    assert.equal(
      condition.querySelector(".rule-line, .rule-line-cell"),
      null,
      "one piece of text, with no line or column in it",
    );
    assert.ok(before(name, condition), "the sentence stands after the name");
  });
});

// Catches the count of a rule drawn apart from its time, so that the two stand in different columns;
// the time and the count put before the action or left in the sentence, where a row whose data wraps
// drops them under the action (they stand in the column `.rule-side` at the right of the row, as the
// plaques do, tests/view/rule-plaques.test.mjs); the number of a rule put into the text of its first
// line, so that a second line goes back under the number; and the number of rules of a group or its
// count drawn apart from each other or before its name.
test("the number of a rule stands before its sentence, its time and count together after its action in the column at the right of the row, and a group's number of rules and count together after its name", async () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several as one sentence that wraps with the width, such as „A i (B lub C)”, the word of the connective, „i” or „lub”, between its parts and a bracket in round brackets in the text, and in the row of a rule the action „→ …” under the condition."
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

    const side = row.querySelector(".rule-side");
    assert.ok(side !== null, "the time and the count stand in one column");
    assert.ok(
      !sentence.contains(side),
      "the column is no part of the sentence",
    );
    assert.deepEqual(
      [...side.children].map((part) => [part.className, part.textContent]),
      [
        ["rule-time", "20 min"],
        ["rule-count", "Wykonano 3×"],
      ],
    );
    assert.ok(before(row.querySelector(".rule-action"), side));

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
    assert.equal(
      headerOf(root, 1).querySelector(".rule-list-condition").textContent,
      "Zawsze i Zawsze",
      "the header of a group draws its condition as one sentence",
    );
  });
});
