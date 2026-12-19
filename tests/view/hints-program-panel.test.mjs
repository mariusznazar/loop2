// The hints of the tutorial on the program panel (D-482, D-288, D-302, D-04): the panel is built as
// tests/view/program-panel.test.mjs builds it, with `hints`, the tracker of the hints (createHintTracker,
// hint-tracker.ts), among its controls (Choice C6), on the document imitation of
// tests/view/page-document.mjs (D-264). The frames are the shared control ReactHints; jsdom lays
// nothing out, so a case that needs the boxes of a layout gives them itself. A case holds which
// frames the panel draws and where, and which calls it makes to the tracker. Every comparison is of
// plain data or of a handful of words (D-268).
//
// The cases of the editing stand against no code yet: Slice 21 puts the editing of a rule and of a rule
// group in place of the list of rules (D-288, D-517), where they read it. The contract they hold it to,
// beside the classes that stand today (`.rule-panel` for the editing, `.rule-list` for the list of
// rules, `.copy-section` with its line `.copy-line` „Niezapisane zmiany.” for the section of the
// copy, `.hint` for a frame, `.discovery-band` for the band of a discovery, `.program-panel` for the
// panel in the area of the program of the screen of a map run):
//   - while the editing stands the panel draws no frame of the hints of its column — of the
//     discovery, of the order of the rules, of the campfire and of a change of the copy — and no
//     frame of those is told to the tracker as stood; a frame inside the editing, the second place of
//     the hint of the campfire (D-482), is no frame of the column;
//   - once the editing closes the list stands again, and the hints whose moment still lasts stand with
//     it, the hint of a change of the copy under the line „Niezapisane zmiany.”;
//   - the editing is part of the program panel, so it stays in the tab „Program” of the phone layout,
//     out of sight under another tab and under the end-of-run window, and as it was when it is shown
//     again.
// How the editing looks in the phone layout and on a real screen is the browser check's (D-88).
import { assert, inAct, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { CAMPFIRE } from "../../dist/browser/sim/data/campfire.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import {
  advanceMinutes,
  createCharacter,
  end,
  mapRunEnded,
  newGame,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { restoreHints } from "../../dist/browser/sim/hints.js";
import {
  createProgram,
  deleteProgram,
  discardCopyChanges,
  editProgram,
  renameProgram,
  saveCopyAsNewProgram,
  saveCopyIntoProgram,
  switchProgram,
} from "../../dist/browser/sim/programs.js";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { createHintTracker } from "../../dist/browser/view/hint-tracker.js";
import { createPageLayout } from "../../dist/browser/view/page-layout.js";
import {
  createFolding,
  createProgramPanel,
} from "../../dist/browser/view/program-panel.js";
import { createRunScreen } from "../../dist/browser/view/run-screen.js";
import { createRunScreenState } from "../../dist/browser/view/run-screen-state.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1, programId: 1 };
const REAL_MS = 1760000000000;
const ALWAYS_EXPLORE = {
  condition: { kind: "always" },
  action: { kind: "explore" },
};
const ALWAYS_LIGHT = {
  condition: { kind: "always" },
  action: { kind: "lightCampfire" },
};
const LIGHT = "Zapal — ognisko";
const EXPLORE = "Eksploruj";
// The text of the editing's sentence the copy's panel gives (D-302).
const NOTE = "Zmiana zeruje passę tego przejścia.";

/** The controls of the panel as the game view wires them: each a real simulation call. */
function controlsOver(game) {
  const { acts, apply } = game;
  return {
    editCopy(program) {
      acts.push(["editCopy"]);
      apply(setProgram(game.state, program));
    },
    editProgram(programId, program) {
      acts.push(["editProgram", programId]);
      apply(editProgram(game.state, programId, program));
    },
    createProgram() {
      acts.push(["createProgram"]);
      apply(createProgram(game.state));
    },
    renameProgram(programId, name) {
      acts.push(["renameProgram", programId, name]);
      apply(renameProgram(game.state, programId, name));
    },
    deleteProgram(programId) {
      acts.push(["deleteProgram", programId]);
      apply(deleteProgram(game.state, programId));
    },
    saveCopy() {
      acts.push(["saveCopy"]);
      apply(saveCopyIntoProgram(game.state));
    },
    saveCopyAsNew(name) {
      acts.push(["saveCopyAsNew", name]);
      apply(saveCopyAsNewProgram(game.state, name));
    },
    discardCopy() {
      acts.push(["discardCopy"]);
      apply(discardCopyChanges(game.state));
    },
    switchProgram(programId) {
      acts.push(["switchProgram", programId]);
      apply(switchProgram(game.state, programId));
    },
  };
}

/**
 * The tracker of the hints over the state `game` holds, each call to it recorded in `game.calls` by
 * name and with its arguments.
 */
function recordedTracker(game) {
  const tracker = createHintTracker({
    get: () => game.state,
    halted: () => false,
    act(body) {
      body((result) => {
        game.state = result.state;
      });
    },
  });
  return Object.fromEntries(
    Object.entries(tracker).map(([name, method]) => [
      name,
      (...args) => {
        game.calls.push([name, ...args]);
        return method(...args);
      },
    ]),
  );
}

/**
 * The panel of `mode` (the screen of a map run or Programy) built in the page, with the tracker of
 * the hints among its controls. `calls` records each call the panel makes to the tracker, by name and
 * with its arguments. `change` runs a result of the simulation as a store does, in an act of its own.
 */
async function wiredPanel({ root }, start, mode = "run") {
  const game = {
    acts: [],
    calls: [],
    state: start,
    panel: null,
    apply(result) {
      game.state = result.state;
      game.panel.update(game.state, result.events);
    },
    change: (result) => inAct(() => game.apply(result)),
  };
  const hints = recordedTracker(game);
  game.hints = hints;
  game.panel = createProgramPanel(
    { ...controlsOver(game), hints },
    mode,
    createFolding(),
  );
  game.root = game.panel.element;
  root.append(game.panel.element);
  await inAct(() => game.panel.update(game.state, []));
  return game;
}

/** Clicks inside act, as a browser clicks it. */
function click(target) {
  assert.ok(target, "what the case clicks stands");
  return inAct(() => {
    target.click();
  });
}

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

/** The elements of `root` in document order. */
const inOrder = (root) => [root, ...root.querySelectorAll("*")];

const buttonNamed = (root, text) =>
  [...root.querySelectorAll("button")].find(
    (button) => button.textContent === text,
  );
/**
 * Whether the name of a pick cell is `text`, or `text` with the price of the action in brackets after
 * it, as an action of the campfire names its cost.
 */
const isCellNamed = (name, text) =>
  name === text || name?.startsWith(`${text} (`) === true;
/** A pick cell of the editing of a rule, which holds its name in `.pick-cell-name`. */
const cellNamed = (root, text) =>
  [...root.querySelectorAll("button")].find((button) =>
    isCellNamed(button.querySelector(".pick-cell-name")?.textContent, text),
  );
const rowOf = (root, id) => root.querySelector(`[data-rule="${id}"]`);

/** The frames of the hints on `root`. */
const framesOn = (root) => [...root.querySelectorAll(".hint")];
/** The id of the hint a frame shows, read from its words in the data; undefined for other words. */
const idOf = (frame) =>
  Object.keys(HINTS).find(
    (id) => HINTS[id].text === frame.querySelector(".hint-text")?.textContent,
  );
/** The ids of the frames on `root`, sorted. */
const idsOn = (root) => framesOn(root).map(idOf).sort();
/** The frame of hint `id` on `root`, or null while it stands nowhere there. */
const frameOf = (root, id) =>
  framesOn(root).find((frame) => idOf(frame) === id) ?? null;
/** The „✕” of a frame. */
const closeOf = (frame) => buttonNamed(frame, "✕");
/** The frames of the hints on `root` that stand outside the editing of a rule: those of the column. */
const columnFramesOn = (root) =>
  framesOn(root).filter((frame) => frame.closest(".rule-panel") === null);
/** The ids of the frames of the column on `root`, sorted. */
const columnIdsOn = (root) => columnFramesOn(root).map(idOf).sort();
/** Whether `root` holds the list of rules. */
const listStands = (root) => root.querySelector(".rule-list") !== null;

/** Whether the tracker was told `name` of the hint `id`, from index `from` of the calls on. */
const told = (game, name, id, from = 0) =>
  game.calls
    .slice(from)
    .some(([called, hint]) => called === name && hint === id);

/** Gives the boxes a layout would: a frame of a hint near the top, the editing of a rule where it stands. */
function layOut(window) {
  window.Element.prototype.getBoundingClientRect = function box() {
    const [top, bottom] = this.closest(".rule-panel")
      ? [0, 200]
      : this.closest(".hint")
        ? [10, 30]
        : [0, 0];
    return {
      top,
      bottom,
      left: 0,
      right: 100,
      width: 100,
      height: bottom - top,
    };
  };
}

/** A game whose program 1 holds „Zawsze → Eksploruj”, with the character Ala in the team. */
function gameWithRule() {
  const programmed = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules(ALWAYS_EXPLORE),
  ).state;
  return createCharacter(programmed, "Ala").state;
}

