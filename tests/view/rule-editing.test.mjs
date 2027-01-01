// The editing of a rule and of a rule group in the program editor (D-288, D-296, D-303, D-306, D-507)
// on jsdom through tests/view/page-document.mjs (D-264): the program panel built and wired as the
// game view wires it, each control a real simulation call. The editing is the element `.rule-panel`;
// its parts are found by what they say and by the order they stand in, and its look by what the
// game's own stylesheets declare for them, since jsdom lays nothing out. The look in both layouts, the
// bar that stays at the top of the column while it scrolls, and a real tap are the browser check's
// (D-88).
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { hatchets } from "../sim/order-fixture.mjs";
import { test } from "node:test";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { editProgram } from "../../dist/browser/sim/programs.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { declared, rulesUnder } from "./stylesheet-rules.mjs";
import { withLaidMap } from "../sim/laid-map.mjs";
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
const COPY_NOTE = "Zmiana zeruje passę tego przejścia.";
const ORDER_NOTE = "Zmiana zeruje passę i licznik zamówienia.";
const FED_NOTE = "Zmiana zeruje passę i czas najedzonych wędrowców.";
// Forest laid as an order: its solving condition asks for three stone hatchets made there.
const ORDER = { solving: { ...MAPS.forest.solving, ...hatchets(3) } };
// Forest laid with the solving condition of Las — rozstaje, which asks that those fed stay fed (D-136),
// and with those fed there, whom the warning names (D-302).
const FED = {
  solving: MAPS.forestCrossroads.solving,
  fed: MAPS.forestCrossroads.fed,
};
const GROUP_SENTENCE =
  "Gdy warunek grupy nie jest spełniony, program pomija wszystkie jej reguły.";

/** Two groups: „Pierwsza” with rule 1, „Zapas poniżej 8 szt. · Patyk → Eksploruj”, and rule 2; „Druga” with rule 3. */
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

/** A game whose program 1 is `program`, with the character Ala in the team. */
function gameWith(program = twoGroups()) {
  const programmed = setProgram(
    withEdgeSolved(newKnowingGame()),
    program,
  ).state;
  return createCharacter(programmed, "Ala").state;
}

/** A game with a map run going on, whose copy is `program`. */
const runningWith = (program = twoGroups()) =>
  send(gameWith(program), SENT, REAL_MS).state;

/** A reading of the state of the screen Przejście whose question the case puts by `ask`. */
function questionReading() {
  let snapshot = { question: null, windowShown: false };
  const listeners = new Set();
  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    snapshot: () => snapshot,
    ask() {
      snapshot = {
        question: { resume: false, opens: null },
        windowShown: false,
      };
      for (const listener of [...listeners]) listener();
    },
  };
}

/**
 * The panel of `mode` built in the page and wired as the game view wires it: an edit of the copy is
 * `setProgram`, an edit of a saved program `editProgram`, each result drawn at once.
 */
