// Where the editing of a rule and of a rule group stands (D-288, D-296, D-306, D-350, D-336, D-311,
// D-171) on jsdom through tests/view/page-document.mjs (D-264): in place of the list of rules in the
// area of the program, on Programy and on the screen of a map run, with the program panel built and
// wired as the game view wires it. They stand against no code yet: Slice 21 puts the editing where
// they read it. The contract they hold it to, beside the classes that stand today (`.rule-panel` for
// the editing, `.rule-panel-crumb` for its breadcrumb, `.rule-list` for the list of rules with its
// rows `[data-rule]` and headers `.rule-list-header`, its line over it („… od góry …”, found by its
// text), the bar of the copy (its line „Niezapisane zmiany.” and its three buttons, found by their
// text), `.program-list` for the list of programs):
//   - while the editing stands the panel draws no `.rule-list` and nothing of what stands in it, and no
//     bar of the copy; the list of programs, the sentence `.program-run-note` and the section
//     `.trip-plan` stand as they do beside the list;
//   - once the editing closes the list stands again and the row it opened from, or the header of its
//     group where that group is folded, is scrolled into sight with `scrollIntoView` and takes the
//     focus.
// How the editing looks in the phone layout and on a real screen is the browser check's (D-88).
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { createProgram } from "../../dist/browser/sim/programs.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const rule = (id, condition, action) => ({ id, condition, action });
// The first character a new game creates takes the id 1; the forest is the first map sent to.
const SENT = { mapId: "forest", characterId: 1 };
const REAL_MS = 1760000000000;
const SCREENS = ["programs", "run"];

/** Two groups: „Pierwsza” with rules 1 and 2, „Druga” with rule 3. */
function twoGroups() {
  return {
    groups: [
      {
        id: 1,
        name: "Pierwsza",
        condition: ALWAYS,
        rules: [
          rule(1, { kind: "itemBelow", item: "stick", value: 8 }, EXPLORE),
          rule(2, ALWAYS, EXPLORE),
        ],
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

/** A game whose program 1 is `twoGroups`, with the character Ala in the team. */
function gameWith() {
  const programmed = setProgram(
    withEdgeSolved(newKnowingGame()),
    twoGroups(),
  ).state;
  return createCharacter(programmed, "Ala").state;
}

/** `gameWith`, the state of a map run going on whose copy is `twoGroups`. */
const runningWith = () => send(gameWith(), SENT, REAL_MS).state;

/** The state a screen of `mode` starts from: a map run going on is the copy of the screen of a map run. */
const startFor = (mode) => (mode === "run" ? runningWith() : gameWith());

/** A reading of the state of the screen Przejście, whose question the case puts and takes away. */
function questionReading() {
  let snapshot = { question: null, windowShown: false };
  const listeners = new Set();
  const set = (question) => {
    snapshot = { question, windowShown: false };
    for (const listener of [...listeners]) listener();
  };
  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    snapshot: () => snapshot,
    ask: () => set({ resume: false, opens: null }),
    drop: () => set(null),
  };
}

/**
 * The panel of `mode` built in the page and wired as the game view wires it: an edit of the copy is
 * `setProgram`, each result drawn at once. `question` is the reading of the screen Przejście a panel
 * of a map run draws the question „Zapisać, odrzucić, wrócić?” from.
 */
async function wiredPanel({ root }, start, mode, question = null) {
  const game = { state: start, panel: null };
  const controls = {
    editCopy(program) {
      game.state = setProgram(game.state, program).state;
      game.panel.update(game.state, []);
    },
    editProgram() {},
  };
  game.panel = createProgramPanel(
    controls,
    mode,
    undefined,
    question === null
      ? null
      : {
          state: question,
          answers: { saveAndEnd() {}, discardAndEnd() {}, back() {} },
        },
  );
  game.root = game.panel.element;
  root.append(game.panel.element);
  await inAct(() => game.panel.update(game.state, []));
  return game;
}

/** A recorder of what the page scrolls: jsdom has no `scrollIntoView`, so the page gets one that notes it. */
function recordScrolls(window) {
  const scrolls = [];
  window.Element.prototype.scrollIntoView = function scrollIntoView(options) {
    scrolls.push({ element: this, options });
  };
  return scrolls;
}

const rowOf = (root, id) => root.querySelector(`[data-rule="${id}"]`);
const headerOf = (root, id) =>
  root.querySelector(`[data-group="${id}"] .rule-list-header`);
const editingOf = (root) => root.querySelector(".rule-panel");
const listOf = (root) => root.querySelector(".rule-list");
const crumbOf = (root) =>
  editingOf(root)?.querySelector(".rule-panel-crumb")?.textContent ?? null;
const buttonNamed = (root, text) =>
  [...root.querySelectorAll("button")].find(
    (button) => button.textContent === text,
  );
const foldButton = (root, groupId, label) =>
  root.querySelector(`[data-group="${groupId}"] button[aria-label="${label}"]`);
const programList = (root) =>
  root.querySelector('select[aria-label="Program:"]');
const positions = (select) =>
  [...select.options].map((option) => option.textContent);
/** The elements of `root` in document order. */
const inOrder = (root) => [root, ...root.querySelectorAll("*")];
/** Whether `root` shows `text` anywhere, whatever the white space between its words. */
const shows = (root, text) =>
  root.textContent.replace(/\s+/g, " ").includes(text);
const SAVE_BUTTONS = [
  "Zapisz w programie",
  "Zapisz jako nowy program",
  "Porzuć zmiany",
];

/** Sends a key to `target` inside act, as the keyboard does. */
function key(target, name) {
  const { KeyboardEvent } = target.ownerDocument.defaultView;
  return inAct(() =>
    target.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: name,
        bubbles: true,
        cancelable: true,
      }),
    ),
  );
}

