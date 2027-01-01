// The hints of the tutorial on the screen of a journey (D-482, D-1474): which hint the tracker lets
// stand there and what the layer writes and does. The tracker and the layer run in the real store of
// the game state on jsdom (D-264). What the screen of a journey marks and what the registry of the
// screens would tell is told by the case (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import {
  advanceMinutes,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { setJourneyPaused } from "../../dist/browser/sim/journey.js";
import { sendPlayer } from "../../dist/browser/sim/tutorial.js";
import { newUnderstanding } from "../../dist/browser/sim/understanding.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";
import {
  T,
  always,
  atCamp,
  nobodyAttacks,
  setOff,
  toItsEnd,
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

/** The window and the steps of the first map run seen, so that they stand over no case. */
const KNOWN = { shown: ["firstRunWindow", "firstRunSteps"], restored: false };

/** The player goes from the screen of the journey to that of Ola's map run. */
function toTheRun(store) {
  store.journey.left();
  store.hints.moved(RUN_OF_OLA, true);
}

/** The player goes from there back to the screen of the journey. */
const toTheJourney = enter;

/** Ala's journey paused at a discovery, beside Ola's map run that holds none. */
const beside = (discovery) =>
  withJourney(setOff(withOlaSent(waiting())), { discovery, paused: true });

// Catches a hint that counts as shown, and is gone, because the player looked at the other outing
// while it stood: its moment has not ended.
test("a hint that stands on one outing waits there while the screen of the other shows", async () => {
  // decision: D-482 "A hint counts as shown once it has stood on the screen, and the steps of a screen together once the player has gone past the last of them or skipped them; a hint shown does not come back in that game on any device unless the player brings the hints back (D-280), the game state holding which hints were shown, once for the game and not for each character."
  const onJourney = { ...beside(DISCOVERY), hints: KNOWN };
  const onRun = { ...beside(null), discovery: DISCOVERY, hints: KNOWN };
  for (const [name, state, there, away] of [
    ["the journey", onJourney, toTheJourney, toTheRun],
    ["the map run", onRun, toTheRun, toTheJourney],
  ])
    await onStore(state, async ({ store }) => {
      store.hints.report({ elements: { discoveryBand: true } });
      there(store);
      assert.equal(store.hints.standing()?.id, "discovery", name);
      store.hints.stood("discovery");
      away(store);
      assert.equal(store.hints.standing(), null, name);
      assert.deepEqual(store.get().hints, KNOWN, name);
      there(store);
      assert.equal(store.hints.standing()?.id, "discovery", name);
      store.hints.press("discovery", "understood");
      assert.deepEqual(
        store.get().hints.shown,
        [...KNOWN.shown, "discovery"],
        name,
      );
    });
});

// Catches a hint of the run the player goes to that stands before its screen does.
test("between the two screens no hint of a run stands", async () => {
  const state = {
    ...beside(DISCOVERY),
    discovery: DISCOVERY,
    hints: KNOWN,
  };
  await onStore(state, async ({ store }) => {
    toTheJourney(store);
    store.hints.report({ elements: { discoveryBand: true } });
    assert.equal(store.hints.standing()?.id, "discovery", "precondition");
    store.journey.left();
    assert.equal(store.hints.standing(), null);
    store.hints.moved(RUN_OF_OLA, true);
    assert.equal(store.hints.standing()?.id, "discovery");
    store.hints.moved(JOURNEY, true);
    assert.equal(store.hints.standing(), null);
  });
});

// Catches a map run left under the mark of the tutorial's pause, whose window a reload would bring
// back at once.
test("bringing the hints back on a journey takes the mark off the map run and leaves its pause", async () => {
  // decision: D-519 "Bringing the hints back (D-280) takes the mark off a map run that carries it, and its pause stays as it is."
  const state = setOff(withOlaSent(waiting()));
  assert.equal(state.run.pausedForTutorial, true, "precondition");
  await onStore(state, async ({ store }) => {
    enter(store);
    store.hints.restore();
    const { run, paused, hints, journey } = store.get();
    assert.deepEqual(
      [run.pausedForTutorial, paused, hints.restored],
      [false, true, true],
    );
    assert.equal(journey.paused, state.journey.paused);
    toTheRun(store);
    assert.equal(store.hints.standing(), null);
  });
});

const MET = { ...DISCOVERY, items: [], archetypes: ["cook"] };

// Catches a window of a meeting that stands again on the run the player did not look at when the hints
// were brought back.
test("a meeting on the outing that does not show is spent when the hints are brought back", async () => {
  // decision: D-528 "The window of an archetype met on a map is the exception (D-1019): brought back, it stands at the next entry to Siedziba, not at once on Siedziba that stands open nor at a band „Poznano: …” that still stands."
  await onStore({ ...beside(MET), hints: KNOWN }, async ({ store }) => {
    enter(store);
    const window = store.hints.standing()?.id;
    assert.ok(window, "precondition: the window stands at the meeting");
    store.hints.stood(window);
    toTheRun(store);
    store.hints.restore();
    toTheJourney(store);
    assert.equal(store.hints.standing(), null);
    store.journey.left();
    store.hints.moved(HEADQUARTERS, true);
    assert.deepEqual(store.get().hints.shown, []);
  });
});

// Catches a reload that forgets the hints were brought back at a meeting on a journey.
test("after a reload the window brought back at a meeting on a journey waits for Siedziba", async () => {
  // decision: D-528 "The window of an archetype met on a map is the exception (D-1019): brought back, it stands at the next entry to Siedziba, not at once on Siedziba that stands open nor at a band „Poznano: …” that still stands."
  const state = { ...beside(MET), hints: { shown: [], restored: true } };
  await onStore(state, async ({ store }) => {
    enter(store);
    assert.equal(store.hints.standing(), null);
  });
  // The same meeting, met afresh, brings its window.
  await onStore(
    { ...beside(null), hints: { shown: [], restored: true } },
    async ({ store }) => {
      enter(store);
      store.journey.act((take) =>
        take({
          state: { ...store.journey.get(), discovery: MET },
          events: [],
        }),
      );
      assert.ok(store.hints.standing(), "the window stands at a new meeting");
    },
  );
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

// Catches an end of the journey that ends the moments of the map run the player looks at, and one of the
// map run that ends those of the journey.
test("a journey that ends beside a map run leaves the hint that stands there, and the other way round", async (t) => {
  // The journey dies of cold: a fight would slow its clock (D-830).
  nobodyAttacks(t);
  const camp = atCamp(tripProgram({}));
  const dying = toItsEnd(setOff(camp)).states.at(-2);
  const { journey } = setJourneyPaused(dying, false).state;
  const beside = {
    ...setOff(withOlaSent(camp)),
    journey,
    discovery: DISCOVERY,
    hints: KNOWN,
  };
  await onStore(beside, async ({ store, pass }) => {
    store.hints.report({ elements: { discoveryBand: true } });
    toTheRun(store);
    store.hints.stood("discovery");
    await pass(1000);
    assert.ok(store.get().journey.death, "precondition: the journey ended");
    assert.equal(store.hints.standing()?.id, "discovery");
    assert.deepEqual(store.get().hints, KNOWN);
  });

  let run = setPaused(withOlaSent(camp), false).state;
  for (;;) {
    const next = advanceMinutes(run, 1).state;
    if (next.run.death) break;
    run = setPaused(next, false).state;
  }
  const waits = withJourney(setOff(run), {
    discovery: DISCOVERY,
    paused: true,
  });
  await onStore({ ...waits, hints: KNOWN }, async ({ store, pass }) => {
    store.hints.report({ elements: { discoveryBand: true } });
    enter(store);
    store.hints.stood("discovery");
    await pass(1000);
    assert.ok(store.get().run.death, "precondition: the map run ended");
    assert.equal(store.hints.standing()?.id, "discovery");
    assert.deepEqual(store.get().hints, KNOWN);
  });
});

// Catches a hint of a discovery made off the screen that stands over another screen, or never stands.
test("a discovery a journey makes off its screen brings its hint once the player comes there", async () => {
  const state = {
    ...withJourney(travelling(), {
      body: { temperature: 20, satiety: 100, health: 100 },
    }),
    understanding: newUnderstanding(),
  };
  await onStore(state, async ({ store, pass }) => {
    store.hints.moved(HEADQUARTERS, true);
    store.hints.report({ elements: { discoveryBand: true } });
    await pass(1000);
    assert.ok(store.get().journey.discovery, "precondition: a discovery");
    assert.notEqual(store.hints.standing()?.id, "discovery");
    enter(store);
    assert.equal(store.hints.standing()?.id, "discovery");
  });
});