/** A game whose program 1 holds „Zawsze → Zapal — ognisko”, with the character Ala in the team. */
function gameWithLightRule() {
  const programmed = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules(ALWAYS_LIGHT),
  ).state;
  return createCharacter(programmed, "Ala").state;
}

/** A game whose program 1 holds two rules „Zawsze → Eksploruj”, with the character Ala in the team. */
function gameWithTwoRules() {
  const programmed = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules(ALWAYS_EXPLORE, ALWAYS_EXPLORE),
  ).state;
  return createCharacter(programmed, "Ala").state;
}

/**
 * A game whose program 1 holds two rule groups, each with one rule „Zawsze → Eksploruj”, with the
 * character Ala in the team: two rules of the copy, one in each group.
 */
function gameWithTwoGroups() {
  const rule = (id) => ({
    id,
    condition: { kind: "always" },
    action: { kind: "explore" },
  });
  const program = {
    groups: [
      {
        id: 1,
        name: "Program",
        condition: { kind: "always" },
        rules: [rule(1)],
      },
      {
        id: 2,
        name: "Druga grupa",
        condition: { kind: "always" },
        rules: [rule(2)],
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 3,
    nextRuleId: 3,
  };
  const programmed = setProgram(
    withEdgeSolved(newKnowingGame()),
    program,
  ).state;
  return createCharacter(programmed, "Ala").state;
}

/** A manual map run of Ala's copy of program 1, running, with an empty copy: the character waits. */
const freshRun = () =>
  send(createCharacter(withEdgeSolved(newGame()), "Ala").state, SENT, REAL_MS)
    .state;

/** The state with the discovery of the campfire's band, as the game makes it at its first discovery. */
const withCampfireBand = (state) => ({
  ...state,
  discovery: {
    actions: [],
    conditions: [],
    items: [CAMPFIRE.id],
    trees: [],
    creatures: [],
  },
});

/** The names of the six groups of the pick of an action. */
const ACTION_GROUP_NAMES = [
  "Ruch",
  "Zbieranie",
  "Ogień",
  "Żywność i walka",
  "Wytwarzanie",
  "Czary",
];

/** The rule the editing of a rule is open on: the row of the rule with that identifier, its condition. */
const openRule = (game, id) =>
  click(rowOf(game.root, id).querySelector(".rule-condition"));

/** The editing of a rule or a rule group, or null while none stands. */
const editingOf = (root) => root.querySelector(".rule-panel");

/** Closes the editing with „Gotowe”, which brings the list back. */
async function closeEditing(game) {
  await click(buttonNamed(editingOf(game.root), "Gotowe"));
  assert.equal(editingOf(game.root), null, "precondition: the editing closed");
  assert.equal(listStands(game.root), true, "precondition: the list is back");
}

/**
 * Picks `label` as the action of the open editing of a rule. The editing opens with no pick open, so the
 * pick of the action is opened by a click on its row where it does not stand open yet, and the name of
 * the group of `label` is clicked until the cell stands.
 */
async function pickAction(game, label) {
  const row = editingOf(game.root).querySelector(
    'button[aria-label^="Czynność"]',
  );
  if (row.getAttribute("aria-pressed") !== "true") await click(row);
  const pills = [...editingOf(game.root).querySelectorAll("button")].filter(
    (button) =>
      !button.matches(".pick-cell") &&
      ACTION_GROUP_NAMES.includes(button.textContent),
  );
  for (const pill of pills) {
    if (cellNamed(editingOf(game.root), label) !== undefined) break;
    await click(pill);
  }
  await click(cellNamed(editingOf(game.root), label));
}

// decision: D-482 "A hint lies in a frame over the screen, at the element it speaks of, and moves nothing; it covers a part of what lies under it until its moment passes or the player closes it."
// decision: D-517 "While the editing of a rule or a rule group stands in place of the list of rules (D-288), the hints of the tutorial whose place is the column of the program — of a discovery, of the order of the rules, of the campfire and of a change of the copy — do not stand and do not count as shown; each stands once the list comes back, where its moment still lasts, the hint of a change of the copy at the line „Niezapisane zmiany.” (D-171)."
// decision: D-93 "On Programy and on the screen of a map run the list of rules stands under the line „sprawdzany od góry — wygrywa pierwsza grupa i pierwsza reguła w niej, których warunek jest spełniony”"
// Catches the stack of the copy's hints drawn anywhere else than under the copy's heading and its line,
// or drawn after the line over the list, or the hints of the band drawn one by one, not as one stack, a
// hint whose words are not those of the data, the four hints standing or told as stood while the
// editing of the new rule stands in place of the list, and one that does not come back with the list.
test("hints 4, 7, 8 and 5 stand none while the editing stands, and once the list is back they stand in one stack right under the copy's section, before the line „sprawdzany od góry — wygrywa pierwsza grupa i pierwsza reguła w niej, których warunek jest spełniony”, each with its words from the data", async () => {
  await withPage(async (page) => {
    layOut(page.window);
    const game = await wiredPanel(
      page,
      withCampfireBand(send(gameWithRule(), SENT, REAL_MS).state),
      "run",
    );
    // The first frame may tell the hints of the list as stood before the click; the count taken just
    // before the click leaves those out, and what the editing tells is still counted.
    const from = game.calls.length;
    await click(buttonNamed(game.root, "+ reguła"));
    assert.ok(
      editingOf(game.root),
      "precondition: the editing of the new rule",
    );
    assert.deepEqual(
      columnIdsOn(game.root),
      [],
      "no hint of the column stands while the editing does",
    );
    for (const id of ["campfire", "copyChange", "discovery", "ruleOrder"])
      assert.equal(
        told(game, "stood", id, from),
        false,
        `${id} counts as shown`,
      );

    await closeEditing(game);
    assert.deepEqual(
      idsOn(game.root),
      ["campfire", "copyChange", "discovery", "ruleOrder"],
      "the four hints stand once the list is back",
    );
    await framesDrawn(page.window);
    for (const id of ["campfire", "copyChange", "discovery", "ruleOrder"])
      assert.equal(told(game, "stood", id), true, `${id} counts as shown now`);
    const frames = framesOn(game.root);
    const stack = frames[0].parentElement;
    assert.equal(
      frames.every((frame) => frame.parentElement === stack),
      true,
      "one stack",
    );
    assert.equal(
      stack.previousElementSibling,
      game.root.querySelector(".copy-section"),
      "right under the copy's heading and its line with its buttons",
    );
    assert.equal(
      game.root.querySelector(".copy-section .copy-line")?.textContent,
      "Niezapisane zmiany.",
      "the hint of a change of the copy stands at that line",
    );
    assert.equal(
      game.root.querySelector(".rule-list-heading")?.textContent,
      "sprawdzany od góry — wygrywa pierwsza grupa i pierwsza reguła w niej, których warunek jest spełniony",
      "the line over the list reads as D-93 words it",
    );
    const order = inOrder(game.root);
    assert.ok(
      order.indexOf(stack) <
        order.indexOf(game.root.querySelector(".rule-list-heading")),
      "before the line over the list",
    );
    assert.deepEqual(
      frames.map(idOf),
      ["discovery", "campfire", "copyChange", "ruleOrder"],
      "one under another in the order 4, 7, 8, 5",
    );

    await game.change({
      state: { ...game.state, discovery: null },
      events: [],
    });
    assert.deepEqual(
      idsOn(game.root),
      ["copyChange", "ruleOrder"],
      "hints 4 and 7 go with the band",
    );
  });
});

// decision: D-407 "The game state lives in a store outside React and the state of the screen Przejście, which is the question „Zapisać, odrzucić, wrócić?” and the end-of-run window, in a module of its own outside React; memory several screens share is a memory of the page, given to the factories of the screens and read through `useSyncExternalStore`"
// Catches a panel, or its editing of a rule, that reads the tracker only as the page draws it, so that
// a change of the tracker with no new game state leaves a frame standing.
test("the panel and its editing of a rule draw a change of the tracker made with no drawing by the page", async () => {
  await withPage(async (page) => {
    const game = await wiredPanel(
      page,
      restoreHints(send(gameWithTwoRules(), SENT, REAL_MS).state),
      "run",
    );
    assert.deepEqual(idsOn(game.root), ["ruleOrder"], "precondition");
    await inAct(() => game.hints.closed("ruleOrder"));
    assert.deepEqual(idsOn(game.root), [], "the stack of the column");
    await openRule(game, 1);
    await pickAction(game, LIGHT);
    assert.ok(frameOf(game.root, "campfire"), "precondition: hint 7 stands");
    await inAct(() => game.hints.ended("campfire"));
    assert.equal(frameOf(game.root, "campfire"), null, "the editing");
  });
});

// decision: D-482 "A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”."
// decision: D-517 "While the editing of a rule or a rule group stands in place of the list of rules (D-288), the hints of the tutorial whose place is the column of the program — of a discovery, of the order of the rules, of the campfire and of a change of the copy — do not stand and do not count as shown; each stands once the list comes back, where its moment still lasts, the hint of a change of the copy at the line „Niezapisane zmiany.” (D-171)."
// Catches hint 8 left standing after the copy is saved, discarded or undone, hint 8 that stands while
// the copy equals its program, the same measure the „Niezapisane zmiany.” line uses, and hint 8 that
// stands while the editing that changed the copy is still open.
test("hint 8 stands once the list is back while the copy differs from its program, and goes after „Zapisz w programie”, „Porzuć zmiany” and an edit that undoes the change", async () => {
  // Hint 5 stands too at a second rule of the copy, so the case reads the frame of hint 8 alone.
  const addRule = (game) => click(buttonNamed(game.root, "+ reguła"));
  const ways = [
    {
      name: "„Zapisz w programie”",
      change: addRule,
      back: (game) => click(buttonNamed(game.root, "Zapisz w programie")),
    },
    {
      name: "„Porzuć zmiany”",
      change: addRule,
      back: (game) => click(buttonNamed(game.root, "Porzuć zmiany")),
    },
    {
      // A rule added and deleted leaves the copy with other identifiers, so it is no undoing.
      name: "an edit that undoes the change",
      change: async (game) => {
        await openRule(game, 1);
        await pickAction(game, LIGHT);
      },
      back: async (game) => {
        await openRule(game, 1);
        await pickAction(game, EXPLORE);
        await closeEditing(game);
      },
    },
  ];
  for (const way of ways) {
    await withPage(async (page) => {
      const game = await wiredPanel(
        page,
        send(gameWithRule(), SENT, REAL_MS).state,
        "run",
      );
      assert.equal(
        frameOf(game.root, "copyChange"),
        null,
        "precondition: the copy is its program",
      );
      await way.change(game);
      assert.ok(editingOf(game.root), "precondition: the editing stands");
      assert.equal(
        frameOf(game.root, "copyChange"),
        null,
        "no frame while the editing stands",
      );
      await closeEditing(game);
      assert.ok(frameOf(game.root, "copyChange"), "the copy differs");
      await way.back(game);
      assert.equal(
        frameOf(game.root, "copyChange"),
        null,
        `gone after ${way.name}`,
      );
    });
  }
});

// decision: D-482 "A hint lies in a frame over the screen, at the element it speaks of, and moves nothing; it covers a part of what lies under it until its moment passes or the player closes it."
// A frame lies over what follows its place in the page, so a field that must stay in reach stands before
// the stack. jsdom lays nothing out, so the case holds the order in the page, which decides what a frame
// covers; the real layout is the browser check's (D-88). Catches the field of „Zapisz jako nowy program”
// standing under the frame of hint 8, out of reach until the player closes the hint.
test("the name field that „Zapisz jako nowy program” opens stands before the stack of hints in the column of the program, so that no frame lies over it, and it stays in reach", async () => {
  await withPage(async (page) => {
    const game = await wiredPanel(
      page,
      send(gameWithRule(), SENT, REAL_MS).state,
      "run",
    );
    await click(buttonNamed(game.root, "+ reguła"));
    await closeEditing(game);
    assert.ok(
      frameOf(game.root, "copyChange"),
      "precondition: hint 8 stands at the copy's change",
    );
    await click(buttonNamed(game.root, "Zapisz jako nowy program"));
    const field = game.root.querySelector(".program-name input");
    assert.ok(field, "the name field stands");
    const stack = game.root.querySelector(".hint-place");
    assert.ok(stack, "precondition: the stack stands");
    assert.equal(
      (field.compareDocumentPosition(stack) &
        page.window.Node.DOCUMENT_POSITION_FOLLOWING) !==
        0,
      true,
      "the stack follows the field in the page",
    );
    assert.equal(field.closest("[inert]"), null, "the field is in reach");
  });
});

// decision: D-482 "A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”."
// decision: D-517 "While the editing of a rule or a rule group stands in place of the list of rules (D-288), the hints of the tutorial whose place is the column of the program — of a discovery, of the order of the rules, of the campfire and of a change of the copy — do not stand and do not count as shown; each stands once the list comes back, where its moment still lasts, the hint of a change of the copy at the line „Niezapisane zmiany.” (D-171)."
// Catches hint 5 counting the copy's rules per group only, leaving out the rule the game wrote at the first
// chill, standing from the second rule the player adds but not from a copy that starts with two, standing
// on after the map run has ended, and standing while the editing of the second rule stands.
test("hint 5 stands from the copy's second rule, counted in all groups and with the rule the game wrote, to the end of the run", async () => {
  await withPage(async (page) => {
    const game = await wiredPanel(
      page,
      send(gameWithRule(), SENT, REAL_MS).state,
      "run",
    );
    assert.deepEqual(
      idsOn(game.root),
      [],
      "precondition: one rule in the copy",
    );
    await click(buttonNamed(game.root, "+ reguła"));
    assert.equal(
      idsOn(game.root).includes("ruleOrder"),
      false,
      "hint 5 waits for the list while the editing of the second rule stands",
    );
    await closeEditing(game);
    assert.ok(
      idsOn(game.root).includes("ruleOrder"),
      "hint 5 stands at the copy's second rule once the list is back",
    );
    await game.change(end(game.state));
    assert.deepEqual(idsOn(game.root), [], "gone at the end of the run");
  });

  await withPage(async (page) => {
    const game = await wiredPanel(
      page,
      send(gameWithTwoGroups(), SENT, REAL_MS).state,
      "run",
    );
    assert.ok(
      idsOn(game.root).includes("ruleOrder"),
      "hint 5 stands for a copy with one rule in each of two groups",
    );
  });

  await withPage(async (page) => {
    const first = advanceMinutes(freshRun(), 1).state;
    const chill = advanceMinutes(first, 83).state;
    assert.equal(
      chill.run.copy.program.groups[0].rules.length,
      1,
      "precondition: the game wrote the copy's first rule",
    );
    const game = await wiredPanel(page, chill, "run");
    assert.deepEqual(
      idsOn(game.root).includes("ruleOrder"),
      false,
      "precondition: the game's rule alone is no second rule",
    );
    await click(buttonNamed(game.root, "+ reguła"));
    await closeEditing(game);
    assert.ok(
      idsOn(game.root).includes("ruleOrder"),
      "the rule the game wrote counts: hint 5 stands at the player's rule",
    );
  });
});

// decision: D-517 "While the editing of a rule or a rule group stands in place of the list of rules (D-288), the hints of the tutorial whose place is the column of the program — of a discovery, of the order of the rules, of the campfire and of a change of the copy — do not stand and do not count as shown; each stands once the list comes back, where its moment still lasts, the hint of a change of the copy at the line „Niezapisane zmiany.” (D-171)."
// A window over a frame of a hint no longer happens: the editing stands in place of the list, so no
// frame stands under it and nothing of it is out of reach. Catches a frame of the column drawn over the
// editing of a rule, a control of the editing out of reach, and a „✕” of the frame that stays out of
// reach once the list is back.
test("the editing of a new first rule, while hint 8 begins, has no frame over it and none of its controls out of reach, and the frame's „✕” is in reach once the list is back", async () => {
  await withPage(async (page) => {
    layOut(page.window);
    const game = await wiredPanel(page, freshRun(), "run");
    await click(buttonNamed(game.root, "+ reguła"));
    const panel = editingOf(game.root);
    assert.ok(panel, "precondition: the editing of the new rule stands");
    assert.deepEqual(idsOn(game.root), [], "no frame stands over the editing");
    assert.equal(
      panel.querySelector("[inert]"),
      null,
      "no control of the editing is out of reach",
    );

    await click(buttonNamed(panel, "← Program"));
    assert.equal(
      editingOf(game.root),
      null,
      "precondition: the editing closed",
    );
    assert.deepEqual(
      idsOn(game.root),
      ["copyChange"],
      "hint 8, begun with the new rule, stands once the list is back",
    );
    assert.equal(
      closeOf(frameOf(game.root, "copyChange")).hasAttribute("inert"),
      false,
      "the frame's „✕” is in reach",
    );
  });
});

// decision: D-517 "While the editing of a rule or a rule group stands in place of the list of rules (D-288), the hints of the tutorial whose place is the column of the program — of a discovery, of the order of the rules, of the campfire and of a change of the copy — do not stand and do not count as shown; each stands once the list comes back, where its moment still lasts, the hint of a change of the copy at the line „Niezapisane zmiany.” (D-171)."
// Catches the frame of hint 5 left over the editing of a rule group, which takes its „✕” out of reach of
// the keyboard through the editing, and a frame whose „✕” stays out of reach once the list is back.
test("the editing of a rule group, while hint 5 stands for the list, has no frame over it and none of its controls out of reach, and the frame's „✕” is in reach once the list is back", async () => {
  await withPage(async (page) => {
    layOut(page.window);
    const game = await wiredPanel(
      page,
      send(gameWithTwoRules(), SENT, REAL_MS).state,
      "run",
    );
    const close = () => closeOf(frameOf(game.root, "ruleOrder"));
    assert.equal(
      close().hasAttribute("inert"),
      false,
      "precondition: with the list standing the frame's „✕” is in reach",
    );
    await click(game.root.querySelector(".rule-list-name"));
    const panel = editingOf(game.root);
    assert.match(
      panel?.textContent ?? "",
      /Grupa 1 /,
      "precondition: the editing of the group stands",
    );
    assert.deepEqual(idsOn(game.root), [], "no frame stands over the editing");
    assert.equal(
      panel.querySelector("[inert]"),
      null,
      "no control of the editing is out of reach",
    );

    await click(buttonNamed(panel, "← Program"));
    assert.equal(
      editingOf(game.root),
      null,
      "precondition: the editing closed",
    );
    assert.equal(
      close().hasAttribute("inert"),
      false,
      "the frame's „✕” is in reach once the list is back",
    );
  });
});

// decision: D-482 "A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, and the hint on the campfire, whose band of discovery does not come a second time, once brought back also stands in the window of a program rule at an action of crafting, lighting or feeding the campfire."
// Catches hint 7 standing in a window before the player brings the hints back.
test("hint 7 does not stand in a window of a rule before the hints are brought back", async () => {
  await withPage(async (page) => {
    const game = await wiredPanel(
      page,
      send(gameWithRule(), SENT, REAL_MS).state,
      "run",
    );
    await openRule(game, 1);
    await pickAction(game, LIGHT);
    assert.equal(
      frameOf(game.root, "campfire"),
      null,
      "no frame of hint 7 before the hints are brought back",
    );
    // A control: once the hints are brought back, a pick in the same window begins hint 7 there.
    await game.change({ state: restoreHints(game.state), events: [] });
    await pickAction(game, EXPLORE);
    await pickAction(game, LIGHT);
    assert.ok(
      frameOf(game.root, "campfire"),
      "brought back, the pick in that window begins hint 7",
    );
  });
});

// decision: D-482 "A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, and the hint on the campfire, whose band of discovery does not come a second time, once brought back also stands in the window of a program rule at an action of crafting, lighting or feeding the campfire."
// decision: D-302 "The rule panel of the copy a map run carries out reads „Zmiana zeruje passę tego przejścia.”, and it says nothing of the firing counts"
// Catches hint 7's frame in the editing standing elsewhere than under its bar, and the frame standing
// with no editing.
test("once brought back, the pick of „Zapal — ognisko” in the editing of the copy shows hint 7 under the bar of the editing, and the sentence of D-302 stands at its bottom", async () => {
  await withPage(async (page) => {
    const game = await wiredPanel(
      page,
      restoreHints(send(gameWithRule(), SENT, REAL_MS).state),
      "run",
    );
    await openRule(game, 1);
    await pickAction(game, LIGHT);
    const frame = frameOf(game.root, "campfire");
    assert.ok(frame, "hint 7 stands in the editing");
    assert.ok(
      editingOf(game.root).contains(frame),
      "the frame stands inside the editing",
    );
    assert.deepEqual(
      columnIdsOn(game.root),
      [],
      "no frame of the column stands beside it: the second place is the only one",
    );
    assert.equal(
      frame.parentElement.previousElementSibling,
      game.root.querySelector(".rule-panel-top"),
      "right under the bar of the editing",
    );
    assert.equal(game.root.querySelector(".rule-panel-note").textContent, NOTE);
    assert.ok(
      told(game, "began", "campfire"),
      "the tracker is told of the pick",
    );
  });
});

// decision: D-482 "A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, and the hint on the campfire, whose band of discovery does not come a second time, once brought back also stands in the window of a program rule at an action of crafting, lighting or feeding the campfire."
// Catches, on Programy, the frame of hint 7 in the window standing under the window's heading with no
// sentence of the copy in the way, and hint 7 not standing where the window is on Programy.
test("on Programy, once brought back, the pick of „Zapal — ognisko” in a window shows hint 7 right under the window's header", async () => {
  await withPage(async (page) => {
    const game = await wiredPanel(
      page,
      restoreHints(gameWithRule()),
      "programs",
    );
    await openRule(game, 1);
    await pickAction(game, LIGHT);
    const frame = frameOf(game.root, "campfire");
    assert.ok(frame, "hint 7 stands in the window on Programy");
    assert.equal(
      frame.parentElement.previousElementSibling,
      game.root.querySelector(".rule-panel-top"),
      "right under the window's header",
    );
    assert.equal(game.root.querySelector(".rule-panel-note"), null);
  });
});

// decision: D-482 "A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, and the hint on the campfire, whose band of discovery does not come a second time, once brought back also stands in the window of a program rule at an action of crafting, lighting or feeding the campfire."
// Catches hint 7 in the window begun by the pick of lighting alone, and not by the pick of crafting
// the campfire or of „Zasil”, whatever its target.
for (const [label, kind] of [
  ["Wytwórz — ognisko", "craftCampfire"],
  ["Zasil", "feedCampfire"],
]) {
  test(`once brought back, the pick of „${label}” in a window shows hint 7 there`, async () => {
    await withPage(async (page) => {
      const game = await wiredPanel(
        page,
        restoreHints(send(gameWithRule(), SENT, REAL_MS).state),
        "run",
      );
      await openRule(game, 1);
      await pickAction(game, label);
      const { action } = game.state.run.copy.program.groups[0].rules[0];
      assert.equal(action.kind, kind, "precondition: the rule holds the pick");
      assert.equal(
        action.item !== undefined,
        kind === "feedCampfire",
        "precondition: „Zasil” stands with a target",
      );
      const frame = frameOf(game.root, "campfire");
      assert.ok(frame, "hint 7 stands");
      assert.ok(editingOf(game.root).contains(frame), "inside the window");
    });
  });
}

// decision: D-482 "A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, and the hint on the campfire, whose band of discovery does not come a second time, once brought back also stands in the window of a program rule at an action of crafting, lighting or feeding the campfire."
// Catches hint 7 dropped at the next action picked in the same window, and the tracker told `ended` at
// that pick, which would end the moment one action too early.
for (const mode of ["run", "programs"]) {
  test(`hint 7 stands in the window after another action is picked in it (${mode})`, async () => {
    await withPage(async (page) => {
      const start = restoreHints(
        mode === "run"
          ? send(gameWithRule(), SENT, REAL_MS).state
          : gameWithRule(),
      );
      const game = await wiredPanel(page, start, mode);
      await openRule(game, 1);
      await pickAction(game, LIGHT);
      assert.ok(frameOf(game.root, "campfire"), "precondition: hint 7 stands");
      const from = game.calls.length;
      await pickAction(game, EXPLORE);
      assert.ok(
        frameOf(game.root, "campfire"),
        "hint 7 still stands after another action",
      );
      assert.equal(
        told(game, "ended", "campfire", from),
        false,
        "the tracker is not told of an end at that pick",
      );
    });
  });
}

// decision: D-482 "A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”."
// decision: D-482 "A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, and the hint on the campfire, whose band of discovery does not come a second time, once brought back also stands in the window of a program rule at an action of crafting, lighting or feeding the campfire."
// Catches hint 7 in the window standing on after „✕”, after Escape and after the deletion of its rule, and the
// tracker not told of the end in each of them, on the screen of a map run and on Programy.
for (const mode of ["run", "programs"]) {
  for (const close of ["✕", "Escape", "deletion"]) {
    test(`hint 7 in a window ends by ${close} and the tracker is told of it (${mode})`, async () => {
      await withPage(async (page) => {
        const start = restoreHints(
          mode === "run"
            ? send(gameWithRule(), SENT, REAL_MS).state
            : gameWithRule(),
        );
        const game = await wiredPanel(page, start, mode);
        await openRule(game, 1);
        await pickAction(game, LIGHT);
        assert.ok(
          frameOf(game.root, "campfire"),
          "precondition: hint 7 stands",
        );
        await pickAction(game, EXPLORE);
        assert.ok(
          frameOf(game.root, "campfire"),
          "precondition: still standing",
        );

        const from = game.calls.length;
        const panel = editingOf(game.root);
        if (close === "✕") await click(buttonNamed(panel, "← Program"));
        else if (close === "Escape")
          await key(panel.querySelector("button"), "Escape");
        else await click(buttonNamed(panel, "Usuń regułę"));
        assert.equal(
          frameOf(game.root, "campfire"),
          null,
          `hint 7 gone by ${close}`,
        );
        assert.equal(
          told(game, "ended", "campfire", from),
          true,
          `the tracker is told of the end by ${close}`,
        );
      });
    });
  }
}

// decision: D-482 "A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, and the hint on the campfire, whose band of discovery does not come a second time, once brought back also stands in the window of a program rule at an action of crafting, lighting or feeding the campfire."
// Another rule opens only once the editing of this one has closed (D-288), so no editing moves to another
// rule. Catches the moment of hint 7 left lasting by the close that lets the other rule open, and a frame
// of hint 7 or a beginning told for the editing of the other rule, which no pick of the player began.
for (const mode of ["run", "programs"]) {
  test(`the editing of another rule opens after the close that ended hint 7, with no frame of it and no beginning told (${mode})`, async () => {
    await withPage(async (page) => {
      const start = restoreHints(
        mode === "run"
          ? send(gameWithTwoRules(), SENT, REAL_MS).state
          : gameWithTwoRules(),
      );
      const game = await wiredPanel(page, start, mode);
      await openRule(game, 1);
      await pickAction(game, LIGHT);
      assert.ok(frameOf(game.root, "campfire"), "precondition: hint 7 stands");
      assert.equal(
        rowOf(game.root, 2),
        null,
        "precondition: no row of the other rule stands to open it from",
      );

      const from = game.calls.length;
      await closeEditing(game);
      assert.equal(
        told(game, "ended", "campfire", from),
        true,
        "the close ends hint 7",
      );
      await openRule(game, 2);
      assert.ok(editingOf(game.root), "the editing of the other rule stands");
      assert.equal(
        frameOf(game.root, "campfire"),
        null,
        "no frame of hint 7 in the editing of the other rule",
      );
      assert.equal(
        told(game, "began", "campfire", from),
        false,
        "no beginning told for it",
      );
    });
  });
}

// decision: D-482 "A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, and the hint on the campfire, whose band of discovery does not come a second time, once brought back also stands in the window of a program rule at an action of crafting, lighting or feeding the campfire."
// Catches a window opened on a rule that already holds „Zapal — ognisko” counted as a pick, which would
// begin the moment with no pick of the player.
test("a window opened on a rule that already holds „Zapal — ognisko” is no pick: no frame of hint 7 and no beginning told", async () => {
  await withPage(async (page) => {
    const game = await wiredPanel(
      page,
      restoreHints(send(gameWithLightRule(), SENT, REAL_MS).state),
      "run",
    );
    await openRule(game, 1);
    assert.ok(editingOf(game.root), "precondition: the window stands");
    assert.equal(
      frameOf(game.root, "campfire"),
      null,
      "no frame of hint 7 for a window opened on that rule",
    );
    assert.equal(
      told(game, "began", "campfire"),
      false,
      "no beginning told for an opened window",
    );
    // A control: a pick of the action, the window's rule then holding it by the player's own pick, begins hint 7.
    await pickAction(game, EXPLORE);
    await pickAction(game, LIGHT);
    assert.ok(
      frameOf(game.root, "campfire"),
      "the player's pick of the action in that window does begin hint 7",
    );
  });
});

// decision: D-482 "A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, and the hint on the campfire, whose band of discovery does not come a second time, once brought back also stands in the window of a program rule at an action of crafting, lighting or feeding the campfire."
// decision: D-482 "A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”."
// Catches hint 7 begun in the window of a rule on the screen of a map run that stands on after the map
// run has ended, as every hint of a map run ends at the latest then.
test("hint 7 begun in a window of a rule on the screen of a map run ends when the map run ends", async () => {
  await withPage(async (page) => {
    const game = await wiredPanel(
      page,
      restoreHints(send(gameWithRule(), SENT, REAL_MS).state),
      "run",
    );
    await openRule(game, 1);
    await pickAction(game, LIGHT);
    assert.ok(frameOf(game.root, "campfire"), "precondition: hint 7 stands");
    await game.change(end(game.state));
    assert.equal(
      frameOf(game.root, "campfire"),
      null,
      "hint 7 gone at the end of the map run",
    );
  });
});

/** Gives the boxes of a layout in which the frames of the stack lie over the rows of rules. */
function layRowsUnderFrames(window) {
  window.Element.prototype.getBoundingClientRect = function box() {
    const [top, bottom] = this.closest(".hint")
      ? [10, 30]
      : this.closest("[data-rule]")
        ? [15, 25]
        : [0, 0];
    return {
      top,
      bottom,
      left: 0,
      right: 100,
      width: 100,
      height: bottom - top,
    };
  };
}

/** Waits until the page has drawn a frame, and the one after it. */
const framesDrawn = (window) =>
  inAct(
    () =>
      new Promise((done) =>
        window.requestAnimationFrame(() => window.requestAnimationFrame(done)),
      ),
  );

// decision: D-517 "While the editing of a rule or a rule group stands in place of the list of rules (D-288), the hints of the tutorial whose place is the column of the program — of a discovery, of the order of the rules, of the campfire and of a change of the copy — do not stand and do not count as shown; each stands once the list comes back, where its moment still lasts, the hint of a change of the copy at the line „Niezapisane zmiany.” (D-171)."
// Catches an editing that leaves a frame of the column standing while it stands, which no row stands
// under, one that gives the row back in reach under a frame as it closes, and the focus given to that
// row, from which it falls to the page.
for (const close of ["Gotowe", "✕", "Escape", "deletion"]) {
  test(`the editing closed by ${close} brings the list back with the frame over a row, which leaves the row out of reach, and gives the focus to the frame's „✕”`, async () => {
    await withPage(async (page) => {
      layRowsUnderFrames(page.window);
      const game = await wiredPanel(
        page,
        send(gameWithRule(), SENT, REAL_MS).state,
        "run",
      );
      await click(buttonNamed(game.root, "+ reguła"));
      const panel = editingOf(game.root);
      assert.ok(panel, "precondition: the editing stands");
      assert.equal(
        rowOf(game.root, 1),
        null,
        "no row stands under a frame while the editing stands",
      );
      assert.deepEqual(framesOn(game.root), [], "no frame stands either");
      if (close === "Gotowe") await click(buttonNamed(panel, "Gotowe"));
      else if (close === "✕") await click(buttonNamed(panel, "← Program"));
      else if (close === "Escape")
        await key(panel.querySelector("button"), "Escape");
      else await click(buttonNamed(panel, "Usuń regułę"));
      assert.equal(
        editingOf(game.root),
        null,
        "precondition: the editing closed",
      );
      assert.equal(
        rowOf(game.root, 1).hasAttribute("inert"),
        true,
        "the row under the frame is out of reach once the list is back",
      );
      assert.equal(
        game.root.ownerDocument.activeElement ===
          closeOf(framesOn(game.root)[0]),
        true,
        "the focus stands on the „✕” of the frame over the row",
      );
    });
  });
}

// decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
// decision: D-517 "While the editing of a rule or a rule group stands in place of the list of rules (D-288), the hints of the tutorial whose place is the column of the program — of a discovery, of the order of the rules, of the campfire and of a change of the copy — do not stand and do not count as shown; each stands once the list comes back, where its moment still lasts, the hint of a change of the copy at the line „Niezapisane zmiany.” (D-171)."
// Catches a frame told as stood by the drawing the edit of „+ reguła” makes before its editing opens, or
// while the editing stands, though no frame stood, and a frame never told once the list is back.
test("hint 8, begun by the edit of „+ reguła”, is not told as stood while its editing stands, and is told once the list is back", async () => {
  await withPage(async (page) => {
    layOut(page.window);
    const game = await wiredPanel(page, freshRun(), "run");
    await click(buttonNamed(game.root, "+ reguła"));
    await framesDrawn(page.window);
    assert.ok(editingOf(game.root), "precondition: the editing stands");
    assert.equal(
      frameOf(game.root, "copyChange"),
      null,
      "no frame of hint 8 stands",
    );
    assert.equal(
      told(game, "stood", "copyChange"),
      false,
      "what never stood is not counted as shown",
    );
    await click(buttonNamed(editingOf(game.root), "← Program"));
    await framesDrawn(page.window);
    assert.ok(frameOf(game.root, "copyChange"), "the list is back with it");
    assert.equal(
      told(game, "stood", "copyChange"),
      true,
      "once standing, it has stood",
    );
  });
});

// decision: D-517 "While the editing of a rule or a rule group stands in place of the list of rules (D-288), the hints of the tutorial whose place is the column of the program — of a discovery, of the order of the rules, of the campfire and of a change of the copy — do not stand and do not count as shown; each stands once the list comes back, where its moment still lasts, the hint of a change of the copy at the line „Niezapisane zmiany.” (D-171)."
// Catches a hint whose moment came and went during the editing counted as shown though it never stood,
// one standing after the list is back when its moment is over, and a hint of a discovery that does not
// come back at the next discovery.
test("the band of a discovery that ends while the editing stands leaves hints 4 and 7 neither standing nor counted as shown once the list is back, and hint 4 stands and counts at the next discovery", async () => {
  await withPage(async (page) => {
    layOut(page.window);
    const game = await wiredPanel(
      page,
      withCampfireBand(send(gameWithRule(), SENT, REAL_MS).state),
      "run",
    );
    await openRule(game, 1);
    await framesDrawn(page.window);
    assert.deepEqual(
      columnIdsOn(game.root),
      [],
      "precondition: no hint of the column stands while the editing does",
    );
    await game.change({
      state: { ...game.state, discovery: null },
      events: [],
    });
    await closeEditing(game);
    await framesDrawn(page.window);
    assert.deepEqual(
      idsOn(game.root),
      [],
      "the moments are over: none stands once the list is back",
    );
    for (const id of ["discovery", "campfire"])
      assert.equal(told(game, "stood", id), false, `${id} counts as shown`);

    await game.change({
      state: withCampfireBand(game.state),
      events: [],
    });
    await framesDrawn(page.window);
    assert.ok(frameOf(game.root, "discovery"), "hint 4 stands at the next one");
    assert.equal(told(game, "stood", "discovery"), true, "and counts");
  });
});

/**
 * The panels of the screen of a map run and of Programy over one game and one tracker, as the game
 * view wires them: `change` gives a result to the panels `given` names, both unless told, since the
 * screen of a map run is given none once the game holds no map run.
 */
async function wiredPanels({ root }, start) {
  const game = {
    acts: [],
    calls: [],
    state: start,
    panels: {},
    apply(result, given = ["run", "programs"]) {
      game.state = result.state;
      for (const mode of given)
        game.panels[mode].update(game.state, result.events);
    },
    change: (result, given) => inAct(() => game.apply(result, given)),
  };
  const controls = { ...controlsOver(game), hints: recordedTracker(game) };
  const folding = createFolding();
  for (const mode of ["run", "programs"]) {
    game.panels[mode] = createProgramPanel(controls, mode, folding);
    root.append(game.panels[mode].element);
    await inAct(() => game.panels[mode].update(game.state, []));
  }
  game.onRun = { root: game.panels.run.element };
  game.onPrograms = { root: game.panels.programs.element };
  return game;
}

// decision: D-482 "A hint the player brings back returns at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, and the hint on the campfire, whose band of discovery does not come a second time, once brought back also stands in the window of a program rule at an action of crafting, lighting or feeding the campfire."
// Catches the window of the other screen taking over the moment a window began: hint 7 drawn in both
// windows, or ended by the closing of the one whose pick began nothing.
test("a window of the other screen neither shows hint 7 begun on the screen of a map run nor ends it", async () => {
  await withPage(async (page) => {
    const game = await wiredPanels(
      page,
      restoreHints(send(gameWithRule(), SENT, REAL_MS).state),
    );
    await openRule(game.onRun, 1);
    await pickAction(game.onRun, LIGHT);
    assert.ok(
      frameOf(game.onRun.root, "campfire"),
      "precondition: hint 7 stands",
    );
    await openRule(game.onPrograms, 1);
    await pickAction(game.onPrograms, LIGHT);
    assert.equal(
      frameOf(game.onPrograms.root, "campfire"),
      null,
      "no frame of hint 7 in the window of Programy",
    );
    const from = game.calls.length;
    await click(buttonNamed(editingOf(game.onPrograms.root), "← Program"));
    assert.equal(
      told(game, "ended", "campfire", from),
      false,
      "its closing ends nothing",
    );
    assert.ok(
      frameOf(game.onRun.root, "campfire"),
      "hint 7 stands on in the window that began it",
    );
  });
});

// decision: D-482 "A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”."
// Catches the moment of a window of the screen of a map run left lasting after „Zakończ”, whose result
// the screen of a map run is not given.
test("the end of the map run ends hint 7 begun on its screen also where the panel of Programy alone is given the result", async () => {
  await withPage(async (page) => {
    const game = await wiredPanels(
      page,
      restoreHints(send(gameWithRule(), SENT, REAL_MS).state),
    );
    await openRule(game.onRun, 1);
    await pickAction(game.onRun, LIGHT);
    const from = game.calls.length;
    await game.change(end(game.state), ["programs"]);
    assert.equal(told(game, "ended", "campfire", from), true);
  });
});

// decision: D-482 "A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”."
// Catches hint 7 begun and standing on the screen of an ended map run, where no hint of a map run stands.
test("a pick in a window on the screen of an ended map run begins no hint 7", async () => {
  await withPage(async (page) => {
    const ended = advanceMinutes(
      send(gameWithRule(), SENT, REAL_MS).state,
      2000,
    ).state;
    assert.equal(
      mapRunEnded(ended.run),
      true,
      "precondition: the map run has ended",
    );
    const game = await wiredPanel(page, restoreHints(ended), "run");
    await openRule(game, 1);
    await pickAction(game, LIGHT);
    assert.equal(frameOf(game.root, "campfire"), null);
    assert.equal(told(game, "began", "campfire"), false);
  });
});

/**
 * Gives the boxes of a layout in which each frame of the stack lies over the row of rules at its own
 * place, the first frame over the first row, so that a stack that grows covers a row more.
 */
function layFramesOverRows(window) {
  window.Element.prototype.getBoundingClientRect = function box() {
    const hint = this.closest(".hint");
    const row = this.closest("[data-rule]");
    const place =
      hint !== null
        ? [...hint.parentElement.children].indexOf(hint)
        : row !== null
          ? [...this.ownerDocument.querySelectorAll("[data-rule]")].indexOf(row)
          : null;
    const [top, bottom] =
      place === null ? [0, 0] : [10 + 20 * place, 28 + 20 * place];
    return {
      top,
      bottom,
      left: 0,
      right: 100,
      width: 100,
      height: bottom - top,
    };
  };
}

/** One pointer event of a mouse at height `y` of the window, sent at `target` inside act. */
function mouse(target, type, y) {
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
        pointerType: "mouse",
        clientX: 40,
        clientY: y,
        button: down || up ? 0 : -1,
        buttons: up ? 0 : 1,
      }),
    ),
  );
}

