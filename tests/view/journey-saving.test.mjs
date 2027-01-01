// The moments of saving of a journey (D-207): the store runs on jsdom with a client that answers each
// save at once, so the cases count the requests and read what they hold, never what a server does (D-88).
import { assert } from "./page-document.mjs";
import { test } from "node:test";
import { send, setPaused, setProgram } from "../../dist/browser/sim/game.js";
import { setJourneyPaused } from "../../dist/browser/sim/journey.js";
import {
  aboutToEnter,
  always,
  atCamp,
  setOff,
  T,
  toItsEnd,
  tripProgram,
} from "../sim/journey-fixture.mjs";
import { onStore, turns } from "./store-fixture.mjs";

const WANDER = always({ kind: "wander" });
const waiting = () => atCamp(tripProgram({}));

/** How many requests `act` brings. */
async function savesOf(sent, act) {
  const before = sent.length;
  act();
  await turns();
  return sent.length - before;
}

test("the start of a journey and each act on it is one moment of saving", async () => {
  // decision: D-207 "The game saves in a journey at the same moments as in a manual map run, its return, the character's death and every 30 real seconds while it passes among them."
  await onStore(waiting(), async ({ store, sent }) => {
    const { journey } = store;
    const acts = {
      start: () => store.startJourney({ characterId: 1 }),
      pause: () => journey.act((take) => take(setPaused(journey.get(), true))),
      edit: () =>
        journey.act((take) =>
          take(setProgram(journey.get(), tripProgram({}, WANDER))),
        ),
      restart: () => journey.restart(),
      end: () => journey.end(),
    };
    const counts = {};
    for (const [name, act] of Object.entries(acts)) {
      if (name === "pause") journey.entered();
      counts[name] = await savesOf(sent, act);
    }
    assert.deepEqual(counts, {
      start: 1,
      pause: 1,
      edit: 1,
      restart: 1,
      end: 1,
    });
    assert.equal(sent[1].game.journey.paused, true);
    assert.equal(sent.at(-1).game.journey, undefined);
  });
});

test("a change of the pace of journeys is saved with the pace picked", async () => {
  // decision: D-130 "A journey has in that place a switch of its own with the two buttons „1×” and „2×”, and the game keeps the pace picked there in the saved game state."
  await onStore(setOff(waiting()), async ({ store, sent }) => {
    store.journey.entered();
    assert.equal(await savesOf(sent, () => store.journey.setPace(2)), 1);
    assert.equal(sent[0].game.journeyPace, 2);
    assert.equal(sent[0].game.pace, 1);
  });
});

test("leaving the screen saves the pause of a journey that goes on, and nothing of a paused one", async () => {
  await onStore(setOff(waiting()), async ({ store, sent }) => {
    store.journey.entered();
    assert.equal(await savesOf(sent, () => store.journey.left()), 1);
    assert.equal(sent[0].game.journey.paused, true);
    store.journey.entered();
    assert.equal(await savesOf(sent, () => store.journey.left()), 0);
  });
});

test("the reading that brings the return or the death saves it at once, and only that one", async () => {
  // decision: D-207 "The game saves in a journey at the same moments as in a manual map run, its return, the character's death and every 30 real seconds while it passes among them."
  const dying = toItsEnd(setOff(waiting()));
  const ends = {
    completion: aboutToEnter(
      setOff(waiting()),
      1,
      { q: 1, r: 0 },
      { q: 0, r: 0 },
    ),
    death: setJourneyPaused(dying.states.at(-2), false).state,
  };
  for (const [end, state] of Object.entries(ends))
    await onStore(state, async ({ store, sent, pass }) => {
      store.journey.entered();
      await pass(800);
      assert.equal(sent.length, 0, `${end}: no game minute has passed`);
      await pass(1200);
      assert.equal(sent.length, 1, end);
      assert.ok(sent[0].game.journey[end], end);
      await pass(30_000);
      assert.equal(sent.length, 1, `${end}: an ended journey has no rhythm`);
    });
});

test("a journey that passes is saved every 30 real seconds, and a paused one or one whose screen does not show is not", async () => {
  // decision: D-207 "The game saves in a journey at the same moments as in a manual map run, its return, the character's death and every 30 real seconds while it passes among them."
  const state = setOff(waiting());
  await onStore(state, async ({ store, sent, pass }) => {
    store.journey.entered();
    await pass(29_800);
    assert.equal(sent.length, 0);
    await pass(200);
    assert.equal(sent.length, 1);
    assert.equal(sent[0].game.journey.minute, 30);
    await pass(30_000);
    assert.equal(sent.length, 2);
  });
  await onStore(state, async ({ sent, pass }) => {
    await pass(60_000);
    assert.equal(sent.length, 0, "its screen does not show");
  });
  await onStore(
    setJourneyPaused(state, true).state,
    async ({ store, sent, pass }) => {
      store.journey.entered();
      await pass(60_000);
      assert.equal(sent.length, 0, "it is paused");
    },
  );
});

test("under the screen of a paused journey the map run that stands brings no save", async () => {
  const sentOla = send(waiting(), { mapId: "forest", characterId: 2 }, T).state;
  const state = setJourneyPaused(setOff(sentOla), true).state;
  await onStore(state, async ({ store, sent, pass }) => {
    store.journey.entered();
    await pass(60_000);
    assert.equal(sent.length, 0);
  });
});
