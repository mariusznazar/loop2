// The window of the first bracket (D-524, D-482): the editing of a program rule or of a rule group marks the window while a
// bracket stands in its condition, made by the player or already in the program, and the map run goes on under it; the
// window draws the example of frames „wszystkie” and „którykolwiek” from the example of the game's data, each condition
// written as the game writes the sentence of a condition, with ✓ and ✗ in the order they are given. The store, the
// tracker, the layer, the screen of a map run, its program panel and the acts of the panel are the real ones, on jsdom
// through tests/view/page-document.mjs (D-264), with Node's mocked timers, a date that stands still and a clock that is
// never read; where the window lies in a real window and how its drawing looks is the browser check's (D-88): jsdom lays
// nothing out.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  createCharacter,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { createPageLayout } from "../../dist/browser/view/page-layout.js";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { openDescriptionsSetting } from "../../dist/browser/view/descriptions-setting.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { createProgramPanelActs } from "../../dist/browser/view/program-panel-acts.js";
import { createRunScreen } from "../../dist/browser/view/run-screen.js";
import { createRunScreenState } from "../../dist/browser/view/run-screen-state.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";
import { TutorialBracket } from "../../dist/browser/view/tutorial-bracket.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const SENT = { mapId: "forest", characterId: 1 };
const RUN = { kind: "run", characterId: 1 };
const ALWAYS = { kind: "always" };
const STICK_AT_LEAST = {
  kind: "itemBelow",
  item: "stick",
  value: 1,
  opposite: true,
};
/** A list of two rows and a bracket of two rows: the bracket stands in it. */
const WITH_BRACKET = {
  connective: "all",
  parts: [
    STICK_AT_LEAST,
    {
      connective: "any",
      parts: [{ kind: "temperatureBelow", value: 36.5 }, ALWAYS],
    },
  ],
};
/** A list of two rows and no bracket. */
const FLAT = { connective: "all", parts: [STICK_AT_LEAST, ALWAYS] };
const rule = (id, condition, action) => ({ id, condition, action });

/** A program of one group `condition` whose only rule 11 is `ruleCondition`. */
const program = (ruleCondition, groupCondition = ALWAYS) => ({
  tripPlan: { take: [], bring: [] },
  nextGroupId: 100,
  nextRuleId: 1000,
  groups: [
    {
      id: 1,
      name: "Group 1",
      condition: groupCondition,
      rules: [rule(11, ruleCondition, { kind: "explore" })],
    },
  ],
});

/** Every hint of the tutorial but the window of the first bracket, counted as shown. */
const SHOWN_BEFORE = Object.keys(HINTS).filter((id) => id !== "bracketWindow");

/** Ala, who knows all there is to know, in a map run on Las whose program is `held`; the window has not been shown. */
function game(held) {
  let state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  state = setProgram(state, held).state;
  state = send(state, SENT, CLOCK_MS).state;
  return { ...state, hints: { shown: SHOWN_BEFORE, restored: false } };
}

/** Does `action`, then gives the page's continuations their turns, all inside React's act. */
function doing(action) {
  let result;
  return inAct(async () => {
    result = await action();
    for (let round = 0; round < 8; round += 1) await Promise.resolve();
  }).then(() => result);
}

/**
 * Runs `body` with the real store built on `state`, the real screen of a map run drawn in `gameElement` with its program
 * panel, given the acts the game view gives it, and the layer of the tutorial over it; `redraw` draws the screen again
 * from the state the store holds now.
 */