// Catches the focus the rule list gives after its own edit left on a control that came to lie under a
// frame, which holds it out of reach, so that it falls to the page: the drop of the second row above the
// first brings hint 8, and the grown stack covers the first row, where the dropped rule's row now stands
// and the focus goes to it. The boxes are those of `layFramesOverRows`: the rows stand 10–28, 30–48 and
// 50–68 and the drag lands at the place whose edge lies nearest the pointer.
test("a drop of a row that puts the focus on its row under a frame gives it to that frame's „✕”", async () => {
  await withPage(async (page) => {
    layFramesOverRows(page.window);
    const game = await wiredPanel(
      page,
      send(gameWithTwoRules(), SENT, REAL_MS).state,
      "run",
    );
    const dragged = rowOf(game.root, 2);
    assert.equal(
      dragged.hasAttribute("inert"),
      false,
      "precondition: the second row is in reach",
    );
    await mouse(dragged, "pointerdown", 39);
    await mouse(dragged, "pointermove", 32);
    await mouse(dragged, "pointermove", 11);
    await mouse(dragged, "pointerup", 11);
    const first = game.root.querySelectorAll("[data-rule]")[0];
    assert.equal(
      first.dataset.rule,
      "2",
      "precondition: the dropped rule stands first",
    );
    assert.equal(
      first.hasAttribute("inert"),
      true,
      "precondition: the row of the focus is out of reach",
    );
    assert.equal(
      game.root.ownerDocument.activeElement === closeOf(framesOn(game.root)[0]),
      true,
      "the focus stands on the „✕” of the frame over it",
    );
  });
});

