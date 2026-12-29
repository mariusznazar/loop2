// The step on the campfire at its second place, in the editing of a rule of the copy of a map run (D-482): the
// editing marks the row of the action, and tells the tracker the pick of an action, so that the step stands there at
// the pick of crafting, lighting or feeding the campfire once the hints are back, and not at the opening of an editing
// that holds the action already. The store, the tracker, the layer, the screen of a map run, its program panel and the
// acts of the panel are the real ones, on jsdom through tests/view/page-document.mjs (D-264), with Node's mocked
// timers, a date that stands still and a clock that is never read; where the step lies in a real window is the
// browser check's (D-88): jsdom lays nothing out.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import {
  createCharacter,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { createPageLayout } from "../../dist/browser/view/page-layout.js";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { openDescriptionsSetting } from "../../dist/browser/view/descriptions-setting.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { createProgramPanelActs } from "../../dist/browser/view/program-panel-acts.js";
import { createRunScreen } from "../../dist/browser/view/run-screen.js";
import { createRunScreenState } from "../../dist/browser/view/run-screen-state.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const SENT = { mapId: "forest", characterId: 1 };
const RUN = { kind: "run", characterId: 1 };
const ALWAYS = { kind: "always" };
const rule = (id, condition, action) => ({ id, condition, action });
const program = (...rules) => ({
  tripPlan: { take: [], bring: [] },
  nextGroupId: 100,
  nextRuleId: 1000,
  groups: [{ id: 1, name: "Group 1", condition: ALWAYS, rules }],
});

/** Every hint of the tutorial but the step on the campfire, counted as shown. */
const SHOWN_BEFORE = [
  "headquartersSteps",
  "characterSteps",
  "mapsSteps",
  "firstRunWindow",
  "firstRunSteps",
  "skillsWindow",
  "bracketWindow",
  "pickAnimation",
  "discovery",
  "chill",
  "copyChange",
  "ruleCannotStart",
];

/**
 * Ala, who knows all there is to know, in a map run on Las whose program is `held`, one rule 11 whose action is `action`;
 * the hints are brought back (`restored`) or not, and the step on the campfire has not been shown.
 */