async function onScreen(state, body) {
  await withPage(async ({ window, document }) => {
    Object.defineProperty(window, "innerWidth", {
      value: 1300,
      configurable: true,
    });
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    const now = mock.method(globalThis.performance, "now", () => 0);
    const store = createStateStore({
      state,
      revision: 0,
      client: {
        saveGame: () => Promise.resolve({ kind: "saved", revision: 1 }),
      },
      onConflict: () => undefined,
      onOutdated: () => undefined,
      onSignedOut: () => undefined,
      onTaken: () => undefined,
      onReading: () => undefined,
    });
    const gameElement = document.createElement("div");
    document.body.append(gameElement);
    const screenState = createRunScreenState({
      game: { get: () => store.get(), halted: () => false },
      reducedMotion: () => false,
    });
    const controls = {
      togglePause: () =>
        store.act((take) => take(setPaused(store.get(), !store.get().paused))),
      setPace: () => undefined,
      restart: () => undefined,
      end: () => undefined,
      saveAndEnd: () => undefined,
      discardAndEnd: () => undefined,
      back: () => undefined,
      openWindow: () => undefined,
      closeWindow: () => undefined,
      openMap: () => undefined,
      effectEnded: () => undefined,
    };
    const acts = createProgramPanelActs(store, openDescriptionsSetting(null));
    const panel = createProgramPanel(acts, "run", undefined, {
      state: screenState,
      answers: controls,
    });
    const screen = await inAct(() =>
      createRunScreen(
        panel,
        controls,
        createChronicle(state),
        screenState,
        createPageLayout(),
      ),
    );
    gameElement.append(screen.element);
    const redraw = () =>
      doing(() => {
        const current = store.get();
        if (current.run !== null) screen.update(current, current.run, []);
      });
    let layer = null;
    try {
      await doing(() => {
        layer = createTutorialLayer({
          game: store,
          gameElement,
          screen: () => RUN,
        });
        store.hints.moved(RUN, true);
      });
      await redraw();
      await body({ store, document, redraw });
    } finally {
      if (layer !== null) await doing(() => layer.dispose());
      await doing(() => screen.dispose());
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      now.mock.restore();
    }
  });
}

const buttonOf = (document, label) =>
  [...document.querySelectorAll("button")].find((button) =>
    button.textContent.endsWith(label),
  );

/** The windows that stand, each as its small heading and its title; one at most may stand (D-526). */
function windowsOf(document) {
  return [...document.querySelectorAll(".tutorial-window")].map((each) => ({
    heading: each.querySelector(".tutorial-window-heading").textContent,
    title: each.querySelector(".tutorial-window-title").textContent,
  }));
}

const BRACKET_WINDOW = [
  { heading: "Nowe · nawiasy", title: "Warunki w ramkach" },
];

/** The elements that carry the mark of the window of the first bracket. */
const marked = (document) => [
  ...document.querySelectorAll('[data-tutorial-window="bracketWindow"]'),
];

/** Opens the editing of rule 11 of the copy. */
const openRule = (document) =>
  press(document.querySelector('[data-rule="11"]'));

/** Opens the editing of group 1 of the copy. */
const openGroup = (document) =>
  press(document.querySelector('[data-group="1"] .rule-list-header'));

/** Draws the drawing of the window alone, for `example`, and gives the host it stands in. */
async function drawn(document, example) {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  await inAct(() => root.render(createElement(TutorialBracket, { example })));
  return host;
}

/** The text of each element of `selector` under `scope`, in the order of the document. */
const textsOf = (scope, selector) =>
  [...scope.querySelectorAll(selector)].map((each) => each.textContent);

// Catches a drawing that holds frames of its own and not the example of the data, a nested frame drawn flat or in the
// wrong place, a connective word out of place, and a mark that does not stand beside its condition.
test("the drawing writes the frames of the example of the data, each condition as the game writes it, the marks in their order", async () => {
  await withPage(async ({ document }) => {
    const host = await drawn(document, HINTS.bracketWindow.example);
    const outer = host.querySelector(
      ".tutorial-bracket > .tutorial-bracket-frame",
    );
    assert.ok(outer, "the whole condition is the outer frame");
    assert.equal(
      outer.querySelector(":scope > .tutorial-bracket-label").textContent,
      "wszystkie — muszą być spełnione naraz",
    );
    const inner = outer.querySelector(":scope > .tutorial-bracket-frame");
    assert.ok(
      inner,
      "the list inside the list is a frame set in the outer one",
    );
    assert.equal(
      inner.querySelector(":scope > .tutorial-bracket-label").textContent,
      "którykolwiek — wystarczy jeden",
    );
    assert.deepEqual(
      textsOf(
        outer,
        ":scope > .tutorial-bracket-row .tutorial-bracket-sentence",
      ),
      ["Zapas co najmniej 1 szt. · Patyk"],
    );
    assert.deepEqual(
      textsOf(
        inner,
        ":scope > .tutorial-bracket-row .tutorial-bracket-sentence",
      ),
      ["Temperatura poniżej 36,5 °C", "Czas palenia ogniska poniżej 20 min"],
    );
    assert.deepEqual(textsOf(outer, ":scope > .tutorial-bracket-word"), ["i"]);
    assert.deepEqual(textsOf(inner, ":scope > .tutorial-bracket-word"), [
      "lub",
    ]);
    assert.deepEqual(textsOf(host, ".tutorial-bracket-mark"), ["✓", "✓", "✗"]);
    assert.deepEqual(
      [...host.querySelectorAll(".tutorial-bracket-mark")].map((mark) =>
        mark.getAttribute("aria-label"),
      ),
      ["spełniony teraz", "spełniony teraz", "niespełniony teraz"],
    );
    assert.equal(
      host.querySelectorAll("button, a, input").length,
      0,
      "the drawing is no control",
    );
  });
});

