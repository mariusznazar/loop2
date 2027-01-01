// The moments of saving of a journey (D-207): the store runs on jsdom with a client that answers each
// save at once, so the cases count the requests and read what they hold, never what a server does (D-88).
import { assert } from "./page-document.mjs";
import { test } from "node:test";
import {
  advanceMinutes,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { setJourneyPaused } from "../../dist/browser/sim/journey.js";
import {
  T,
  aboutToEnter,
  always,
  atCamp,
  nobodyAttacks,
  setOff,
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

test("neither coming to the screen of a journey nor leaving it is a moment of saving", async () => {
  await onStore(setOff(waiting()), async ({ store, sent }) => {
    assert.equal(await savesOf(sent, () => store.journey.entered()), 0);
    assert.equal(await savesOf(sent, () => store.journey.left()), 0);
    assert.equal(store.get().journey.paused, false);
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
    await onStore(state, async ({ sent, pass }) => {
      await pass(800);
      assert.equal(sent.length, 0, `${end}: no game minute has passed`);
      await pass(1200);
      assert.equal(sent.length, 1, end);
      assert.ok(sent[0].game.journey[end], end);
      await pass(30_000);
      assert.equal(sent.length, 1, `${end}: an ended journey has no rhythm`);
    });
});

/** The state with the map run of Ola, who waits in Las, sent off. */
const withOla = (state) =>
  send(state, { mapId: "forest", characterId: 2 }, T).state;

// Catches a rhythm that asks the outing of the screen alone, and one save for each of the two.
test("every 30 real seconds bring one save while a journey, a map run or both pass, and none while both stand", async () => {
  // decision: D-207 "The game saves in a journey at the same moments as in a manual map run, its return, the character's death and every 30 real seconds while it passes among them."
  const going = setOff(withOla(waiting()));
  const pausedJourney = setJourneyPaused(going, true).state;
  for (const [name, state, saves] of [
    ["a journey alone", setOff(waiting()), 2],
    ["both", going, 2],
    ["the journey", setPaused(going, true).state, 2],
    ["the map run", pausedJourney, 2],
    ["none", setPaused(pausedJourney, true).state, 0],
  ])
    for (const onJourney of [false, true])
      await onStore(state, async ({ store, sent, pass }) => {
        if (onJourney) store.journey.entered();
        await pass(29_800);
        assert.equal(sent.length, 0, name);
        await pass(30_200);
        assert.equal(sent.length, saves, name);
        const { journey } = store.get();
        if (saves > 0)
          assert.equal(sent[1].game.journey.minute, journey.minute, name);
      });
});

// Catches a save between the two ends, which would hold the map run ended and the journey going on.
test("a map run and a journey that end in one reading are one save with both ends", async (t) => {
  // The journey dies of cold: a fight would slow its clock (D-830).
  nobodyAttacks(t);
  const dying = toItsEnd(setOff(waiting())).states.at(-2);
  const { journey } = setJourneyPaused(dying, false).state;
  let before = withOla(waiting());
  for (;;) {
    const next = advanceMinutes(before, 1).state;
    if (next.run.death) break;
    before = next;
  }
  await onStore({ ...before, journey }, async ({ sent, pass }) => {
    await pass(1000);
    assert.equal(sent.length, 1);
    assert.ok(sent[0].game.run.death);
    assert.ok(sent[0].game.journey.death);
  });
});
