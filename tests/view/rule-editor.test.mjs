// The rule list and the editing of a rule of the program editor (D-93, D-270, D-288 to D-306) on jsdom
// through tests/view/page-document.mjs (D-264). jsdom shows which elements the list and the editing
// build, what they hand the page and which element holds the focus; the real drag, the real focus ring
// and the look are the browser check's (D-88), so a drag case here sends the events a drag sends. Where
// the editing stands — in place of the list, folded and unfolded groups, the list coming back scrolled
// to its row, the hints — tests/view/rule-editing-place.test.mjs and tests/view/program-panel.test.mjs
// read; what the editing is made of, tests/view/rule-editing.test.mjs and tests/view/rule-pick-view.test.mjs.
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  newGame,
  passRealTime,
  ruleSigns,
  send,
  setPace,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  fullUnderstanding,
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";
import { createProgram } from "../../dist/browser/sim/programs.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { RuleListView } from "../../dist/browser/view/rule-list.js";
import { RulePanelView } from "../../dist/browser/view/rule-panel.js";

const rule = (id, condition, action) => ({ id, condition, action });
const EXPLORE = { kind: "explore" };
const ALWAYS = { kind: "always" };

/** Two groups: „Pierwsza” with two rules and „Druga” with one. */
function twoGroups() {
  return {
    groups: [
      {
        id: 1,
        name: "Pierwsza",
        condition: ALWAYS,
        rules: [rule(1, ALWAYS, EXPLORE), rule(2, ALWAYS, EXPLORE)],
      },
      {
        id: 2,
        name: "Druga",
        condition: ALWAYS,
        rules: [rule(3, ALWAYS, EXPLORE)],
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 3,
    nextRuleId: 4,
  };
}

/**
 * Draws `component`, the one the game draws, in a root of its own on the page of `page`, as the
 * program panel draws it: `element` is the root's element for the case to place, and `update(props)`
 * draws the component again at once with the handlers kept and `props` whole.
 */
function drawnIn(page, component, handlers, props) {
  const element = page.ownerDocument.createElement("div");
  const root = createRoot(element);
  const update = (next) =>
    flushSync(() =>
      root.render(createElement(component, { ...next, ...handlers })),
    );
  update(props);
  return { element, update };
}

async function mount({ root }, program, extra = {}) {
  const calls = [];
  const handlers = {
    onCommit: (next, move) => calls.push(["commit", next, move]),
    onOpen: (target) => calls.push(["open", target]),
    onFoldedChange: (folded) => calls.push(["folded", folded]),
  };
  const props = {
    state: newKnowingGame(),
    program,
    counts: null,
    folded: [],
    open: null,
    ...extra,
  };
  let list = null;
  await inAct(() => {
    list = drawnIn(root, RuleListView, handlers, props);
    root.append(list.element);
  });
  return { list, calls, props };
}

/** Sends a drag event of the browser's kind, with the data transfer a drag carries. */
function drag(target, type, init = {}) {
  const { Event } = target.ownerDocument.defaultView;
  const { dataTransfer, ...rest } = init;
  const event = new Event(type, { bubbles: true, cancelable: true });
  Object.defineProperty(event, "dataTransfer", {
    value: {
      effectAllowed: "none",
      dropEffect: "none",
      setData() {},
      getData: () => "",
      ...dataTransfer,
    },
  });
  for (const [name, value] of Object.entries(rest)) {
    Object.defineProperty(event, name, { value });
  }
  return inAct(() => target.dispatchEvent(event));
}

const rowOf = (root, id) => root.querySelector(`[data-rule="${id}"]`);
const buttonIn = (element, text) =>
  [...element.querySelectorAll("button")].find(
    (button) => button.textContent === text,
  );
const dropLines = (root) => [...root.querySelectorAll(".drop-line")];
const idsOf = (program) =>
  program.groups.map((group) => group.rules.map((each) => each.id));

/** Three groups: „Pierwsza” (rules 1 and 2), „Druga” (rule 3) and „Trzecia”, which holds none. */
function threeGroups() {
  const program = twoGroups();
  program.groups.push({
    id: 3,
    name: "Trzecia",
    condition: ALWAYS,
    rules: [],
  });
  program.nextGroupId = 4;
  return program;
}

const sectionOf = (root, id) => root.querySelector(`[data-group="${id}"]`);
const headerOf = (root, id) =>
  sectionOf(root, id).querySelector(".rule-list-header");
const textIn = (element, selector) =>
  element.querySelector(selector)?.textContent;
const allButtons = (root) =>
  [...root.querySelectorAll("button")].map((button) => button.textContent);
const buttonNamed = (root, text) =>
  [...root.querySelectorAll("button")].find(
    (button) => button.textContent === text,
  );
/** The collapser of the header of the group `id`, which folds and unfolds it. */
const collapserOf = (root, id) =>
  headerOf(root, id).querySelector(".button.collapser");

/** A game in a map run whose Understanding holds everything. */
function runningGame() {
  return send(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
}

/** Gives an element a box, as a browser lays it out and jsdom does not. */
function giveBox(element, top, height) {
  Object.defineProperty(element, "getBoundingClientRect", {
    value: () => ({ top, height }),
  });
}

/** Draws the list again with the program an edit handed over, as the page does. */
function showAgain(list, props, program, more = {}) {
  return inAct(() => list.update({ ...props, program, ...more }));
}

// --- the heading, the headers and the rows -------------------------------------------------------

test("the list stands under the heading „sprawdzane od góry”", async () => {
  // decision: D-93 "On Programy and on the screen of a map run the list of rules stands under the heading „sprawdzane od góry”, and during a manual map run every program rule of the copy the map run carries out shows how many times it fired in that map run, written as „Wykonano {n}×”"
  await withPage(async (page) => {
    await mount(page, twoGroups());
    assert.equal(textIn(page.root, ".rule-list-heading"), "sprawdzane od góry");
  });
});

test("a header shows its number, name, condition and number of rules, and a row its number, sentence and time", async () => {
  // decision: D-288 "A rule's row reads as a sentence"
  // decision: D-292 "In the program editor each rule group bears its number in the program, such as „2”, and each program rule the number of its group and its own number in that group, such as „2.1”"
  // decision: D-293 "Beside a program rule's action, in its row and in the rule panel, stands the time one carrying out of the action takes, such as „10 min”"
  await withPage(async (page) => {
    const program = twoGroups();
    program.groups[0].condition = {
      kind: "satietyBelow",
      value: 30,
    };
    program.groups[0].rules[1] = rule(
      2,
      { kind: "itemBelow", item: "stick", value: 8 },
      { kind: "gather", resource: "stick" },
    );
    await mount(page, program);
    const header = headerOf(page.root, 1);
    assert.equal(textIn(header, ".rule-list-number"), "1");
    assert.equal(textIn(header, ".rule-list-name"), "Pierwsza");
    assert.equal(textIn(header, ".rule-list-condition"), "Sytość poniżej 30 %");
    assert.equal(textIn(header, ".rule-list-size"), "2 reguły");
    assert.equal(textIn(headerOf(page.root, 2), ".rule-list-size"), "1 reguła");
    const row = rowOf(page.root, 2);
    assert.equal(textIn(row, ".rule-number"), "1.2");
    assert.equal(
      textIn(row, ".rule-condition"),
      "Zapas poniżej 8 szt. · Patyk",
    );
    assert.equal(textIn(row, ".rule-action"), "Zbierz — Patyk");
    assert.equal(textIn(row, ".rule-time"), "10 min");
    assert.equal(textIn(rowOf(page.root, 3), ".rule-number"), "2.1");
  });
});

test("the plural of the number of rules follows Polish: 0 and 5 reguł, 1 reguła, 2 to 4 reguły, 12 reguł, 22 reguły", async () => {
  await withPage(async (page) => {
    const program = threeGroups();
    const many = (count) =>
      Array.from({ length: count }, (_, at) => rule(100 + at, ALWAYS, EXPLORE));
    program.groups[0].rules = many(5);
    program.groups[1].rules = many(12).map((each) => ({
      ...each,
      id: each.id + 100,
    }));
    program.groups.push({
      id: 4,
      name: "Czwarta",
      condition: ALWAYS,
      rules: many(22).map((each) => ({ ...each, id: each.id + 300 })),
    });
    await mount(page, program);
    const sizes = [1, 2, 3, 4].map((id) =>
      textIn(headerOf(page.root, id), ".rule-list-size"),
    );
    assert.deepEqual(sizes, ["5 reguł", "12 reguł", "0 reguł", "22 reguły"]);
  });
});

test("the action's icon stands in a mask whose file is the action's own, and the sentence has the arrow between condition and action", async () => {
  // decision: D-43 "None is `0`, a percentage, a size in `fr`, `vw` or `vh`, a keyword such as `transparent`, `currentColor`, `inherit` or `none`, a screen-width threshold of an `@media` rule, the geometry of the terrain drawing or of the scene computed in TypeScript, the frames and positions of a sprite, the `width` and `height` attributes of an image, a layout dimension — a width or height with its minimum and maximum, or the sizes of the columns of a layout grid — or the content of an icon file in `assets/icons/`, which is drawn as a mask and takes its colour from the text beside it or, where no text stands beside it — on the plaque of the icon flying to the mage and in the drawing of the map among them — from `text-strong`"
  // decision: D-288 "A rule's row reads as a sentence"
  // decision: D-291 "Each action has one icon, which stands for it in a program rule's row, in its cell of the pick, over the mage's head, in the rows „Teraz” and „Potem” under the scene and beside the action on the screen Wiedza; an action with a target shows the icon of the action, never one of its target"
  await withPage(async (page) => {
    await mount(page, twoGroups());
    const row = rowOf(page.root, 1);
    const icon = row.querySelector(".rule-action .icon-mask");
    assert.ok(icon, "the action has its icon");
    assert.equal(
      icon.style.getPropertyValue("--icon"),
      'url("/icons/binoculars.svg")',
    );
    assert.equal(textIn(row, ".rule-arrow"), "→");
  });
});

test("the time of one execution: minutes, „tura” in combat, nothing for a move outside a map run and the map's step in one", async () => {
  // decision: D-293 "Beside a program rule's action, in its row and in the rule panel, stands the time one carrying out of the action takes, such as „10 min”, „tura” for an action of combat, for a movement during a map run the time of a step on that map, and nothing for a movement outside a map run"
  await withPage(async (page) => {
    const program = twoGroups();
    program.groups[0].rules = [
      rule(1, ALWAYS, { kind: "kick" }),
      rule(2, ALWAYS, { kind: "wander" }),
    ];
    await mount(page, program);
    assert.equal(textIn(rowOf(page.root, 1), ".rule-time"), "tura");
    assert.equal(rowOf(page.root, 2).querySelector(".rule-time"), null);
    assert.equal(textIn(rowOf(page.root, 3), ".rule-time"), "20 min");
  });
  await withPage(async (page) => {
    const program = twoGroups();
    program.groups[0].rules = [rule(1, ALWAYS, { kind: "wander" })];
    await mount(page, program, { state: runningGame() });
    // The step of the first map is 5 minutes (tests/view/program-editor.test.mjs).
    assert.equal(textIn(rowOf(page.root, 1), ".rule-time"), "5 min");
  });
});

test("counts stand where the page gives them: a rule's „Wykonano n×” and a group's sum, and none where counts are null", async () => {
  // decision: D-93 "On Programy and on the screen of a map run the list of rules stands under the heading „sprawdzane od góry”, and during a manual map run every program rule of the copy the map run carries out shows how many times it fired in that map run, written as „Wykonano {n}×”"
  // decision: D-93 "Before the game's first manual map run the rules show no counts; after a manual map run ends in death or in a completion its counts remain beside the copy's rules, and after „Zakończ” beside the rules of the program the copy belongs to"
  await withPage(async (page) => {
    await mount(page, twoGroups(), { counts: { 1: 3, 2: 0, 3: 18 } });
    assert.equal(textIn(rowOf(page.root, 1), ".rule-count"), "Wykonano 3×");
    assert.equal(textIn(rowOf(page.root, 2), ".rule-count"), "Wykonano 0×");
    assert.equal(
      textIn(headerOf(page.root, 1), ".rule-list-count"),
      "Wykonano 3×",
    );
    assert.equal(
      textIn(headerOf(page.root, 2), ".rule-list-count"),
      "Wykonano 18×",
    );
  });
  await withPage(async (page) => {
    await mount(page, twoGroups());
    assert.equal(page.root.querySelector(".rule-count"), null);
    assert.equal(page.root.querySelector(".rule-list-count"), null);
  });
});

test("the list shows no ⊘, no „N reguł nie zadziała” and no amber „0×”", async () => {
  // decision: D-305 "The program editor shows no mark „⊘”, no count „N reguł nie zadziała” and no amber „0×” at a program rule or a rule group"
  await withPage(async (page) => {
    await mount(page, twoGroups(), { counts: { 1: 0, 2: 0, 3: 0 } });
    const text = page.root.textContent;
    assert.doesNotMatch(text, /⊘/);
    assert.doesNotMatch(text, /nie zadziała/);
    assert.equal(page.root.querySelector(".warning"), null);
  });
});

test("an empty group says „Pusta grupa — przepuszcza dalej.” and a group with rules does not", async () => {
  // decision: D-301 "A rule group that holds no program rule shows „Pusta grupa — przepuszcza dalej.”"
  await withPage(async (page) => {
    await mount(page, threeGroups());
    assert.equal(
      textIn(sectionOf(page.root, 3), ".rule-list-empty"),
      "Pusta grupa — przepuszcza dalej.",
    );
    assert.equal(
      sectionOf(page.root, 1).querySelector(".rule-list-empty"),
      null,
    );
  });
});

// --- opening the editing ---------------------------------------------------------------------------

test("a click on a row asks to open that rule, on a header that group, and a click on a button in the row asks nothing", async () => {
  // decision: D-306 "A click with no movement anywhere on a program rule's row, on its text and on its empty strip alike, opens the editing of the rule (D-288) with no pick open and moves no rule."
  // decision: D-296 "A click with no movement on the header of a rule group opens the editing of the group (D-288) with the group's name and condition, and „Usuń z regułami”, which deletes the group with its rules, stands at the bottom of that editing in every layout."
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups());
    await press(rowOf(page.root, 2).querySelector(".rule-condition"));
    await press(headerOf(page.root, 2).querySelector(".rule-list-name"));
    await press(buttonIn(rowOf(page.root, 1), "↓"));
    assert.deepEqual(
      calls.filter((call) => call[0] === "open"),
      [
        ["open", { groupId: 1, ruleId: 2 }],
        ["open", { groupId: 2, ruleId: null }],
      ],
    );
  });
});

