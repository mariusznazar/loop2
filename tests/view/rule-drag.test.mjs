// The drag of the whole row of a rule and of the whole header of a rule group on the pointer events of the
// browser (D-288, D-297), on jsdom through tests/view/page-document.mjs (D-264). jsdom lays nothing out and
// moves no pointer, so a case gives the elements of the list the boxes a browser would give them (`layOut`)
// and sends the events a mouse, a finger or a pen sends, in the order the browser sends them: a press, its
// moves, its release and, where the browser sends one, the click that follows the release. Moves and
// releases are sent at the element that was pressed, which bubbles to every place a handler of the drag
// can stand on; where they happen on the screen is the `clientX` and `clientY` of the event. The hold of a
// finger runs on Node's mocked timers, whose clock a case ticks. What the page shows of a drag — the row
// lifted over the list, the dimmed place, the scroll at the edges of the window, the line drawn in its
// colour — and the real touch are the browser check's (D-88).
//
// Where the boxes stand (`layOut`), all in px of the window: the list starts at 100; a header is 40 high, a
// row 50, the line of an empty group 30, the actions of an unfolded group („+ reguła”) 40, a folded group
// is its header alone. So in `twoGroups` the header of group 1 is 100–140, rule 1 140–190, rule 2 190–240,
// the actions 240–280, the header of group 2 280–320, rule 3 320–370 and its actions 370–410. A rule lands
// at the place of the list whose edge lies nearest in height to the pointer, a place standing at the top
// edge of a row of another rule, at the lower edge of the last row of a group, or at the lower edge of
// the header of a group that holds no row, a folded group included; a group lands at the top edge of a
// group other than itself or at the lower edge of the last of them. The places a case reads are written out
// beside it.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";
import { RuleListView } from "../../dist/browser/view/rule-list.js";

const rule = (id, condition, action) => ({ id, condition, action });
const EXPLORE = { kind: "explore" };
const ALWAYS = { kind: "always" };
const group = (id, name, rules) => ({ id, name, condition: ALWAYS, rules });
const program = (...groups) => ({
  groups,
  tripPlan: { take: [], bring: [] },
  nextGroupId: 10,
  nextRuleId: 10,
});

/** Two groups: „Pierwsza” with rules 1 and 2 and „Druga” with rule 3. */
const twoGroups = () =>
  program(
    group(1, "Pierwsza", [rule(1, ALWAYS, EXPLORE), rule(2, ALWAYS, EXPLORE)]),
    group(2, "Druga", [rule(3, ALWAYS, EXPLORE)]),
  );

/** `twoGroups` and „Trzecia”, which holds no rule. */
const threeGroups = () => {
  const three = twoGroups();
  three.groups.push(group(3, "Trzecia", []));
  return three;
};

/** „Pusta”, which holds no rule, then „Druga” with rules 1 and 2. */
const emptyFirst = () =>
  program(
    group(1, "Pusta", []),
    group(2, "Druga", [rule(1, ALWAYS, EXPLORE), rule(2, ALWAYS, EXPLORE)]),
  );

/** Draws the list as the program panel draws it, with what it hands the page kept in `calls`. */
async function mount({ root }, shown, extra = {}) {
  const calls = [];
  const handlers = {
    onCommit: (next, move) => calls.push(["commit", next, move]),
    onOpen: (target) => calls.push(["open", target]),
    onFoldedChange: (folded) => calls.push(["folded", folded]),
  };
  const props = {
    state: newKnowingGame(),
    program: shown,
    counts: null,
    folded: [],
    open: null,
    ...extra,
  };
  const element = root.ownerDocument.createElement("div");
  const list = createRoot(element);
  const update = (next) =>
    flushSync(() =>
      list.render(createElement(RuleListView, { ...next, ...handlers })),
    );
  await inAct(() => {
    update(props);
    root.append(element);
  });
  layOut(element);
  return { element, calls, props, update };
}

const LIST_TOP = 100;
const HEADER = 40;
const ROW = 50;
const EMPTY = 30;
const ACTIONS = 40;

/** Gives an element the box of a browser's layout, which jsdom does not lay out. */
function box(element, top, height) {
  Object.defineProperty(element, "getBoundingClientRect", {
    value: () => ({
      top,
      bottom: top + height,
      height,
      left: 0,
      right: 400,
      width: 400,
      x: 0,
      y: top,
    }),
  });
}

/** Lays the groups, their headers, rows and actions one under the other from `LIST_TOP`, with no gap. */
function layOut(element) {
  let top = LIST_TOP;
  for (const section of element.querySelectorAll("[data-group]")) {
    const start = top;
    for (const part of section.querySelectorAll(
      ".rule-list-header, .rule-list-empty, [data-rule], .rule-list-actions",
    )) {
      const height = part.matches(".rule-list-header")
        ? HEADER
        : part.matches(".rule-list-empty")
          ? EMPTY
          : part.matches(".rule-list-actions")
            ? ACTIONS
            : ROW;
      box(part, top, height);
      top += height;
    }
    box(section, start, top - start);
  }
}

