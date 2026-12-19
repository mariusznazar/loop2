// The field „Warunek” of the editing of a rule and of a rule group as frames (D-288, D-300, D-516) on
// jsdom through tests/view/page-document.mjs (D-264): the condition as a frame holding its list, a
// bracket as a frame set in it, the top line of each frame — the switch of joined buttons, its line,
// „W nawias” of a list of two parts or more, „Usuń nawias” of a bracket and the depth „poziom {n}” of a
// list from the fifth — and the mark ✓ or ✗ beside each condition of a rule or group of the copy of a
// map run, from the marks `judgeProgram` gives. What a frame is drawn as is read from the rules of the
// stylesheets (jsdom lays nothing out), so the edge, the indent at a page area 360 px wide and the
// line that breaks into two there are the browser check's (D-88). The contract of the markup these
// cases hold: every list is an element `.condition-list`, a bracket also `.condition-bracket`; the top
// line of a list of two parts or more, of a bracket and of a list from the fifth is the first element
// of it, `.condition-top-line`, holding in this order the depth `.condition-depth`, the switch
// `.joined-switch`, the line `.condition-line` and the buttons of the list; the mark of a condition
// stands in the item of its row (`.condition-item`), named by its `aria-label`.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { RulePanelView } from "../../dist/browser/view/rule-panel.js";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const GATHER_STICK = { kind: "gather", resource: "stick" };
/** „Tu leży mniej niż 0 szt. · Patyk”: no tile holds fewer than 0 sticks, so it never holds. */
const NEVER = { kind: "hereBelow", resource: "stick", value: 0 };
const COLD = { kind: "temperatureBelow", value: 36.5 };
const FIRE_LOW = { kind: "campfireLeftBelow", value: 20 };
const HUNGRY = { kind: "satietyBelow", value: 40 };
const ONE_STICK = { kind: "itemAtLeast", item: "stick", value: 1 };
const all = (...parts) => ({ connective: "all", parts });
const any = (...parts) => ({ connective: "any", parts });
/** „(Temperatura poniżej 36,5 °C lub Zostało mniej niż — ognisko 20 min) i Mam co najmniej 1 szt. · Patyk”. */
const COLD_OR_FIRE_AND_STICK = all(any(COLD, FIRE_LOW), ONE_STICK);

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

/** The game with the program `program` as the saved one, the character Ala sent to the forest by it. */
function sentWith(program) {
  const created = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
  ).state;
  const set = setProgram(created, program).state;
  return send(set, { mapId: "forest", characterId: 1 }, 1760000000000).state;
}

