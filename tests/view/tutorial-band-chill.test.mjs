// The steps of the later moments at the band of a discovery and at the card of temperature (D-482, D-526, D-528, D-529):
// what the screen of a map run marks for them, how the step stands with „Podpowiedź”, its title and „Rozumiem”, one at a
// time and in the order their moments began, what Escape does at it, and the step of the discovery that stands at once
// when the hints come back while the band still stands. The store, the tracker, the layer, the screen of a map run and its
// program panel are the real ones, on jsdom through tests/view/page-document.mjs (D-264), with Node's mocked timers, a date
// that stands still and a clock that is never read; where the frame of a step lies in a real window, and that it lies on
// neither the element nor the header, is the browser check's (D-88): jsdom lays nothing out.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setPaused,
} from "../../dist/browser/sim/game.js";
import { markHintShown } from "../../dist/browser/sim/hints.js";
import { createPageLayout } from "../../dist/browser/view/page-layout.js";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { createRunScreen } from "../../dist/browser/view/run-screen.js";
import { createRunScreenState } from "../../dist/browser/view/run-screen-state.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
// A real time whose seed lays berries and moss, but no sticks, on the entrance tile.
const REAL_MS = 1_760_000_000_003;
const RUN = { kind: "run", characterId: 1 };

/** The game stopped at the first chill, game minute 84: the band of a discovery stands and the body is chilled. */
function chilled() {
  let state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  state = send(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
  state = advanceMinutes(state, 100).state;
  assert.equal(
    state.run.minute,
    84,
    "precondition: stopped at the first chill",
  );
  assert.ok(state.discovery !== null, "precondition: a discovery stands");
  assert.ok(
    state.run.body.temperature < 35,
    "precondition: the body is chilled",
  );
  return state;
}

/** `state` with the body warm, so that only the band of a discovery holds a moment. */
const warm = (state) => ({
  ...state,
  run: { ...state.run, body: { ...state.run.body, temperature: 36.5 } },
});

/** `state` whose discovery names the campfire as well. */
const naming = (state) => ({
  ...state,
  discovery: {
    ...state.discovery,
    items: [...state.discovery.items, "campfire"],
  },
});

/** `state` with the hints `ids` counted as shown, as after the first time they stood. */
const shown = (state, ...ids) => ids.reduce(markHintShown, state);

/** Does `action`, then gives the page's continuations their turns, all inside React's act. */
function doing(action) {
  let result;
  return inAct(async () => {
    result = await action();
    for (let round = 0; round < 8; round += 1) await Promise.resolve();
  }).then(() => result);
}

const refused = () => {
  throw new Error("the case calls no other control");
};

/** The controls of a program panel of the screen of a map run; the cases call none of them. */
const PANEL_CONTROLS = {
  editCopy: refused,
  editProgram: refused,
  createProgram: refused,
  renameProgram: refused,
  deleteProgram: refused,
  saveCopy: refused,
  saveCopyAsNew: refused,
  discardCopy: refused,
  switchProgram: refused,
};

/**
 * Runs `body` with the real store built on `state`, the real screen of a map run drawn in `gameElement` with its program
 * panel, and the layer of the tutorial over it; `redraw` draws the screen again from the state the store holds now.
 */
async function onScreen(state, body, { phone = false } = {}) {
  await withPage(async ({ window, document }) => {
    // The layout of the page is read from the page area: 360 px is the phone layout, which holds the menu „⋯”.
    Object.defineProperty(window, "innerWidth", {
      value: phone ? 360 : 1300,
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
    const panel = createProgramPanel(PANEL_CONTROLS, "run", undefined, {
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
      await body({ store, document, gameElement, redraw });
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

/** The labels of the buttons of the steps that stand. */
const stepButtons = (document) =>
  [...document.querySelectorAll(".tutorial-step button")].map(
    (button) => button.textContent,
  );

/** Presses Escape on the window, as the keyboard does, inside act. */
function escape(document) {
  const { KeyboardEvent } = document.defaultView;
  return doing(() =>
    document.activeElement.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
        cancelable: true,
      }),
    ),
  );
}

const marked = (document, name) => [
  ...document.querySelectorAll(`[data-tutorial="${name}"]`),
];

// Catches a mark lacking or lying on another element than the one its step speaks of: the layer lights the first shown
// element of the name, so a step would stand at the wrong part of the screen or not at all.
test("the screen of a map run marks the band of a discovery and the card of temperature, each as one element", async () => {
  await onScreen(chilled(), async ({ document }) => {
    const band = marked(document, "discoveryBand");
    assert.equal(band.length, 1, "the band is marked once");
    assert.ok(band[0].classList.contains("discovery-band"));
    assert.ok(band[0].querySelector(".discovery-band-text"));
    const cell = marked(document, "temperatureCell");
    assert.equal(cell.length, 1, "the card of temperature is marked once");
    assert.ok(cell[0].closest(".body-row"), "the card stands in the body row");
    assert.ok(cell[0].textContent.startsWith("Temperatura"));
    assert.equal(
      document.querySelectorAll(".body-row [data-tutorial]").length,
      1,
      "no other cell of the row is marked",
    );
  });
});

// Catches the band of a discovery marked while no discovery stands, which would put a step on nothing.
test("a map run with no discovery marks no band", async () => {
  await onScreen({ ...chilled(), discovery: null }, async ({ document }) => {
    assert.equal(marked(document, "discoveryBand").length, 0);
  });
});

// Catches a step of a later moment drawn as a step of a first visit (a counter, a „Pomiń”), without „Podpowiedź”, or two
// steps standing at once.
test("the step of the discovery stands with „Podpowiedź”, its title and „Rozumiem” alone, and the step of the chill waits behind it", async () => {
  // decision: D-526 "One hint of the tutorial (D-482) stands at a time: a hint whose moment comes while another step or a window stands waits and stands once that one closes, where its moment still lasts; while it waits it does not count as shown, and hints that wait stand in the order in which their moments began."
  await onScreen(chilled(), async ({ store, document, redraw }) => {
    assert.deepEqual(stepsOf(document), [
      { heading: "Podpowiedź", title: "Odkrycie" },
    ]);
    assert.deepEqual(stepButtons(document), ["Rozumiem"]);
    assert.ok(
      !store.get().hints.shown.includes("chill"),
      "the waiting step does not count as shown",
    );
    await press(buttonOf(document, "Rozumiem"));
    await redraw();
    assert.ok(store.get().hints.shown.includes("discovery"));
    assert.deepEqual(stepsOf(document), [
      { heading: "Podpowiedź", title: "Postać marznie" },
    ]);
    await press(buttonOf(document, "Rozumiem"));
    await redraw();
    assert.deepEqual(stepsOf(document), []);
    assert.ok(store.get().hints.shown.includes("chill"));
    assert.equal(store.get().paused, true, "the map run stays as it was");
  });
});

// Catches the band that names the campfire standing with one step only, or with the campfire before the discovery.
test("at the band that names the campfire the step of the discovery and then the step of the campfire stand at the band", async () => {
  // decision: D-526 "One hint of the tutorial (D-482) stands at a time: a hint whose moment comes while another step or a window stands waits and stands once that one closes, where its moment still lasts; while it waits it does not count as shown, and hints that wait stand in the order in which their moments began."
  await onScreen(
    naming(warm(chilled())),
    async ({ store, document, redraw }) => {
      assert.deepEqual(stepsOf(document), [
        { heading: "Podpowiedź", title: "Odkrycie" },
      ]);
      await press(buttonOf(document, "Rozumiem"));
      await redraw();
      assert.deepEqual(stepsOf(document), [
        { heading: "Podpowiedź", title: "Ognisko" },
      ]);
      assert.ok(!store.get().hints.shown.includes("campfire"));
      await press(buttonOf(document, "Rozumiem"));
      await redraw();
      assert.deepEqual(stepsOf(document), []);
      assert.ok(store.get().hints.shown.includes("campfire"));
    },
  );
});

// Catches Escape that does nothing at a step of a later moment, or that closes the step and the one waiting behind it.
test("Escape presses „Rozumiem” of the step of a later moment: the discovery counts and the step of the chill stands next", async () => {
  // decision: D-529 "At a step of a first visit, at a step of the first map run and at a window of the tutorial Escape does nothing, and at a step of a later moment it presses „Rozumiem”; where the menu „⋯” of the header of a map run (D-501) or a block over the screen that the player opened stands beside such a step too, one Escape closes that first and the step only at the next."
  await onScreen(chilled(), async ({ store, document }) => {
    await escape(document);
    assert.ok(store.get().hints.shown.includes("discovery"));
    assert.ok(!store.get().hints.shown.includes("chill"));
    assert.deepEqual(stepsOf(document), [
      { heading: "Podpowiedź", title: "Postać marznie" },
    ]);
  });
});

// Catches one Escape that closes the menu „⋯” of the header and the step at once, or that leaves the menu open and closes the step.
test("with the menu „⋯” of the header open one Escape closes the menu and the next presses „Rozumiem”", async () => {
  // decision: D-529 "At a step of a first visit, at a step of the first map run and at a window of the tutorial Escape does nothing, and at a step of a later moment it presses „Rozumiem”; where the menu „⋯” of the header of a map run (D-501) or a block over the screen that the player opened stands beside such a step too, one Escape closes that first and the step only at the next."
  await onScreen(
    chilled(),
    async ({ store, document }) => {
      const header = document.querySelector(".run-header");
      await press(header.querySelector(".more-menu button"));
      assert.ok(
        document.querySelector(".more-menu-block"),
        "precondition: open",
      );
      await escape(document);
      assert.equal(document.querySelector(".more-menu-block"), null);
      assert.ok(!store.get().hints.shown.includes("discovery"));
      assert.deepEqual(stepsOf(document), [
        { heading: "Podpowiedź", title: "Odkrycie" },
      ]);
      await escape(document);
      assert.ok(store.get().hints.shown.includes("discovery"));
    },
    { phone: true },
  );
});

// Catches the step of a later moment that takes the page out of reach: „Wznów” of the header must still answer, and the
// header must be a zone the frame keeps clear, so that the frame never lies on „Pauza” or „Wznów”.
test("while the step of the discovery stands the header stays in reach and is a zone the frame keeps clear", async () => {
  // decision: D-482 "A step of a later moment lights up its element while the map run goes on and everything on the screen stays in reach, and it closes with its button or when its moment ends."
  await onScreen(chilled(), async ({ store, document }) => {
    const zones = [...document.querySelectorAll("[data-tutorial-clear]")];
    assert.equal(zones.length, 1, "one zone is kept clear");
    assert.ok(zones[0].classList.contains("run-header"));
    assert.ok(zones[0].contains(buttonOf(document, "Wznów")));
    assert.equal(
      document.querySelector(".tutorial-step").getAttribute("aria-modal"),
      null,
      "the step is no dialog",
    );
    assert.equal(store.get().paused, true);
    await press(buttonOf(document, "Wznów"));
    assert.equal(store.get().paused, false, "„Wznów” answers under the step");
  });
});

// Catches a step of the discovery that does not come back at once when the hints are brought back while the band still
// stands (the criterion of PR #219), and one that comes back before the player asks.
test("after „Pokaż podpowiedzi od nowa” with the band still standing the step of the discovery stands at once", async () => {
  // decision: D-528 "A moment that lasts when the player brings the hints back (D-280), such as a discovery whose band still stands on the screen, is the next occurrence of that moment (D-482), so its step stands at once."
  await onScreen(
    shown(warm(chilled()), "discovery"),
    async ({ store, document, redraw }) => {
      assert.ok(marked(document, "discoveryBand").length === 1);
      assert.deepEqual(stepsOf(document), [], "the discovery was shown before");
      await doing(() => store.hints.restore());
      await redraw();
      assert.deepEqual(stepsOf(document), [
        { heading: "Podpowiedź", title: "Odkrycie" },
      ]);
      assert.deepEqual(store.get().hints.shown, []);
    },
  );
});