// Breaks: a click on the bare row, on a gap between its buttons or on its handle that asks nothing,
// or one that asks twice; a click on a button that asks to open.
test("a click anywhere on a row or a header outside its buttons — its bare area, a gap between buttons, its handle — asks once to open it", async () => {
  // decision: D-306 "A click with no movement anywhere on a program rule's row, on its text and on its empty strip alike, opens the editing of the rule (D-288) with no pick open and moves no rule."
  // decision: D-296 "A tap or a click anywhere on the header outside its buttons opens the group, at its centre and on its text as well."
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups());
    const row = rowOf(page.root, 2);
    const header = headerOf(page.root, 2);
    await press(row);
    await press(row.querySelector(".rule-list-controls"));
    await press(row.querySelector(".rule-list-spacer"));
    await press(row.querySelector(".rule-list-arrows .rule-list-gap"));
    await press(row.querySelector(".drag-handle"));
    await press(header);
    await press(header.querySelector(".rule-list-spacer"));
    await press(header.querySelector(".drag-handle"));
    await press(header.querySelector(".rule-list-fold .rule-list-gap"));
    await press(collapserOf(page.root, 2));
    assert.deepEqual(
      calls.filter((call) => call[0] === "open"),
      [
        ...Array(5).fill(["open", { groupId: 1, ruleId: 2 }]),
        ...Array(4).fill(["open", { groupId: 2, ruleId: null }]),
      ],
    );
  });
});

// Breaks: a part of a row outside its buttons that no element of its own covers — the text standing
// straight in the row, or no element between and around the buttons — so Chromium's touch adjustment
// gives a tap there to a near button, „Usuń” and „✕” among them; or the arrows not grouped apart from
// the other buttons. jsdom lays nothing out: where the elements stand and where a tap goes are the
// browser check's (D-88).
test("a row and a header are covered outside their buttons by elements that take a click and hold no button: the text, a gap before the arrows and between two buttons, a spacer between the groups", async () => {
  // decision: D-396 "In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch."
  // decision: D-306 "A tap or a click anywhere on a program rule's row outside its buttons opens the window of the rule, at the centre of the row, on its text and on its empty strip alike, and moves no rule."
  // decision: D-296 "A tap or a click anywhere on the header outside its buttons opens the group, at its centre and on its text as well."
  await withPage(async (page) => {
    await mount(page, twoGroups());
    const partOf = (element) =>
      element.nodeName === "BUTTON"
        ? element.textContent
        : element.classList.contains("rule-list-spacer")
          ? "spacer"
          : element.classList.contains("rule-list-gap")
            ? "gap"
            : element.className === "rule-list-arrows"
              ? [...element.children].map(partOf)
              : element.className;
    const header = headerOf(page.root, 1);
    const fold = header.firstElementChild;
    assert.equal(fold.className, "rule-list-fold");
    assert.deepEqual([...fold.children].map(partOf), ["gap", ""]);
    assert.equal(fold.children[1], collapserOf(page.root, 1));
    for (const [line, rest, before] of [
      [rowOf(page.root, 1), ["Usuń"], []],
      [header, ["✕"], ["rule-list-fold"]],
    ]) {
      const parts = [...line.children].map((child) => child.className);
      assert.deepEqual(parts, [
        ...before,
        "rule-list-body",
        "rule-list-controls",
      ]);
      const body = line.querySelector(".rule-list-body");
      assert.equal(body.querySelectorAll("button").length, 0);
      assert.ok(
        body.querySelector(".rule-condition, .rule-list-condition"),
        "the condition stands in the text",
      );
      const controls = line.querySelector(".rule-list-controls");
      assert.deepEqual([...controls.children].map(partOf), [
        "gap",
        ["↑", "gap", "↓"],
        "spacer",
        ...rest,
      ]);
      // A click listener of its own on each cover is what makes it a target of a tap apart from the
      // row, which holds the buttons too.
      const covers = [body, ...line.querySelectorAll(".rule-list-gap")];
      assert.ok(
        covers.every(
          (cover) =>
            typeof cover.onclick === "function" &&
            cover.querySelectorAll("button").length === 0,
        ),
        "each cover takes a click and holds no button",
      );
    }
  });
});

test("Enter and Space on a row or a header ask to open it, and other keys do not", async () => {
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups());
    const key = (target, name) => {
      const { Event } = target.ownerDocument.defaultView;
      const event = new Event("keydown", { bubbles: true, cancelable: true });
      Object.defineProperty(event, "key", { value: name });
      return inAct(() => target.dispatchEvent(event));
    };
    await key(rowOf(page.root, 1), "Enter");
    await key(headerOf(page.root, 1), " ");
    await key(rowOf(page.root, 1), "a");
    await key(buttonIn(rowOf(page.root, 1), "↓"), "Enter");
    assert.deepEqual(calls, [
      ["open", { groupId: 1, ruleId: 1 }],
      ["open", { groupId: 1, ruleId: null }],
    ]);
  });
});

// --- the buttons of a row and of a group ---------------------------------------------------------

test("a row has „↑”, „↓” and the destructive „Usuń”, and a header has „↑”, „↓” and the destructive „✕”", async () => {
  // decision: D-44 "The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/` — the button in its kinds (the plain button, the destructive button, the button selected in its group, the secondary action (D-275), the tab (D-276), the main button and the action of a section (D-274) and the button in `positive`), the select list, the number field, the text field and the pick cell"
  // decision: D-507 "The buttons „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj” and „Zacznij od zera” (D-402), and „Odrzuć” of the question „Zapisać, odrzucić, wrócić?” (D-173), are destructive buttons"
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line and by „↑” and „↓”, one place at a time as the arrows of a rule do, in every layout"
  // decision: D-296 "A click on the header of a rule group opens the window of the group with the group's name and condition. In the computer layout the group's „✕” stands in its header"
  await withPage(async (page) => {
    await mount(page, twoGroups());
    const row = rowOf(page.root, 1);
    assert.deepEqual(
      [...row.querySelectorAll("button")].map((button) => button.textContent),
      ["↑", "↓", "Usuń"],
    );
    assert.ok(buttonIn(row, "Usuń").classList.contains("destructive"));
    const header = headerOf(page.root, 1);
    assert.ok(buttonIn(header, "↑"), "the header holds „↑”");
    assert.ok(buttonIn(header, "↓"), "the header holds „↓”");
    assert.ok(buttonIn(header, "✕").classList.contains("destructive"));
  });
});