const rowOf = (root, id) => root.querySelector(`[data-rule="${id}"]`);
const sectionOf = (root, id) => root.querySelector(`[data-group="${id}"]`);
const headerOf = (root, id) =>
  sectionOf(root, id).querySelector(".rule-list-header");
const collapserOf = (root, id) =>
  headerOf(root, id).querySelector(".button.collapser");
const lines = (root) => [...root.querySelectorAll(".drop-line")];
const idsOf = (shown) =>
  shown.groups.map((each) => each.rules.map((one) => one.id));
const groupsOf = (shown) => shown.groups.map((each) => each.id);
const commits = (calls) => calls.filter((call) => call[0] === "commit");
const opens = (calls) => calls.filter((call) => call[0] === "open");

// The centre of each row and header of the layout above, where a press lands.
const ROW_1 = 165;
const ROW_2 = 215;
const ROW_3 = 345;
const HEAD_1 = 120;
const HEAD_2 = 300;
const HEAD_3 = 430;
const X = 40;

const MOUSE = "mouse";
const TOUCH = "touch";
const PEN = "pen";

/** One pointer event of `kind` at (`x`, `y`) sent at `target`, inside act. */
function pointer(target, type, kind, y, x = X) {
  const { PointerEvent } = target.ownerDocument.defaultView;
  const down = type === "pointerdown";
  const up = type === "pointerup";
  return inAct(() =>
    target.dispatchEvent(
      new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        pointerId: 1,
        isPrimary: true,
        pointerType: kind,
        clientX: x,
        clientY: y,
        button: down || up ? 0 : -1,
        buttons: up || type === "pointercancel" ? 0 : 1,
      }),
    ),
  );
}

const down = (target, kind, y, x) => pointer(target, "pointerdown", kind, y, x);
const move = (target, kind, y, x) => pointer(target, "pointermove", kind, y, x);

/** The release of the pointer and, where `click`, the click the browser sends after it. */
async function letGo(target, kind, y, { click = true, x } = {}) {
  await pointer(target, "pointerup", kind, y, x);
  if (click) await press(target);
}

/** A press with a mouse (or a pen) at `from`, moved to `to` in two moves and held there. */
async function holdWith(target, kind, from, to, x) {
  await down(target, kind, from, x);
  await move(target, kind, from + 8, x);
  await move(target, kind, to, x);
}

const HOLD_MS = 400;

/** Runs `body` with the timer of the hold on Node's mocked clock, which a case ticks. */
async function onClock(body) {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    await body();
  } finally {
    mock.timers.reset();
  }
}
const tick = (ms) => inAct(() => mock.timers.tick(ms));

/** A press with a finger at `from`, held for 0.4 s, then moved to `to` and held there. */
async function holdFinger(target, from, to, x) {
  await down(target, TOUCH, from, x);
  await tick(HOLD_MS);
  await move(target, TOUCH, to, x);
}

/** The key `name` pressed on `target`, which bubbles to the document and the window. */
function key(target, name) {
  const { Event } = target.ownerDocument.defaultView;
  const event = new Event("keydown", {
    bubbles: true,
    cancelable: true,
  });
  Object.defineProperty(event, "key", { value: name });
  return inAct(() => target.dispatchEvent(event));
}

// --- what starts a drag ----------------------------------------------------------------------------

// Breaks: a drag that only the handle starts, so that a press on the text of a row or on its number
// moves nothing; a header that does not take the press on its text, its number or its count.
for (const [name, from, part, to, landed] of [
  ["the row itself", ROW_1, (r) => rowOf(r, 1), 5000, [[2], [3, 1]]],
  [
    "the number of a row",
    ROW_1,
    (r) => rowOf(r, 1).querySelector(".rule-number"),
    5000,
    [[2], [3, 1]],
  ],
  [
    "the condition of a row",
    ROW_1,
    (r) => rowOf(r, 1).querySelector(".rule-condition"),
    5000,
    [[2], [3, 1]],
  ],
  [
    "the action of a row",
    ROW_1,
    (r) => rowOf(r, 1).querySelector(".rule-action"),
    5000,
    [[2], [3, 1]],
  ],
  [
    "the time of a row",
    ROW_1,
    (r) => rowOf(r, 1).querySelector(".rule-time"),
    5000,
    [[2], [3, 1]],
  ],
]) {
  test(`a press on ${name} that moves more than 5 px drags the whole rule, and nothing opens`, async () => {
    // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group"
    // decision: D-297 "No arrow and no key moves a program rule or a rule group: a rule moves within its group and across its edge only by a drag of its whole row, and a group by a drag of its whole header (D-288)."
    await withPage(async (page) => {
      const { element, calls } = await mount(page, twoGroups());
      const target = part(element);
      await holdWith(target, MOUSE, from, to);
      await letGo(target, MOUSE, to);
      assert.deepEqual(
        commits(calls).map((call) => idsOf(call[1])),
        [landed],
      );
      assert.deepEqual(opens(calls), []);
    });
  });
}