/** The editing drawn in a root of its own and opened on `open`; `commits` keeps each program it hands over. */
async function mountWindow(
  { root },
  program,
  open,
  { state = newKnowingGame(), copy = false } = {},
) {
  const page = { program, commits: [] };
  const element = root.ownerDocument.createElement("div");
  const reactRoot = createRoot(element);
  const draw = () =>
    flushSync(() =>
      reactRoot.render(
        createElement(RulePanelView, {
          state,
          program: page.program,
          open,
          copy,
          onCommit(next) {
            page.commits.push(next);
            page.program = next;
            draw();
          },
          onClose() {},
        }),
      ),
    );
  await inAct(() => {
    draw();
    root.append(element);
  });
  return page;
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
const topList = (root) => conditionField(root).querySelector(".condition-list");
const bracketsOf = (root) => [
  ...conditionField(root).querySelectorAll(".condition-bracket"),
];
/** What of `list` stands in it and in no list within it, by `selector`. */
const ownIn = (list, selector) =>
  [...list.querySelectorAll(selector)].filter(
    (found) => found.closest(".condition-list") === list,
  );
const topLineOf = (list) => ownIn(list, ".condition-top-line")[0] ?? null;
/** The top line of `list`, which the case asserts it has. */
function topLine(list) {
  const line = topLineOf(list);
  assert.ok(line, "the list has its top line");
  return line;
}
/** What of the top line of `list` stands in it, by `selector`: the first of it. */
const inTopLine = (list, selector) => topLine(list).querySelector(selector);
/** The buttons of the top line of `list` besides the halves of its switch, in their order, by their names. */
const controlNames = (list) =>
  [...topLine(list).querySelectorAll("button")]
    .filter((button) => !button.closest(".joined-switch"))
    .map((button) => button.getAttribute("aria-label") ?? button.textContent);
/** Whether `first` stands before `second` in the order of the page. */
const before = (first, second) =>
  (first.compareDocumentPosition(second) &
    first.ownerDocument.defaultView.Node.DOCUMENT_POSITION_FOLLOWING) !==
  0;

/**
 * The declarations of the stylesheets that make the frame of `element`: its edge and its background,
 * each read from the last rule whose selector matches it, joined. jsdom drops a `var()` standing in a
 * shorthand from the computed style, so they are read from the rules themselves.
 */
function frameLook(page, element) {
  const style = page.document.createElement("style");
  style.textContent = gameStylesheetText();
  page.document.head.append(style);
  return [
    "border",
    "border-color",
    "border-style",
    "background",
    "background-color",
  ]
    .map(
      (property) =>
        [...style.sheet.cssRules]
          .filter(
            (rule) =>
              rule.selectorText !== undefined &&
              element.matches(rule.selectorText) &&
              rule.style.getPropertyValue(property) !== "",
          )
          .at(-1)
          ?.style.getPropertyValue(property) ?? "",
    )
    .join(" | ");
}

// Breaks: the condition drawn flat in the section, with no frame of its own, or on the frame of a
// bracket; a bracket drawn on `highlight` with the edge of the whole condition, or solid, or with an
// edge below the 3:1 of `control-border`; a bracket standing outside the frame of the list it is in.
test("the condition is a frame on `highlight` with its edge in `divider`, and a bracket a frame set in its list on `bracket` with a dashed edge in `bracket-border`", async () => {
  // decision: D-288 "In the section „Kiedy” the condition is a frame on `highlight` with its edge in `divider` holding its list: at its top, over a list of two parts or more, the switch „wszystkie / którykolwiek” with the line „muszą być spełnione naraz” or „wystarczy jeden”, between its rows the word of the connective, „i” or „lub”, under them „+ warunek” and „+ nawias”, and a list within it, a bracket, as a frame set in, on `bracket`, with a dashed edge in `bracket-border` (D-40), its own switch and line and „Usuń nawias”."
  // decision: D-40 "Its background, lighter than the background `highlight` of the frame of the whole condition, means that this list is a bracket set into the condition."
  // decision: D-40 "The frame of a bracket means, within a bracket, what `control-border` means elsewhere, that something can be clicked or typed into"
  await withPage(async (page) => {
    await mountWindow(page, programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK), {
      groupId: 1,
      ruleId: 1,
    });
    const top = topList(page.root);
    const [bracket] = bracketsOf(page.root);
    assert.ok(bracket, "precondition: the condition holds a bracket");
    assert.equal(
      top.contains(bracket) && top !== bracket,
      true,
      "the bracket is a frame set in the list of the whole condition",
    );
    const whole = frameLook(page, top);
    assert.match(whole, /var\(--highlight\)/, "the frame of the condition");
    assert.match(whole, /var\(--divider\)/, "its edge");
    assert.doesNotMatch(whole, /dashed/, "a solid edge");
    const inner = frameLook(page, bracket);
    assert.match(inner, /var\(--bracket\)/, "the frame of a bracket");
    assert.match(inner, /dashed/, "its edge dashed");
    assert.match(inner, /var\(--bracket-border\)/, "in `bracket-border`");
    assert.doesNotMatch(inner, /var\(--highlight\)|var\(--divider\)/);
  });
});