test("a header's „↑” is off on the first group and „↓” on the last, both on between them, folded or not", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line and by „↑” and „↓”, one place at a time as the arrows of a rule do, in every layout"
  await withPage(async (page) => {
    await mount(page, threeGroups());
    const off = (id) =>
      ["↑", "↓"].map(
        (text) => buttonIn(headerOf(page.root, id), text).disabled,
      );
    assert.deepEqual(off(1), [true, false]);
    assert.deepEqual(off(2), [false, false]);
    assert.deepEqual(off(3), [false, true]);
  });
  await withPage(async (page) => {
    await mount(page, threeGroups(), { folded: [2] });
    const off = (id) =>
      ["↑", "↓"].map(
        (text) => buttonIn(headerOf(page.root, id), text).disabled,
      );
    assert.deepEqual(off(2), [false, false]);
  });
});

test("the header's arrows carry the names of a group's move, and a single group has both off", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line and by „↑” and „↓”, one place at a time as the arrows of a rule do, in every layout"
  await withPage(async (page) => {
    await mount(page, twoGroups());
    assert.equal(
      buttonIn(headerOf(page.root, 2), "↑").getAttribute("aria-label"),
      "Grupa w górę",
    );
    assert.equal(
      buttonIn(headerOf(page.root, 2), "↓").getAttribute("aria-label"),
      "Grupa w dół",
    );
  });
  await withPage(async (page) => {
    const single = {
      ...twoGroups(),
      groups: [twoGroups().groups[0]],
    };
    await mount(page, single);
    const off = ["↑", "↓"].map(
      (text) => buttonIn(headerOf(page.root, 1), text).disabled,
    );
    assert.deepEqual(off, [true, true]);
  });
});

test("„↓” on a group's header moves the group one place down and hands the group as the hint of the move", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line and by „↑” and „↓”, one place at a time as the arrows of a rule do, in every layout"
  await withPage(async (page) => {
    const { calls } = await mount(page, threeGroups());
    await press(buttonIn(headerOf(page.root, 1), "↓"));
    assert.equal(calls.length, 1);
    const [kind, next, move] = calls[0];
    assert.equal(kind, "commit");
    assert.deepEqual(
      next.groups.map((group) => group.id),
      [2, 1, 3],
      "the first group swaps with the second",
    );
    assert.deepEqual(
      idsOf(next),
      [[3], [1, 2], []],
      "each group keeps its rules",
    );
    assert.deepEqual(move, { kind: "group", groupId: 1 });
  });
});

test("„↑” on a group's header moves it one place up and hands its identity as the hint", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line and by „↑” and „↓”, one place at a time as the arrows of a rule do, in every layout"
  await withPage(async (page) => {
    const { calls } = await mount(page, threeGroups());
    await press(buttonIn(headerOf(page.root, 2), "↑"));
    assert.equal(calls.length, 1);
    const [, next, move] = calls[0];
    assert.deepEqual(
      next.groups.map((group) => group.id),
      [2, 1, 3],
    );
    assert.deepEqual(move, { kind: "group", groupId: 2 });
  });
});

test("the arrows are off only where no group stands before (after) the rule's group, so „↑” on the first rule and „↓” on the last are off", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  // decision: D-297 "„↓” on the last program rule of a rule group moves it to the start of the next group, and „↑” on the first program rule of a group to the end of the previous one; „↑” is disabled only where no rule group stands before the group of the rule and „↓” only where none stands after it"
  await withPage(async (page) => {
    await mount(page, twoGroups());
    const off = (id) =>
      ["↑", "↓"].map((text) => buttonIn(rowOf(page.root, id), text).disabled);
    assert.deepEqual(off(1), [true, false]);
    // The last rule of the first group and the first of the second stand on the border of groups.
    assert.deepEqual(off(2), [false, false]);
    assert.deepEqual(off(3), [false, true]);
  });
});

test("„↑” on the first rule of a group moves it to the end of the previous group", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  // decision: D-297 "„↓” on the last program rule of a rule group moves it to the start of the next group, and „↑” on the first program rule of a group to the end of the previous one"
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups());
    await press(buttonIn(rowOf(page.root, 3), "↑"));
    assert.deepEqual(idsOf(calls[0][1]), [[1, 2, 3], []]);
  });
});

test("a „↓” inside a group swaps the rule with its neighbour", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups());
    await press(buttonIn(rowOf(page.root, 1), "↓"));
    assert.deepEqual(idsOf(calls[0][1]), [[2, 1], [3]]);
  });
});

// D-348. The chronicle names the rule or group the player moved from the hint the list hands over
// with the edit, since a swap of two neighbours leaves the copies unable to tell which one moved.
// Catches a move site that hands no hint, one that names the neighbour instead of the rule moved,
// and a hint that names the wrong kind.
test("„↑” and „↓” hand the identity of the rule moved as the hint of the edit, across a group border too", async () => {
  // decision: D-348 "The browser view describes an act of the player on the copy"
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups());
    await press(buttonIn(rowOf(page.root, 1), "↓"));
    assert.deepEqual(idsOf(calls[0][1]), [[2, 1], [3]]);
    assert.deepEqual(calls[0][2], { kind: "rule", ruleId: 1 });
    await press(buttonIn(rowOf(page.root, 3), "↑"));
    assert.deepEqual(idsOf(calls[1][1]), [[1, 2, 3], []]);
    assert.deepEqual(calls[1][2], { kind: "rule", ruleId: 3 });
  });
});

test("the drop of a rule hands the identity of the rule dragged as the hint, and the drop of a group that of the group", async () => {
  // decision: D-348 "The browser view describes an act of the player on the copy"
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  await withPage(async (page) => {
    const { calls } = await mount(page, threeGroups());
    await drag(rowOf(page.root, 2).querySelector(".drag-handle"), "dragstart");
    await drag(rowOf(page.root, 3), "drop");
    assert.deepEqual(idsOf(calls[0][1]), [[1], [2, 3], []]);
    assert.deepEqual(calls[0][2], { kind: "rule", ruleId: 2 });
    await drag(
      headerOf(page.root, 2).querySelector(".drag-handle"),
      "dragstart",
    );
    await drag(sectionOf(page.root, 1), "drop");
    assert.deepEqual(
      calls[1][1].groups.map((group) => group.id),
      [2, 1, 3],
    );
    assert.deepEqual(calls[1][2], { kind: "group", groupId: 2 });
  });
});

test("an edit that moves nothing hands no hint: „Usuń”, „✕”, „+ reguła” and „+ dodaj grupę”", async () => {
  // decision: D-348 "The browser view describes an act of the player on the copy"
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups());
    await press(buttonIn(rowOf(page.root, 2), "Usuń"));
    await press(buttonIn(headerOf(page.root, 2), "✕"));
    await press(buttonNamed(page.root, "+ reguła"));
    await press(buttonNamed(page.root, "+ dodaj grupę"));
    const commits = calls.filter((call) => call[0] === "commit");
    assert.equal(commits.length, 4);
    for (const commit of commits) assert.equal(commit[2], undefined);
  });
});

test("„Usuń” of a rule and „✕” of a group delete at once, with no question", async () => {
  // decision: D-303 "A program rule and a rule group are deleted at once, at the click, with no question"
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups());
    await press(buttonIn(rowOf(page.root, 2), "Usuń"));
    await press(buttonIn(headerOf(page.root, 2), "✕"));
    assert.equal(calls.length, 2);
    assert.deepEqual(idsOf(calls[0][1]), [[1], [3]]);
    assert.deepEqual(
      calls[1][1].groups.map((group) => group.id),
      [1],
    );
  });
});

// Breaks: a „+ reguła” that asks to open the new rule with no pick open, or on the pick of its action.
test("„+ reguła” adds „Zawsze → Eksploruj” at the end of its group and asks to open the editing of the new rule on the pick of its condition", async () => {
  // decision: D-124 "„+ reguła” adds a program rule at the end of its rule group and opens the editing of the rule (D-288) with the pick of its condition open, „Zawsze → Eksploruj” standing there until the player picks otherwise, and it is never disabled."
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups());
    await press(buttonIn(sectionOf(page.root, 1), "+ reguła"));
    assert.equal(calls[0][0], "commit");
    assert.deepEqual(idsOf(calls[0][1]), [[1, 2, 4], [3]]);
    assert.deepEqual(calls[0][1].groups[0].rules[2], {
      id: 4,
      condition: { kind: "always" },
      action: { kind: "explore" },
    });
    assert.deepEqual(calls[1], [
      "open",
      { groupId: 1, ruleId: 4, field: "condition" },
    ]);
  });
});

// D-124: with „Eksploruj” in the Understanding from the start the button always has a rule to add,
// so it is never disabled — not in a new game and not where the Understanding holds no action.
test("„+ reguła” is never disabled, in a new game or in a game whose Understanding holds no action, and adds its rule there", async () => {
  // decision: D-124 "„+ reguła” adds a program rule at the end of its rule group and opens the editing of the rule (D-288) with the pick of its condition open, „Zawsze → Eksploruj” standing there until the player picks otherwise, and it is never disabled."
  const noAction = {
    ...newGame(),
    understanding: { ...fullUnderstanding(), actions: [] },
  };
  for (const state of [newGame(), noAction]) {
    await withPage(async (page) => {
      const { calls } = await mount(page, twoGroups(), { state });
      const add = buttonIn(sectionOf(page.root, 1), "+ reguła");
      assert.equal(add.disabled, false);
      await press(add);
      assert.equal(calls[0][0], "commit");
      assert.deepEqual(calls[0][1].groups[0].rules[2], {
        id: 4,
        condition: { kind: "always" },
        action: { kind: "explore" },
      });
    });
  }
});

test("„+ dodaj grupę” appends an empty group with the next number", async () => {
  // decision: D-304 "The button that adds a rule group reads „+ dodaj grupę”"
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups());
    await press(buttonNamed(page.root, "+ dodaj grupę"));
    assert.deepEqual(
      calls[0][1].groups.map((group) => [group.id, group.rules.length]),
      [
        [1, 2],
        [2, 1],
        [3, 0],
      ],
    );
    assert.equal(calls[0][1].nextGroupId, 4);
  });
});

test("the buttons of an old „Dodaj regułę” and „Dodaj grupę” are gone, and the group arrows of a header are named", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line and by „↑” and „↓”, one place at a time as the arrows of a rule do, in every layout"
  // decision: D-304 "The button that adds a rule group reads „+ dodaj grupę”"
  await withPage(async (page) => {
    await mount(page, twoGroups());
    const names = allButtons(page.root);
    assert.ok(!names.includes("Dodaj regułę"));
    assert.ok(!names.includes("Dodaj grupę"));
    assert.ok(page.root.querySelector('[aria-label="Grupa w górę"]'));
  });
});