for (const [name, part, landed] of [
  ["the header itself", (r) => headerOf(r, 1), [2, 1]],
  [
    "the number of a header",
    (r) => headerOf(r, 1).querySelector(".rule-list-number"),
    [2, 1],
  ],
  [
    "the name of a header",
    (r) => headerOf(r, 1).querySelector(".rule-list-name"),
    [2, 1],
  ],
  [
    "the condition of a header",
    (r) => headerOf(r, 1).querySelector(".rule-list-condition"),
    [2, 1],
  ],
  [
    "the number of rules of a header",
    (r) => headerOf(r, 1).querySelector(".rule-list-size"),
    [2, 1],
  ],
]) {
  test(`a press on ${name} that moves more than 5 px drags the whole group, and nothing opens`, async () => {
    // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group"
    // decision: D-297 "No arrow and no key moves a program rule or a rule group: a rule moves within its group and across its edge only by a drag of its whole row, and a group by a drag of its whole header (D-288)."
    await withPage(async (page) => {
      const { element, calls } = await mount(page, twoGroups());
      const target = part(element);
      await holdWith(target, MOUSE, HEAD_1, 5000);
      await letGo(target, MOUSE, 5000);
      assert.deepEqual(
        commits(calls).map((call) => groupsOf(call[1])),
        [landed],
      );
      assert.deepEqual(opens(calls), []);
    });
  });
}

// Breaks: a drag that starts at the first pixel, so a click that slips takes the row away, or one that
// waits for far more than a few pixels; a press with no movement that opens nothing or opens twice; the
// click after a drag that opens the editing.
for (const [moved, dragged] of [
  [0, false],
  [3, false],
  [5, false],
  [6, true],
]) {
  test(`with a mouse a press that moves ${moved} px ${dragged ? "starts the drag and opens nothing" : "opens the editing of the rule once and moves nothing"}`, async () => {
    // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group, a line „tu wyląduje” showing where they land: with a mouse a press that moves a few pixels starts the drag and a press with no movement opens the editing"
    // decision: D-306 "A click with no movement anywhere on a program rule's row, on its text and on its empty strip alike, opens the editing of the rule (D-288) with no pick open and moves no rule."
    await withPage(async (page) => {
      const { element, calls } = await mount(page, twoGroups());
      const row = rowOf(element, 1);
      await down(row, MOUSE, ROW_1);
      if (moved > 0) await move(row, MOUSE, ROW_1 + moved);
      await letGo(row, MOUSE, ROW_1 + moved);
      assert.deepEqual(
        opens(calls),
        dragged ? [] : [["open", { groupId: 1, ruleId: 1 }]],
      );
      assert.deepEqual(commits(calls), [], "a rule left near its own place");
      assert.equal(lines(element).length, 0, "no line stays after a release");
    });
  });
}

test("a press with no movement on the header of a group opens its editing once, and a plain click or a key opens it too", async () => {
  // decision: D-296 "A click with no movement on the header of a rule group opens the editing of the group (D-288) with the group's name and condition, and „Usuń z regułami”, which deletes the group with its rules, stands at the bottom of that editing in every layout."
  await withPage(async (page) => {
    const { element, calls } = await mount(page, twoGroups());
    const header = headerOf(element, 2);
    await down(header, MOUSE, HEAD_2);
    await letGo(header, MOUSE, HEAD_2);
    assert.deepEqual(opens(calls), [["open", { groupId: 2, ruleId: null }]]);
    await press(header.querySelector(".rule-list-name"));
    await press(rowOf(element, 3));
    assert.deepEqual(opens(calls).slice(1), [
      ["open", { groupId: 2, ruleId: null }],
      ["open", { groupId: 2, ruleId: 3 }],
    ]);
    assert.deepEqual(commits(calls), []);
  });
});

// Breaks: a header that takes the press of its collapser as the start of a drag or of an opening, so
// that the fold and the group's editing fight over one tap.
test("a press with no movement on the collapser of a header folds the group, opens nothing and drags nothing", async () => {
  // decision: D-500 "The whole row of a collapser takes `highlight` under the pointer and folds or unfolds as the collapser does on a click or a touch, while the keyboard stops at the collapser alone, which says by `aria-expanded` whether what it folds stands open; in the header of a rule group only the collapser folds and unfolds the group, and a click elsewhere on the header opens the group (D-296)"
  await withPage(async (page) => {
    const { element, calls } = await mount(page, twoGroups());
    const collapser = collapserOf(element, 2);
    await down(collapser, MOUSE, HEAD_2);
    await letGo(collapser, MOUSE, HEAD_2);
    assert.deepEqual(calls, [["folded", [2]]]);
  });
});