// Breaks: the line missing, or giving the other connective's words; the line standing outside the top
// line, or before the switch; a switch drawn under the rows; a list of two parts with no top line, or
// a list of one part with a switch or a line; the line left as it was after the other half is chosen.
test("the top line of a list of two parts or more holds its switch of joined buttons and the line „muszą być spełnione naraz” or „wystarczy jeden” after it, and the line follows the chosen half", async () => {
  // decision: D-288 "In the section „Kiedy” the condition is a frame on `highlight` with its edge in `divider` holding its list: at its top, over a list of two parts or more, the switch „wszystkie / którykolwiek” with the line „muszą być spełnione naraz” or „wystarczy jeden”, between its rows the word of the connective, „i” or „lub”, under them „+ warunek” and „+ nawias”"
  await withPage(async (page) => {
    const shown = await mountWindow(
      page,
      programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK),
      { groupId: 1, ruleId: 1 },
    );
    const top = topList(page.root);
    const [bracket] = bracketsOf(page.root);
    for (const list of [top, bracket]) {
      assert.equal(
        list.firstElementChild,
        topLine(list),
        "the top line stands first in its frame, over the rows",
      );
      assert.ok(
        topLine(list).querySelector(".joined-switch"),
        "its switch stands in it",
      );
      assert.ok(
        before(
          inTopLine(list, ".joined-switch"),
          inTopLine(list, ".condition-line"),
        ),
        "its line after the switch",
      );
    }
    assert.equal(
      inTopLine(top, ".condition-line").textContent,
      "muszą być spełnione naraz",
    );
    assert.equal(
      inTopLine(bracket, ".condition-line").textContent,
      "wystarczy jeden",
    );

    const half = (list, text) =>
      [...inTopLine(list, ".joined-switch").querySelectorAll("button")].find(
        (button) => button.textContent === text,
      );
    await press(half(top, "którykolwiek"));
    assert.equal(shown.commits.length, 1);
    assert.equal(
      inTopLine(topList(page.root), ".condition-line").textContent,
      "wystarczy jeden",
      "the line of the whole condition follows its switch",
    );
    assert.equal(
      inTopLine(bracketsOf(page.root)[0], ".condition-line").textContent,
      "wystarczy jeden",
      "and the line of the bracket stays its own",
    );
  });
  await withPage(async (page) => {
    await mountWindow(page, programWith(COLD, EXPLORE), {
      groupId: 1,
      ruleId: 1,
    });
    assert.equal(
      conditionField(page.root).querySelector(
        ".joined-switch, .condition-line",
      ),
      null,
      "a condition of one row has no switch and no line",
    );
    assert.equal(topLineOf(topList(page.root)), null);
  });
});

// Breaks: „W nawias” of a list standing under „⋯” of its rows, beside „+ warunek”, or before the switch
// and its line; „Usuń nawias” missing from the top line of a bracket, standing before „W nawias” or
// outside the top line; „W nawias” on a list of one part; a bracket of one part given a switch.
test("„W nawias” of a list of two parts or more stands in its top line after its switch and its line, where „Usuń nawias” stands in the frame of a bracket, and a bracket of one part holds „Usuń nawias” alone", async () => {
  // decision: D-516 "„W nawias” of a list of two parts or more stands in the top line of the frame of that list, after its switch „wszystkie / którykolwiek” and its line, where „Usuń nawias” stands in the frame of a bracket (D-288)."
  // decision: D-507 "So are „Usuń warunek” and „Usuń nawias” (D-288)."
  await withPage(async (page) => {
    await mountWindow(page, programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK), {
      groupId: 1,
      ruleId: 1,
    });
    const top = topList(page.root);
    const [bracket] = bracketsOf(page.root);
    assert.deepEqual(controlNames(top), ["Lista w nawias"]);
    assert.deepEqual(controlNames(bracket), ["Lista w nawias", "Usuń nawias"]);
    for (const list of [top, bracket]) {
      const wrap = [...topLine(list).querySelectorAll("button")].find(
        (button) => button.textContent === "W nawias",
      );
      assert.ok(wrap, "„W nawias” stands in the top line");
      assert.ok(
        before(inTopLine(list, ".joined-switch"), wrap) &&
          before(inTopLine(list, ".condition-line"), wrap),
        "after the switch and its line",
      );
    }
    const remove = [...topLine(bracket).querySelectorAll("button")].at(-1);
    assert.equal(remove.textContent, "Usuń nawias");
    assert.ok(
      remove.classList.contains("destructive") &&
        remove.classList.contains("small"),
      "the destructive small button",
    );
    assert.equal(
      [...conditionField(page.root).querySelectorAll("button")].filter(
        (button) => button.textContent === "W nawias",
      ).length,
      2,
      "one „W nawias” for each list of two parts and none beside „+ warunek” and „+ nawias” or in a menu",
    );
  });
  await withPage(async (page) => {
    await mountWindow(page, programWith(ALWAYS, EXPLORE, all(any(COLD))), {
      groupId: 1,
      ruleId: null,
    });
    assert.equal(
      topLineOf(topList(page.root)),
      null,
      "the whole condition of one part has no top line",
    );
    const [bracket] = bracketsOf(page.root);
    assert.deepEqual(controlNames(bracket), ["Usuń nawias"]);
    assert.equal(
      topLine(bracket).querySelector(".joined-switch, .condition-line"),
      null,
      "a bracket of one part has no switch and no line",
    );
  });
});