test("arrow keys on a header commit nothing; a group moves by its „↑” and „↓” buttons", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line and by „↑” and „↓”, one place at a time as the arrows of a rule do, in every layout"
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups());
    const { Event } = page.window;
    for (const name of ["ArrowUp", "ArrowDown"]) {
      const event = new Event("keydown", { bubbles: true, cancelable: true });
      Object.defineProperty(event, "key", { value: name });
      await inAct(() => headerOf(page.root, 2).dispatchEvent(event));
    }
    assert.deepEqual(calls, []);
  });
});

// --- folding -------------------------------------------------------------------------------------

test("a folded group shows its header alone, with name, condition and number of rules", async () => {
  // decision: D-295 "A folded rule group shows its name, its condition and the number of its program rules"
  await withPage(async (page) => {
    const program = twoGroups();
    program.groups[0].condition = { kind: "satietyBelow", value: 30 };
    await mount(page, program, { folded: [1] });
    const section = sectionOf(page.root, 1);
    assert.equal(section.querySelector(".rule-list-row"), null);
    assert.equal(buttonIn(section, "+ reguła"), undefined);
    assert.equal(textIn(section, ".rule-list-name"), "Pierwsza");
    assert.equal(
      textIn(section, ".rule-list-condition"),
      "Sytość poniżej 30 %",
    );
    assert.equal(textIn(section, ".rule-list-size"), "2 reguły");
    assert.ok(rowOf(page.root, 3), "the group not folded keeps its rows");
  });
});

test("the collapser asks for the group folded or unfolded and nothing else, and the list changes only when the page says so", async () => {
  // decision: D-500 "The whole row of a collapser takes `highlight` under the pointer and folds or unfolds as the collapser does on a click or a touch, while the keyboard stops at the collapser alone, which says by `aria-expanded` whether what it folds stands open; in the header of a rule group only the collapser folds and unfolds the group, and a click elsewhere on the header opens the group (D-296)"
  await withPage(async (page) => {
    const { list, calls, props } = await mount(page, twoGroups());
    await press(collapserOf(page.root, 2));
    assert.deepEqual(calls, [["folded", [2]]]);
    assert.ok(rowOf(page.root, 3), "the list holds no memory of its own");
    await showAgain(list, props, props.program, { folded: [2] });
    assert.equal(rowOf(page.root, 3), null);
    await press(collapserOf(page.root, 2));
    assert.deepEqual(calls[1], ["folded", []]);
  });
});

// Breaks: a fold drawn as a plain button with a sign, a collapser standing after the handle or
// without its own touch field, or one that does not say whether its group stands open.
test("the header of a group starts with its collapser, with a touch field of its own, saying whether the group stands open, and the list shows no „▸” or „▾”", async () => {
  // decision: D-500 "Every tree, rule group, section or list of the browser view that folds is folded and unfolded by one kind of the shared button (D-44), the collapser"
  // decision: D-500 "No fold of a tree, a rule group, a section or a list stands as a bare sign „▸” or „▾” or as the marker of a `details` element, while a pick or a select that opens its choices keeps its sign."
  await withPage(async (page) => {
    await mount(page, twoGroups(), { folded: [2] });
    for (const [id, expanded, name] of [
      [1, "true", "Zwiń grupę"],
      [2, "false", "Rozwiń grupę"],
    ]) {
      const collapser = collapserOf(page.root, id);
      assert.equal(
        collapser.className,
        "button collapser own-touch-field",
        "the shared collapser",
      );
      assert.equal(collapser.getAttribute("aria-expanded"), expanded);
      assert.equal(collapser.getAttribute("aria-label"), name);
      assert.equal(
        headerOf(page.root, id).querySelector("button, .drag-handle"),
        collapser,
        "before the handle and every other button",
      );
    }
    assert.doesNotMatch(page.root.textContent, /[▸▾]/);
  });
});

// Breaks: „+ reguła” or „+ dodaj grupę” left plain, or a text button of the list in the full size.
test("„+ reguła” and „+ dodaj grupę” are actions of a section, and every button of the list that carries a word is small", async () => {
  // decision: D-274 "The action of a section stands at an action that works within one section of a screen, such as „Kup” of a branch, „+ reguła” and „+ dodaj grupę” of a program"
  await withPage(async (page) => {
    await mount(page, twoGroups());
    const classesOf = (text) =>
      [...page.root.querySelectorAll("button")]
        .filter((button) => button.textContent === text)
        .map((button) => button.className);
    assert.deepEqual(classesOf("+ reguła"), [
      "button action small",
      "button action small",
    ]);
    assert.deepEqual(classesOf("+ dodaj grupę"), ["button action small"]);
    assert.deepEqual(classesOf("zwiń wszystkie"), ["button small"]);
    assert.deepEqual(
      classesOf("Usuń"),
      Array(3).fill("button destructive small"),
    );
  });
});

// Breaks: an arrow of a row or a header, or the „✕” of a header, drawn as a plain button wider than
// it is high.
test("every button of the list that carries a sign alone is a square", async () => {
  await withPage(async (page) => {
    await mount(page, twoGroups());
    const classesOf = (text) =>
      [...page.root.querySelectorAll("button")]
        .filter((button) => button.textContent === text)
        .map((button) => button.className);
    assert.deepEqual(classesOf("↑"), Array(5).fill("button square"));
    assert.deepEqual(classesOf("↓"), Array(5).fill("button square"));
    assert.deepEqual(
      classesOf("✕"),
      Array(2).fill("button destructive square"),
    );
  });
});

test("„zwiń wszystkie” and „rozwiń wszystkie” stand only beside more than one group, every group unfolded at the start", async () => {
  // decision: D-298 "Beside the rule groups of a program that holds more than one rule group stands a plain button, „zwiń wszystkie” or „rozwiń wszystkie”, that folds or unfolds every rule group of the program"
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups());
    assert.ok(rowOf(page.root, 1) && rowOf(page.root, 3));
    await press(buttonNamed(page.root, "zwiń wszystkie"));
    assert.deepEqual(calls, [["folded", [1, 2]]]);
  });
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups(), { folded: [1, 2] });
    assert.equal(buttonNamed(page.root, "zwiń wszystkie"), undefined);
    await press(buttonNamed(page.root, "rozwiń wszystkie"));
    assert.deepEqual(calls, [["folded", []]]);
  });
  await withPage(async (page) => {
    const one = twoGroups();
    one.groups.pop();
    await mount(page, one);
    const names = allButtons(page.root);
    assert.ok(!names.includes("zwiń wszystkie"));
    assert.ok(!names.includes("rozwiń wszystkie"));
  });
});

// --- the program panel around the list -----------------------------------------------------------

/** The program panel of `mode` showing `state`, placed on the page of `root`. */
async function mountProgramPanel({ root }, state, mode) {
  const panel = createProgramPanel({}, mode);
  root.append(panel.element);
  await inAct(() => panel.update(state, []));
  return panel;
}

// Breaks: „Zapisz w programie” or the „Zapisz” of the name field left plain, a button of the head of the panel in the full size, the
// list „Program:” as high as a plain field, or an editor whose cards take the padding of a screen.
test("the panel of a map run draws „Zapisz w programie” and the „Zapisz” of the name field as small main buttons, the other buttons of its head small and the list „Program:” lower, as a dense place", async () => {
  // decision: D-274 "The main button stands at the one action that takes the player on from a screen, where the screen has one — „Wybierz mapę →” on the screen Postać, a link to the catalog of maps (D-447), and „Pauza” or „Wznów” in the header of a map run — and at the one main action of a part with a task of its own: „Gotowe” of the editing of a rule, „Zapisz w programie” of the unsaved changes of a copy"
  await withPage(async (page) => {
    const state = createProgram(runningGame()).state;
    const panel = await mountProgramPanel(page, state, "run");
    const { element } = panel;
    const classesOf = (...texts) =>
      texts.map((text) => buttonNamed(element, text)?.className);
    assert.deepEqual(
      classesOf(
        "Nowy program",
        "Zapisz w programie",
        "Zapisz jako nowy program",
        "Porzuć zmiany",
      ),
      [
        "button small",
        "button main small",
        "button small",
        "button destructive small",
      ],
    );
    assert.ok(element.querySelector(".select-list.dense"), "the lower list");
    assert.ok(element.classList.contains("dense-place"));
    await inAct(() => panel.showProgram(2));
    await press(buttonNamed(element, "Zmień nazwę"));
    assert.deepEqual(
      classesOf(
        "Przełącz postać na ten program",
        "Zmień nazwę",
        "Usuń",
        "Zapisz",
      ),
      [
        "button destructive small",
        "button small",
        "button destructive small",
        "button main small",
      ],
    );
    await inAct(() => panel.dispose());
  });
});

test("the panel of Programy is a dense place too", async () => {
  await withPage(async (page) => {
    const panel = await mountProgramPanel(page, newKnowingGame(), "programs");
    assert.ok(panel.element.classList.contains("dense-place"));
    await inAct(() => panel.dispose());
  });
});

// --- the drag and the drop line ------------------------------------------------------------------

test("only the handle is draggable, never the row or the header", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  await withPage(async (page) => {
    await mount(page, twoGroups());
    assert.equal(rowOf(page.root, 1).draggable, false);
    assert.equal(headerOf(page.root, 1).draggable, false);
    assert.equal(
      rowOf(page.root, 1).querySelector(".drag-handle").draggable,
      true,
    );
    assert.equal(
      headerOf(page.root, 1).querySelector(".drag-handle").draggable,
      true,
    );
  });
});

test("the drop line stands once, with „tu wyląduje”, at the place a rule dragged over a row of another group would land", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  await withPage(async (page) => {
    await mount(page, twoGroups());
    await drag(rowOf(page.root, 1).querySelector(".drag-handle"), "dragstart");
    await drag(rowOf(page.root, 3), "dragover");
    const lines = dropLines(page.root);
    assert.equal(lines.length, 1);
    assert.equal(lines[0].textContent, "tu wyląduje");
    // Before the rule it is dragged over, inside that rule's group.
    assert.equal(lines[0].nextElementSibling, rowOf(page.root, 3));
    assert.equal(lines[0].closest("section"), sectionOf(page.root, 2));
  });
});