// Breaks: rows and headers left draggable by the browser's own drag, or a handle that stays beside the
// number as the one way to move a rule.
test("no row and no header is draggable by the browser's own drag, and none holds a handle", async () => {
  // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group"
  await withPage(async (page) => {
    const { element } = await mount(page, twoGroups());
    for (const line of element.querySelectorAll(
      ".rule-list-header, [data-rule]",
    ))
      assert.equal(line.draggable, false, line.className);
    assert.equal(element.querySelector("[draggable=true]"), null);
    assert.equal(element.querySelector(".drag-handle"), null);
  });
});

// --- the touch: a hold of 0.4 s ------------------------------------------------------------------

// Breaks: a hold that starts the drag early or late; a drag that a hold started which drops the rule
// nowhere or opens the editing after it.
test("with a finger a hold of 0.4 s starts the drag of the rule, which the finger then moves and lets go", async () => {
  // decision: D-396 "In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch."
  // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group, a line „tu wyląduje” showing where they land: with a mouse a press that moves a few pixels starts the drag and a press with no movement opens the editing, and on a touch screen a hold of the finger of 0.4 s starts it while a plain swipe scrolls."
  await withPage((page) =>
    onClock(async () => {
      const { element, calls } = await mount(page, twoGroups());
      const row = rowOf(element, 1);
      await down(row, TOUCH, ROW_1);
      await tick(HOLD_MS - 100);
      assert.equal(lines(element).length, 0, "not yet held");
      await tick(100);
      await move(row, TOUCH, 325);
      assert.equal(lines(element).length, 1, "the line stands");
      assert.equal(lines(element)[0].textContent, "tu wyląduje");
      await letGo(row, TOUCH, 325);
      assert.deepEqual(
        commits(calls).map((call) => idsOf(call[1])),
        [[[2], [1, 3]]],
      );
      assert.deepEqual(opens(calls), []);
      assert.equal(lines(element).length, 0);
    }),
  );
});

test("with a finger a hold of 0.4 s starts the drag of a group by its header", async () => {
  // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group, a line „tu wyląduje” showing where they land: with a mouse a press that moves a few pixels starts the drag and a press with no movement opens the editing, and on a touch screen a hold of the finger of 0.4 s starts it while a plain swipe scrolls."
  await withPage((page) =>
    onClock(async () => {
      const { element, calls } = await mount(page, threeGroups());
      const header = headerOf(element, 3);
      await holdFinger(header, HEAD_3, 102);
      assert.equal(lines(element).length, 1);
      await letGo(header, TOUCH, 102);
      assert.deepEqual(
        commits(calls).map((call) => groupsOf(call[1])),
        [[3, 1, 2]],
      );
      assert.deepEqual(opens(calls), []);
    }),
  );
});

// Breaks: a tap that waits for the hold and so opens nothing; a timer left running after the release,
// which starts a drag with no finger on the screen.
test("a tap with a finger that ends before 0.4 s opens the editing and starts no drag, also once the time has passed", async () => {
  // decision: D-306 "A click with no movement anywhere on a program rule's row, on its text and on its empty strip alike, opens the editing of the rule (D-288) with no pick open and moves no rule."
  await withPage((page) =>
    onClock(async () => {
      const { element, calls } = await mount(page, twoGroups());
      const row = rowOf(element, 1);
      await down(row, TOUCH, ROW_1);
      await tick(HOLD_MS - 1);
      await letGo(row, TOUCH, ROW_1);
      await tick(1000);
      assert.deepEqual(opens(calls), [["open", { groupId: 1, ruleId: 1 }]]);
      assert.equal(lines(element).length, 0, "no drag after the release");
      await move(row, TOUCH, 325);
      assert.equal(lines(element).length, 0, "no finger on the screen");
      assert.deepEqual(commits(calls), []);
    }),
  );
});

// Breaks: a hold that moves the rule where the finger rests, or one that opens the editing when the
// finger lifts.
test("a hold after which the finger did not move moves nothing and opens nothing", async () => {
  // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group, a line „tu wyląduje” showing where they land: with a mouse a press that moves a few pixels starts the drag and a press with no movement opens the editing, and on a touch screen a hold of the finger of 0.4 s starts it while a plain swipe scrolls."
  await withPage((page) =>
    onClock(async () => {
      const { element, calls } = await mount(page, twoGroups());
      const row = rowOf(element, 2);
      await down(row, TOUCH, ROW_2);
      await tick(HOLD_MS + 600);
      await letGo(row, TOUCH, ROW_2);
      assert.deepEqual(calls, []);
      assert.equal(lines(element).length, 0);
    }),
  );
});

