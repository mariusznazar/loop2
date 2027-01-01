// The clock of a journey (D-1160, D-283) and the store its screen reads: when the journey passes, at which
// pace, how it ends at a reading, and that the map run of another character never notices. The cases run
// the store of the game on jsdom; they prove nothing of what a screen draws (D-88).
import { assert } from "./page-document.mjs";
import { test } from "node:test";
import {
  send,
  setPace,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { setJourneyPaused } from "../../dist/browser/sim/journey.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { shownTurnOf } from "../../dist/browser/view/state-store.js";
import {
  aboutToEnter,
  always,
  atCamp,
  practised,
  setOff,
  T,
  toItsEnd,
  tripProgram,
  withJourney,
} from "../sim/journey-fixture.mjs";
import { onStore } from "./store-fixture.mjs";

const WANDER = always({ kind: "wander" });
const CAMP = { q: 0, r: 0 };

/** Ala on a journey and Ola in a manual map run in Las, both going on at minute 0. */
const both = (rule = WANDER) =>
  setOff(
    send(atCamp(tripProgram({}, rule)), { mapId: "forest", characterId: 2 }, T)
      .state,
  );

/** Ala one game minute before her return to the camp. */
const aboutToReturn = () => aboutToEnter(both(), 1, { q: 1, r: 0 }, CAMP);

/** Ala, who knows some skills, one game minute before she dies of the cold or the hunger of waiting. */
function aboutToDie() {
  const { states, last } = toItsEnd(setOff(practised(atCamp(tripProgram({})))));
  assert.ok(last.journey.death, "precondition: the journey ends in a death");
  return setJourneyPaused(states.at(-2), false).state;
}

const minutesOf = ({ journey, run }) => [journey.minute, run.minute];

// Catches a journey that passes beside another screen, a map run that passes under the screen of the
// journey, and a result that holds minutes of both, which two chronicles could not tell apart.
test("a journey passes only while its screen shows, and the map run only while it does not", async () => {
  await onStore(both(), async ({ store, taken, pass }) => {
    await pass(3000);
    assert.deepEqual(minutesOf(store.get()), [0, 3]);
    store.journey.entered();
    await pass(2000);
    assert.deepEqual(minutesOf(store.get()), [2, 3]);
    store.journey.left();
    await pass(1000);
    assert.deepEqual(minutesOf(store.get()), [2, 4]);
    for (const { before, result } of taken)
      assert.ok(
        before.run === result.state.run ||
          before.journey === result.state.journey,
        "a result changes one outing alone",
      );
  });
});

test("leaving the screen of a journey pauses it with the time up to then passed", async () => {
  // decision: D-283 "Leaving the screen of a journey pauses it the same way."
  await onStore(both(), async ({ store, pass }) => {
    store.journey.entered();
    await pass(2000);
    store.journey.left();
    assert.equal(store.get().journey.paused, true);
    assert.equal(store.get().paused, false, "the map run is not paused");
    store.journey.entered();
    await pass(2000);
    assert.equal(store.get().journey.minute, 2, "only the player resumes it");
    store.journey.act((take) => take(setPaused(store.journey.get(), false)));
    await pass(1000);
    assert.equal(store.get().journey.minute, 3);
  });
});

test("a journey passes at its own pace, and the map run keeps its own", async () => {
  await onStore(setPace(both(), 4).state, async ({ store, pass }) => {
    store.journey.entered();
    store.journey.setPace(2);
    await pass(3000);
    assert.equal(store.get().journey.minute, 6);
    assert.equal(store.get().pace, 4);
    assert.equal(store.journey.get().pace, 2);
    store.journey.left();
    await pass(1000);
    assert.equal(store.get().run.minute, 4);
  });
});

test("the turns of a fight slow a journey as they slow a map run", async () => {
  // decision: D-21 "In a fight its clock may pass slower, as D-830 gives."
  const state = both(always({ kind: "kick" }));
  const fighting = withJourney(state, {
    activeCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 5 },
  });
  await onStore(fighting, async ({ store, pass }) => {
    store.journey.entered();
    await pass(2000);
    const { minute, realMsCarry } = store.get().journey;
    const passed = minute * 1000 + realMsCarry;
    // Two game minutes at the usual rate; the turns of a wolf only kicked need more than the 5 left.
    assert.ok(passed > 0 && passed < 2000, `passed ${passed}`);
    const { turn, share } = shownTurnOf(store.journey.get());
    assert.ok(Math.abs(turn + share - 2) < 0.001, `turn ${turn} ${share}`);
  });
});