/** The ways to open the editing of rule 1 and of group 1, each by a click on a part of the row or header. */
const OPENERS = [
  [
    "the text of a rule's row",
    (root) => rowOf(root, 1).querySelector(".rule-condition"),
    "Grupa 1 „Pierwsza” › Reguła 1.1",
  ],
  [
    "the number of a rule's row",
    (root) => rowOf(root, 1).querySelector(".rule-number"),
    "Grupa 1 „Pierwsza” › Reguła 1.1",
  ],
  [
    "the empty strip of a rule's row",
    (root) => rowOf(root, 1),
    "Grupa 1 „Pierwsza” › Reguła 1.1",
  ],
  [
    "the name on the header of a group",
    (root) => headerOf(root, 1).querySelector(".rule-list-name"),
    "Grupa 1 „Pierwsza”",
  ],
  [
    "the empty strip of the header of a group",
    (root) => headerOf(root, 1),
    "Grupa 1 „Pierwsza”",
  ],
];

// Breaks: a click on the text, the number or the strip of a row, or on a header, that opens the
// editing among the rows of the list, or in a place the list leaves in sight; the collapser opening a
// group's editing instead of folding it.
for (const mode of SCREENS) {
  test(`a click with no movement on a rule's row, on its text, number and empty strip, or on a group's header outside its collapser, puts the editing in place of the list (${mode})`, async () => {
    // decision: D-288 "A rule's row reads as a sentence, and a click on it or on the header of a rule group puts the editing of that rule or group in place of the list of rules, in the area of the program on both screens and in both layouts"
    // decision: D-306 "A click with no movement anywhere on a program rule's row, on its text and on its empty strip alike, opens the editing of the rule (D-288) with no pick open and moves no rule."
    // decision: D-296 "A click with no movement on the header of a rule group opens the editing of the group (D-288) with the group's name and condition"
    // decision: D-296 "A tap or a click anywhere on the header outside its buttons opens the group, at its centre and on its text as well."
    for (const [part, target, crumb] of OPENERS) {
      await withPage(async (page) => {
        const game = await wiredPanel(page, startFor(mode), mode);
        assert.ok(listOf(game.root), `precondition (${part}): the list stands`);
        await press(target(game.root));
        assert.equal(crumbOf(game.root), crumb, `opened from ${part}`);
        assert.equal(listOf(game.root), null, `no list beside it (${part})`);
        assert.equal(rowOf(game.root, 1), null, `no row stands (${part})`);
        assert.equal(headerOf(game.root, 1), null, `no header (${part})`);
        await press(buttonNamed(editingOf(game.root), "← Program"));
        assert.equal(editingOf(game.root), null, `closed (${part})`);
        assert.ok(listOf(game.root), `the list is back (${part})`);
      });
    }
    await withPage(async (page) => {
      const game = await wiredPanel(page, startFor(mode), mode);
      await press(foldButton(game.root, 1, "Zwiń grupę"));
      assert.equal(editingOf(game.root), null, "the collapser opens nothing");
      assert.ok(listOf(game.root), "the list stands");
      assert.equal(rowOf(game.root, 1), null, "the group is folded");
    });
  });
}