test("a rule dropped between groups lands before the rule it was dropped on and the line leaves", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups());
    await drag(rowOf(page.root, 1).querySelector(".drag-handle"), "dragstart");
    await drag(rowOf(page.root, 3), "dragover");
    await drag(rowOf(page.root, 3), "drop");
    assert.equal(dropLines(page.root).length, 0);
    assert.equal(calls.length, 1);
    assert.deepEqual(idsOf(calls[0][1]), [[2], [1, 3]]);
  });
});

test("the lower half of a row puts the rule after it, and a drop on the empty rest of a group puts it at the end", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups());
    const handle = rowOf(page.root, 3).querySelector(".drag-handle");
    giveBox(rowOf(page.root, 1), 0, 100);
    await drag(handle, "dragstart");
    await drag(rowOf(page.root, 1), "dragover", { clientY: 80 });
    assert.equal(
      dropLines(page.root)[0].nextElementSibling,
      rowOf(page.root, 2),
    );
    await drag(rowOf(page.root, 1), "drop", { clientY: 80 });
    assert.deepEqual(idsOf(calls[0][1]), [[1, 3, 2], []]);
    await drag(handle, "dragstart");
    await drag(headerOf(page.root, 1), "drop");
    assert.deepEqual(idsOf(calls[1][1]), [[1, 2, 3], []]);
  });
});

test("a rule dropped on a folded group lands at its end, the line stands under the header and the group stays folded", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  // decision: D-295 "A folded rule group shows its name, its condition and the number of its program rules, and a program rule dropped on it lands at its end while the group stays folded"
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups(), { folded: [2] });
    await drag(rowOf(page.root, 1).querySelector(".drag-handle"), "dragstart");
    await drag(headerOf(page.root, 2), "dragover");
    const lines = dropLines(page.root);
    assert.equal(lines.length, 1);
    assert.equal(lines[0].previousElementSibling, headerOf(page.root, 2));
    await drag(headerOf(page.root, 2), "drop");
    assert.equal(dropLines(page.root).length, 0);
    assert.deepEqual(idsOf(calls[0][1]), [[2], [3, 1]]);
    assert.equal(calls.filter((call) => call[0] === "folded").length, 0);
  });
});

test("a rule dragged over its own place shows no line and a drop there changes nothing", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  await withPage(async (page) => {
    const { calls } = await mount(page, twoGroups());
    await drag(rowOf(page.root, 2).querySelector(".drag-handle"), "dragstart");
    await drag(rowOf(page.root, 2), "dragover");
    assert.equal(dropLines(page.root).length, 0);
    await drag(rowOf(page.root, 2), "drop");
    assert.deepEqual(calls, []);
  });
});

test("the line is gone after a cancelled drag and after a drag that leaves the list, and stays while the drag moves inside it", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  await withPage(async (page) => {
    await mount(page, twoGroups());
    const handle = rowOf(page.root, 1).querySelector(".drag-handle");
    // A cancelled drag ends on the source with the effect none.
    await drag(handle, "dragstart");
    await drag(rowOf(page.root, 3), "dragover");
    assert.equal(dropLines(page.root).length, 1);
    await drag(handle, "dragend", { dataTransfer: { dropEffect: "none" } });
    assert.equal(dropLines(page.root).length, 0);
    // Leaving the list for the page around it.
    await drag(handle, "dragstart");
    await drag(rowOf(page.root, 3), "dragover");
    await drag(rowOf(page.root, 3), "dragleave", {
      relatedTarget: page.document.body,
    });
    assert.equal(dropLines(page.root).length, 0);
    // Moving from one row to another inside the list keeps it.
    await drag(rowOf(page.root, 3), "dragover");
    await drag(rowOf(page.root, 3), "dragleave", {
      relatedTarget: rowOf(page.root, 2),
    });
    assert.equal(dropLines(page.root).length, 1);
  });
});

test("a drag that ends where the list does not see it still takes the line away", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  await withPage(async (page) => {
    const { list, props } = await mount(page, twoGroups());
    await drag(rowOf(page.root, 1).querySelector(".drag-handle"), "dragstart");
    await drag(rowOf(page.root, 3), "dragover");
    // The source row left the page with an edit, so its dragend reaches no element of the list.
    const smaller = twoGroups();
    smaller.groups[0].rules = [smaller.groups[0].rules[1]];
    await showAgain(list, props, smaller);
    await drag(page.document.body, "dragend");
    assert.equal(dropLines(page.root).length, 0);
  });
});

test("a drag that is none of the list's — a file or a text — makes no line and is not accepted", async () => {
  await withPage(async (page) => {
    await mount(page, twoGroups());
    const accepted = await drag(rowOf(page.root, 3), "dragover");
    assert.equal(accepted, true);
    assert.equal(dropLines(page.root).length, 0);
  });
});

test("a group dragged by its handle shows the line between groups, and a drop puts it there", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  await withPage(async (page) => {
    const { calls } = await mount(page, threeGroups());
    await drag(
      headerOf(page.root, 2).querySelector(".drag-handle"),
      "dragstart",
    );
    await drag(sectionOf(page.root, 1), "dragover");
    const lines = dropLines(page.root);
    assert.equal(lines.length, 1);
    assert.equal(lines[0].textContent, "tu wyląduje");
    assert.equal(
      lines[0].parentElement.nextElementSibling,
      sectionOf(page.root, 1),
    );
    await drag(sectionOf(page.root, 1), "drop");
    assert.equal(dropLines(page.root).length, 0);
    assert.deepEqual(
      calls[0][1].groups.map((group) => group.id),
      [2, 1, 3],
    );
  });
});

test("a group dragged to the lower half of the last group lands at the end, and over its own place shows no line", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  await withPage(async (page) => {
    const { calls } = await mount(page, threeGroups());
    const handle = headerOf(page.root, 1).querySelector(".drag-handle");
    giveBox(sectionOf(page.root, 3), 0, 100);
    await drag(handle, "dragstart");
    await drag(sectionOf(page.root, 3), "dragover", { clientY: 90 });
    const lines = dropLines(page.root);
    assert.equal(lines.length, 1);
    assert.equal(
      lines[0].parentElement.previousElementSibling,
      sectionOf(page.root, 3),
    );
    await drag(sectionOf(page.root, 3), "drop", { clientY: 90 });
    assert.deepEqual(
      calls[0][1].groups.map((group) => group.id),
      [2, 3, 1],
    );
    await drag(handle, "dragstart");
    await drag(sectionOf(page.root, 1), "dragover");
    assert.equal(dropLines(page.root).length, 0);
  });
});

test("a group dragged over one of its rows is placed among the groups, never among rules", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  await withPage(async (page) => {
    await mount(page, threeGroups());
    await drag(
      headerOf(page.root, 1).querySelector(".drag-handle"),
      "dragstart",
    );
    await drag(rowOf(page.root, 3), "dragover");
    const lines = dropLines(page.root);
    // Before „Druga”, the group of that row, which is „Pierwsza”'s own place: nothing changes.
    assert.equal(lines.length, 0);
    giveBox(sectionOf(page.root, 2), 0, 100);
    await drag(rowOf(page.root, 3), "dragover", { clientY: 90 });
    assert.equal(dropLines(page.root).length, 1);
    assert.equal(dropLines(page.root)[0].closest("ol"), null);
  });
});

test("a group dragged by its handle can be dropped on a folded group too, before or after it", async () => {
  // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
  await withPage(async (page) => {
    const { calls } = await mount(page, threeGroups(), { folded: [2] });
    await drag(
      headerOf(page.root, 3).querySelector(".drag-handle"),
      "dragstart",
    );
    await drag(sectionOf(page.root, 2), "drop");
    assert.deepEqual(
      calls[0][1].groups.map((group) => group.id),
      [1, 3, 2],
    );
  });
});

// The drop line stands in the flow of the list, so the line drawn at a pointer standing still moves the
// rows under it and puts the line itself under the pointer: the browser then hands the next drag event
// to the line. Catches a line that lets that event through to its group, which places the drag at the
// end of the group and moves the line away, so that the row comes back under the pointer and the line
// jumps back at the next event — the line blinking between two places with the pointer still — and a
// line on which a drop lands nowhere.
for (const [name, start, over, at, landed] of [
  [
    "a rule held at the border of two rows",
    (root) => rowOf(root, 1).querySelector(".drag-handle"),
    (root) => rowOf(root, 3),
    (line, root) => line.nextElementSibling === rowOf(root, 3),
    [[2], [1, 3], []],
  ],
  [
    "a rule held at the border of a row and the end of its group",
    (root) => rowOf(root, 3).querySelector(".drag-handle"),
    (root) => rowOf(root, 2),
    (line, root) =>
      line.previousElementSibling === rowOf(root, 2) &&
      line.nextElementSibling === null,
    [[1, 2, 3], [], []],
  ],
  [
    "a group held at the border of two groups",
    (root) => headerOf(root, 3).querySelector(".drag-handle"),
    (root) => sectionOf(root, 1),
    (line, root) =>
      line.parentElement.nextElementSibling === sectionOf(root, 1),
    [3, 1, 2],
  ],
]) {
  test(`${name}: the drag over the drop line keeps the line where it stands, and a drop on it lands there`, async () => {
    // decision: D-288 "Rules move by a handle with a line showing where they land, by arrows, and between groups, and whole rule groups move by a handle with such a line"
    await withPage(async (page) => {
      const { calls } = await mount(page, threeGroups());
      // The lower half of a row, where a row is laid out; jsdom lays out nothing.
      giveBox(rowOf(page.root, 2), 0, 100);
      await drag(start(page.root), "dragstart");
      await drag(over(page.root), "dragover", { clientY: 90 });
      const [line] = dropLines(page.root);
      assert.ok(line, "precondition: the line stands");
      assert.ok(at(line, page.root), "precondition: the line stands in place");
      for (let event = 0; event < 4; event += 1) {
        const accepted = await drag(dropLines(page.root)[0], "dragover");
        assert.equal(accepted, false, "the line takes the drag");
        assert.equal(dropLines(page.root).length, 1);
        assert.ok(
          at(dropLines(page.root)[0], page.root),
          "the line stays in its place",
        );
      }
      await drag(dropLines(page.root)[0], "drop");
      assert.equal(dropLines(page.root).length, 0);
      assert.equal(calls.length, 1);
      const made = calls[0][1];
      assert.deepEqual(
        typeof landed[0] === "number"
          ? made.groups.map((group) => group.id)
          : idsOf(made),
        landed,
      );
    });
  });
}

// --- the focus after an edit ---------------------------------------------------------------------