test("the earning loop of another character goes on under the screen of a journey", async () => {
  const camp = atCamp(tripProgram({}, WANDER));
  const looped = startLoop(camp, { mapId: "forest", characterId: 2 }, T).state;
  await onStore(setOff(looped), async ({ store, pass }) => {
    store.journey.entered();
    // Two real minutes, which are two game minutes of a loop.
    await pass(120_000);
    assert.equal(store.get().loops[2].run.minute, 2);
  });
});

test("a return at a reading ends the journey once and leaves the map run going on", async () => {
  await onStore(aboutToReturn(), async ({ store, taken, pass }) => {
    store.journey.entered();
    await pass(3000);
    const { journey, run } = store.get();
    assert.ok(journey.completion);
    assert.equal(journey.minute, 1);
    assert.notEqual(journey.deposited, null);
    assert.equal(run.completion ?? run.death, null);
    assert.equal(taken.filter((one) => one.endedJourney).length, 1);
    assert.ok(taken.every((one) => !one.endedRun));
  });
});

test("a death on a journey is settled by the reading that brought it, and once", async () => {
  await onStore(aboutToDie(), async ({ store, taken, pass }) => {
    store.journey.entered();
    await pass(5000);
    const ended = taken.filter((one) => one.endedJourney);
    assert.equal(ended.length, 1);
    // D-190: a character with practice uses up one use while any is left.
    const { journey, team } = ended[0].result.state;
    assert.ok(journey.deathSettlement, "no result holds the death unsettled");
    assert.equal(team.resurrectionUsesSpent, 1);
    assert.equal(store.get().team.resurrectionUsesSpent, 1);
    assert.equal(store.get().journey.deathSettlement, journey.deathSettlement);
  });
});

test("an act of the screen changes the copy of the journey and not the map run", async () => {
  await onStore(both(), async ({ store }) => {
    const { run } = store.get();
    const program = tripProgram({});
    store.journey.act((take) => take(setProgram(store.journey.get(), program)));
    assert.deepEqual(store.get().journey.copy.program, program);
    assert.equal(store.get().run, run);
  });
});

test("the store starts a journey, sets it off anew and ends it, each as the simulation does", async () => {
  const state = atCamp(tripProgram({}, WANDER));
  await onStore(state, async ({ store, pass }) => {
    store.startJourney({ characterId: 1 });
    const first = store.get().journey;
    assert.equal(first.character.id, 1);
    assert.equal(first.paused, false, "it starts at once, also the first");
    store.journey.entered();
    await pass(2000);
    store.journey.restart();
    const second = store.get().journey;
    assert.equal(second.character.id, 1);
    assert.equal(second.minute, 0);
    assert.notEqual(second.seed, first.seed);
    store.journey.end();
    assert.equal(store.get().journey, undefined);
    store.journey.end();
    store.journey.restart();
    await pass(1000);
    assert.equal(store.journey.get().run, null);
  });
});

test("the screen of a journey that is over shows no map run of another character", async () => {
  await onStore(both(), async ({ store, pass }) => {
    store.journey.entered();
    store.journey.end();
    assert.equal(store.journey.get().run, null);
    assert.equal(store.journey.get(), store.journey.get());
    await pass(1000);
    assert.equal(store.get().run.minute, 0);
  });
});

test("after halt() the journey changes no more", async () => {
  await onStore(both(), async ({ store, pass }) => {
    store.journey.entered();
    store.halt();
    const held = store.get();
    store.journey.setPace(2);
    store.journey.restart();
    store.journey.end();
    store.startJourney({ characterId: 1 });
    await pass(2000);
    store.journey.left();
    assert.equal(store.get(), held);
  });
});

// Catches a tracker that reads the map run on the screen of the journey, and a hint that comes to count
// as „Zakończ” takes the journey away: its state would bring the journey back or lose the map run.
test("on the screen of a journey the tracker of the hints reads the journey, and a hint counts past its end", async () => {
  const found = { resources: [], items: [], creatures: [], archetypes: [] };
  const discovered = withJourney(both(), { discovery: found, paused: true });
  await onStore(discovered, async ({ store }) => {
    store.hints.report({ elements: { discoveryBand: true } });
    assert.equal(store.hints.standing(), null, "the map run has no discovery");
    store.journey.entered();
    const hint = store.hints.standing();
    assert.notEqual(hint, null);
    store.hints.stood(hint.id);
    const { run } = store.get();
    store.journey.end();
    assert.ok(store.get().hints.shown.includes(hint.id));
    assert.equal(store.get().journey, undefined);
    assert.equal(store.get().run, run);
  });
});
