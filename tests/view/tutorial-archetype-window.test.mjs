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

// Catches a meeting that says nothing of the archetype, a window without its words or picture, one that resumes the
// game, and a step of the discovery that stands before it.
test("at the meeting the window stands at once over the paused map run, and after „Rozumiem” the step of the discovery and the band wait", async () => {
  // decision: D-1019 "The window stands at the meeting: on the screen of the map run as the game stops at the discovery"
  // decision: D-1019 "Where another hint falls on the same moment, at the meeting the window stands before the step of the discovery"
  await onGame(atMeeting(), async (game) => {
    const { store, document } = game;
    await game.show(RUN);
    assert.equal(game.title(), "Rzemieślnik");
    const drawn = document.querySelector(".tutorial-window");
    assert.equal(
      drawn.querySelector(".tutorial-window-heading").textContent,
      "Nowa postać",
    );
    assert.equal(
      drawn.querySelectorAll(".tutorial-window-points li").length,
      3,
    );
    assert.deepEqual(
      [...drawn.querySelectorAll("button")].map((each) => each.textContent),
      ["Rozumiem"],
    );
    await game.understood();
    assert.equal(game.title(), null);
    assert.equal(store.get().paused, true, "the game stands paused still");
    assert.ok(document.querySelector(".discovery-band"));
    assert.deepEqual(store.get().hints.shown, [...OTHERS, "craftsmanWindow"]);
    assert.equal(game.hints.standing()?.id, "discovery");
  });
});

// Catches a window with another picture than the archetype's, or with the clothes of a character.
test("at the top of the window stands the figure of its archetype in its starting clothes", async () => {
  // decision: D-272 "At the top of the window that introduces an archetype met on a map stands the figure of a new character of that archetype"
  const drawn = {};
  for (const archetype of ["craftsman", "cook"])
    await onGame(
      atCamp([MAGE, archetype], ["headquartersSteps"]),
      async (game) => {
        const drawnOn = drawnPictures(game.window);
        await game.show(HEADQUARTERS);
        await doing(settle);
        const { firstElementChild } =
          game.document.querySelector(".tutorial-window");
        assert.ok(firstElementChild.matches(".tutorial-window-picture"));
        drawn[archetype] = drawnOn(
          firstElementChild.querySelector(
            ".character-figure .standing-figure canvas",
          ),
        );
      },
    );
  const starting = (archetype) =>
    ["body", "start-head", "start-legs", "start-torso"].map(
      (part) => `${archetype}-${part}.png`,
    );
  assert.deepEqual(drawn, {
    craftsman: starting("craftsman"),
    cook: starting("cook"),
  });
});

test("a player who knows the archetype already gets its window at the next entry to Siedziba, once", async () => {
  // decision: D-1019 "Where the player has not closed it there, it stands at the next entry to Siedziba at which the archetype is known"
  await onGame(
    atCamp([MAGE, "craftsman"], ["headquartersSteps"]),
    async (game) => {
      await game.show(KNOWLEDGE);
      assert.equal(game.hints.standing(), null);
      await game.show(HEADQUARTERS);
      assert.equal(game.title(), "Rzemieślnik");
      await game.understood();
      assert.equal(game.title(), null);
      await game.show(KNOWLEDGE);
      await game.show(HEADQUARTERS);
      assert.equal(game.hints.standing(), null, "it counted as shown");
    },
  );
});

// Catches a window that jumps up over an open Siedziba.
test("an archetype met while Siedziba stands open waits for the next entry", async () => {
  await onGame(atCamp([MAGE], ["headquartersSteps"]), async (game) => {
    await game.show(HEADQUARTERS);
    await game.change(met);
    assert.equal(game.hints.standing(), null);
    await game.show(KNOWLEDGE);
    await game.show(HEADQUARTERS);
    assert.equal(game.title(), "Rzemieślnik");
  });
});

// Catches a window over the end-of-run window, and one lost with the band the end takes away.
test("where the map run ends in the minute of the meeting, the window stands at the next entry to Siedziba", async () => {
  const state = atMeeting(["headquartersSteps"]);
  const ended = {
    ...state,
    run: { ...state.run, death: { cause: "cold", minute: state.run.minute } },
  };
  await onGame(ended, async (game) => {
    await game.show(RUN);
    assert.equal(game.hints.standing(), null);
    await game.show(HEADQUARTERS);
    assert.deepEqual(game.hints.standing(), { id: "craftsmanWindow" });
  });
});

// Catches the window over the first step, whether its moment began with the entry or before it.
test("in Siedziba the steps of the first visit stand first, and the window after them", async () => {
  // decision: D-1019 "Where another hint falls on the same moment, at the meeting the window stands before the step of the discovery, and in Siedziba the steps of the first visit stand before the window."
  const onSteps = async (game) => {
    assert.deepEqual(game.hints.standing(), {
      id: "headquartersSteps",
      step: 0,
    });
    await press(
      [...game.document.querySelectorAll("button")].find(
        (button) => button.textContent === "Pomiń",
      ),
    );
    assert.equal(game.title(), "Rzemieślnik");
  };
  await onGame(atCamp([MAGE, "craftsman"]), async (game) => {
    await game.show(HEADQUARTERS);
    await onSteps(game);
  });
  // The first character comes to the camp during the visit, so the steps begin after the window's moment.
  const empty = {
    ...atCamp([MAGE, "craftsman"]),
    team: newGame().team,
  };
  await onGame(empty, async (game) => {
    await doing(() => game.hints.report({ accountMenu: true }));
    await game.show(HEADQUARTERS);
    await game.change((state) => createCharacter(state, "Ala").state);
    await doing(() => game.hints.report({ accountMenu: false }));
    await onSteps(game);
  });
});