// Catches a drawing whose frames, words or marks are fixed in the code: another example must give another drawing.
test("another example gives another drawing, a bracket first and a flat list after it", async () => {
  await withPage(async ({ document }) => {
    const host = await drawn(document, {
      condition: {
        connective: "any",
        parts: [
          {
            connective: "all",
            parts: [
              { kind: "itemBelow", item: "stick", value: 8 },
              { kind: "always" },
            ],
          },
          { kind: "temperatureBelow", value: 30 },
        ],
      },
      marks: ["✗", "✓", "✓"],
    });
    const outer = host.querySelector(
      ".tutorial-bracket > .tutorial-bracket-frame",
    );
    assert.equal(
      outer.querySelector(":scope > .tutorial-bracket-label").textContent,
      "którykolwiek — wystarczy jeden",
    );
    const inner = outer.querySelector(":scope > .tutorial-bracket-frame");
    assert.equal(
      inner.querySelector(":scope > .tutorial-bracket-label").textContent,
      "wszystkie — muszą być spełnione naraz",
    );
    assert.deepEqual(textsOf(inner, ".tutorial-bracket-sentence"), [
      "Zapas poniżej 8 szt. · Patyk",
      "Zawsze",
    ]);
    assert.deepEqual(
      textsOf(
        outer,
        ":scope > .tutorial-bracket-row .tutorial-bracket-sentence",
      ),
      ["Temperatura poniżej 30 °C"],
    );
    assert.deepEqual(textsOf(host, ".tutorial-bracket-mark"), ["✗", "✓", "✓"]);
    assert.deepEqual(textsOf(host, ".tutorial-bracket-word"), ["i", "lub"]);
  });
});

// Catches a window that waits for a bracket the player makes and ignores one already in the program, one that pauses the
// map run, one drawn without its example, and a button that does not close it and count it as shown.
test("a bracket already in the program makes the window stand over the editing of its rule while the map run goes on", async () => {
  // decision: D-524 "The window of the first bracket, the window of the tutorial at the first bracket of a condition (D-482), stands when a bracket first stands in the editing of a program rule or of a rule group (D-288), made just now by the player or already in the program, and the map run goes on while the window stands."
  await onScreen(
    game(program(WITH_BRACKET)),
    async ({ store, document, redraw }) => {
      assert.equal(
        store.get().paused,
        false,
        "precondition: the map run goes on",
      );
      assert.deepEqual(windowsOf(document), [], "no editing is open");
      assert.equal(marked(document).length, 0);
      await openRule(document);
      await redraw();
      assert.deepEqual(windowsOf(document), BRACKET_WINDOW);
      assert.equal(
        marked(document).length,
        1,
        "the editing carries the mark once",
      );
      assert.ok(
        marked(document)[0].contains(document.querySelector(".rule-panel")) ||
          marked(document)[0] === document.querySelector(".rule-panel"),
        "the mark is on the editing",
      );
      assert.equal(
        store.get().paused,
        false,
        "the window does not pause the map run",
      );
      const window = document.querySelector(".tutorial-window");
      assert.deepEqual(textsOf(window, ".tutorial-bracket-mark"), [
        "✓",
        "✓",
        "✗",
      ]);
      assert.deepEqual(
        [...window.querySelectorAll("button")].map(
          (button) => button.textContent,
        ),
        ["Rozumiem"],
      );
      assert.ok(!store.get().hints.shown.includes("bracketWindow"));
      await press(buttonOf(document, "Rozumiem"));
      await redraw();
      assert.deepEqual(windowsOf(document), []);
      assert.ok(store.get().hints.shown.includes("bracketWindow"));
      assert.equal(store.get().paused, false);
    },
  );
});