// --- the editing in the area of the program of the screen of a map run ------------------------

/** A page area of the phone layout, as a phone held upright gives it, and one of the computer layout. */
const PHONE = 360;
const COMPUTER = 1300;
const STICK_BELOW = { kind: "itemBelow", item: "stick", value: 8 };
const STICK_ROW = "Zapas poniżej 8 szt. · Patyk";

/** Whether an element and every ancestor up to the page's body are shown. */
function shown(element) {
  for (let node = element; node; node = node.parentElement) {
    if (node.hidden) return false;
    if (node === element.ownerDocument.body) return true;
  }
  return false;
}

/**
 * The screen of a map run built as the game view builds it, in a page area `width` px wide, with
 * the program panel and the tracker of the hints among its controls: each control of the panel a
 * real simulation call whose result the screen is given, and the state of the screen Przejście real.
 */
async function screenOver({ root, window }, start, width) {
  Object.defineProperty(window, "innerWidth", {
    value: width,
    configurable: true,
  });
  const game = {
    acts: [],
    calls: [],
    state: start,
    chronicle: createChronicle(start),
    apply(result) {
      game.chronicle.record(result, game.state);
      game.state = result.state;
      game.screen.update(game.state, game.state.run, result.events);
    },
  };
  game.screenState = createRunScreenState({
    game: { get: () => game.state, halted: () => false },
    reducedMotion: () => false,
  });
  const hints = recordedTracker(game);
  const noop = () => undefined;
  const controls = {
    togglePause: noop,
    setPace: noop,
    restart: noop,
    end: noop,
    saveAndEnd: noop,
    discardAndEnd: noop,
    back: noop,
    openWindow: () => game.screenState.openWindow(),
    closeWindow: () => game.screenState.closeWindow(),
    openMap: noop,
    effectEnded: noop,
    hints,
  };
  game.panel = createProgramPanel(
    { ...controlsOver(game), hints },
    "run",
    undefined,
    { state: game.screenState, answers: controls },
  );
  game.screen = await inAct(() =>
    createRunScreen(
      game.panel,
      controls,
      game.chronicle,
      game.screenState,
      createPageLayout(),
    ),
  );
  root.append(game.screen.element);
  await inAct(() => game.screen.update(game.state, game.state.run, []));
  game.element = game.screen.element;
  game.program = game.element.querySelector(".program-panel");
  return game;
}