// Breaks: the editing opened over the list with its rows left in sight, with a second editing
// reachable by a click on another row.
for (const mode of SCREENS) {
  test(`while the editing stands no row of another rule stands, and another rule opens after „Gotowe” or „← Program” (${mode})`, async () => {
    // decision: D-288 "A rule's row reads as a sentence, and a click on it or on the header of a rule group puts the editing of that rule or group in place of the list of rules, in the area of the program on both screens and in both layouts"
    await withPage(async (page) => {
      const game = await wiredPanel(page, startFor(mode), mode);
      await press(rowOf(game.root, 1).querySelector(".rule-condition"));
      assert.equal(crumbOf(game.root), "Grupa 1 „Pierwsza” › Reguła 1.1");
      for (const id of [1, 2, 3])
        assert.equal(rowOf(game.root, id), null, `row ${id} stands not`);
      assert.equal(
        game.root.querySelectorAll(".rule-panel").length,
        1,
        "one editing",
      );
      await press(buttonNamed(editingOf(game.root), "Gotowe"));
      await press(rowOf(game.root, 3).querySelector(".rule-condition"));
      assert.equal(crumbOf(game.root), "Grupa 2 „Druga” › Reguła 2.1");
      await press(buttonNamed(editingOf(game.root), "← Program"));
      await press(rowOf(game.root, 2).querySelector(".rule-condition"));
      assert.equal(crumbOf(game.root), "Grupa 1 „Pierwsza” › Reguła 1.2");
    });
  });
}

// Breaks: the sentence about a map run or the section of the trip plan going with the list, or put
// under the editing, or not back over the list.
test("on Programy the sentence about the map run and the section „Plan wyprawy” stand over the editing, as they stand over the list", async () => {
  // decision: D-166 "That program is always a saved one, never the copy: while a manual map run goes on, or has ended and waits for „Restart” or „Zakończ”, „Zmiany tutaj nie dotykają przejścia na mapie {mapa}.” stands above the editor of a map program, and „Przełącz postać na ten program” stands on the screen of a map run alone"
  // decision: D-180 "The screen Programy shows for a map program a section „Plan wyprawy” folded to a line of icons between the program's name and its rules, with the lists „Zabierz” and „Wynieś”"
  await withPage(async (page) => {
    const game = await wiredPanel(page, runningWith(), "programs");
    const standing = (...selectors) => {
      const order = inOrder(game.root);
      return selectors.map((selector) =>
        order.findIndex((element) => element.matches(selector)),
      );
    };
    const [note, plan, list] = standing(
      ".program-run-note",
      ".trip-plan",
      ".rule-list",
    );
    assert.ok(note >= 0 && plan > note && list > plan, "over the list");
    await press(rowOf(game.root, 1).querySelector(".rule-condition"));
    const [noteOpen, planOpen, editing] = standing(
      ".program-run-note",
      ".trip-plan",
      ".rule-panel",
    );
    assert.ok(noteOpen >= 0, "the sentence stands");
    assert.ok(planOpen > noteOpen, "the section stands under it");
    assert.ok(editing > planOpen, "the editing stands under the section");
    assert.equal(
      game.root.querySelector(".program-run-note").textContent,
      "Zmiany tutaj nie dotykają przejścia na mapie Las.",
    );
    assert.equal(
      game.root.querySelector(".trip-plan-line h3").textContent,
      "Plan wyprawy: pusty",
    );
    assert.equal(listOf(game.root), null, "no list stands");
    await press(buttonNamed(editingOf(game.root), "Gotowe"));
    const [noteBack, planBack, listBack] = standing(
      ".program-run-note",
      ".trip-plan",
      ".rule-list",
    );
    assert.ok(
      noteBack >= 0 && planBack > noteBack && listBack > planBack,
      "back over the list",
    );
  });
});