/** Lists `depth` deep, each of a row and the next list, the innermost of two rows, the connectives alternating. */
function staircase(depth, level = 1) {
  const connective = level % 2 === 1 ? "all" : "any";
  return level === depth
    ? { connective, parts: [COLD, HUNGRY] }
    : { connective, parts: [FIRE_LOW, staircase(depth, level + 1)] };
}

// Breaks: the depth written outside the top line, or before it; a list of the fourth level or above
// writing one, or a deeper list none; the depth of a list counted from the second and not from the
// whole condition as the first.
test("from the fifth list, the whole condition counting as the first, „poziom {n}” stands at the top of its frame, in its top line before its switch", async () => {
  // decision: D-288 "From the fifth list on, the whole condition counting as the first, the indent grows no more: such a list stands at the indent of the list it is in, with „poziom {n}” at its top."
  await withPage(async (page) => {
    await mountWindow(page, programWith(staircase(6), EXPLORE), {
      groupId: 1,
      ruleId: 1,
    });
    const lists = [topList(page.root), ...bracketsOf(page.root)];
    assert.equal(lists.length, 6, "precondition: lists 1 to 6");
    assert.deepEqual(
      lists.map((list) => ownIn(list, ".condition-depth").length),
      [0, 0, 0, 0, 1, 1],
      "a depth for each list from the fifth and for no other",
    );
    for (const [at, list] of [...lists.entries()].filter(([at]) => at >= 4)) {
      const depth = inTopLine(list, ".condition-depth");
      assert.equal(depth.textContent.trim(), `poziom ${at + 1}`);
      assert.ok(
        before(depth, inTopLine(list, ".joined-switch")),
        "before its switch",
      );
    }
  });
});

// --- the marks ----------------------------------------------------------------------------------

/**
 * The mark beside each row of the field in the order of the rows: its sign and its name for a reader
 * of the screen, or null for a row with none. A mark stands in the item of its row and nowhere else.
 */
function marksOf(root) {
  return rowsOf(root).map((row) => {
    const item = row.closest(".condition-item");
    const marks = [...item.querySelectorAll("[aria-label$='teraz']")];
    assert.ok(marks.length <= 1, "one mark beside a condition at most");
    return marks.length === 0
      ? null
      : [marks[0].textContent, marks[0].getAttribute("aria-label")];
  });
}
const HOLDS = ["✓", "spełniony teraz"];
const FAILS = ["✗", "niespełniony teraz"];

// Breaks: no mark in the editing of a rule of the copy; a mark worked out by the view and not given by
// the function that picks the rule (a condition after one that decided its list left bare or marked by
// the first part's answer); a mark beside a list, not a condition; a sign with no name for a reader.
test("in a manual map run each condition of a rule of the copy has ✓ named „spełniony teraz” or ✗ named „niespełniony teraz”, a condition in a bracket and one after a part that decided its list too", async () => {
  // decision: D-300 "In the editing of a rule or rule group of the copy, during a manual map run and on its screen after its end, until „Restart” or „Zakończ”, as the bars of D-308 stand, ✓ in `positive` stands beside each condition of the closed list that holds now and ✗ in `text-label` beside each that does not, as the function of the simulation that picks the rule gives it; beside a saved program, on Programy and in an earning loop no such mark stands."
  await withPage(async (page) => {
    const state = sentWith(
      programWith(all(ALWAYS, any(NEVER, ALWAYS)), GATHER_STICK),
    );
    await mountWindow(
      page,
      state.run.copy.program,
      { groupId: 1, ruleId: 1 },
      {
        state,
        copy: true,
      },
    );
    assert.deepEqual(
      rowsOf(page.root).map((row) => row.textContent),
      ["Zawsze", "Tu leży mniej niż 0 szt. · Patyk", "Zawsze"],
      "precondition: the rows of the condition",
    );
    assert.deepEqual(marksOf(page.root), [HOLDS, FAILS, HOLDS]);
  });
  await withPage(async (page) => {
    // The first part of „any” that holds decides it, the first of „all” that fails decides it, and
    // the marks stand beside the parts after them all the same.
    const state = sentWith(
      programWith(any(all(NEVER, ALWAYS), ALWAYS, NEVER), GATHER_STICK),
    );
    await mountWindow(
      page,
      state.run.copy.program,
      { groupId: 1, ruleId: 1 },
      {
        state,
        copy: true,
      },
    );
    assert.deepEqual(
      marksOf(page.root),
      [FAILS, HOLDS, HOLDS, FAILS],
      "„Tu leży…” ✗ and „Zawsze” ✓ in the bracket, the part that decides the list ✓, and „Tu leży…” after it ✗",
    );
  });
  await withPage(async (page) => {
    const state = sentWith(programWith(NEVER, GATHER_STICK));
    await mountWindow(
      page,
      state.run.copy.program,
      { groupId: 1, ruleId: 1 },
      {
        state,
        copy: true,
      },
    );
    assert.deepEqual(marksOf(page.root), [FAILS], "a condition of one row too");
  });
});