// Catches a window that stands at a condition with no bracket, whatever its rows, and one that stands with no editing open.
test("the editing of a condition with no bracket, and no editing at all, show no window", async () => {
  // decision: D-524 "The window of the first bracket, the window of the tutorial at the first bracket of a condition (D-482), stands when a bracket first stands in the editing of a program rule or of a rule group (D-288), made just now by the player or already in the program, and the map run goes on while the window stands."
  await onScreen(game(program(FLAT)), async ({ store, document, redraw }) => {
    await openRule(document);
    await redraw();
    assert.deepEqual(
      windowsOf(document),
      [],
      "a list of two rows is no bracket",
    );
    assert.equal(marked(document).length, 0);
    await press(buttonOf(document, "Gotowe"));
    await redraw();
    assert.deepEqual(windowsOf(document), []);
    assert.ok(!store.get().hints.shown.includes("bracketWindow"));
  });
  await onScreen(game(program(ALWAYS)), async ({ store, document, redraw }) => {
    await openRule(document);
    await redraw();
    assert.deepEqual(windowsOf(document), [], "one row is no bracket");
    assert.ok(!store.get().hints.shown.includes("bracketWindow"));
  });
});

// Catches a window that stands only for an editing opened on a bracket: a bracket made by „+ nawias” in an editing that
// had none must make it stand, and it must stand once the player has made the bracket, not before.
test("a bracket the player makes in the editing makes the window stand at once, and it stands once", async () => {
  // decision: D-524 "The window of the first bracket, the window of the tutorial at the first bracket of a condition (D-482), stands when a bracket first stands in the editing of a program rule or of a rule group (D-288), made just now by the player or already in the program, and the map run goes on while the window stands."
  await onScreen(game(program(FLAT)), async ({ store, document, redraw }) => {
    await openRule(document);
    await redraw();
    assert.deepEqual(windowsOf(document), [], "precondition: no bracket yet");
    await press(buttonOf(document, "+ nawias"));
    await redraw();
    assert.deepEqual(windowsOf(document), BRACKET_WINDOW);
    assert.equal(store.get().paused, false);
    await press(buttonOf(document, "Rozumiem"));
    await redraw();
    assert.deepEqual(windowsOf(document), []);
    assert.ok(store.get().hints.shown.includes("bracketWindow"));
    await press(buttonOf(document, "+ nawias"));
    await redraw();
    assert.deepEqual(
      windowsOf(document),
      [],
      "a window shown does not stand again",
    );
  });
});

// Catches an editing of a group that is left out: the condition of a group takes brackets as that of a rule does.
test("a bracket in the condition of a rule group makes the window stand over the editing of the group", async () => {
  // decision: D-524 "The window of the first bracket, the window of the tutorial at the first bracket of a condition (D-482), stands when a bracket first stands in the editing of a program rule or of a rule group (D-288), made just now by the player or already in the program, and the map run goes on while the window stands."
  await onScreen(
    game(program(ALWAYS, WITH_BRACKET)),
    async ({ store, document, redraw }) => {
      await openGroup(document);
      await redraw();
      assert.ok(
        document.querySelector('input[aria-label="Nazwa grupy"]'),
        "precondition: the editing of the group is open",
      );
      assert.deepEqual(windowsOf(document), BRACKET_WINDOW);
      assert.equal(store.get().paused, false);
    },
  );
  await onScreen(game(program(ALWAYS, FLAT)), async ({ document, redraw }) => {
    await openGroup(document);
    await redraw();
    assert.deepEqual(windowsOf(document), [], "a group with no bracket");
  });
});