// Breaks: the bar of the copy, the line over the list or a sentence of its foot standing under or
// beside the editing, not coming back with the list, or the list of programs losing the mark of the
// copy's unsaved changes, or not showing the change made in the editing.
test("while the editing stands the bar „Niezapisane zmiany” with its three buttons and the line over the list go, the list of programs names the copy by its unsaved changes, and the bar and the line come back with the list", async () => {
  // decision: D-171 "While the editing of a rule or a rule group stands in place of the list of rules (D-288), the line „Niezapisane zmiany.” with „Zapisz w programie”, „Zapisz jako nowy program” and „Porzuć zmiany” does not stand, and it comes back with the list."
  // decision: D-166 "On the screen of a map run the program panel shows the copy, and its select list holds at its top the program the copy belongs to, under its name, or as „{program name} — niezapisane zmiany” while the copy has unsaved changes"
  // decision: D-93 "On Programy and on the screen of a map run the list of rules stands under the line „sprawdzany od góry — wygrywa pierwsza grupa i pierwsza reguła w niej, których warunek jest spełniony”, and during a manual map run every program rule of the copy the map run carries out shows how many times it fired in that map run, written as „Wykonano {n}×”"
  await withPage(async (page) => {
    const game = await wiredPanel(page, runningWith(), "run");
    assert.deepEqual(positions(programList(game.root)), ["Program"]);
    assert.ok(shows(game.root, "od góry"), "the line stands");
    await press(headerOf(game.root, 2));
    assert.ok(programList(game.root), "the list of programs stands");
    assert.equal(shows(game.root, "od góry"), false, "the line is gone");
    assert.equal(
      buttonNamed(game.root, "zwiń wszystkie"),
      undefined,
      "so is the button that folds every group",
    );
    assert.equal(shows(game.root, "Przytrzymaj regułę"), false);

    const field = editingOf(game.root).querySelector(
      'input[aria-label="Nazwa grupy"]',
    );
    await inAct(() => field.focus());
    await typeInto(field, "Nowa");
    await key(field, "Enter");
    assert.equal(game.state.run.copy.program.groups[1].name, "Nowa");
    assert.deepEqual(
      positions(programList(game.root)),
      ["Program — niezapisane zmiany"],
      "the copy is named by its unsaved changes",
    );
    assert.equal(shows(game.root, "Niezapisane zmiany."), false, "no line");
    for (const text of SAVE_BUTTONS)
      assert.equal(buttonNamed(game.root, text), undefined, `no ${text}`);

    await press(buttonNamed(editingOf(game.root), "Gotowe"));
    assert.ok(shows(game.root, "Niezapisane zmiany."), "the line is back");
    for (const text of SAVE_BUTTONS)
      assert.equal(buttonNamed(game.root, text).disabled, false, text);
    assert.ok(shows(game.root, "od góry"), "and the line over the list");
    assert.deepEqual(positions(programList(game.root)), [
      "Program — niezapisane zmiany",
    ]);
  });
});

// Breaks: the editing that outlives the program shown on Programy, or comes back when the first
// program is shown again, or one that another program's showing leaves with no list under it.
test("on Programy another program shown closes the editing and the list of that program stands, and the editing is not carried back", async () => {
  await withPage(async (page) => {
    const game = await wiredPanel(
      page,
      createProgram(gameWith()).state,
      "programs",
    );
    await press(rowOf(game.root, 1).querySelector(".rule-condition"));
    assert.equal(listOf(game.root), null, "precondition: the editing stands");
    await inAct(() => game.panel.showProgram(1));
    assert.ok(editingOf(game.root), "the program shown again changes nothing");
    await inAct(() => game.panel.showProgram(2));
    assert.equal(editingOf(game.root), null, "closed");
    assert.ok(listOf(game.root), "the list stands");
    assert.equal(
      rowOf(game.root, 1),
      null,
      "that of program 2, with no rule 1",
    );
    await inAct(() => game.panel.showProgram(1));
    assert.equal(editingOf(game.root), null, "not carried back");
    assert.ok(rowOf(game.root, 1), "the list of program 1 stands");
  });
});