// Breaks: a move of a finger that does not end the hold, so a swipe that scrolls the list also drags the
// rule; a move that ends it at a distance other than more than 8 px.
for (const [moved, dragged] of [
  [9, false],
  [8, true],
]) {
  test(`a finger that moves ${moved} px before 0.4 s ${dragged ? "keeps the hold, and the rule is dragged" : "ends the hold, the list scrolls and the rule is not dragged"}`, async () => {
    // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group, a line „tu wyląduje” showing where they land: with a mouse a press that moves a few pixels starts the drag and a press with no movement opens the editing, and on a touch screen a hold of the finger of 0.4 s starts it while a plain swipe scrolls."
    await withPage((page) =>
      onClock(async () => {
        const { element, calls } = await mount(page, twoGroups());
        const row = rowOf(element, 1);
        await down(row, TOUCH, ROW_1);
        await tick(100);
        await move(row, TOUCH, ROW_1 + moved);
        await tick(HOLD_MS);
        await move(row, TOUCH, 325);
        assert.equal(lines(element).length, dragged ? 1 : 0);
        await letGo(row, TOUCH, 325, { click: false });
        assert.deepEqual(
          commits(calls).map((call) => idsOf(call[1])),
          dragged ? [[[2], [1, 3]]] : [],
        );
        assert.deepEqual(opens(calls), []);
      }),
    );
  });
}

test("a swipe of a finger moves nothing, opens nothing and leaves no line", async () => {
  // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group, a line „tu wyląduje” showing where they land: with a mouse a press that moves a few pixels starts the drag and a press with no movement opens the editing, and on a touch screen a hold of the finger of 0.4 s starts it while a plain swipe scrolls."
  await withPage((page) =>
    onClock(async () => {
      const { element, calls } = await mount(page, twoGroups());
      const row = rowOf(element, 1);
      await down(row, TOUCH, ROW_1);
      for (const y of [150, 130, 110, 90]) await move(row, TOUCH, y);
      await tick(HOLD_MS * 2);
      await letGo(row, TOUCH, 90, { click: false });
      assert.deepEqual(calls, []);
      assert.equal(lines(element).length, 0);
    }),
  );
});

// Breaks: a pointer cancelled by the browser (it took the finger for a scroll) that still drags after
// the hold's time.
test("a hold the browser cancels starts no drag", async () => {
  // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group, a line „tu wyląduje” showing where they land: with a mouse a press that moves a few pixels starts the drag and a press with no movement opens the editing, and on a touch screen a hold of the finger of 0.4 s starts it while a plain swipe scrolls."
  await withPage((page) =>
    onClock(async () => {
      const { element, calls } = await mount(page, twoGroups());
      const row = rowOf(element, 1);
      await down(row, TOUCH, ROW_1);
      await tick(200);
      await pointer(row, "pointercancel", TOUCH, ROW_1);
      await tick(HOLD_MS * 2);
      await move(row, TOUCH, 325);
      assert.equal(lines(element).length, 0);
      assert.deepEqual(calls, []);
    }),
  );
});

// --- the pen acts as a mouse ----------------------------------------------------------------------

test("a pen drags as a mouse does: a press that moves more than 5 px, with no hold, and a hold that moves nothing starts nothing", async () => {
  // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group, a line „tu wyląduje” showing where they land: with a mouse a press that moves a few pixels starts the drag and a press with no movement opens the editing"
  await withPage((page) =>
    onClock(async () => {
      const { element, calls } = await mount(page, twoGroups());
      const row = rowOf(element, 1);
      await holdWith(row, PEN, ROW_1, 325);
      assert.equal(lines(element).length, 1);
      await letGo(row, PEN, 325);
      assert.deepEqual(
        commits(calls).map((call) => idsOf(call[1])),
        [[[2], [1, 3]]],
      );
      assert.deepEqual(opens(calls), []);

      const other = rowOf(element, 2);
      await down(other, PEN, ROW_2);
      await tick(HOLD_MS * 2);
      await move(other, PEN, ROW_2 + 3);
      assert.equal(
        lines(element).length,
        0,
        "a hold starts nothing with a pen",
      );
      await letGo(other, PEN, ROW_2 + 3);
      assert.deepEqual(opens(calls), [["open", { groupId: 1, ruleId: 2 }]]);
    }),
  );
});

// --- where a rule lands ---------------------------------------------------------------------------