function game(action, restored = true) {
  let state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  state = setProgram(state, program(rule(11, ALWAYS, action))).state;
  state = send(state, SENT, CLOCK_MS).state;
  return { ...state, hints: { shown: SHOWN_BEFORE, restored } };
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

/** The steps that stand, each as its heading and title; one at most may stand (D-526). */
function stepsOf(document) {
  return [...document.querySelectorAll(".tutorial-step")].map((step) => ({
    heading: step.querySelector(".tutorial-step-heading").textContent,
    title: step.querySelector(".tutorial-step-title").textContent,
  }));
}

const CAMPFIRE_STEP = [{ heading: "Podpowiedź", title: "Ognisko" }];

/** The elements that carry the mark of the second place of the step on the campfire. */
const marked = (document) => [
  ...document.querySelectorAll('[data-tutorial="ruleActionPick"]'),
];

const actionRow = (document) =>
  document.querySelector('.rule-panel button[aria-label^="Czynność"]');

/** The size the case gives the frame of a step. */
const FRAME = { width: 300, height: 150 };
/** The lit row of the action, and the open pick of it right under the row, as a window would lay them. */
const ROW = { left: 100, top: 100, right: 400, bottom: 140 };
const PICK = { left: 100, top: 140, right: 400, bottom: 600 };

/**
 * jsdom lays nothing out: gives the page a height, the frame of a step its size, the lit row of the action and
 * the open pick their rectangles, and every other element an empty one.
 */
function layOut(window) {
  for (const [name, value] of [
    ["innerHeight", 900],
    ["scrollTo", () => {}],
  ])
    Object.defineProperty(window, name, { value, configurable: true });
  Object.defineProperty(window.document.documentElement, "clientWidth", {
    value: 1300,
    configurable: true,
  });
  const prototype = window.HTMLElement.prototype;
  for (const [name, value] of [
    ["offsetWidth", FRAME.width],
    ["offsetHeight", FRAME.height],
  ])
    Object.defineProperty(prototype, name, {
      configurable: true,
      get() {
        return this.classList.contains("tutorial-step") ? value : 0;
      },
    });
  Object.defineProperty(prototype, "getBoundingClientRect", {
    configurable: true,
    value() {
      const rect = this.matches('[data-tutorial="ruleActionPick"]')
        ? ROW
        : this.matches(".rule-panel [data-tutorial-clear]")
          ? PICK
          : { left: 0, top: 0, right: 0, bottom: 0 };
      return { ...rect };
    },
  });
}

/** Opens the editing of rule 11 of the copy. */
const openRule = (document) =>
  press(document.querySelector('[data-rule="11"]'));

/**
 * Picks the action whose cell is called `name`: opens the pick of the action, shows each group of its cells in turn until
 * the cell stands, and presses it. The action row stays unpressed where the pick is open already.
 */
async function pickAction(document, name, redraw) {
  const cell = () =>
    [...document.querySelectorAll(".rule-panel .pick-cell")].find((each) =>
      each.querySelector(".pick-cell-name").textContent.startsWith(name),
    );
  if (document.querySelector('.rule-panel [aria-label="Czynność"]') === null)
    await press(actionRow(document));
  if (cell() === undefined)
    for (const pill of document.querySelectorAll(
      ".rule-panel .rule-panel-groups button",
    )) {
      await press(pill);
      if (cell() !== undefined) break;
    }
  assert.ok(cell() !== undefined, `the cell „${name}” stands`);
  await press(cell());
  await redraw();
}

// Catches the step on the campfire standing at the opening of an editing, or at a pick of another action, or not standing
// at a pick of crafting the campfire once the hints are back.
test("the step on the campfire stands at the row of the action at the pick of crafting the campfire, not at the opening of the editing", async () => {
  // decision: D-528 "Brought back, the steps of a screen return at its next visit, those of the first map run at the next map run the player starts, and every other hint at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, the step on the campfire, whose band of discovery does not come a second time, also standing in the editing of a program rule at an action of crafting, lighting or feeding the campfire."
  await onScreen(
    game({ kind: "explore" }),
    async ({ store, document, redraw }) => {
      await openRule(document);
      assert.equal(
        marked(document).length,
        1,
        "the row of the action is marked once",
      );
      assert.ok(
        marked(document)[0].contains(actionRow(document)),
        "the mark is on the row of the action",
      );
      assert.deepEqual(
        stepsOf(document),
        [],
        "the opening of an editing is no pick",
      );
      await pickAction(document, "Eksploruj", redraw);
      assert.deepEqual(stepsOf(document), [], "a pick of another action");
      await pickAction(document, "Wytwórz — ognisko", redraw);
      assert.deepEqual(stepsOf(document), CAMPFIRE_STEP);
      assert.deepEqual(
        [...document.querySelectorAll(".tutorial-step button")].map(
          (button) => button.textContent,
        ),
        ["Rozumiem"],
      );
      assert.ok(!store.get().hints.shown.includes("campfire"));
      await press(buttonOf(document, "Rozumiem"));
      await redraw();
      assert.deepEqual(stepsOf(document), []);
      assert.ok(store.get().hints.shown.includes("campfire"));
    },
  );
});

// Catches a frame of the step on the campfire free to lie on the cells of the pick the player is using under the lit
// row: the open pick of the action is a zone the step keeps clear (`data-tutorial-clear`, which the layer gives the step
// and the step never lies on, tests/view/tutorial-step.test.mjs), the lit row is no part of it, and the step that stands
// is placed off the pick, so a layer that no longer gives the step the zone fails too.
test("while the step on the campfire stands, the open pick of the action under its row is a zone the step keeps clear", async () => {
  // decision: D-482 "A step of a later moment lights up its element while the map run goes on and everything on the screen stays in reach, and it closes with its button or when its moment ends."
  await onScreen(game({ kind: "explore" }), async ({ document, redraw }) => {
    layOut(document.defaultView);
    await openRule(document);
    assert.equal(
      document.querySelectorAll(".rule-panel [data-tutorial-clear]").length,
      0,
      "precondition: with the pick folded, the editing marks no zone",
    );
    await pickAction(document, "Wytwórz — ognisko", redraw);
    assert.deepEqual(stepsOf(document), CAMPFIRE_STEP);
    const zones = [
      ...document.querySelectorAll(".rule-panel [data-tutorial-clear]"),
    ];
    assert.equal(zones.length, 1, "one zone, the open pick");
    assert.ok(
      zones[0].querySelector(".pick-cell") !== null,
      "the zone holds the cells of the pick",
    );
    assert.ok(
      !zones[0].contains(actionRow(document)) &&
        !marked(document)[0].contains(zones[0]),
      "the lit row and the zone are apart",
    );
    // Under the row, where the frame stands when nothing is kept clear, lies the pick.
    const frame = document.querySelector(".tutorial-step");
    const left = Number.parseFloat(frame.style.left);
    const top = Number.parseFloat(frame.style.top);
    assert.ok(
      left >= PICK.right ||
        left + FRAME.width <= PICK.left ||
        top >= PICK.bottom ||
        top + FRAME.height <= PICK.top,
      `the step, at ${left} and ${top}, does not lie on the open pick`,
    );
  });
});

// Catches the step standing for an editing of a rule that holds the action already, or standing before the hints are back.
test("an editing of a rule that holds crafting the campfire shows no step, and the step stands only at a pick, and not before the hints are back", async () => {
  // decision: D-528 "Brought back, the steps of a screen return at its next visit, those of the first map run at the next map run the player starts, and every other hint at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, the step on the campfire, whose band of discovery does not come a second time, also standing in the editing of a program rule at an action of crafting, lighting or feeding the campfire."
  await onScreen(
    game({ kind: "craftCampfire" }),
    async ({ document, redraw }) => {
      await openRule(document);
      assert.deepEqual(stepsOf(document), [], "the rule holds the action");
      await pickAction(document, "Zapal", redraw);
      assert.deepEqual(stepsOf(document), CAMPFIRE_STEP, "a pick of lighting");
    },
  );
  await onScreen(
    game({ kind: "explore" }, false),
    async ({ store, document, redraw }) => {
      await openRule(document);
      await pickAction(document, "Wytwórz — ognisko", redraw);
      assert.deepEqual(
        stepsOf(document),
        [],
        "the hints were never brought back",
      );
      assert.ok(!store.get().hints.shown.includes("campfire"));
    },
  );
});

// Catches the step staying after the pick is gone, and a step that stood and does not count as shown.
test("the step goes with the pick of another action, or with the editing, and counts as shown for having stood", async () => {
  // decision: D-482 "A hint counts as shown once it has stood on the screen, and the steps of a screen together once the player has gone past the last of them or skipped them; a hint shown does not come back in that game on any device unless the player brings the hints back (D-280), the game state holding which hints were shown, once for the game and not for each character."
  await onScreen(
    game({ kind: "explore" }),
    async ({ store, document, redraw }) => {
      await openRule(document);
      await pickAction(document, "Wytwórz — ognisko", redraw);
      assert.deepEqual(stepsOf(document), CAMPFIRE_STEP);
      await pickAction(document, "Eksploruj", redraw);
      assert.deepEqual(stepsOf(document), [], "another action picked");
      assert.ok(store.get().hints.shown.includes("campfire"));
    },
  );
  await onScreen(
    game({ kind: "explore" }),
    async ({ store, document, redraw }) => {
      await openRule(document);
      await pickAction(document, "Wytwórz — ognisko", redraw);
      assert.deepEqual(stepsOf(document), CAMPFIRE_STEP);
      await press(buttonOf(document, "Gotowe"));
      await redraw();
      assert.deepEqual(stepsOf(document), [], "the editing closed");
      assert.ok(store.get().hints.shown.includes("campfire"));
    },
  );
});
