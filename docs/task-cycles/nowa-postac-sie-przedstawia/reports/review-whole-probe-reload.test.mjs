// The window that introduces an archetype met on a map (D-1019, D-482, D-272, D-526, D-528): when it stands, on the
// screen of the map run at the meeting and otherwise at the next entry to Siedziba, in which order with the other
// hints, that it counts once, what it holds and what comes back once the hints are brought back. The store, the
// tracker, the layer, the screen Siedziba and the band of the discovery are the real ones and the meeting is made by the
// simulation, on jsdom through tests/view/page-document.mjs (D-264); the texts are tests/sim/hints.test.mjs's, and
// where the window stands on the page and how its picture looks is not proved here, since jsdom lays nothing out (D-88).
import {
  assert,
  drawnPictures,
  inAct,
  press,
  settle,
  withPage,
} from "./page-document.mjs";
import { mock, test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { DiscoveryBand } from "../../dist/browser/view/discovery-band.js";
import { createHeadquartersEntry } from "../../dist/browser/view/headquarters-entry.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import { fullUnderstanding } from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const HEADQUARTERS = { kind: "headquarters" };
const RUN = { kind: "run", characterId: 1 };
const KNOWLEDGE = { kind: "knowledge" };
const WINDOWS = ["cookWindow", "craftsmanWindow"];
/** Every hint but the windows of the archetypes, the steps of Siedziba and the step of a discovery. */
const OTHERS = Object.keys(HINTS).filter(
  (id) => ![...WINDOWS, "headquartersSteps", "discovery"].includes(id),
);

/** Ala at the camp with „Zawsze → Eksploruj”, `archetypes` known and all else, the hints `shown` counted. */
function atCamp(archetypes, shown = []) {
  let state = createCharacter(
    { ...newGame(), solvedMaps: ["forestEdge", "forest", "forestDeep"] },
    "Ala",
  ).state;
  state = setProgram(
    state,
    programFromRules({
      condition: { kind: "always" },
      action: { kind: "explore" },
    }),
  ).state;
  return {
    ...state,
    understanding: { ...fullUnderstanding(), archetypes },
    hints: { shown: [...OTHERS, ...shown], restored: false },
  };
}

const MAGE = "elementalMage";
const met = (state) => ({
  ...state,
  understanding: {
    ...state.understanding,
    archetypes: [MAGE, "craftsman"],
  },
});

/** The map run on Zbocze stopped at the meeting of the craftsman, its band standing; `shown` as in `atCamp`. */
function atMeeting(shown = [], archetypes = [MAGE]) {
  const sent = send(
    atCamp(archetypes, shown),
    { mapId: "slope", characterId: 1 },
    CLOCK_MS,
  ).state;
  const state = advanceMinutes(sent, 60).state;
  assert.deepEqual(
    state.discovery?.archetypes,
    ["craftsman"],
    "precondition: the map run stopped at the meeting",
  );
  assert.equal(state.paused, true, "precondition: the game stands paused");
  return state;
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
 * Runs `body` with the store built on `state` and the layer over the screens. `show` leaves the screen that stands
 * and enters another as the registry does, telling the tracker first: Siedziba by its real entry, the screen of the
 * map run as its band of the discovery alone, any other with nothing on it. `change` replaces the state and draws.
 */
async function onGame(state, body) {
  await withPage(async ({ window, document }) => {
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
    let screen = null;
    let instance = null;
    const buildRun = () => {
      const element = document.createElement("div");
      const root = createRoot(element);
      const drawResult = () =>
        root.render(
          createElement(DiscoveryBand, {
            state: store.get(),
            onResume: () =>
              store.act((take) => take(setPaused(store.get(), false))),
          }),
        );
      drawResult();
      return {
        element,
        drawResult,
        dispose() {
          root.unmount();
          element.remove();
        },
      };
    };
    const show = (next) =>
      doing(() => {
        instance?.dispose();
        instance = null;
        screen = next;
        store.hints.moved(next, true);
        if (next === RUN) instance = buildRun();
        else if (next === HEADQUARTERS)
          instance = createHeadquartersEntry({ store }).build(null, next);
        if (instance !== null) gameElement.append(instance.element);
        layer.screenMoved();
      });
    let layer = null;
    try {
      await doing(() => {
        layer = createTutorialLayer({
          game: store,
          gameElement,
          screen: () => screen,
        });
      });
      await body({
        store,
        hints: store.hints,
        window,
        document,
        show,
        change: (changed) =>
          doing(() => {
            store.act((take) =>
              take({ state: changed(store.get()), events: [] }),
            );
            instance?.drawResult();
          }),
        /** The title of the window that stands on the page, or null. */
        title: () =>
          document.querySelector(".tutorial-window-title")?.textContent ?? null,
        understood: () =>
          press(
            [...document.querySelectorAll("button")].find(
              (button) => button.textContent === "Rozumiem",
            ),
          ),
      });
    } finally {
      await doing(() => {
        instance?.dispose();
        layer?.dispose();
      });
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      now.mock.restore();
    }
  });
}

test("PROBE reload after restore while the band stands", async () => {
  let saved;
  await onGame(atMeeting(["headquartersSteps", "discovery", "craftsmanWindow"]), async (game) => {
    await game.show(RUN);
    await doing(() => game.hints.restore());
    assert.equal(game.title(), null, "before the reload the window does not stand at the band");
    saved = game.store.get();
  });
  assert.equal(saved.hints.restored, true);
  await onGame(saved, async (game) => {
    await game.show(RUN);
    console.log("PROBE after reload, standing:", JSON.stringify(game.hints.standing()), "title:", game.title());
    assert.equal(game.title(), null, "after the reload the window stands at the old band");
  });
});