// Catches two windows in the order the meetings came, or the second one lost.
test("the windows of two archetypes stand one after the other, in the order of the archetypes", async () => {
  // decision: D-1019 "The windows of several archetypes stand one after another, in the order of the archetypes in the game's data."
  await onGame(
    atCamp([MAGE, "craftsman", "cook"], ["headquartersSteps"]),
    async (game) => {
      await game.show(HEADQUARTERS);
      assert.equal(game.title(), "Kucharz");
      await game.understood();
      assert.equal(game.title(), "Rzemieślnik");
      await game.understood();
      assert.equal(game.title(), null);
    },
  );
});

// Catches a window that comes back at the click or at the band that stands, and one that never comes back.
test("brought back at a band that stands, the step of the discovery returns at once and the window at the next entry to Siedziba", async () => {
  // decision: D-528 "The window of an archetype met on a map is the exception (D-1019): brought back, it stands at the next entry to Siedziba, not at once on Siedziba that stands open nor at a band „Poznano: …” that still stands."
  await onGame(
    atMeeting(["headquartersSteps", "discovery", "craftsmanWindow"]),
    async (game) => {
      await game.show(RUN);
      assert.equal(game.hints.standing(), null);
      await doing(() => game.hints.restore());
      assert.equal(game.hints.standing()?.id, "discovery");
      assert.equal(game.title(), null);
      await game.understood();
      assert.equal(game.hints.standing(), null);
      await game.show(HEADQUARTERS);
      assert.equal(game.hints.standing()?.id, "craftsmanWindow");
      assert.equal(game.title(), "Rzemieślnik");
      // Left with no answer, it does not go over to the band that still stands.
      await doing(() => game.hints.report({ accountMenu: true }));
      await game.show(RUN);
      await doing(() => game.hints.report({ accountMenu: false }));
      assert.equal(game.title(), null);
    },
  );
});

// Catches a reload that takes the band the hints were brought back at for a new meeting, and one that takes the window
// from a first meeting.
test("after a reload the window does not stand at the band it was brought back at, and at a first meeting it does", async () => {
  // decision: D-528 "The window of an archetype met on a map is the exception (D-1019): brought back, it stands at the next entry to Siedziba, not at once on Siedziba that stands open nor at a band „Poznano: …” that still stands."
  let left = null;
  await onGame(
    atMeeting(["headquartersSteps", "discovery", "craftsmanWindow"]),
    async (game) => {
      await game.show(RUN);
      await doing(() => game.hints.restore());
      left = game.store.get();
    },
  );
  await onGame(left, async (game) => {
    await game.show(RUN);
    assert.equal(game.title(), null);
    await game.show(HEADQUARTERS);
    assert.equal(game.title(), "Rzemieślnik");
  });
  // A second game keeps the tracker's memory of the first out, as a reload does.
  await onGame(atMeeting(), async (game) => {
    await game.show(RUN);
    left = game.store.get();
  });
  await onGame(left, async (game) => {
    await game.show(RUN);
    assert.equal(game.title(), "Rzemieślnik");
  });
});

test("brought back on Siedziba that stands open, the window waits for the next entry", async () => {
  // decision: D-528 "The window of an archetype met on a map is the exception (D-1019): brought back, it stands at the next entry to Siedziba, not at once on Siedziba that stands open nor at a band „Poznano: …” that still stands."
  await onGame(
    atCamp(
      [MAGE, "craftsman"],
      ["headquartersSteps", "discovery", "craftsmanWindow"],
    ),
    async (game) => {
      await game.show(HEADQUARTERS);
      await doing(() => game.hints.restore());
      assert.equal(game.hints.standing(), null);
      await game.show(KNOWLEDGE);
      await game.show(HEADQUARTERS);
      assert.equal(game.hints.standing()?.id, "headquartersSteps");
    },
  );
});

// Catches a window that always says the tool lies in the chest, and one that never says it.
test("the window says the first tool was left in the chest only where it arrived there", async () => {
  // decision: D-1019 "A window says that the archetype left its first tool in the chest (D-541) only where the tool arrived there, and it says where the next one comes from whether it arrived or not."
  const arrived = atMeeting();
  assert.deepEqual(arrived.toolsLeftBy, ["craftsman"], "precondition");
  for (const [state, says] of [
    [arrived, true],
    [{ ...arrived, toolsLeftBy: [] }, false],
  ])
    await onGame(state, async (game) => {
      await game.show(RUN);
      const text = game.document.querySelector(".tutorial-window").textContent;
      assert.equal(text.includes("Pierwsze zostawia w skrzynce."), says);
      assert.ok(text.includes("Krzesiwo robi z kamienia i patyka"));
    });
});