test("after „↓” across a group border the focus stands on the moved rule's „↓” in its new group", async () => {
  // decision: D-297 "„↓” on the last program rule of a rule group moves it to the start of the next group"
  await withPage(async (page) => {
    const { list, calls, props } = await mount(page, twoGroups());
    const down = buttonIn(rowOf(page.root, 2), "↓");
    await inAct(() => down.focus());
    await press(down);
    await showAgain(list, props, calls[0][1]);
    assert.equal(
      page.document.activeElement,
      buttonIn(rowOf(page.root, 2), "↓"),
    );
    assert.equal(
      rowOf(page.root, 2).closest("section"),
      sectionOf(page.root, 2),
    );
  });
});

test("after „↑” across a group border the focus stands on the moved rule's „↑” in its new group", async () => {
  // decision: D-297 "„↓” on the last program rule of a rule group moves it to the start of the next group, and „↑” on the first program rule of a group to the end of the previous one"
  await withPage(async (page) => {
    const { list, calls, props } = await mount(page, twoGroups());
    await press(buttonIn(rowOf(page.root, 3), "↑"));
    await showAgain(list, props, calls[0][1]);
    assert.equal(
      page.document.activeElement,
      buttonIn(rowOf(page.root, 3), "↑"),
    );
    assert.equal(
      rowOf(page.root, 3).closest("section"),
      sectionOf(page.root, 1),
    );
  });
});

test("a rule that reaches an end of the program, where its own arrow is off, takes the focus on the other arrow", async () => {
  await withPage(async (page) => {
    const { list, calls, props } = await mount(page, twoGroups());
    await press(buttonIn(rowOf(page.root, 2), "↑"));
    await showAgain(list, props, calls[0][1]);
    assert.equal(
      page.document.activeElement,
      buttonIn(rowOf(page.root, 2), "↓"),
    );
  });
});

test("a rule moved into a folded group leaves the focus on that group's header", async () => {
  await withPage(async (page) => {
    const { list, calls, props } = await mount(page, twoGroups(), {
      folded: [2],
    });
    await press(buttonIn(rowOf(page.root, 2), "↓"));
    await showAgain(list, props, calls[0][1], { folded: [2] });
    assert.equal(rowOf(page.root, 2), null);
    assert.equal(page.document.activeElement, headerOf(page.root, 2));
  });
});

test("after „Usuń” the focus goes to the „Usuń” of the rule now in its place, and to „+ reguła” where none is left", async () => {
  await withPage(async (page) => {
    const { list, calls, props } = await mount(page, twoGroups());
    await press(buttonIn(rowOf(page.root, 1), "Usuń"));
    await showAgain(list, props, calls[0][1]);
    assert.equal(
      page.document.activeElement,
      buttonIn(rowOf(page.root, 2), "Usuń"),
    );
    await press(buttonIn(rowOf(page.root, 3), "Usuń"));
    await showAgain(list, props, calls[1][1]);
    assert.equal(
      page.document.activeElement,
      buttonIn(sectionOf(page.root, 2), "+ reguła"),
    );
  });
});

test("after a rule is added the focus goes to its row, and after a group is added to its header", async () => {
  await withPage(async (page) => {
    const { list, calls, props } = await mount(page, twoGroups());
    await press(buttonIn(sectionOf(page.root, 1), "+ reguła"));
    await showAgain(list, props, calls[0][1]);
    assert.equal(page.document.activeElement, rowOf(page.root, 4));
    await press(buttonNamed(page.root, "+ dodaj grupę"));
    await showAgain(list, props, calls[2][1]);
    assert.equal(page.document.activeElement, headerOf(page.root, 3));
  });
});

test("after „✕” the focus goes to the „✕” of the group now in its place, and to „+ dodaj grupę” after the last", async () => {
  await withPage(async (page) => {
    const { list, calls, props } = await mount(page, twoGroups());
    await press(buttonIn(headerOf(page.root, 1), "✕"));
    await showAgain(list, props, calls[0][1]);
    assert.equal(
      page.document.activeElement,
      buttonIn(headerOf(page.root, 2), "✕"),
    );
    await press(buttonIn(headerOf(page.root, 2), "✕"));
    await showAgain(list, props, calls[1][1]);
    assert.equal(
      page.document.activeElement,
      buttonNamed(page.root, "+ dodaj grupę"),
    );
  });
});

test("after a drop the focus goes to the dropped rule's row, and to a folded group's header when the rule is out of sight", async () => {
  await withPage(async (page) => {
    const { list, calls, props } = await mount(page, twoGroups());
    await drag(rowOf(page.root, 1).querySelector(".drag-handle"), "dragstart");
    await drag(rowOf(page.root, 3), "drop");
    await showAgain(list, props, calls[0][1]);
    assert.equal(page.document.activeElement, rowOf(page.root, 1));
  });
  await withPage(async (page) => {
    const { list, calls, props } = await mount(page, twoGroups(), {
      folded: [2],
    });
    await drag(rowOf(page.root, 1).querySelector(".drag-handle"), "dragstart");
    await drag(headerOf(page.root, 2), "drop");
    await showAgain(list, props, calls[0][1], { folded: [2] });
    assert.equal(page.document.activeElement, headerOf(page.root, 2));
  });
});

// --- the editing of a rule -----------------------------------------------------------------------

/**
 * The editing placed on the page closed and then opened on `open`, as the page opens it on a click,
 * with what it hands the page kept in `calls`. The editing opens with no pick open (D-306): the cases
 * press the row of a condition or of the action to open a pick.
 */
async function mountPanel({ root }, program, open, extra = {}) {
  const calls = [];
  const props = {
    state: newKnowingGame(),
    program,
    open,
    copy: false,
    ...extra,
  };
  let panel = null;
  await inAct(() => {
    panel = drawnIn(
      root,
      RulePanelView,
      {
        onCommit: (next) => calls.push(["commit", next]),
        onClose: () => calls.push(["close"]),
      },
      { ...props, open: null },
    );
    root.append(panel.element);
  });
  await inAct(() => panel.update(props));
  return { panel, calls, props };
}

const panelOf = (root) => root.querySelector(".rule-panel");
const cellsIn = (element) => [...element.querySelectorAll(".pick-cell")];
const nameOf = (cell) => cell.querySelector(".pick-cell-name").textContent;
const cellNamed = (element, name) =>
  cellsIn(element).find((cell) => nameOf(cell) === name);
const labelsIn = (element) =>
  [...element.querySelectorAll(".rule-panel-label")].map(
    (label) => label.textContent,
  );
const reasonOf = (cell) =>
  cell.querySelector(".pick-cell-reason")?.textContent ?? null;
const numberIn = (element) => element.querySelector('input[type="number"]');
const conditionRows = (root) => [
  ...panelOf(root).querySelectorAll(".condition-body > .button"),
];
const conditionOpen = (root) => panelOf(root).querySelector(".condition-open");
const actionRowOf = (root) =>
  panelOf(root).querySelector('button[aria-label^="Czynność"]');
const gridOf = (root, label) =>
  panelOf(root).querySelector(`.rule-panel-pick[aria-label="${label}"]`);
/** The button naming a group of a pick, which is none of the cells. */
const groupNamed = (root, text) =>
  [...panelOf(root).querySelectorAll("button")].find(
    (button) => !button.matches(".pick-cell") && button.textContent === text,
  );

function key(target, name) {
  assert.ok(target, "what the case presses a key on stands");
  const { Event } = target.ownerDocument.defaultView;
  const event = new Event("keydown", { bubbles: true, cancelable: true });
  Object.defineProperty(event, "key", { value: name });
  return inAct(() => target.dispatchEvent(event));
}

/** The state with its Understanding narrowed to `parts`. */
function knowing(state, parts) {
  return { ...state, understanding: { ...state.understanding, ...parts } };
}

/** One rule, as the group „Pierwsza” of `twoGroups` holds it in the place of rule 1. */
function withFirstRule(condition, action) {
  const program = twoGroups();
  program.groups[0].rules[0] = rule(1, condition, action);
  return program;
}

const ZAPAS_8_PATYK = { kind: "itemBelow", item: "stick", value: 8 };
const ZBIERZ_PATYK = { kind: "gather", resource: "stick" };

/**
 * The program panel of a map run built in the page and wired as the game view wires it, over the
 * state of a map run whose copy is `program`: an edit of the copy is `setProgram`, drawn at once.
 */
async function wiredRun({ root }, program) {
  const created = createCharacter(
    setProgram(withEdgeSolved(newKnowingGame()), program).state,
    "Ala",
  ).state;
  const game = {
    state: send(created, { mapId: "forest", characterId: 1 }, 1760000000000)
      .state,
    panel: null,
  };
  game.panel = createProgramPanel(
    {
      editCopy(next) {
        game.state = setProgram(game.state, next).state;
        game.panel.update(game.state, []);
      },
      editProgram() {},
    },
    "run",
  );
  game.root = game.panel.element;
  root.append(game.panel.element);
  await inAct(() => game.panel.update(game.state, []));
  return game;
}

const listOf = (root) => root.querySelector(".rule-list");

// Breaks: the editing opened among the rows of the list, or the list left standing beside it; a pick
// that moves on by itself, so that the number needs more than one press; a „Gotowe” that leaves the
// rule unwritten or the list away.
test("the acceptance criterion: „Zapas poniżej 8 szt. · Patyk → Zbierz — Patyk” is written from a click on its row, in place of the list, and „Gotowe” brings the list back with it", async () => {
  // decision: D-288 "A rule's row reads as a sentence, and a click on it or on the header of a rule group puts the editing of that rule or group in place of the list of rules, in the area of the program on both screens and in both layouts"
  // decision: D-306 "A click on a row of a condition opens under it the pick of that condition"
  // decision: D-306 "Each pick changes the rule at once, a pick of the value already picked included, Enter or leaving the number field confirms the number"
  await withPage(async (page) => {
    const game = await wiredRun(page, twoGroups());
    await press(rowOf(game.root, 2).querySelector(".rule-condition"));
    assert.equal(
      listOf(game.root),
      null,
      "the editing stands in place of the list",
    );
    assert.ok(panelOf(game.root), "the click on the row opens the editing");
    assert.equal(conditionOpen(game.root), null, "with no pick open");

    await press(conditionRows(game.root)[0]);
    await press(groupNamed(game.root, "Plecak"));
    await press(cellNamed(gridOf(game.root, "Warunek"), "Zapas poniżej"));
    const number = numberIn(conditionOpen(game.root));
    await inAct(() => number.focus());
    await typeInto(number, "8");
    await key(number, "Enter");
    await press(cellNamed(gridOf(game.root, "Cel warunku"), "Patyk"));
    await press(actionRowOf(game.root));
    await press(groupNamed(game.root, "Zbieranie"));
    await press(cellNamed(gridOf(game.root, "Czynność"), "Zbierz"));
    await press(cellNamed(gridOf(game.root, "Cel czynności"), "Patyk"));
    assert.equal(
      listOf(game.root),
      null,
      "the list stays away while it stands",
    );

    await press(
      [...panelOf(game.root).querySelectorAll("button")].find(
        (button) => button.textContent === "Gotowe",
      ),
    );
    assert.equal(panelOf(game.root), null, "the editing closes");
    assert.ok(listOf(game.root), "the list is back");
    assert.equal(
      textIn(rowOf(game.root, 2), ".rule-condition"),
      "Zapas poniżej 8 szt. · Patyk",
    );
    assert.equal(textIn(rowOf(game.root, 2), ".rule-action"), "Zbierz — Patyk");
  });
});

