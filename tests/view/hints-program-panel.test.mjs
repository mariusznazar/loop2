// The hints of the tutorial on the program panel (D-482, D-288, D-302, D-04): the panel is built as
// tests/view/program-panel.test.mjs builds it, with `hints`, the tracker of the hints (createHintTracker,
// hint-tracker.ts), among its controls (Choice C6), on the document imitation of
// tests/view/page-document.mjs (D-264). The frames are the shared control ReactHints; jsdom lays
// nothing out, so a case that needs a frame under a window gives the boxes itself. A case holds which
// frames the panel draws and where, and which calls it makes to the tracker. Every comparison is of
// plain data or of a handful of words (D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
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
import { createHintTracker } from "../../dist/browser/view/hint-tracker.js";
import {
  createFolding,
  createProgramPanel,
} from "../../dist/browser/view/program-panel.js";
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
// The text of the window's sentence the copy's panel gives (D-302).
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
/** A pick cell of the rule window, which holds its name in `.pick-cell-name`. */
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

/** Whether the tracker was told `name` of the hint `id`, from index `from` of the calls on. */
const told = (game, name, id, from = 0) =>
  game.calls
    .slice(from)
    .some(([called, hint]) => called === name && hint === id);

/** Gives the boxes a layout would: a frame of a hint near the top, a window of a rule over it. */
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

/** The rule the window of a rule is open on: the row of the rule with that identifier, its condition. */
const openRule = (game, id) =>
  click(rowOf(game.root, id).querySelector(".rule-condition"));

/** The window of a rule, or null while none stands. */
const windowOf = (root) => root.querySelector(".rule-panel");

/**
 * Picks `label` as the action of the open window of a rule. The window opens with no pick open, so the
 * pick of the action is opened by a click on its row where it does not stand open yet, and the name of
 * the group of `label` is clicked until the cell stands.
 */
async function pickAction(game, label) {
  const row = windowOf(game.root).querySelector(
    'button[aria-label^="Czynność"]',
  );
  if (row.getAttribute("aria-pressed") !== "true") await click(row);
  const pills = [...windowOf(game.root).querySelectorAll("button")].filter(
    (button) =>
      !button.matches(".pick-cell") &&
      ACTION_GROUP_NAMES.includes(button.textContent),
  );
  for (const pill of pills) {
    if (cellNamed(windowOf(game.root), label) !== undefined) break;
    await click(pill);
  }
  await click(cellNamed(windowOf(game.root), label));
}