// Breaks: a rule that lands at the row under the pointer instead of the place nearest in height; a place
// that is not tried at the edge of a group or at the edge of the list.
for (const [name, dragged, to, landed] of [
  ["the end of its group", 1, 235, [[2, 1], [3]]],
  ["before the first rule of the next group", 1, 325, [[2], [1, 3]]],
  ["the end of the last group", 1, 365, [[2], [3, 1]]],
  [
    "the start of the next group, from the last rule of its own",
    2,
    322,
    [[1], [2, 3]],
  ],
  [
    "the end of the next group, from the last rule of its own",
    2,
    372,
    [[1], [3, 2]],
  ],
  [
    "the start of the first group, from the only rule of the second",
    3,
    142,
    [[3, 1, 2], []],
  ],
  ["before the second rule of its group", 3, 195, [[1, 3, 2], []]],
]) {
  test(`a rule let go at the height ${to} lands at ${name}, the line „tu wyląduje” standing once while it is held`, async () => {
    // decision: D-297 "A rule dragged across the edge of its group lands where the line „tu wyląduje” stands, and a rule group left empty, at the edge of the program too, takes the rule dropped on it."
    await withPage(async (page) => {
      const { element, calls } = await mount(page, twoGroups());
      const row = rowOf(element, dragged);
      const from = dragged === 1 ? ROW_1 : dragged === 2 ? ROW_2 : ROW_3;
      await holdWith(row, MOUSE, from, to);
      assert.equal(lines(element).length, 1);
      assert.equal(lines(element)[0].textContent, "tu wyląduje");
      await letGo(row, MOUSE, to);
      assert.equal(lines(element).length, 0);
      assert.deepEqual(
        commits(calls).map((call) => idsOf(call[1])),
        [landed],
      );
      assert.deepEqual(commits(calls)[0][2], {
        kind: "rule",
        ruleId: dragged,
      });
    });
  });
}

// Breaks: a line that stops at the edge of the list, so that a pointer far above, below or beside the
// list drops the rule nowhere.
for (const [name, dragged, x, to, landed] of [
  ["far below the list", 1, X, 5000, [[2], [3, 1]]],
  ["far below the list and far to its right", 1, 3000, 5000, [[2], [3, 1]]],
  ["far below the list and far to its left", 1, -2000, 5000, [[2], [3, 1]]],
  ["far above the list", 3, X, -300, [[3, 1, 2], []]],
  ["far above the list and far to its right", 3, 3000, -300, [[3, 1, 2], []]],
]) {
  test(`a rule let go ${name} lands at the place nearest to it, where the line stood`, async () => {
    // decision: D-297 "A rule dragged across the edge of its group lands where the line „tu wyląduje” stands, and a rule group left empty, at the edge of the program too, takes the rule dropped on it."
    await withPage(async (page) => {
      const { element, calls } = await mount(page, twoGroups());
      const row = rowOf(element, dragged);
      await holdWith(row, MOUSE, dragged === 1 ? ROW_1 : ROW_3, to, x);
      assert.equal(lines(element).length, 1, "the line stands at the edge");
      await letGo(row, MOUSE, to, { x });
      assert.deepEqual(
        commits(calls).map((call) => idsOf(call[1])),
        [landed],
      );
    });
  });
}

test("the line stays one while the pointer goes from place to place, and a rule let go at its own place changes nothing", async () => {
  // decision: D-297 "A rule dragged across the edge of its group lands where the line „tu wyląduje” stands, and a rule group left empty, at the edge of the program too, takes the rule dropped on it."
  await withPage(async (page) => {
    const { element, calls } = await mount(page, twoGroups());
    const row = rowOf(element, 1);
    await holdWith(row, MOUSE, ROW_1, 235);
    for (const y of [240, 322, 330, 365, 372, 235]) {
      await move(row, MOUSE, y);
      assert.ok(lines(element).length <= 1, `at ${y}`);
    }
    await move(row, MOUSE, 235);
    assert.equal(lines(element).length, 1);
    await move(row, MOUSE, 195);
    await letGo(row, MOUSE, 195);
    assert.deepEqual(commits(calls), [], "the place of rule 1 is where it was");
    assert.equal(lines(element).length, 0);
  });
});

test("a group left empty takes the rule dropped on it, at the end of the program and at its start", async () => {
  // decision: D-297 "A rule dragged across the edge of its group lands where the line „tu wyląduje” stands, and a rule group left empty, at the edge of the program too, takes the rule dropped on it."
  await withPage(async (page) => {
    const { element, calls } = await mount(page, threeGroups());
    const row = rowOf(element, 1);
    // The header of „Trzecia”, the last group and an empty one, ends at 450.
    await holdWith(row, MOUSE, ROW_1, 452);
    assert.equal(lines(element).length, 1);
    await letGo(row, MOUSE, 452);
    assert.equal(commits(calls).length, 1);
    assert.deepEqual(idsOf(commits(calls)[0][1]), [[2], [3], [1]]);
  });
  await withPage(async (page) => {
    const { element, calls } = await mount(page, emptyFirst());
    const row = rowOf(element, 1);
    // The header of „Pusta”, the first group and an empty one, ends at 140; rule 1 stands at 250–300.
    await holdWith(row, MOUSE, 275, 142);
    assert.equal(lines(element).length, 1);
    await letGo(row, MOUSE, 142);
    assert.equal(commits(calls).length, 1);
    assert.deepEqual(idsOf(commits(calls)[0][1]), [[1], [2]]);
    assert.deepEqual(commits(calls)[0][1].groups[0].rules, [
      rule(1, ALWAYS, EXPLORE),
    ]);
  });
});