test("a number typed in the editing keeps its text and the focus while the game at 16× redraws it, and Enter commits it", async () => {
  // decision: D-306 "Each pick changes the rule at once, a pick of the value already picked included, Enter or leaving the number field confirms the number"
  // D-03: a number field whose value the game clips may lose its cursor.
  await withPage(async (page) => {
    let state = setPace(runningGame(), 16).state;
    const { panel, calls, props } = await mountPanel(
      page,
      withFirstRule(ZAPAS_8_PATYK, EXPLORE),
      { groupId: 1, ruleId: 1 },
      { state },
    );
    await press(conditionRows(page.root)[0]);
    const number = numberIn(conditionOpen(page.root));
    await inAct(() => number.focus());
    await typeInto(number, "12");
    const minutes = state.run.minute;
    for (let frame = 0; frame < 5; frame += 1) {
      state = passRealTime(state, 200).state;
      await inAct(() => panel.update({ ...props, state }));
    }
    assert.ok(state.run.minute > minutes, "precondition: the game went on");
    assert.equal(numberIn(conditionOpen(page.root)), number, "the same field");
    assert.equal(number.value, "12");
    assert.equal(page.document.activeElement, number);
    assert.deepEqual(calls, []);
    await key(number, "Enter");
    assert.deepEqual(calls[0][1].groups[0].rules[0].condition, {
      kind: "itemBelow",
      item: "stick",
      value: 12,
    });
  });
});

// The unit of the condition stands beside the number field of the pick, taken from the condition's
// data, so the field reads „20 min” as the sentence of the rule does. Catches a field drawn without
// its unit, or with the unit of another condition, such as the unit of the time of an action.
test("the number field of the pick stands with the unit of its condition beside it", async () => {
  for (const [condition, unit] of [
    [{ kind: "campfireLeftBelow", value: 20 }, "min"],
    [{ kind: "satietyBelow", value: 50 }, "%"],
    [{ kind: "temperatureBelow", value: 36.5 }, "°C"],
  ]) {
    await withPage(async (page) => {
      await mountPanel(page, withFirstRule(condition, EXPLORE), {
        groupId: 1,
        ruleId: 1,
      });
      await press(conditionRows(page.root)[0]);
      const field = [
        ...conditionOpen(page.root).querySelectorAll(".rule-panel-field"),
      ].find((each) => textIn(each, ".rule-panel-label") === "Liczba");
      assert.ok(field, condition.kind);
      const number = numberIn(field);
      const shown = field.querySelector(".rule-panel-unit");
      assert.equal(shown?.textContent, unit, condition.kind);
      assert.ok(
        shown.parentElement.contains(number),
        `${condition.kind}: the unit stands in the row of the number field`,
      );
    });
  }
});

// The range and the step of the number field of the pick (D-376). Catches a field drawn with another
// kind's range or step, so the browser would offer a temperature 0 to 100 or a count in tenths.
test("the number field of the pick takes the range and the step of the condition kind", async () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it"
  // decision: D-376 "„Zdrowie poniżej” and „Przeciwnik ma poniżej” take the numbers D-151 gives"
  // decision: D-151 "The condition „Zdrowie poniżej” compares the acting side’s current health points, and „Przeciwnik ma poniżej” compares its opponent’s current health points, with strict less-than comparison; both offer 0–100 in steps of 1, with defaults 50 and 10 respectively"
  for (const [condition, range] of [
    [
      { kind: "temperatureBelow", value: 36.5 },
      { min: "30", max: "37", step: "0.1" },
    ],
    [
      { kind: "hereBelow", resource: "stick", value: 1 },
      { min: "0", max: "50", step: "1" },
    ],
    [
      { kind: "satietyBelow", value: 50 },
      { min: "0", max: "100", step: "1" },
    ],
    [
      { kind: "natureEnergyBelow", value: 30 },
      { min: "0", max: "100", step: "1" },
    ],
    [
      { kind: "itemBelow", item: "stick", value: 8 },
      { min: "0", max: "50", step: "1" },
    ],
    [
      { kind: "campfireLeftBelow", value: 20 },
      { min: "0", max: "120", step: "1" },
    ],
    [
      { kind: "healthBelow", value: 50 },
      { min: "0", max: "100", step: "1" },
    ],
    [
      { kind: "opponentHealthBelow", value: 10 },
      { min: "0", max: "100", step: "1" },
    ],
  ]) {
    await withPage(async (page) => {
      await mountPanel(page, withFirstRule(condition, EXPLORE), {
        groupId: 1,
        ruleId: 1,
      });
      await press(conditionRows(page.root)[0]);
      const number = numberIn(conditionOpen(page.root));
      assert.deepEqual(
        { min: number.min, max: number.max, step: number.step },
        range,
        condition.kind,
      );
    });
  }
});

test("a pick of a cell hands the page a whole new program with the rule changed and every id kept, and the pick stays open on its cell", async () => {
  // decision: D-306 "Each pick changes the rule at once, a pick of the value already picked included, Enter or leaving the number field confirms the number"
  await withPage(async (page) => {
    const { panel, calls, props } = await mountPanel(page, twoGroups(), {
      groupId: 1,
      ruleId: 2,
    });
    await press(actionRowOf(page.root));
    await press(groupNamed(page.root, "Żywność i walka"));
    await press(cellNamed(gridOf(page.root, "Czynność"), "Kopnij"));
    assert.equal(calls.length, 1);
    const next = calls[0][1];
    assert.deepEqual(
      next.groups[0].rules[1],
      rule(2, ALWAYS, { kind: "kick" }),
    );
    assert.deepEqual(idsOf(next), [[1, 2], [3]]);
    assert.deepEqual(next.tripPlan, twoGroups().tripPlan);
    // The pick of the action stays open: the page draws the editing again with the new program.
    await inAct(() => panel.update({ ...props, program: next }));
    const kopnij = cellNamed(gridOf(page.root, "Czynność"), "Kopnij");
    assert.equal(kopnij?.getAttribute("aria-pressed"), "true");
  });
});

test("each reason stands beside its greyed cell: „gałąź niewykupiona”, „wybierzesz w przejściu…”, „nie znasz jeszcze celu”, „nie ma go na tej mapie”", async () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  // D-289; the four sentences are written out as D-289 gives them.
  const open = { groupId: 1, ruleId: 1 };
  /** Opens the pick of the action on the group `group`. */
  const actionGroup = async (page, group) => {
    await press(actionRowOf(page.root));
    await press(groupNamed(page.root, group));
    return gridOf(page.root, "Czynność");
  };
  await withPage(async (page) => {
    await mountPanel(page, twoGroups(), open, { state: runningGame() });
    const grid = await actionGroup(page, "Zbieranie");
    assert.equal(reasonOf(cellNamed(grid, "Obchód")), "gałąź niewykupiona");
    assert.ok(cellNamed(grid, "Obchód").classList.contains("greyed"));
    assert.equal(reasonOf(cellNamed(grid, "Zbierz")), null);
  });
  await withPage(async (page) => {
    await mountPanel(page, twoGroups(), open);
    const grid = await actionGroup(page, "Zbieranie");
    assert.equal(
      reasonOf(cellNamed(grid, "Obchód")),
      "wybierzesz w przejściu postaci, która ją kupiła",
    );
  });
  await withPage(async (page) => {
    const state = knowing(newKnowingGame(), { items: [] });
    const { calls } = await mountPanel(page, twoGroups(), open, { state });
    const zbierz = cellNamed(await actionGroup(page, "Zbieranie"), "Zbierz");
    assert.equal(reasonOf(zbierz), "nie znasz jeszcze celu");
    await press(zbierz);
    assert.deepEqual(calls, [], "a greyed cell picks nothing");
  });
  await withPage(async (page) => {
    const mapId = "forest";
    const resources = MAPS[mapId].resources;
    MAPS[mapId].resources = resources.filter((each) => each.id !== "fiber");
    try {
      await mountPanel(page, withFirstRule(ALWAYS, ZBIERZ_PATYK), open, {
        state: runningGame(),
      });
      await press(actionRowOf(page.root));
      const targets = gridOf(page.root, "Cel czynności");
      assert.equal(
        reasonOf(cellNamed(targets, "Włókno")),
        "nie ma go na tej mapie",
      );
      assert.equal(reasonOf(cellNamed(targets, "Mech")), null);
    } finally {
      MAPS[mapId].resources = resources;
    }
  });
});

test("a value the rule holds outside the pick stands chosen and greyed, with no reason made up where none fits, and another pick changes it", async () => {
  // decision: D-289 "While the game holds no map run every discovered target may be picked, the actions of combat may be picked outside combat too, and a rule holding a value outside what may be picked shows it in the panel as picked and greyed, with its reason where one of those above fits and with none otherwise, and the player can change it."
  await withPage(async (page) => {
    const state = knowing(newKnowingGame(), {
      actions: ["explore"],
      conditions: ["always"],
      items: ["stick"],
    });
    const { calls } = await mountPanel(
      page,
      withFirstRule(ALWAYS, { kind: "kick" }),
      { groupId: 1, ruleId: 1 },
      { state },
    );
    await press(actionRowOf(page.root));
    const kopnij = cellNamed(gridOf(page.root, "Czynność"), "Kopnij");
    assert.equal(kopnij.getAttribute("aria-pressed"), "true");
    assert.ok(kopnij.classList.contains("greyed"));
    assert.equal(reasonOf(kopnij), null);
    await press(kopnij);
    assert.deepEqual(calls, []);
    await press(groupNamed(page.root, "Ruch"));
    await press(cellNamed(gridOf(page.root, "Czynność"), "Eksploruj"));
    assert.deepEqual(calls[0][1].groups[0].rules[0].action, EXPLORE);
  });
  await withPage(async (page) => {
    // „Obchód” held while the character of the map run has not bought its branch: its reason stands.
    await mountPanel(
      page,
      withFirstRule(ALWAYS, { kind: "patrol", resource: "stick" }),
      { groupId: 1, ruleId: 1 },
      { state: runningGame() },
    );
    await press(actionRowOf(page.root));
    const obchod = cellNamed(gridOf(page.root, "Czynność"), "Obchód");
    assert.equal(obchod.getAttribute("aria-pressed"), "true");
    assert.equal(reasonOf(obchod), "gałąź niewykupiona");
  });
});