/** The tab button named `name`, its counter aside. */
function tabNamed(screen, name) {
  const tab = [...screen.querySelectorAll(".tabs button")].find(
    (button) => button.firstChild.textContent === name,
  );
  assert.ok(tab, `the tab ${name} stands`);
  return tab;
}

/** A paused manual map run of Ala's program 1, which holds the one rule „Zapas poniżej 8 szt. → Eksploruj”. */
function pausedRunWithStickRule() {
  const program = {
    groups: [
      {
        id: 1,
        name: "Program",
        condition: { kind: "always" },
        rules: [{ id: 1, condition: STICK_BELOW, action: { kind: "explore" } }],
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 2,
    nextRuleId: 2,
  };
  const programmed = setProgram(
    withEdgeSolved(newKnowingGame()),
    program,
  ).state;
  const sent = send(createCharacter(programmed, "Ala").state, SENT, REAL_MS);
  return setPaused(sent.state, true).state;
}

/** The game stopped at the first chill, game minute 84, with its band of a discovery. */
function firstChill() {
  const sent = send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    SENT,
    REAL_MS,
  );
  const state = advanceMinutes(sent.state, 100).state;
  assert.equal(state.run.minute, 84, "precondition: the first chill");
  assert.ok(state.discovery, "precondition: a discovery stands");
  return state;
}

/** The map run of `state` ended in a completion in its game minute 480, its map solved. */
const completedRun = (state) => ({
  ...state,
  paused: false,
  solvedMaps: [...state.solvedMaps, state.run.mapId],
  run: { ...state.run, minute: 480, completion: { minute: 480 } },
});

/**
 * Opens the editing of rule 1 of the screen `game`, opens the pick of its condition and types 35 into
 * its number without confirming it; gives the editing, the row of the condition and the number.
 */
async function openEditingWithPick(game) {
  await click(rowOf(game.program, 1).querySelector(".rule-condition"));
  const editing = editingOf(game.program);
  assert.ok(editing, "precondition: the editing stands");
  const row = buttonNamed(editing, STICK_ROW);
  await click(row);
  assert.equal(
    row.getAttribute("aria-pressed"),
    "true",
    "precondition: the pick of the condition is open",
  );
  const number = editing.querySelector('input[type="number"]');
  assert.ok(number, "precondition: the number stands in the pick");
  await typeInto(number, "35");
  return { editing, row, number };
}

// decision: D-515 "The tabs hold one content at a time: „Program” the program, whose list of rules the editing of a rule or a rule group replaces while it stands (D-288), „Kronika” the chronicle, and „Plecak” the backpack, the gear and the lines below them (D-186), the drawing of the map with the line of a tile and the table of revealed tiles under it."
// Catches the editing standing over the tab „Kronika”, the editing standing beside the list in the tab
// „Program”, and a change of tab that builds the editing anew or closes it, which loses its pick and
// its typed text.
test("in the phone layout the editing stands in the tab „Program” in place of the list, and a change of tab and back leaves it open as it was, with its pick open and its typed text", async () => {
  await withPage(async (page) => {
    const game = await screenOver(page, pausedRunWithStickRule(), PHONE);
    const { editing, row, number } = await openEditingWithPick(game);
    assert.ok(shown(editing), "the editing is seen in the tab „Program”");
    assert.equal(listStands(game.program), false, "in place of the list");

    await click(tabNamed(game.element, "Kronika"));
    assert.equal(shown(editing), false, "out of sight under „Kronika”");
    assert.ok(editing.isConnected, "but in the page");

    await click(tabNamed(game.element, "Program"));
    assert.ok(shown(editing), "seen again under „Program”");
    assert.ok(editingOf(game.program) === editing, "the same editing");
    assert.equal(listStands(game.program), false, "still in place of the list");
    assert.equal(row.getAttribute("aria-pressed"), "true", "its pick is open");
    assert.equal(number.value, "35", "its typed text stands");
  });
});

// decision: D-515 "The band of a discovery (D-122) stands above the tabs, under the body row, whichever tab is picked, and „Zakończ” with the question of D-173 and a click on „Teraz” or „Potem” that names a rule (D-336) pick „Program” first, so that the question and the rule the click scrolls to stand in sight."
// decision: D-517 "While the editing of a rule or a rule group stands in place of the list of rules (D-288), the hints of the tutorial whose place is the column of the program — of a discovery, of the order of the rules, of the campfire and of a change of the copy — do not stand and do not count as shown; each stands once the list comes back, where its moment still lasts, the hint of a change of the copy at the line „Niezapisane zmiany.” (D-171)."
// Catches the band of a discovery drawn under the editing or taking it away, and the hints of the
// column standing over the editing while the band does.
for (const [layout, width] of [
  ["phone", PHONE],
  ["computer", COMPUTER],
]) {
  test(`the band of a discovery stands over the column of the program and the editing under it stays open, with no hint of the column standing, and the hints stand once the list is back (${layout})`, async () => {
    await withPage(async (page) => {
      const game = await screenOver(page, firstChill(), width);
      const band = game.element.querySelector(".discovery-band");
      assert.ok(band && shown(band), "precondition: the band stands");

      await click(buttonNamed(game.program, "+ reguła"));
      const editing = editingOf(game.program);
      assert.ok(editing, "the editing of the new rule stands");
      assert.ok(shown(band), "the band stands on");
      assert.ok(
        band.compareDocumentPosition(game.program) &
          page.window.Node.DOCUMENT_POSITION_FOLLOWING,
        "the band stands over the column of the program",
      );
      assert.ok(shown(editing), "the editing stands seen under it");
      assert.equal(listStands(game.program), false, "in place of the list");
      assert.deepEqual(
        columnIdsOn(game.program),
        [],
        "no hint of the column stands over the editing",
      );

      await click(buttonNamed(editing, "Gotowe"));
      assert.ok(
        idsOn(game.program).includes("discovery"),
        "the hint of the discovery stands once the list is back",
      );
    });
  });
}

// decision: D-311 "The editing of a rule or a rule group belongs to the area of the program: it is not seen while the end-of-run window stands and stands again as it was once that window closes, and it closes when the question „Zapisać, odrzucić, wrócić?” of D-173 appears, so that the question is seen and takes the focus."
// Catches the editing left in sight over the window of the end, and one that closes, or comes back
// built anew without its pick and its typed text, when the window closes.
for (const [layout, width] of [
  ["phone", PHONE],
  ["computer", COMPUTER],
]) {
  test(`the editing is not seen while the window of the end of the map run stands, and stands again as it was once that window closes (${layout})`, async () => {
    await withPage(async (page) => {
      const game = await screenOver(
        page,
        completedRun(pausedRunWithStickRule()),
        width,
      );
      const { editing, row, number } = await openEditingWithPick(game);
      assert.ok(shown(editing), "precondition: the editing is seen");

      await inAct(() => game.screenState.entered());
      assert.ok(
        game.element.querySelector(".end-window"),
        "precondition: the window of the end stands",
      );
      assert.equal(shown(editing), false, "the editing is not seen");

      await inAct(() => game.screenState.closeWindow());
      assert.ok(shown(editing), "the editing is seen again");
      assert.ok(editingOf(game.program) === editing, "the same editing");
      assert.equal(listStands(game.program), false, "in place of the list");
      assert.equal(
        row.getAttribute("aria-pressed"),
        "true",
        "its pick is open",
      );
      assert.equal(number.value, "35", "its typed text stands");
    });
  });
}