test("a rule dropped on a folded group lands at its end and the group stays folded", async () => {
  // decision: D-295 "A folded rule group shows its name, its condition and the number of its program rules, and a program rule dropped on it lands at its end while the group stays folded"
  await withPage(async (page) => {
    const { element, calls } = await mount(page, twoGroups(), {
      folded: [2],
    });
    const row = rowOf(element, 1);
    // The folded group is its header alone, 280–320.
    await holdWith(row, MOUSE, ROW_1, 322);
    assert.equal(lines(element).length, 1);
    await letGo(row, MOUSE, 322);
    assert.equal(commits(calls).length, 1);
    assert.deepEqual(idsOf(commits(calls)[0][1]), [[2], [3, 1]]);
    assert.equal(calls.filter((call) => call[0] === "folded").length, 0);
  });
});

// --- where a group lands --------------------------------------------------------------------------

// Breaks: a group that lands among the rules of another group, or at the row under the pointer; a group
// that cannot reach the end of the program or its start.
for (const [name, dragged, from, to, landed] of [
  ["the start of the program", 3, HEAD_3, 102, [3, 1, 2]],
  ["between the first group and the second", 3, HEAD_3, 283, [1, 3, 2]],
  ["before the last group", 1, HEAD_1, 415, [2, 1, 3]],
  ["the end of the program", 1, HEAD_1, 5000, [2, 3, 1]],
  [
    "the start of the program, from the pointer over a row of the first group",
    2,
    HEAD_2,
    190,
    [2, 1, 3],
  ],
]) {
  test(`a group let go at the height ${to} lands at ${name}, the line „tu wyląduje” standing once, and keeps its rules`, async () => {
    // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group"
    await withPage(async (page) => {
      const { element, calls } = await mount(page, threeGroups());
      const header = headerOf(element, dragged);
      await holdWith(header, MOUSE, from, to);
      assert.equal(lines(element).length, 1);
      assert.equal(lines(element)[0].textContent, "tu wyląduje");
      await letGo(header, MOUSE, to);
      assert.equal(lines(element).length, 0);
      assert.equal(commits(calls).length, 1);
      const [made] = commits(calls);
      assert.deepEqual(groupsOf(made[1]), landed);
      assert.deepEqual(made[2], { kind: "group", groupId: dragged });
      const rulesBefore = Object.fromEntries(
        threeGroups().groups.map((each) => [each.id, each.rules]),
      );
      for (const each of made[1].groups)
        assert.deepEqual(each.rules, rulesBefore[each.id]);
    });
  });
}

test("a group let go at its own place, and the last group let go below the list, change nothing", async () => {
  // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group"
  await withPage(async (page) => {
    const { element, calls } = await mount(page, threeGroups());
    const first = headerOf(element, 1);
    await holdWith(first, MOUSE, HEAD_1, 285);
    await letGo(first, MOUSE, 285);
    const last = headerOf(element, 3);
    await holdWith(last, MOUSE, HEAD_3, 5000);
    await letGo(last, MOUSE, 5000);
    assert.deepEqual(calls, []);
  });
});

test("a group dropped before a folded group lands there, and the folded group stays folded", async () => {
  // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group"
  await withPage(async (page) => {
    const { element, calls } = await mount(page, threeGroups(), {
      folded: [2],
    });
    const header = headerOf(element, 3);
    // „Druga” folded is its header alone, 280–320, so „Trzecia” starts at 320.
    await holdWith(header, MOUSE, 340, 282);
    await letGo(header, MOUSE, 282);
    assert.equal(commits(calls).length, 1);
    assert.deepEqual(groupsOf(commits(calls)[0][1]), [1, 3, 2]);
    assert.equal(calls.filter((call) => call[0] === "folded").length, 0);
  });
});

// --- the end of a drag without a move ---------------------------------------------------------------

// Breaks: an Escape that leaves the line standing or the drag in hand, so the release after it moves the
// rule; a drag that stays in hand and takes the next press for its own.
for (const kind of [MOUSE, TOUCH]) {
  test(`Escape during a drag with ${kind === MOUSE ? "a mouse" : "a finger"} ends it with no move, the line goes, and the next drag works`, async () => {
    await withPage((page) =>
      onClock(async () => {
        const { element, calls } = await mount(page, twoGroups());
        const row = rowOf(element, 1);
        if (kind === MOUSE) await holdWith(row, kind, ROW_1, 325);
        else await holdFinger(row, ROW_1, 325);
        assert.equal(lines(element).length, 1, "precondition: a drag stands");
        await key(row, "Escape");
        assert.equal(lines(element).length, 0);
        await move(row, kind, 365);
        assert.equal(lines(element).length, 0, "the pointer drags no more");
        await letGo(row, kind, 365, { click: false });
        assert.deepEqual(commits(calls), []);

        const again = rowOf(element, 2);
        if (kind === MOUSE) await holdWith(again, kind, ROW_2, 325);
        else await holdFinger(again, ROW_2, 325);
        await letGo(again, kind, 325, { click: false });
        assert.deepEqual(
          commits(calls).map((call) => idsOf(call[1])),
          [[[1], [2, 3]]],
        );
      }),
    );
  });
}