// The price of the action (D-363): in the editing only, in brackets after the name, beside the time
// where the action is the value shown.
test("the price stands in the name of each action cell, a greyed one too, and the row of the rule shows no price", async () => {
  // decision: D-363 "The rule panel shows beside an action what it costs, read from the game's data, in brackets after the action's name"
  // decision: D-363 "The pieces an action uses up and the nature energy it takes stand with the names of the things in the form their count takes and the energy by its full name"
  await withPage(async (page) => {
    // „Obchód” is greyed for a character that has not bought its branch, and has no price.
    await mountPanel(
      page,
      twoGroups(),
      { groupId: 1, ruleId: 1 },
      { state: runningGame() },
    );
    await press(actionRowOf(page.root));
    await press(groupNamed(page.root, "Ogień"));
    const fire = gridOf(page.root, "Czynność");
    assert.ok(
      cellNamed(fire, "Wytwórz — ognisko (6 patyków)"),
      "the craft cell",
    );
    await press(groupNamed(page.root, "Zbieranie"));
    const gathering = gridOf(page.root, "Czynność");
    assert.ok(cellNamed(gathering, "Zbierz"), "gathering costs nothing");
    assert.equal(
      cellNamed(gathering, "Obchód").getAttribute("aria-disabled"),
      "true",
    );
    await press(groupNamed(page.root, "Żywność i walka"));
    assert.ok(
      cellNamed(gridOf(page.root, "Czynność"), "Uderz"),
      "a strike leaves the stick",
    );
  });
  await withPage(async (page) => {
    // A rule holding an action the Understanding lacks: its cell is chosen and greyed, with its price.
    await mountPanel(
      page,
      withFirstRule(ALWAYS, { kind: "craftCampfire" }),
      { groupId: 1, ruleId: 1 },
      { state: newGame() },
    );
    await press(actionRowOf(page.root));
    const cell = cellNamed(
      gridOf(page.root, "Czynność"),
      "Wytwórz — ognisko (6 patyków)",
    );
    assert.ok(cell, "the held action keeps its price");
    assert.equal(cell.getAttribute("aria-disabled"), "true");
  });
  await withPage(async (page) => {
    await mount(page, withFirstRule(ALWAYS, { kind: "craftCampfire" }));
    const row = rowOf(page.root, 1);
    assert.equal(textIn(row, ".rule-action"), "Wytwórz — ognisko");
    assert.equal(row.textContent.includes("patyków"), false);
  });
});

test("the row of the action in the editing reads its name with its price, and the time of one execution stands beside it", async () => {
  // decision: D-363 "The rule panel shows beside an action what it costs, read from the game's data, in brackets after the action's name"
  // decision: D-293 "Beside a program rule's action, in its row and in the rule panel, stands the time one carrying out of the action takes"
  await withPage(async (page) => {
    await mountPanel(
      page,
      withFirstRule(ALWAYS, { kind: "lightCampfire" }),
      { groupId: 1, ruleId: 1 },
      { state: runningGame() },
    );
    const row = actionRowOf(page.root);
    assert.equal(
      row.getAttribute("aria-label"),
      "Czynność: Zapal — ognisko (2 patyki, 10 energii natury)",
    );
    assert.equal(textIn(row.parentElement, ".rule-panel-time"), "5 min");
  });
});

test("„Wyrzuć” with an item as the target shows no price at its cell, one piece of the target's price at each target, and that price in the row of the action", async () => {
  // decision: D-363 "„Wyrzuć” with an item as the target is an action whose price its target gives too, the price of each target being one piece of it, such as „Wyrzuć — Patyk (1 patyk)”."
  // decision: D-363 "An action whose price its target gives, „Wytwórz” and „Opatrz” with an item as the target, shows no price at its cell of the pick of actions"
  await withPage(async (page) => {
    await mountPanel(
      page,
      withFirstRule(ALWAYS, { kind: "drop", item: "stick" }),
      { groupId: 1, ruleId: 1 },
      { state: runningGame() },
    );
    const row = actionRowOf(page.root);
    assert.match(
      row.getAttribute("aria-label"),
      /^Czynność: Wyrzuć — Patyk \(1 patyk\)/,
    );
    assert.equal(textIn(row.parentElement, ".rule-panel-time"), "1 min");
    await press(row);
    assert.ok(
      cellNamed(gridOf(page.root, "Czynność"), "Wyrzuć"),
      "the cell of the action shows its name with no price",
    );
    assert.ok(
      cellNamed(gridOf(page.root, "Cel czynności"), "Patyk (1 patyk)"),
      "the target shows the price of one piece",
    );
  });
});

test("a „Wyrzuć — {rzecz}” rule of the copy with none of the thing in the backpack names the lack in its row during a map run", async () => {
  // decision: D-380 "„Wyrzuć — {rzecz}” with none in the backpack reads „brakuje 1 × {rzecz}”."
  const created = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
  ).state;
  const program = twoGroups();
  program.groups[0].rules = [rule(1, ALWAYS, { kind: "drop", item: "stick" })];
  const set = setProgram(created, program).state;
  const sent = send(
    set,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
  await withPage(async (page) => {
    await mount(page, sent.run.copy.program, {
      state: sent,
      signs: ruleSigns(sent),
    });
    assert.equal(
      textIn(rowOf(page.root, 1), ".rule-reason"),
      "brakuje 1 × patyk",
    );
  });
});

test("the editing of a group holds its name and its condition and no action, its name typed stays through a redraw, and a pick of its condition changes the group", async () => {
  // decision: D-296 "A click with no movement on the header of a rule group opens the editing of the group (D-288) with the group's name and condition, and „Usuń z regułami”, which deletes the group with its rules, stands at the bottom of that editing in every layout."
  await withPage(async (page) => {
    const { panel, calls, props } = await mountPanel(page, twoGroups(), {
      groupId: 1,
      ruleId: null,
    });
    assert.deepEqual(labelsIn(panelOf(page.root)), ["Nazwa grupy", "Warunek"]);
    assert.equal(actionRowOf(page.root), null, "no row of an action");
    const name = panelOf(page.root).querySelector('input[type="text"]');
    assert.equal(name.value, "Pierwsza");
    await inAct(() => name.focus());
    await typeInto(name, "Ranek");
    await inAct(() => panel.update({ ...props, state: runningGame() }));
    assert.equal(name.value, "Ranek", "the name typed stays through a redraw");
    await key(name, "Enter");
    assert.equal(calls[0][1].groups[0].name, "Ranek");

    await press(conditionRows(page.root)[0]);
    await press(groupNamed(page.root, "Ciało"));
    await press(cellNamed(gridOf(page.root, "Warunek"), "Sytość poniżej"));
    const next = calls[1][1];
    assert.deepEqual(next.groups[0].condition.kind, "satietyBelow");
    assert.deepEqual(idsOf(next), [[1, 2], [3]]);
    await inAct(() => panel.update({ ...props, program: next }));
    assert.ok(
      numberIn(conditionOpen(page.root)),
      "the number of the new condition stands in its pick",
    );
  });
});

test("the editing of the copy says „Zmiana zeruje passę tego przejścia.”, with no word of the count, and that of a saved program says nothing", async () => {
  // decision: D-302 "The rule panel of the copy a map run carries out reads „Zmiana zeruje passę tego przejścia.”, and it says nothing of the firing counts."
  // D-302.
  await withPage(async (page) => {
    await mountPanel(
      page,
      twoGroups(),
      { groupId: 1, ruleId: 1 },
      { copy: true },
    );
    assert.equal(
      textIn(panelOf(page.root), ".rule-panel-note"),
      "Zmiana zeruje passę tego przejścia.",
    );
    assert.doesNotMatch(panelOf(page.root).textContent, /Wykonano|licz/);
  });
  await withPage(async (page) => {
    await mountPanel(page, twoGroups(), { groupId: 1, ruleId: 1 });
    assert.equal(panelOf(page.root).querySelector(".rule-panel-note"), null);
    assert.doesNotMatch(panelOf(page.root).textContent, /passę/);
  });
});

test("„Gotowe”, „← Program” and Escape ask to close the editing, it holds no „✕”, and with nothing open it draws nothing", async () => {
  // decision: D-306 "„Gotowe”, „← Program” and Escape close the editing and bring back the list of the program, as „Usuń regułę” does once it has deleted the rule, and closing confirms a number typed as leaving its field does."
  await withPage(async (page) => {
    const { calls } = await mountPanel(page, twoGroups(), {
      groupId: 1,
      ruleId: 1,
    });
    const named = (text) =>
      [...panelOf(page.root).querySelectorAll("button")].find(
        (button) => button.textContent === text,
      );
    assert.equal(named("✕"), undefined, "no „✕” in the editing");
    await press(named("Gotowe"));
    await press(named("← Program"));
    await key(page.document.activeElement, "Escape");
    assert.deepEqual(calls, [["close"], ["close"], ["close"]]);
  });
  await withPage(async (page) => {
    await mountPanel(page, twoGroups(), null);
    assert.equal(panelOf(page.root), null);
  });
});

test("another rule given to the editing is shown with no pick open, and the pick of the rule left does not follow it", async () => {
  // decision: D-306 "A click with no movement anywhere on a program rule's row, on its text and on its empty strip alike, opens the editing of the rule (D-288) with no pick open and moves no rule."
  await withPage(async (page) => {
    const program = withFirstRule(ZAPAS_8_PATYK, ZBIERZ_PATYK);
    const { panel, props } = await mountPanel(page, program, {
      groupId: 1,
      ruleId: 1,
    });
    await press(actionRowOf(page.root));
    assert.ok(
      gridOf(page.root, "Czynność"),
      "precondition: a pick stands open",
    );
    await inAct(() =>
      panel.update({ ...props, open: { groupId: 2, ruleId: 3 } }),
    );
    assert.equal(gridOf(page.root, "Czynność"), null, "no pick of the action");
    assert.equal(conditionOpen(page.root), null, "no pick of a condition");
    assert.equal(cellsIn(panelOf(page.root)).length, 0, "no cell stands");
    assert.equal(
      actionRowOf(page.root).getAttribute("aria-label"),
      "Czynność: Eksploruj",
    );
  });
});
