// The clock of a journey (D-1160, D-283) and the store its screen reads: when the journey passes, at which
// pace, how it ends at a reading, and that the map run of another character never notices. The cases run
// the store of the game on jsdom; they prove nothing of what a screen draws (D-88).
import { assert } from "./page-document.mjs";
import { test } from "node:test";
import {
  advanceMinutes,
  send,
  setPace,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { setJourneyPaused } from "../../dist/browser/sim/journey.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { newUnderstanding } from "../../dist/browser/sim/understanding.js";
import { shownTurnOf } from "../../dist/browser/view/state-store.js";
import {
  T,
  aboutToEnter,
  always,
  atCamp,
  nobodyAttacks,
  practised,
  setOff,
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

/** The state one game minute before the map run of Ola, who has no rules, ends in a death. */
function olaAboutToDie(state) {
  let before = send(state, { mapId: "forest", characterId: 2 }, T).state;
  for (;;) {
    const next = advanceMinutes(before, 1).state;
    if (next.run.death) return before;
    before = next;
  }
}

/** Ala on a journey and Ola in a map run, each one game minute before her death; `spent` uses are spent. */
function bothAboutToDie(spent) {
  const { journey } = aboutToDie();
  const state = olaAboutToDie(practised(atCamp(tripProgram({}))));
  return {
    ...state,
    journey,
    team: {
      ...state.team,
      resurrectionUsesSpent: spent,
      resurrectionNextReturnAtMs: T + 9_000_000,
    },
  };
}

// Catches a journey that waits for its screen, a map run that waits for the journey, and a result that
// holds minutes of both, which two chronicles could not tell apart.
test("a journey and a map run pass beside each other, whichever screen shows", async () => {
  // decision: D-1550 "It goes on while the player is on another screen of the open game or plays a game map with another character, one journey and one manual map run at a time."
  // decision: D-283 "A journey goes on when the player leaves its screen."
  await onStore(both(), async ({ store, taken, pass }) => {
    await pass(3000);
    assert.deepEqual(minutesOf(store.get()), [3, 3]);
    store.journey.entered();
    await pass(2000);
    assert.deepEqual(minutesOf(store.get()), [5, 5]);
    store.journey.left();
    await pass(1000);
    assert.deepEqual(minutesOf(store.get()), [6, 6]);
    for (const { before, result } of taken)
      assert.ok(
        before.run === result.state.run ||
          before.journey === result.state.journey,
        "a result changes one outing alone",
      );
  });
});

test("the screen of a journey that stands does not set it going, at the entry or at the leaving", async () => {
  // decision: D-1550 "It stands still under „Pauza”, while the game is closed and from a new discovery until the player goes on, and a sign seen on every screen tells of a discovery, a return and a death."
  await onStore(setJourneyPaused(both(), true).state, async (one) => {
    const { store, pass } = one;
    store.journey.entered();
    await pass(2000);
    store.journey.left();
    await pass(2000);
    assert.deepEqual(minutesOf(store.get()), [0, 4]);
  });
});

test("a journey passes at its own pace, and the map run keeps its own", async () => {
  // decision: D-1550 "A journey goes at one game minute per real second, which the player may only double, by a setting of its own apart from the pace of a game map."
  await onStore(setPace(both(), 4).state, async ({ store, pass }) => {
    store.journey.setPace(2);
    await pass(3000);
    assert.deepEqual(minutesOf(store.get()), [6, 12]);
    assert.equal(store.get().pace, 4);
    assert.equal(store.journey.get().pace, 2);
  });
});

// Catches a journey that stands in a hidden tab, or that gets one reading's worth of ticks for it.
test("the time of a browser tab that is not visible counts for a journey as for a map run", async () => {
  // decision: D-1550 "Its time counts also when the browser tab is not visible."
  await onStore(both(), async ({ store, gap }) => {
    await gap(10_000);
    assert.deepEqual(minutesOf(store.get()), [10, 10]);
  });
});

// Catches a discovery, a pause or an end that holds the other outing too.
test("a discovery, a pause and an end stop the outing they fell in and not the other", async () => {
  // decision: D-118 "When something is discovered, the time of the map run or the journey it was discovered in stops by itself, and no other."
  // decision: D-250 "A pause, a discovery and the end of a manual map run do not stop a journey, and those of a journey do not stop a manual map run."
  const known = newUnderstanding();
  const cold = { temperature: 20, satiety: 100, health: 100 };
  const beside = { ...both(), understanding: known };
  const coldJourney = withJourney(beside, { body: cold });
  await onStore(coldJourney, async ({ store, pass }) => {
    await pass(5000);
    const { journey, run, paused } = store.get();
    assert.ok(journey.discovery, "precondition: the cold was discovered");
    assert.equal(journey.paused, true);
    assert.deepEqual([paused, run.minute], [false, 5]);
  });
  const coldRun = { ...beside, run: { ...beside.run, body: cold } };
  await onStore(coldRun, async ({ store, pass }) => {
    await pass(5000);
    assert.ok(store.get().discovery, "precondition: the cold was discovered");
    assert.equal(store.get().paused, true);
    const { journey } = store.get();
    assert.deepEqual([journey.paused, journey.minute], [false, 5]);
  });
  await onStore(setPaused(both(), true).state, async ({ store, pass }) => {
    await pass(2000);
    assert.deepEqual(minutesOf(store.get()), [2, 0]);
  });
  const ends = { ...olaAboutToDie(atCamp(tripProgram({}))) };
  await onStore(setOff(ends), async ({ store, pass }) => {
    await pass(3000);
    assert.ok(store.get().run.death, "precondition: the map run ended");
    assert.equal(store.get().journey.minute, 3);
  });
});

// Catches a journey settled before the map run, and two deaths that take one use.
test("of two deaths of one reading the map run's takes the last use, and the journey's finds none", async (t) => {
  // The journey dies of cold: a fight would slow its clock (D-830).
  nobodyAttacks(t);
  // decision: D-242 "One reading settles in turn the earning loops, the manual map run and the journey, so in this order characters take the last use of the resurrection."
  await onStore(bothAboutToDie(2), async ({ store, pass }) => {
    await pass(1000);
    const { journey, run, team } = store.get();
    assert.equal(run.deathSettlement.kind, "resurrectionUsed");
    assert.equal(journey.deathSettlement.kind, "progressLost");
    assert.equal(team.resurrectionUsesSpent, 3);
  });
});

test("the use of the resurrection that a map solved in a reading returns protects the journey in that reading", async (t) => {
  // The journey dies of cold: a fight would slow its clock (D-830).
  nobodyAttacks(t);
  // decision: D-242 "One reading settles in turn the earning loops, the manual map run and the journey, so in this order characters take the last use of the resurrection."
  const state = bothAboutToDie(3);
  const solving = {
    ...state,
    solvedMaps: ["forestEdge", "forestDeep"],
    run: {
      ...state.run,
      body: { temperature: 37, satiety: 100, health: 100 },
      streak: 479,
      solvedMapRun: false,
      current: {
        activity: {
          kind: "rule",
          ruleId: 1,
          action: { kind: "explore" },
        },
        startMinute: state.run.minute,
        endMinute: state.run.minute + 1,
        stepTo: null,
      },
    },
  };
  await onStore(solving, async ({ store, pass }) => {
    await pass(1000);
    const { journey, run } = store.get();
    assert.ok(run.completion, "precondition: the map is solved");
    assert.equal(journey.deathSettlement.kind, "resurrectionUsed");
  });
});

test("what both could discover in one reading is discovered by the map run alone", async () => {
  const cold = { temperature: 20, satiety: 100, health: 100 };
  const beside = withJourney(both(), { body: cold });
  const state = {
    ...beside,
    understanding: newUnderstanding(),
    run: { ...beside.run, body: cold },
  };
  await onStore(state, async ({ store, pass }) => {
    await pass(1000);
    const { discovery, journey } = store.get();
    assert.ok(discovery, "precondition: the cold was discovered");
    assert.equal(journey.minute, 1);
    assert.equal(journey.discovery, null);
    assert.equal(journey.paused, false);
  });
});

// Catches minutes, events or turns of the journey that reach the map run or its fight.
test("a map run goes the same with a journey beside it and without one", async () => {
  const kicking = both(always({ kind: "kick" }));
  const fight = { creatureId: "wolf", attackMinute: 0, resolveMinute: 5 };
  const fighting = withJourney(
    { ...kicking, run: { ...kicking.run, activeCombat: fight } },
    { activeCombat: fight },
  );
  const alone = { ...fighting, journey: undefined };
  const seen = [];
  for (const state of [fighting, alone])
    await onStore(state, async ({ store, pass }) => {
      const turns = [];
      for (let second = 0; second < 20; second += 1) {
        await pass(1000);
        turns.push(shownTurnOf(store.get()) ?? null);
      }
      seen.push({ run: store.get().run, turns });
    });
  assert.ok(seen[0].turns[1], "precondition: the fight goes on");
  assert.deepEqual(seen[0], seen[1]);
});

test("the turns of a fight slow a journey as they slow a map run, off its screen too", async () => {
  // decision: D-1550 "In a fight its clock may pass slower, as D-830 gives."
  const state = both(always({ kind: "kick" }));
  const fighting = withJourney(state, {
    activeCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 5 },
  });
  await onStore(fighting, async ({ store, pass }) => {
    await pass(2000);
    const { minute, realMsCarry } = store.get().journey;
    const passed = minute * 1000 + realMsCarry;
    // Two game minutes at the usual rate; the turns of a wolf only kicked need more than the 5 left.
    assert.ok(passed > 0 && passed < 2000, `passed ${passed}`);
    const { turn, share } = shownTurnOf(store.journey.get());
    assert.ok(Math.abs(turn + share - 2) < 0.001, `turn ${turn} ${share}`);
  });
});

test("the earning loop of another character goes on beside a journey", async () => {
  const camp = atCamp(tripProgram({}, WANDER));
  const looped = startLoop(camp, { mapId: "forest", characterId: 2 }, T).state;
  await onStore(setOff(looped), async ({ store, pass }) => {
    // Two real minutes, which are two game minutes of a loop.
    await pass(120_000);
    assert.equal(store.get().loops[2].run.minute, 2);
  });
});

test("a return off the screen of the journey ends it once and leaves the map run going on", async () => {
  await onStore(aboutToReturn(), async ({ store, taken, pass }) => {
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

test("a death on a journey off its screen is settled by the reading that brought it, and once", async () => {
  await onStore(aboutToDie(), async ({ store, taken, pass }) => {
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
    assert.equal(store.get().run.minute, 1);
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