async function wiredPanel({ root }, start, mode, question = null) {
  const game = { state: start, panel: null };
  const apply = (result) => {
    game.state = result.state;
    game.panel.update(game.state, result.events);
  };
  const controls = {
    editCopy(program) {
      apply(setProgram(game.state, program));
    },
    editProgram(programId, program) {
      apply(editProgram(game.state, programId, program));
    },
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

/** Gives the page the game's own stylesheets, as the first of its sheets, which `declared` reads. */
function withStyles({ document }) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
}

const rowOf = (root, id) => root.querySelector(`[data-rule="${id}"]`);
const headerOf = (root, id) =>
  root.querySelector(`[data-group="${id}"] .rule-list-header`);
const editingOf = (root) => root.querySelector(".rule-panel");
const buttonNamed = (root, text) =>
  [...root.querySelectorAll("button")].find(
    (button) => button.textContent === text,
  );
/** The rows of the condition in the editing: the button of each, which opens its pick. */
const conditionRows = (root) => [
  ...editingOf(root).querySelectorAll(".condition-body > .button"),
];
const actionRowOf = (root) =>
  editingOf(root).querySelector('button[aria-label^="Czynność"]');
const idsOf = (program) =>
  program.groups.map((group) => group.rules.map((each) => each.id));
const openRule = (root, id) =>
  press(rowOf(root, id).querySelector(".rule-condition"));
const programOf = (game) => game.state.programs[0].program;

/** `text` with each run of white space as one space and none at its ends. */
const squash = (text) => text.replace(/\s+/g, " ").trim();

/** The deepest elements of `root` whose text, squashed, `is` what the case asks. */
function withText(root, is) {
  const found = [...root.querySelectorAll("*")].filter((element) =>
    is(squash(element.textContent)),
  );
  return found.filter(
    (element) =>
      !found.some((other) => other !== element && element.contains(other)),
  );
}

/** The deepest element of `root` whose text is `text`, or null. */
const textElement = (root, text) =>
  withText(root, (shown) => shown === text)[0] ?? null;

/** The elements from `element` up to the editing `root`, which is left out. */
function upTo(element, root) {
  const chain = [];
  for (
    let part = element;
    part !== null && part !== root;
    part = part.parentElement
  )
    chain.push(part);
  return chain;
}

/** Whether `second` stands after `first` in the document. */
const follows = (first, second) =>
  (first.compareDocumentPosition(second) & 4) !== 0;

/**
 * The colour the game's stylesheet gives the frame of `element`: the last rule that matches it and
 * names the colour of its frame, as „border-color” or at the end of „border”.
 */
function frameColour(element) {
  let colour = null;
  for (const each of rulesUnder(element.ownerDocument, null)) {
    if (each.selectorText === undefined || !element.matches(each.selectorText))
      continue;
    const longhand = each.style.getPropertyValue("border-color");
    const border = each.style.getPropertyValue("border");
    if (longhand !== "") colour = longhand;
    else if (border !== "")
      colour = /(var\(--[\w-]+\)|[#\w-]+)\s*$/.exec(border)?.[1] ?? null;
  }
  return colour;
}

/** Sends a key to `target` inside act, as the keyboard does. */
function key(target, name) {
  assert.ok(target, "what the case presses a key on stands");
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

// Breaks: the editing framed in `divider`, on a ground other than `panel`, casting a shadow, or still
// lying over the rows of the list from a place of its own as the window does.
test("the editing of a rule stands on `panel` framed in `accent`, casts no shadow and lies over nothing", async () => {
  // decision: D-288 "The editing of a rule, on `panel` framed in `accent`, holds at its top „← Program” and the breadcrumb „Grupa {n} „{nazwa}” › Reguła {n.m}”, under them the rule as one sentence on `highlight`, „Gdy {warunek}, postać robi: {czynność}.”, under it, in the copy, what stops it (D-1371), then the sections „Kiedy”, holding the condition, and „Co robi”, holding the action, each under a small `accent` heading, and at its bottom „Usuń regułę”"
  await withPage(async (page) => {
    withStyles(page);
    const game = await wiredPanel(page, gameWith(), "programs");
    await openRule(game.root, 1);
    const editing = editingOf(game.root);
    assert.ok(editing, "the editing of the rule stands");
    assert.equal(declared(editing, "background"), "var(--panel)");
    assert.equal(frameColour(editing), "var(--accent)");
    const shadow = declared(editing, "box-shadow");
    assert.ok(
      shadow === null || shadow === "none",
      "no shadow, since it lies over nothing",
    );
    const position = declared(editing, "position");
    assert.ok(
      position !== "absolute" && position !== "fixed",
      "the editing stands in the column, over no row",
    );
  });
});

// Breaks: „← Program” and the breadcrumb that are one button, or no text; the bar that scrolls away
// with the content; the bottom pinned with the bar; the old „✕”, the arrows or the heading of the window left.
test("the editing of a rule opens with „← Program” and the breadcrumb „Grupa 1 „Pierwsza” › Reguła 1.2”, as text and not a button, in a bar pinned to the top of the column, and holds no „✕” and no arrow", async () => {
  // decision: D-288 "The editing of a rule, on `panel` framed in `accent`, holds at its top „← Program” and the breadcrumb „Grupa {n} „{nazwa}” › Reguła {n.m}”, under them the rule as one sentence on `highlight`, „Gdy {warunek}, postać robi: {czynność}.”, under it, in the copy, what stops it (D-1371), then the sections „Kiedy”, holding the condition, and „Co robi”, holding the action, each under a small `accent` heading, and at its bottom „Usuń regułę”"
  await withPage(async (page) => {
    withStyles(page);
    const game = await wiredPanel(page, gameWith(), "programs");
    await openRule(game.root, 2);
    const editing = editingOf(game.root);
    const back = buttonNamed(editing, "← Program");
    assert.ok(back, "„← Program” stands");
    const crumb = textElement(editing, "Grupa 1 „Pierwsza” › Reguła 1.2");
    assert.ok(crumb, "the breadcrumb stands as one text");
    assert.equal(
      crumb.closest("button, a, [role='button']"),
      null,
      "the breadcrumb is text, not a button",
    );
    const bar = upTo(back, editing).find(
      (part) => declared(part, "position") === "sticky",
    );
    assert.ok(bar, "„← Program” stands in a part pinned by `position: sticky`");
    // At the top edge of the window while no journey waits; under the row of one that does (D-1472).
    assert.equal(declared(bar, "top"), "var(--journey-sign-cover, 0px)");
    assert.ok(bar.contains(crumb), "the breadcrumb stands in the same bar");
    assert.ok(
      editing.firstElementChild.contains(bar),
      "the bar is the first thing of the editing",
    );

    const done = buttonNamed(editing, "Gotowe");
    for (const part of upTo(done, editing))
      assert.ok(
        !["sticky", "fixed"].includes(declared(part, "position")),
        "the bottom scrolls with the content",
      );
    for (const text of ["✕", "↑", "↓", "W górę", "W dół", "Zamknij okno"])
      assert.equal(
        buttonNamed(editing, text) ??
          editing.querySelector(`button[aria-label="${text}"]`),
        null,
        `no „${text}” in the editing`,
      );
  });
});

// Breaks: a sentence left out, not on `highlight`, or written with a condition other than the rule's;
// an action named other than by its name.
test("under the bar the rule reads as one sentence on `highlight`, „Gdy {warunek}, postać robi: {czynność}.”", async () => {
  // decision: D-288 "The editing of a rule, on `panel` framed in `accent`, holds at its top „← Program” and the breadcrumb „Grupa {n} „{nazwa}” › Reguła {n.m}”, under them the rule as one sentence on `highlight`, „Gdy {warunek}, postać robi: {czynność}.”, under it, in the copy, what stops it (D-1371), then the sections „Kiedy”, holding the condition, and „Co robi”, holding the action, each under a small `accent` heading, and at its bottom „Usuń regułę”"
  await withPage(async (page) => {
    withStyles(page);
    const game = await wiredPanel(page, gameWith(), "programs");
    await openRule(game.root, 1);
    const editing = editingOf(game.root);
    const [sentence, ...others] = withText(editing, (shown) =>
      /^Gdy .+, postać robi: .+\.$/.test(shown),
    );
    assert.ok(sentence, "the sentence stands");
    assert.equal(others.length, 0, "one sentence stands");
    const text = squash(sentence.textContent);
    assert.ok(text.startsWith("Gdy "));
    // Whether the condition and the action begin with a capital here is the editing's to choose.
    assert.equal(
      text.toLowerCase(),
      "gdy zapas poniżej 8 szt. · patyk, postać robi: eksploruj.",
    );
    assert.ok(
      upTo(sentence, editing).some(
        (part) => declared(part, "background") === "var(--highlight)",
      ),
      "the sentence stands on `highlight`",
    );
    assert.ok(
      follows(buttonNamed(editing, "← Program"), sentence),
      "under the bar",
    );
    assert.ok(follows(sentence, textElement(editing, "Kiedy")), "over „Kiedy”");
  });
});

// Breaks: a condition of several parts written in the sentence in a form other than that of the row —
// the word of the connective, the brackets — or on several lines.
test("the sentence holds a condition of several parts in the form of the row, „A i (B lub C)”, on one line of text", async () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several as one sentence that wraps with the width, such as „A i (B lub C)”, the word of the connective, „i” or „lub”, between its parts and a bracket in round brackets in the text, and in the row of a rule the action „→ …” under the condition. The sentence at the top of the editing and the chronicle give it in the same form."
  await withPage(async (page) => {
    const program = twoGroups();
    program.groups[0].rules[0] = rule(
      1,
      {
        connective: "all",
        parts: [
          { kind: "itemBelow", item: "stick", value: 5, opposite: true },
          {
            connective: "any",
            parts: [
              { kind: "itemBelow", item: "berry", value: 2, opposite: true },
              { kind: "temperatureBelow", value: 36 },
            ],
          },
        ],
      },
      EXPLORE,
    );
    const game = await wiredPanel(page, gameWith(program), "programs");
    await openRule(game.root, 1);
    const [sentence] = withText(editingOf(game.root), (shown) =>
      /^Gdy .+, postać robi: .+\.$/.test(shown),
    );
    assert.ok(sentence, "the sentence stands");
    assert.equal(
      squash(sentence.textContent).toLowerCase(),
      "gdy zapas co najmniej 5 szt. · patyk i (zapas co najmniej 2 szt. · jagoda lub temperatura poniżej 36 °c), postać robi: eksploruj.",
    );
  });
});

// Breaks: a section without its small heading, a heading in the colour of the text or in no spacing of
// the letters, a section holding the other's part, or the sections in another order.
test("the sections „Kiedy” and „Co robi” stand under small headings in `accent`, in capitals with the spacing of the words „Teraz” and „Potem”, the condition in the first and the action in the second", async () => {
  // decision: D-288 "The editing of a rule, on `panel` framed in `accent`, holds at its top „← Program” and the breadcrumb „Grupa {n} „{nazwa}” › Reguła {n.m}”, under them the rule as one sentence on `highlight`, „Gdy {warunek}, postać robi: {czynność}.”, under it, in the copy, what stops it (D-1371), then the sections „Kiedy”, holding the condition, and „Co robi”, holding the action, each under a small `accent` heading, and at its bottom „Usuń regułę”"
  await withPage(async (page) => {
    withStyles(page);
    const game = await wiredPanel(page, gameWith(), "programs");
    await openRule(game.root, 1);
    const editing = editingOf(game.root);
    const when = textElement(editing, "Kiedy");
    const does = textElement(editing, "Co robi");
    assert.ok(when, "the heading „Kiedy” stands");
    assert.ok(does, "the heading „Co robi” stands");
    for (const heading of [when, does]) {
      assert.equal(heading.closest("button"), null);
      assert.equal(declared(heading, "color"), "var(--accent)");
      assert.equal(declared(heading, "text-transform"), "uppercase");
      assert.equal(
        declared(heading, "letter-spacing"),
        "var(--now-word-letter-spacing)",
      );
    }
    const [row] = conditionRows(game.root);
    assert.ok(row, "the condition stands as a row");
    assert.ok(follows(when, row), "the condition under „Kiedy”");
    assert.ok(follows(row, does), "„Co robi” after the condition");
    assert.ok(
      follows(does, actionRowOf(game.root)),
      "the action under „Co robi”",
    );
    assert.ok(
      follows(actionRowOf(game.root), buttonNamed(editing, "Usuń regułę")),
      "the bottom after the action",
    );
  });
});

// Breaks: a bottom with „Gotowe” before the deletion, the deletion drawn as a plain button, „Gotowe”
// as a plain button, the sentence of the copy over the sections or in the editing of a saved program.
test("the bottom of the editing of the copy reads „Zmiana zeruje passę tego przejścia.”, „Usuń regułę” and „Gotowe”, in this order, the deletion destructive and „Gotowe” the main button, and that of a saved program has no sentence", async () => {
  // decision: D-302 "The rule panel of the copy a map run carries out reads „Zmiana zeruje passę tego przejścia.”"
  // decision: D-507 "„Usuń regułę” and „Usuń z regułami”, which delete a rule and a rule group with its rules from their editing (D-288), are destructive buttons as well."
  // decision: D-274 "The main button stands at the one action that takes the player on from a screen, where the screen has one — such as „Wybierz mapę →” in the header card of the screen Postać, „Wejdź jako {imię} →” of the card „Wyślij na wyprawę” and „Wejdź →” in the bar pinned to the bottom of the screen in the phone layout, and „Pauza” or „Wznów” in the header of a map run —, at the one main action of a part with a task of its own, such as „Gotowe” of the editing of a rule, „Zapisz w programie” of the unsaved changes of a copy and the button that leads on in a step or a window of the tutorial, and at the button that sends a form, one to a form."
  await withPage(async (page) => {
    const game = await wiredPanel(page, runningWith(), "run");
    await openRule(game.root, 1);
    const editing = editingOf(game.root);
    const note = textElement(editing, COPY_NOTE);
    const remove = buttonNamed(editing, "Usuń regułę");
    const done = buttonNamed(editing, "Gotowe");
    assert.ok(note, "the sentence of the copy stands");
    assert.ok(remove && done, "the deletion and „Gotowe” stand");
    assert.ok(follows(actionRowOf(game.root), note), "at the bottom");
    assert.ok(follows(note, remove), "the sentence, then the deletion");
    assert.ok(follows(remove, done), "the deletion, then „Gotowe”");
    assert.ok(remove.classList.contains("destructive"));
    assert.ok(done.classList.contains("main"));
    assert.equal(buttonNamed(editing, "Usuń"), undefined);
  });
  await withPage(async (page) => {
    const game = await wiredPanel(page, gameWith(), "programs");
    await openRule(game.root, 1);
    const editing = editingOf(game.root);
    assert.equal(
      textElement(editing, COPY_NOTE),
      null,
      "none for a saved program",
    );
    assert.ok(
      follows(
        buttonNamed(editing, "Usuń regułę"),
        buttonNamed(editing, "Gotowe"),
      ),
    );
  });
});

// Breaks: the bottom of the copy on an order saying the streak alone, as on the other maps, or the count
// named in the place of the sentence of the copy where the map is no order.
test("the bottom of the editing of a rule in the copy on an order reads „Zmiana zeruje passę i licznik zamówienia.” in the place of the sentence of the copy, then „Usuń regułę” and „Gotowe”", async () => {
  // decision: D-302 "The rule panel of the copy a map run carries out reads „Zmiana zeruje passę tego przejścia.”, or, on a map whose condition asks for pieces made there (D-136), „Zmiana zeruje passę i licznik zamówienia.”, or, on a map whose condition asks for pieces extracted there, „Zmiana zeruje passę i licznik wydobycia.”, or, on a map whose condition asks that those fed there stay fed (D-136), „Zmiana zeruje passę i czas najedzonych wędrowców.” or „Zmiana zeruje passę i czas najedzonych rysiów.”, naming those on the map, and it says nothing of the firing counts."
  await withLaidMap("forest", ORDER, () =>
    withPage(async (page) => {
      const game = await wiredPanel(page, runningWith(), "run");
      await openRule(game.root, 1);
      const editing = editingOf(game.root);
      const note = textElement(editing, ORDER_NOTE);
      const remove = buttonNamed(editing, "Usuń regułę");
      const done = buttonNamed(editing, "Gotowe");
      assert.ok(
        note && remove && done,
        "the sentence of the order and the bottom stand",
      );
      assert.equal(
        textElement(editing, COPY_NOTE),
        null,
        "not the sentence of the other maps",
      );
      assert.ok(follows(actionRowOf(game.root), note), "at the bottom");
      assert.ok(follows(note, remove), "the sentence, then the deletion");
      assert.ok(follows(remove, done), "the deletion, then „Gotowe”");
    }),
  );
});

// Breaks: the bottom of the editing of a group in the copy on an order keeping the sentence of the other maps.
test("the bottom of the editing of a group in the copy on an order reads „Zmiana zeruje passę i licznik zamówienia.” above „Usuń z regułami” and „Gotowe”", async () => {
  // decision: D-302 "The rule panel of the copy a map run carries out reads „Zmiana zeruje passę tego przejścia.”, or, on a map whose condition asks for pieces made there (D-136), „Zmiana zeruje passę i licznik zamówienia.”, or, on a map whose condition asks for pieces extracted there, „Zmiana zeruje passę i licznik wydobycia.”, or, on a map whose condition asks that those fed there stay fed (D-136), „Zmiana zeruje passę i czas najedzonych wędrowców.” or „Zmiana zeruje passę i czas najedzonych rysiów.”, naming those on the map, and it says nothing of the firing counts."
  await withLaidMap("forest", ORDER, () =>
    withPage(async (page) => {
      const game = await wiredPanel(page, runningWith(), "run");
      await press(headerOf(game.root, 2));
      const editing = editingOf(game.root);
      const sentence = textElement(editing, GROUP_SENTENCE);
      const note = textElement(editing, ORDER_NOTE);
      const remove = buttonNamed(editing, "Usuń z regułami");
      const done = buttonNamed(editing, "Gotowe");
      assert.ok(sentence && note && remove && done, "the bottom stands");
      assert.equal(
        textElement(editing, COPY_NOTE),
        null,
        "not the sentence of the other maps",
      );
      assert.ok(follows(sentence, note), "under the sentence of the condition");
      assert.ok(follows(note, remove), "the sentence, then the deletion");
      assert.ok(follows(remove, done), "the deletion, then „Gotowe”");
    }),
  );
});

// Breaks: the bottom of the copy on a map that asks that those fed stay fed saying the streak alone, or the
// count of an order, in the place of the sentence of the time of those fed.
test("the bottom of the editing of a rule in the copy on a map that asks that those fed stay fed reads „Zmiana zeruje passę i czas najedzonych wędrowców.” in the place of the sentence of the copy, then „Usuń regułę” and „Gotowe”", async () => {
  // decision: D-302 "The rule panel of the copy a map run carries out reads „Zmiana zeruje passę tego przejścia.”, or, on a map whose condition asks for pieces made there (D-136), „Zmiana zeruje passę i licznik zamówienia.”, or, on a map whose condition asks for pieces extracted there, „Zmiana zeruje passę i licznik wydobycia.”, or, on a map whose condition asks that those fed there stay fed (D-136), „Zmiana zeruje passę i czas najedzonych wędrowców.” or „Zmiana zeruje passę i czas najedzonych rysiów.”, naming those on the map, and it says nothing of the firing counts."
  await withLaidMap("forest", FED, () =>
    withPage(async (page) => {
      const game = await wiredPanel(page, runningWith(), "run");
      await openRule(game.root, 1);
      const editing = editingOf(game.root);
      const note = textElement(editing, FED_NOTE);
      const remove = buttonNamed(editing, "Usuń regułę");
      const done = buttonNamed(editing, "Gotowe");
      assert.ok(
        note && remove && done,
        "the sentence of the time of those fed and the bottom stand",
      );
      assert.equal(
        textElement(editing, COPY_NOTE),
        null,
        "not the sentence of the other maps",
      );
      assert.equal(
        textElement(editing, ORDER_NOTE),
        null,
        "not the sentence of an order",
      );
      assert.ok(follows(actionRowOf(game.root), note), "at the bottom");
      assert.ok(follows(note, remove), "the sentence, then the deletion");
      assert.ok(follows(remove, done), "the deletion, then „Gotowe”");
    }),
  );
});

// Breaks: the bottom of the editing of a group in the copy on a map that asks that those fed stay fed
// keeping the sentence of the other maps.
test("the bottom of the editing of a group in the copy on a map that asks that those fed stay fed reads „Zmiana zeruje passę i czas najedzonych wędrowców.” above „Usuń z regułami” and „Gotowe”", async () => {
  // decision: D-302 "The rule panel of the copy a map run carries out reads „Zmiana zeruje passę tego przejścia.”, or, on a map whose condition asks for pieces made there (D-136), „Zmiana zeruje passę i licznik zamówienia.”, or, on a map whose condition asks for pieces extracted there, „Zmiana zeruje passę i licznik wydobycia.”, or, on a map whose condition asks that those fed there stay fed (D-136), „Zmiana zeruje passę i czas najedzonych wędrowców.” or „Zmiana zeruje passę i czas najedzonych rysiów.”, naming those on the map, and it says nothing of the firing counts."
  await withLaidMap("forest", FED, () =>
    withPage(async (page) => {
      const game = await wiredPanel(page, runningWith(), "run");
      await press(headerOf(game.root, 2));
      const editing = editingOf(game.root);
      const sentence = textElement(editing, GROUP_SENTENCE);
      const note = textElement(editing, FED_NOTE);
      const remove = buttonNamed(editing, "Usuń z regułami");
      const done = buttonNamed(editing, "Gotowe");
      assert.ok(sentence && note && remove && done, "the bottom stands");
      assert.equal(
        textElement(editing, COPY_NOTE),
        null,
        "not the sentence of the other maps",
      );
      assert.ok(follows(sentence, note), "under the sentence of the condition");
      assert.ok(follows(note, remove), "the sentence, then the deletion");
      assert.ok(follows(remove, done), "the deletion, then „Gotowe”");
    }),
  );
});

// Breaks: the editing of a group left in the shape of the window — a heading of its own, „✕”, a field
// of the action — or its sentence, its deletion or „Gotowe” not at the places the editing of a rule
// gives them.
test("the editing of a group has the same shape: „← Program”, the breadcrumb „Grupa 2 „Druga””, the field of the name, the condition with its sentence under it, and the bottom with „Usuń z regułami” and „Gotowe”, with no „✕” and no action", async () => {
  // decision: D-296 "A click with no movement on the header of a rule group opens the editing of the group (D-288) with the group's name and condition, and „Usuń z regułami”, which deletes the group with its rules, stands at the bottom of that editing in every layout"
  // decision: D-507 "„Usuń regułę” and „Usuń z regułami”, which delete a rule and a rule group with its rules from their editing (D-288), are destructive buttons as well."
  await withPage(async (page) => {
    withStyles(page);
    const game = await wiredPanel(page, runningWith(), "run");
    await press(headerOf(game.root, 2));
    const editing = editingOf(game.root);
    const back = buttonNamed(editing, "← Program");
    assert.ok(back, "„← Program” stands");
    const crumb = textElement(editing, "Grupa 2 „Druga”");
    assert.ok(crumb, "the breadcrumb stands");
    assert.equal(crumb.closest("button, a, [role='button']"), null);
    assert.ok(
      upTo(back, editing)
        .find((part) => declared(part, "position") === "sticky")
        ?.contains(crumb),
      "the breadcrumb stands in the bar that is pinned",
    );
    const name = editing.querySelector('input[aria-label="Nazwa grupy"]');
    assert.equal(name?.value, "Druga");
    const [row] = conditionRows(game.root);
    assert.ok(row, "the condition stands");
    assert.ok(follows(name, row), "the name, then the condition");
    const sentence = textElement(editing, GROUP_SENTENCE);
    assert.ok(sentence, "the sentence of the condition of a group stands");
    assert.ok(follows(row, sentence), "under the condition");
    assert.equal(declared(sentence, "color"), "var(--text-secondary)");
    const note = textElement(editing, COPY_NOTE);
    const remove = buttonNamed(editing, "Usuń z regułami");
    const done = buttonNamed(editing, "Gotowe");
    assert.ok(note && remove && done, "the bottom stands");
    assert.ok(follows(sentence, note));
    assert.ok(follows(note, remove));
    assert.ok(follows(remove, done));
    assert.ok(remove.classList.contains("destructive"));
    assert.ok(done.classList.contains("main"));
    assert.equal(buttonNamed(editing, "✕"), undefined, "no „✕”");
    assert.equal(buttonNamed(editing, "Usuń regułę"), undefined);
    assert.equal(actionRowOf(game.root), null, "no action");
    assert.equal(
      textElement(editing, "Co robi"),
      null,
      "no section of the action",
    );
  });
});

// Breaks: a name that changes the group at each key, one that Enter or leaving the field does not
// confirm, a breadcrumb that keeps „„””  or a gap for a name of spaces, an Enter that leaves the focus
// on the field.
test("the name of a group changes it on Enter and on leaving the field, not at each key, the breadcrumb leaves out the part of a name that is empty or spaces, and Enter moves the focus to the condition", async () => {
  // decision: D-296 "A click with no movement on the header of a rule group opens the editing of the group (D-288) with the group's name and condition, and „Usuń z regułami”, which deletes the group with its rules, stands at the bottom of that editing in every layout"
  await withPage(async (page) => {
    const game = await wiredPanel(page, gameWith(), "programs");
    await press(headerOf(game.root, 2));
    const nameField = () =>
      editingOf(game.root).querySelector('input[aria-label="Nazwa grupy"]');
    const crumb = (text) => textElement(editingOf(game.root), text);
    await inAct(() => nameField().focus());
    await typeInto(nameField(), "Ogień");
    assert.ok(crumb("Grupa 2 „Druga”"), "not saved at the keys");
    assert.equal(programOf(game).groups[1].name, "Druga");
    await key(nameField(), "Enter");
    assert.equal(programOf(game).groups[1].name, "Ogień");
    assert.ok(crumb("Grupa 2 „Ogień”"), "saved by Enter");
    assert.equal(
      page.document.activeElement,
      conditionRows(game.root)[0],
      "Enter moves the focus to the condition",
    );

    await inAct(() => nameField().focus());
    await typeInto(nameField(), "Las");
    await inAct(() => nameField().blur());
    assert.equal(programOf(game).groups[1].name, "Las", "saved by leaving");
    assert.ok(crumb("Grupa 2 „Las”"));

    await inAct(() => nameField().focus());
    await typeInto(nameField(), "   ");
    await key(nameField(), "Enter");
    assert.equal(programOf(game).groups[1].name, "   ");
    assert.ok(crumb("Grupa 2"), "no part with the name for spaces");
    await inAct(() => nameField().focus());
    await typeInto(nameField(), "");
    await key(nameField(), "Enter");
    assert.ok(crumb("Grupa 2"), "none for an empty name");
  });
});

// Breaks: a way of closing that does not confirm a number typed (the number kept at its old value), or
// that leaves the editing open, or the focus dropped on the page.
for (const [way, close] of [
  ["„Gotowe”", (game) => press(buttonNamed(editingOf(game.root), "Gotowe"))],
  [
    "„← Program”",
    (game) => press(buttonNamed(editingOf(game.root), "← Program")),
  ],
  [
    "Escape in the number field",
    (game) => key(editingOf(game.root).querySelector("input"), "Escape"),
  ],
]) {
  test(`${way} closes the editing, confirms the number typed and gives the focus to the row of the rule`, async () => {
    // decision: D-306 "„Gotowe”, „← Program” and Escape close the editing and bring back the list of the program, as „Usuń regułę” does once it has deleted the rule, and closing confirms a number typed as leaving its field does."
    await withPage(async (page) => {
      const game = await wiredPanel(page, gameWith(), "programs");
      await openRule(game.root, 1);
      await press(conditionRows(game.root)[0]);
      const number = editingOf(game.root).querySelector('input[type="number"]');
      assert.ok(number, "precondition: the number field of the pick stands");
      await inAct(() => number.focus());
      await typeInto(number, "5");
      await close(game);
      assert.equal(programOf(game).groups[0].rules[0].condition.value, 5);
      assert.equal(editingOf(game.root), null, "closed");
      assert.ok(rowOf(game.root, 1), "the list is back");
      assert.equal(page.document.activeElement, rowOf(game.root, 1));
    });
  });
}

// Breaks: the editing of a group that does not close, or whose focus falls to the page.
for (const [way, close] of [
  ["„Gotowe”", (game) => press(buttonNamed(editingOf(game.root), "Gotowe"))],
  [
    "„← Program”",
    (game) => press(buttonNamed(editingOf(game.root), "← Program")),
  ],
  ["Escape", (game, page) => key(page.document.activeElement, "Escape")],
]) {
  test(`${way} closes the editing of a group, the focus going to its header`, async () => {
    // decision: D-306 "„Gotowe”, „← Program” and Escape close the editing and bring back the list of the program, as „Usuń regułę” does once it has deleted the rule, and closing confirms a number typed as leaving its field does."
    await withPage(async (page) => {
      const game = await wiredPanel(page, gameWith(), "programs");
      await press(headerOf(game.root, 2));
      await close(game, page);
      assert.equal(editingOf(game.root), null, "closed");
      assert.equal(page.document.activeElement, headerOf(game.root, 2));
    });
  });
}

// Breaks: an Escape that closes the editing while a menu „⋯” stands open, or that closes the menu and
// the editing at once.
test("Escape with the menu „⋯” of a condition open closes the menu alone, and the next Escape closes the editing", async () => {
  // decision: D-501 "The button „⋯” opens its menu on a click and from the keyboard, and closes it on Escape, on a click outside it, on a second click on „⋯” and on the pick of an action whose result stands outside the menu."
  // decision: D-306 "„Gotowe”, „← Program” and Escape close the editing and bring back the list of the program, as „Usuń regułę” does once it has deleted the rule, and closing confirms a number typed as leaving its field does."
  await withPage(async (page) => {
    const game = await wiredPanel(page, gameWith(), "programs");
    await openRule(game.root, 1);
    const more = () =>
      editingOf(game.root).querySelector(
        'button[aria-label^="Działania warunku"]',
      );
    assert.ok(more(), "precondition: „⋯” of the condition stands");
    await press(more());
    assert.equal(more().getAttribute("aria-expanded"), "true", "menu open");
    await key(page.document.activeElement, "Escape");
    assert.ok(editingOf(game.root), "the editing stays open");
    assert.equal(more().getAttribute("aria-expanded"), "false", "menu closed");
    await key(page.document.activeElement, "Escape");
    assert.equal(editingOf(game.root), null, "the next Escape closes it");
  });
});

// Breaks: a deletion that asks first, leaves the editing open on nothing, or drops the focus on the
// page.
test("„Usuń regułę” deletes the rule at once and closes the editing, the focus going to the row now in its place, else to the row before it, else to the header of its group", async () => {
  // decision: D-303 "A program rule and a rule group are deleted at once, at the click, with no question."
  // decision: D-306 "„Gotowe”, „← Program” and Escape close the editing and bring back the list of the program, as „Usuń regułę” does once it has deleted the rule, and closing confirms a number typed as leaving its field does."
  await withPage(async (page) => {
    const game = await wiredPanel(page, gameWith(), "programs");
    await openRule(game.root, 1);
    await press(buttonNamed(editingOf(game.root), "Usuń regułę"));
    assert.deepEqual(idsOf(programOf(game)), [[2], [3]]);
    assert.equal(editingOf(game.root), null, "the editing closed");
    assert.equal(page.document.activeElement, rowOf(game.root, 2));

    await openRule(game.root, 2);
    await press(buttonNamed(editingOf(game.root), "Usuń regułę"));
    assert.deepEqual(idsOf(programOf(game)), [[], [3]]);
    assert.equal(page.document.activeElement, headerOf(game.root, 1));
  });
  await withPage(async (page) => {
    const program = twoGroups();
    program.groups[0].rules.push(rule(4, ALWAYS, EXPLORE));
    program.nextRuleId = 5;
    const game = await wiredPanel(page, gameWith(program), "programs");
    await openRule(game.root, 4);
    await press(buttonNamed(editingOf(game.root), "Usuń regułę"));
    assert.equal(page.document.activeElement, rowOf(game.root, 2));
  });
});

// Breaks: a deletion of the group that keeps its rules, asks first, or drops the focus on the page.
test("„Usuń z regułami” deletes the group with its rules at once and closes the editing, the focus going to the header now in its place, else to „+ grupa”", async () => {
  // decision: D-296 "A click with no movement on the header of a rule group opens the editing of the group (D-288) with the group's name and condition, and „Usuń z regułami”, which deletes the group with its rules, stands at the bottom of that editing in every layout"
  // decision: D-303 "A program rule and a rule group are deleted at once, at the click, with no question."
  await withPage(async (page) => {
    const game = await wiredPanel(page, gameWith(), "programs");
    await press(headerOf(game.root, 1));
    await press(buttonNamed(editingOf(game.root), "Usuń z regułami"));
    assert.deepEqual(idsOf(programOf(game)), [[3]]);
    assert.equal(editingOf(game.root), null, "the editing closed");
    assert.equal(page.document.activeElement, headerOf(game.root, 2));

    await press(headerOf(game.root, 2));
    await press(buttonNamed(editingOf(game.root), "Usuń z regułami"));
    assert.deepEqual(programOf(game).groups, []);
    assert.equal(
      page.document.activeElement,
      buttonNamed(game.root, "+ grupa"),
    );
  });
});

// Breaks: the focus left on the row that opened the editing or on the page, or after „Gotowe z …” left
// on the button that went with the pick.
test("the focus goes to „← Program” at opening, and after „Gotowe z warunkiem” and „Gotowe z czynnością” to the row the pick stood under", async () => {
  // decision: D-306 "A click on a row of a condition opens under it the pick of that condition — the groups of conditions, their cells, and the number field and the target where the condition has them — and a click on the row of the action opens under it the pick of the action in two steps, „1 Czynność” and, where the action takes a target, „2” under the question its data give, such as „Co zebrać?”; one pick stands open at a time, and „Gotowe z warunkiem”, „Gotowe z czynnością” or a click on the row it stands under folds it."
  await withPage(async (page) => {
    const game = await wiredPanel(page, gameWith(), "programs");
    await openRule(game.root, 1);
    assert.equal(
      page.document.activeElement,
      buttonNamed(editingOf(game.root), "← Program"),
      "at the opening of a rule",
    );
    await press(conditionRows(game.root)[0]);
    await press(buttonNamed(editingOf(game.root), "Gotowe z warunkiem"));
    assert.equal(
      page.document.activeElement,
      conditionRows(game.root)[0],
      "after „Gotowe z warunkiem”",
    );
    await press(actionRowOf(game.root));
    await press(buttonNamed(editingOf(game.root), "Gotowe z czynnością"));
    assert.equal(
      page.document.activeElement,
      actionRowOf(game.root),
      "after „Gotowe z czynnością”",
    );
    await press(buttonNamed(editingOf(game.root), "Gotowe"));

    await press(headerOf(game.root, 2));
    assert.equal(
      page.document.activeElement,
      buttonNamed(editingOf(game.root), "← Program"),
      "at the opening of a group",
    );
  });
});

// Breaks: an editing left open while the question stands, or one that the standing question keeps
// closed when the player opens a rule again.
test("the question „Zapisać, odrzucić, wrócić?” closes the editing as it appears, and a rule opened while it stands opens its editing", async () => {
  // decision: D-311 "The editing of a rule or a rule group belongs to the area of the program: it is not seen while the end-of-run window stands and stands again as it was once that window closes, and it closes when the question „Zapisać, odrzucić, wrócić?” of D-173 appears, so that the question is seen and takes the focus."
  await withPage(async (page) => {
    const reading = questionReading();
    const game = await wiredPanel(page, runningWith(), "run", reading);
    await openRule(game.root, 1);
    assert.ok(editingOf(game.root), "precondition: the editing stands");
    await inAct(() => reading.ask());
    assert.ok(game.root.querySelector(".end-question"), "the question stands");
    assert.equal(editingOf(game.root), null, "the editing closed");
    await openRule(game.root, 3);
    assert.ok(
      textElement(editingOf(game.root), "Grupa 2 „Druga” › Reguła 2.1"),
      "the rule opened while the question stands has its editing",
    );
  });
});