// Breaks: a list that comes back with a group unfolded or folded that the editing found otherwise,
// a row, or a header of a folded group, left out of sight, and a focus left on the page.
for (const mode of SCREENS) {
  test(`once the editing closes the list stands with its groups folded as at opening, scrolled so that the row, or the header of its folded group, is in sight (${mode})`, async () => {
    // decision: D-350 "The editing of a rule takes the place of the list whether or not the rule group of its rule is folded, and folding, which stands on the list alone, changes nothing of an open editing."
    // decision: D-350 "Once the editing closes, the list stands with the rule groups folded as they were when it opened, scrolled so that the row of the rule, or the header of its group where the group is folded, stands in sight."
    await withPage(async (page) => {
      const scrolls = recordScrolls(page.window);
      const game = await wiredPanel(page, startFor(mode), mode);
      const scrolled = (element) =>
        scrolls.some((scroll) => scroll.element === element);
      await press(foldButton(game.root, 2, "Zwiń grupę"));
      assert.equal(rowOf(game.root, 3), null, "precondition: group 2 folded");

      await press(rowOf(game.root, 1).querySelector(".rule-condition"));
      assert.equal(rowOf(game.root, 3), null, "the editing unfolds nothing");
      scrolls.length = 0;
      await press(buttonNamed(editingOf(game.root), "Gotowe"));
      assert.ok(rowOf(game.root, 1), "group 1 stands unfolded");
      assert.equal(rowOf(game.root, 3), null, "group 2 stands folded still");
      assert.equal(
        foldButton(game.root, 2, "Rozwiń grupę").getAttribute("aria-expanded"),
        "false",
      );
      assert.ok(scrolled(rowOf(game.root, 1)), "the row is in sight");
      assert.equal(page.document.activeElement, rowOf(game.root, 1));

      await press(headerOf(game.root, 2));
      assert.equal(crumbOf(game.root), "Grupa 2 „Druga”");
      scrolls.length = 0;
      await press(buttonNamed(editingOf(game.root), "← Program"));
      assert.equal(rowOf(game.root, 3), null, "group 2 stands folded still");
      assert.ok(scrolled(headerOf(game.root, 2)), "the header is in sight");
      assert.equal(page.document.activeElement, headerOf(game.root, 2));
    });
  });
}

// Breaks: a click on „Teraz” or „Potem” that scrolls the list the editing leaves out of the page, or
// closes the editing to show the row it names, or an editing that makes the scroll of the list
// stand no more once it is closed.
test("a click on „Teraz” or „Potem” scrolls nothing while the editing stands, and leaves it open", async () => {
  // decision: D-336 "While the editing of a rule or a rule group stands in place of the list of rules (D-288), the click scrolls nothing and the editing stays open."
  await withPage(async (page) => {
    const scrolls = recordScrolls(page.window);
    const game = await wiredPanel(page, runningWith(), "run");
    await inAct(() => game.panel.scrollToRule(2));
    assert.deepEqual(
      scrolls.map((scroll) => scroll.element.getAttribute("data-rule")),
      ["2"],
      "precondition: with the list standing the click scrolls to the row",
    );

    await press(rowOf(game.root, 3).querySelector(".rule-condition"));
    const editing = editingOf(game.root);
    scrolls.length = 0;
    await inAct(() => game.panel.scrollToRule(2));
    await inAct(() => game.panel.scrollToRule(1));
    assert.equal(scrolls.length, 0, "nothing scrolls");
    assert.equal(editingOf(game.root), editing, "the editing stays open");
    assert.equal(crumbOf(game.root), "Grupa 2 „Druga” › Reguła 2.1");
    assert.equal(listOf(game.root), null, "no list stands");
  });
});

// Breaks: an editing that stays open under the question, the question that does not leave the list
// behind it, or an editing that opens again by itself once the question goes.
test("the question „Zapisać, odrzucić, wrócić?” closes the editing and the list stands, and the editing stays closed once the question goes", async () => {
  // decision: D-311 "The editing of a rule or a rule group belongs to the area of the program: it is not seen while the end-of-run window stands and stands again as it was once that window closes, and it closes when the question „Zapisać, odrzucić, wrócić?” of D-173 appears, so that the question is seen and takes the focus."
  await withPage(async (page) => {
    const reading = questionReading();
    const game = await wiredPanel(page, runningWith(), "run", reading);
    await press(rowOf(game.root, 1).querySelector(".rule-condition"));
    assert.equal(listOf(game.root), null, "precondition: the editing stands");
    await inAct(() => reading.ask());
    assert.ok(game.root.querySelector(".end-question"), "the question stands");
    assert.equal(editingOf(game.root), null, "the editing closed");
    assert.ok(listOf(game.root), "the list stands under the question");
    await inAct(() => reading.drop());
    assert.equal(game.root.querySelector(".end-question"), null);
    assert.equal(editingOf(game.root), null, "closed still after „Wróć”");
    assert.ok(listOf(game.root), "the list stands");
  });
});