test("Escape during the drag of a group ends it with no move", async () => {
  await withPage(async (page) => {
    const { element, calls } = await mount(page, threeGroups());
    const header = headerOf(element, 3);
    await holdWith(header, MOUSE, HEAD_3, 102);
    assert.equal(lines(element).length, 1);
    await key(header, "Escape");
    assert.equal(lines(element).length, 0);
    await letGo(header, MOUSE, 102, { click: false });
    assert.deepEqual(commits(calls), []);
  });
});

// Breaks: a drag that the browser cancelled (the pointer was taken for a scroll or left the window) which
// goes on and drops the rule at the next release.
test("pointercancel during a drag ends it with no move and takes the line away", async () => {
  // decision: D-288 "Rules, within a rule group and between groups, and whole groups move by a drag of the whole row of the rule or header of the group"
  await withPage(async (page) => {
    const { element, calls } = await mount(page, twoGroups());
    const row = rowOf(element, 1);
    await holdWith(row, MOUSE, ROW_1, 325);
    assert.equal(lines(element).length, 1, "precondition: a drag stands");
    await pointer(row, "pointercancel", MOUSE, 325);
    assert.equal(lines(element).length, 0);
    await letGo(row, MOUSE, 325, { click: false });
    assert.deepEqual(commits(calls), []);
  });
});

test("Escape and pointercancel with no drag in hand change nothing, and a drag over leaves nothing that moves a later press", async () => {
  await withPage(async (page) => {
    const { element, calls } = await mount(page, twoGroups());
    const row = rowOf(element, 1);
    await key(row, "Escape");
    await pointer(row, "pointercancel", MOUSE, ROW_1);
    await move(row, MOUSE, 325);
    assert.equal(lines(element).length, 0);
    assert.deepEqual(calls, []);
    await holdWith(row, MOUSE, ROW_1, 325);
    await letGo(row, MOUSE, 325);
    await move(row, MOUSE, 365);
    assert.equal(lines(element).length, 0, "a released pointer drags no more");
    assert.equal(commits(calls).length, 1);
  });
});

// --- what the page is handed ------------------------------------------------------------------------

// Breaks: a drop that hands the page no hint of what moved, or the neighbour's, so the chronicle cannot
// tell which of two swapped rules the player moved.
test("the drop of a rule hands the page the rule dragged as the hint, and the drop of a group the group", async () => {
  // decision: D-348 "The browser view describes an act of the player on the copy"
  await withPage(async (page) => {
    const { element, calls } = await mount(page, threeGroups());
    const row = rowOf(element, 2);
    await holdWith(row, MOUSE, ROW_2, 325);
    await letGo(row, MOUSE, 325);
    assert.equal(calls.length, 1);
    assert.deepEqual(idsOf(calls[0][1]), [[1], [2, 3], []]);
    assert.deepEqual(calls[0][2], { kind: "rule", ruleId: 2 });
    const header = headerOf(element, 2);
    await holdWith(header, MOUSE, HEAD_2, 102);
    await letGo(header, MOUSE, 102);
    assert.equal(calls.length, 2);
    assert.deepEqual(groupsOf(calls[1][1]), [2, 1, 3]);
    assert.deepEqual(calls[1][2], { kind: "group", groupId: 2 });
  });
});

// Breaks: a drop that leaves the focus on the page's body, so the next key of the keyboard goes
// nowhere; a rule dropped into a folded group whose row is not drawn.
test("after a drop the focus goes to the dropped rule's row, and to a folded group's header when the rule is out of sight", async () => {
  await withPage(async (page) => {
    const { element, calls, props, update } = await mount(page, twoGroups());
    const row = rowOf(element, 1);
    await holdWith(row, MOUSE, ROW_1, 325);
    await letGo(row, MOUSE, 325);
    assert.equal(calls.length, 1, "precondition: the drop was handed over");
    await inAct(() => update({ ...props, program: calls[0][1] }));
    assert.equal(page.document.activeElement, rowOf(element, 1));
  });
  await withPage(async (page) => {
    const { element, calls, props, update } = await mount(page, twoGroups(), {
      folded: [2],
    });
    const row = rowOf(element, 1);
    await holdWith(row, MOUSE, ROW_1, 322);
    await letGo(row, MOUSE, 322);
    assert.equal(calls.length, 1, "precondition: the drop was handed over");
    await inAct(() => update({ ...props, program: calls[0][1], folded: [2] }));
    assert.equal(page.document.activeElement, headerOf(element, 2));
  });
});