// Breaks: the mark missing from the editing of a group, or taken from a rule's marks; the marks gone
// where the run has ended while its screen stands, before „Restart” or „Zakończ”.
test("the editing of a group of the copy marks the group's conditions, and the marks stand on the screen of a map run after its end", async () => {
  // decision: D-300 "In the editing of a rule or rule group of the copy, during a manual map run and on its screen after its end, until „Restart” or „Zakończ”, as the bars of D-308 stand, ✓ in `positive` stands beside each condition of the closed list that holds now and ✗ in `text-label` beside each that does not, as the function of the simulation that picks the rule gives it; beside a saved program, on Programy and in an earning loop no such mark stands."
  const program = programWith(
    all(NEVER, NEVER),
    GATHER_STICK,
    any(ALWAYS, NEVER),
  );
  await withPage(async (page) => {
    const state = sentWith(program);
    await mountWindow(
      page,
      state.run.copy.program,
      { groupId: 1, ruleId: null },
      {
        state,
        copy: true,
      },
    );
    assert.deepEqual(
      marksOf(page.root),
      [HOLDS, FAILS],
      "the group's own conditions, not those of its rules",
    );
  });
  await withPage(async (page) => {
    const running = sentWith(program);
    const ended = advanceMinutes(running, 3000).state;
    assert.notEqual(
      ended.run.death,
      null,
      "precondition: the map run has ended, by the death of its character",
    );
    await mountWindow(
      page,
      ended.run.copy.program,
      { groupId: 1, ruleId: null },
      { state: ended, copy: true },
    );
    assert.deepEqual(
      marksOf(page.root),
      [HOLDS, FAILS],
      "the marks the running map run gave stand after its end",
    );
  });
});

// Breaks: a mark on Programy or at a saved program, where no run is picking the program, or a place
// kept empty for one; a mark beside a saved program while a map run stands.
test("on Programy and at a saved program no mark stands beside a condition, and no place is kept for one", async () => {
  // decision: D-300 "In the editing of a rule or rule group of the copy, during a manual map run and on its screen after its end, until „Restart” or „Zakończ”, as the bars of D-308 stand, ✓ in `positive` stands beside each condition of the closed list that holds now and ✗ in `text-label` beside each that does not, as the function of the simulation that picks the rule gives it; beside a saved program, on Programy and in an earning loop no such mark stands."
  const program = programWith(all(ALWAYS, any(NEVER, ALWAYS)), GATHER_STICK);
  const noMarkBeside = (root) => {
    assert.deepEqual(marksOf(root), [null, null, null]);
    for (const row of rowsOf(root)) {
      const item = row.closest(".condition-item");
      assert.equal(
        item.querySelector("[class*='mark']"),
        null,
        "no element kept for a mark",
      );
      assert.ok(
        ![...item.querySelectorAll("*")].some((each) =>
          /^[✓✗]$/.test(each.textContent),
        ),
        "no sign of a mark",
      );
    }
  };
  await withPage(async (page) => {
    await mountWindow(page, program, { groupId: 1, ruleId: 1 });
    noMarkBeside(page.root);
  });
  await withPage(async (page) => {
    const state = sentWith(program);
    await mountWindow(page, program, { groupId: 1, ruleId: 1 }, { state });
    noMarkBeside(page.root);
  });
});
