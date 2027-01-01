// The hints of the tutorial on the screen of a journey (D-482, D-1474): which hint the tracker lets
// stand there and what the layer writes and does. The tracker and the layer run in the real store of
// the game state on jsdom (D-264). What the screen of a journey marks and what the registry of the
// screens would tell is told by the case (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { setProgram } from "../../dist/browser/sim/game.js";
import { sendPlayer } from "../../dist/browser/sim/tutorial.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";
import {
  always,
  atCamp,
  setOff,
  T,
  tripProgram,
  withJourney,
} from "../sim/journey-fixture.mjs";
import { onStore } from "./store-fixture.mjs";

const HEADQUARTERS = { kind: "headquarters" };
const JOURNEY = { kind: "journey", characterId: 1 };
const RUN_OF_OLA = { kind: "run", characterId: 2 };

const WANDER = always({ kind: "wander" });
const EXPLORE = always({ kind: "explore" });

const DISCOVERY = {
  archetypes: [],
  trees: [],
  actions: [],
  conditions: [],
  items: ["stick"],
  creatures: [],
};

/** Ala and Ola at the camp; the program Ala goes with holds one rule. */
const waiting = () => atCamp(tripProgram({}, WANDER));

/** `state` with the map run of Ola, begun and paused for the tutorial. */
const withOlaSent = (state) =>
  sendPlayer(state, { mapId: "forest", characterId: 2 }, T).state;

/** Ala's journey under way. */
const travelling = () => setOff(waiting());

/** The registry shows the screen of the journey, which then says that it does. */
function enter(store) {
  store.hints.moved(JOURNEY, true);
  store.journey.entered();
}

test("a discovery of the journey brings its hint on the screen of the journey", async () => {
  await onStore(
    withJourney(travelling(), { discovery: DISCOVERY }),
    async ({ store }) => {
      enter(store);
      store.hints.report({ elements: { discoveryBand: true } });
      assert.equal(store.hints.standing()?.id, "discovery");
    },
  );
});

test("the window of the first map run never stands on a journey, and stands on its map run afterwards", async () => {
  // A map run left under the window of the first one, a journey walked and ended, and the map run again.
  await onStore(waiting(), async ({ store }) => {
    store.send({ mapId: "forest", characterId: 2 });
    store.hints.moved(RUN_OF_OLA, true);
    assert.equal(
      store.hints.standing()?.id,
      "firstRunWindow",
      "precondition: the window stands on the map run",
    );
    store.hints.stood("firstRunWindow");
    store.startJourney({ characterId: 1 });
    enter(store);
    assert.equal(store.hints.standing(), null);
    store.journey.end();
    assert.equal(store.hints.standing(), null);
    store.hints.moved(HEADQUARTERS, true);
    store.journey.left();
    store.hints.moved(RUN_OF_OLA, true);
    assert.equal(store.hints.standing()?.id, "firstRunWindow");
    assert.deepEqual(store.get().hints.shown, []);
  });
});

test("the window of the first map run that a reload left standing does not stand on a journey", async () => {
  await onStore(setOff(withOlaSent(waiting())), async ({ store }) => {
    enter(store);
    assert.equal(store.hints.standing(), null);
    store.hints.moved(RUN_OF_OLA, true);
    store.journey.left();
    assert.equal(store.hints.standing()?.id, "firstRunWindow");
  });
});

/**
 * Runs `body` with the layer over the store of `state` on the screen of a journey, on which the
 * element `element` stands; `pick` is the play of the animation the layer is given.
 */
async function onJourneyLayer(state, element, body) {
  await withPage(async ({ document }) => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => T);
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
    const marked = document.createElement("div");
    marked.setAttribute("data-tutorial", element);
    gameElement.append(marked);
    document.body.append(gameElement);
    let layer = null;
    const doing = (action) =>
      inAct(async () => {
        action();
        for (let round = 0; round < 8; round += 1) await Promise.resolve();
      });
    try {
      await doing(() => {
        layer = createTutorialLayer({
          game: store,
          pick: { playPick: () => true, stopPick: () => {} },
          gameElement,
          screen: () => JOURNEY,
        });
      });
      await doing(() => enter(store));
      await body({ store, document, press: (button) => press(button) });
    } finally {
      if (layer !== null) await doing(() => layer.dispose());
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      now.mock.restore();
    }
  });
}

test("the hint of a changed copy speaks of the journey", async () => {
  const saved = travelling();
  const state = setProgram(saved, tripProgram({}, WANDER)).state;
  const edited = withJourney(state, {
    copy: { ...state.journey.copy, program: tripProgram({}, EXPLORE) },
  });
  await onJourneyLayer(edited, "unsavedBar", async ({ document }) => {
    const words = document.body.textContent;
    assert.match(words, /Zmiana działa już w tej podróży\./u);
    assert.doesNotMatch(words, /w tym przejściu/u);
  });
});

test("the animation of the pick holds the journey in its pause, not the map run of another", async () => {
  const state = setOff(withOlaSent(waiting()));
  const twoRules = withJourney(
    { ...state, paused: false, hints: { shown: [], restored: true } },
    {
      copy: {
        ...state.journey.copy,
        program: tripProgram({}, WANDER, EXPLORE),
      },
    },
  );
  await onJourneyLayer(twoRules, "programList", async ({ store, document }) => {
    assert.equal(store.hints.standing()?.id, "pickAnimation", "precondition");
    assert.equal(store.get().journey.paused, true);
    assert.equal(store.get().paused, false);
    // The hint speaks of the character of the journey, Ala, not of Ola of the map run.
    assert.match(document.body.textContent, /Jak Ala wybiera/u);
  });
});