// decision: D-482 "A hint lies in a frame over the screen, at the element it speaks of, and moves nothing; it covers a part of what lies under it until its moment passes or the player closes it."
// Catches the stack of the copy's hints drawn anywhere else than under the copy's heading and its line,
// or drawn after „sprawdzane od góry”, or the hints of the band drawn one by one, not as one stack, and
// a hint whose words are not those of the data.
test("hints 4, 7, 8 and 5 stand in one stack right under the copy's section, before „sprawdzane od góry”, each with its words from the data", async () => {
  await withPage(async (page) => {
    const game = await wiredPanel(
      page,
      withCampfireBand(send(gameWithRule(), SENT, REAL_MS).state),
      "run",
    );
    await click(buttonNamed(game.root, "+ reguła"));
    assert.deepEqual(
      idsOn(game.root),
      ["campfire", "copyChange", "discovery", "ruleOrder"],
      "the four hints stand",
    );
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
    const order = inOrder(game.root);
    assert.ok(
      order.indexOf(stack) <
        order.indexOf(game.root.querySelector(".rule-list-heading")),
      "before „sprawdzane od góry”",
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
// Catches a panel, or its window of a rule, that reads the tracker only as the page draws it, so that
// a change of the tracker with no new game state leaves a frame standing.
test("the panel and its window of a rule draw a change of the tracker made with no drawing by the page", async () => {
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
    assert.equal(frameOf(game.root, "campfire"), null, "the window");
  });
});

// decision: D-482 "A hint stands from the start of its moment to its end, and the player closes it earlier with „✕”."
// Catches hint 8 left standing after the copy is saved, discarded or undone, and hint 8 that stands while
// the copy equals its program, the same measure the „Niezapisane zmiany.” line uses.
test("hint 8 stands while the copy differs from its program, and goes after „Zapisz w programie”, „Porzuć zmiany” and an edit that undoes the change", async () => {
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
      back: (game) => pickAction(game, EXPLORE),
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
// Catches hint 5 counting the copy's rules per group only, leaving out the rule the game wrote at the first
// chill, standing from the second rule the player adds but not from a copy that starts with two, and
// standing on after the map run has ended.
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
    assert.ok(
      idsOn(game.root).includes("ruleOrder"),
      "hint 5 stands at the copy's second rule",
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
    assert.ok(
      idsOn(game.root).includes("ruleOrder"),
      "the rule the game wrote counts: hint 5 stands at the player's rule",
    );
  });
});

// decision: D-482 "A hint lies in a frame over the screen, at the element it speaks of, and moves nothing; it covers a part of what lies under it until its moment passes or the player closes it."
// Catches a window of a rule drawn under the stack, or the stack not given to the frames as the window
// over it, so that the „✕” of a frame covers the window's header and its cells, and the controls of the
// window out of reach with them.
test("a window of a rule opened under a new first rule while hint 8 begins lies over the stack: the frame's „✕” under it is out of reach, the window's controls are not, and the frame's „✕” is back once the window closes", async () => {
  await withPage(async (page) => {
    layOut(page.window);
    const game = await wiredPanel(page, freshRun(), "run");
    await click(buttonNamed(game.root, "+ reguła"));
    assert.deepEqual(
      idsOn(game.root),
      ["copyChange"],
      "precondition: hint 8 begins with the new rule",
    );
    const panel = windowOf(game.root);
    assert.ok(panel, "precondition: the window of the new rule stands");
    assert.equal(
      closeOf(frameOf(game.root, "copyChange")).hasAttribute("inert"),
      true,
      "the frame's „✕” under the window is out of reach",
    );
    assert.equal(
      [...panel.querySelectorAll("button")].some((button) =>
        button.hasAttribute("inert"),
      ),
      false,
      "no control of the window is out of reach",
    );

    await click(buttonNamed(panel, "← Program"));
    assert.equal(windowOf(game.root), null, "precondition: the window closed");
    assert.equal(
      closeOf(frameOf(game.root, "copyChange")).hasAttribute("inert"),
      false,
      "the frame's „✕” is in reach once the window closes",
    );
  });
});

// decision: D-482 "While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its „✕” stays in reach, save where a window of a program rule or of a rule group covers that „✕” whole, which takes it out of reach; such a window over the frame leaves everything in the window in reach."
// Catches the stack given the window of a rule alone as the window over it, so that under the window
// of a rule group the „✕” of a frame it covers stays in reach of the keyboard, through the window.
test("a window of a rule group lies over the stack: the „✕” of a frame it covers whole is out of reach, the window's controls are not, and the „✕” is back once the window closes", async () => {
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
      "precondition: with no window the frame's „✕” is in reach",
    );
    await click(game.root.querySelector(".rule-list-name"));
    const panel = windowOf(game.root);
    assert.match(
      panel?.textContent ?? "",
      /Grupa 1 /,
      "precondition: the editing of the group stands",
    );
    assert.equal(
      close().hasAttribute("inert"),
      true,
      "the frame's „✕” under the window is out of reach",
    );
    assert.equal(
      panel.querySelector("[inert]"),
      null,
      "no control of the window is out of reach",
    );

    await click(buttonNamed(panel, "← Program"));
    assert.equal(windowOf(game.root), null, "precondition: the window closed");
    assert.equal(
      close().hasAttribute("inert"),
      false,
      "the frame's „✕” is in reach once the window closes",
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
    assert.ok(frame, "hint 7 stands in the window");
    assert.ok(
      windowOf(game.root).contains(frame),
      "the frame stands inside the window",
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
      assert.ok(windowOf(game.root).contains(frame), "inside the window");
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
        const panel = windowOf(game.root);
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
// Catches the moment ended by a window that moves to another rule, a hint that goes with the old window
// when the next window opens, and a tracker told of an end at that move.
for (const mode of ["run", "programs"]) {
  test(`a window moving to another rule ends nothing of hint 7 (${mode})`, async () => {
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

      const from = game.calls.length;
      await openRule(game, 2);
      assert.ok(
        frameOf(game.root, "campfire"),
        "hint 7 stands in the window of the other rule",
      );
      assert.equal(
        told(game, "ended", "campfire", from),
        false,
        "the tracker is not told of an end at the move",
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
    assert.ok(windowOf(game.root), "precondition: the window stands");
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

/**
 * Gives the boxes of a layout in which the frames of the stack lie over the rows of rules, and a
 * window of a rule stands below both, over neither.
 */
function layRowsUnderFrames(window) {
  window.Element.prototype.getBoundingClientRect = function box() {
    const [top, bottom] = this.closest(".rule-panel")
      ? [100, 200]
      : this.closest(".hint")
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

// Catches a window of a rule that gives back the reach of a row a frame holds out of reach, as it stands
// or as it closes, and the focus given to that row, from which it falls to the page.
for (const close of ["✕", "Escape", "deletion"]) {
  test(`a window closed by ${close} onto a row under a frame leaves the row out of reach and gives the focus to the frame's „✕”`, async () => {
    await withPage(async (page) => {
      layRowsUnderFrames(page.window);
      const game = await wiredPanel(
        page,
        send(gameWithRule(), SENT, REAL_MS).state,
        "run",
      );
      await click(buttonNamed(game.root, "+ reguła"));
      assert.equal(
        rowOf(game.root, 1).hasAttribute("inert"),
        true,
        "the row under the frames is out of reach while the window stands",
      );
      const panel = windowOf(game.root);
      if (close === "✕") await click(buttonNamed(panel, "← Program"));
      else if (close === "Escape")
        await key(panel.querySelector("button"), "Escape");
      else await click(buttonNamed(panel, "Usuń regułę"));
      assert.equal(
        windowOf(game.root),
        null,
        "precondition: the window closed",
      );
      assert.equal(
        rowOf(game.root, 1).hasAttribute("inert"),
        true,
        "the row stays out of reach once the window closes",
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
// Catches a frame told as stood by the drawing the edit of „+ reguła” makes before its window opens,
// though the window covers it whole from the same act, and a frame never told once the window is gone.
test("a frame that the window of „+ reguła” covers whole from the act that drew it is not told as stood, and is told once the window closes", async () => {
  await withPage(async (page) => {
    layOut(page.window);
    const game = await wiredPanel(page, freshRun(), "run");
    await click(buttonNamed(game.root, "+ reguła"));
    await framesDrawn(page.window);
    assert.ok(frameOf(game.root, "copyChange"), "precondition: hint 8 stands");
    assert.equal(
      told(game, "stood", "copyChange"),
      false,
      "a frame covered whole has not stood",
    );
    await click(buttonNamed(windowOf(game.root), "← Program"));
    await framesDrawn(page.window);
    assert.equal(
      told(game, "stood", "copyChange"),
      true,
      "uncovered, it has stood",
    );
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
    await click(buttonNamed(windowOf(game.onPrograms.root), "← Program"));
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

/** A game whose program 1 holds three rules „Zawsze → Eksploruj”, with the character Ala in the team. */
function gameWithThreeRules() {
  const programmed = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules(ALWAYS_EXPLORE, ALWAYS_EXPLORE, ALWAYS_EXPLORE),
  ).state;
  return createCharacter(programmed, "Ala").state;
}

// Catches the focus the rule list gives after its own edit left on a control that came to lie under a
// frame, which holds it out of reach, so that it falls to the page: the edit brings hint 8, and the
// grown stack covers the second row, where „↑” leaves the focus on the row above it and „Usuń” on the
// row come to the place of the deleted one.
for (const { way, start, press, covered } of [
  {
    way: "„↑”",
    start: gameWithTwoRules,
    press: (root) => rowOf(root, 2).querySelector('[aria-label="W górę"]'),
    covered: 0,
  },
  {
    way: "„Usuń”",
    start: gameWithThreeRules,
    press: (root) => buttonNamed(rowOf(root, 2), "Usuń"),
    covered: 1,
  },
]) {
  test(`${way} of a row that puts the focus on a control under a frame gives it to that frame's „✕”`, async () => {
    await withPage(async (page) => {
      layFramesOverRows(page.window);
      const game = await wiredPanel(
        page,
        send(start(), SENT, REAL_MS).state,
        "run",
      );
      const pressed = press(game.root);
      assert.equal(
        pressed.hasAttribute("inert"),
        false,
        "precondition: the button of the second row is in reach",
      );
      await click(pressed);
      const row = game.root.querySelectorAll("[data-rule]")[covered];
      assert.equal(
        row.hasAttribute("inert"),
        true,
        "precondition: the row of the focus is out of reach",
      );
      assert.equal(
        game.root.ownerDocument.activeElement ===
          closeOf(framesOn(game.root)[covered]),
        true,
        "the focus stands on the „✕” of the frame over it",
      );
    });
  });
}
