// The host, the memory and the view of the scene on a journey: a start and „Restart” begin the scene
// anew, at a border one landscape passes into the next, a return and a death end the scene with their
// moment, and the map run of another character holds nothing of the journey. The host runs with a
// drawing side that records what it is given, and the world is that of one seed written here.
import { assert, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { SCENE_LAYOUTS } from "../../dist/browser/sim/data/scene-landscape.js";
import {
  advanceJourney,
  setJourneyPaused,
} from "../../dist/browser/sim/journey.js";
import { journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import {
  newJourneyWorld,
  revealJourneyTile,
} from "../../dist/browser/sim/journey-world.js";
import { journeyShown } from "../../dist/browser/sim/outing.js";
import { newUnderstanding } from "../../dist/browser/sim/understanding.js";
import { createSceneHost } from "../../dist/browser/view/scene-host.js";
import {
  always,
  aboutToEnter,
  atCamp,
  setOff,
  tripProgram,
  withJourney,
} from "../sim/journey-fixture.mjs";
import { characterOf, doing } from "./scene-timeline-fixture.mjs";
import {
  emptyPlace,
  fakeCanvas,
  sceneSurroundings,
  steady,
  watched,
} from "./scene-surroundings-fixture.mjs";
import { mounted } from "./scene-view-fixture.mjs";

const SEED = 204219582;
const CAMP = { q: 0, r: 0 };
const FOREST = { q: 0, r: 1 };
const AT_BORDER = { q: 0, r: 3 };
const WASTELAND = { q: 0, r: 4 };

// The whole picture of one land: the shares of the forest, the wasteland and the dead zone.
const FOREST_ALONE = [1, 0, 0];
const WASTELAND_ALONE = [0, 1, 0];

// The left edge of the character's frame at the sticks and at the right edge, where a wandering one
// is led; the walk between them lasts 640 ms.
const AT_STICKS = 42;
const AT_EDGE = 275;

const STICKS = { kind: "gather", resource: "stick" };
const WANDER = { kind: "wander" };

/** A journey that wanders, its character on the tile `at` of the world of `SEED`, which is revealed. */
function journeyOn(at) {
  const state = setOff(atCamp(tripProgram({}, always(WANDER))));
  return withJourney(state, {
    seed: SEED,
    world: revealJourneyTile(newJourneyWorld(SEED), at),
    character: { ...state.journey.character, at },
  });
}

/** The journey in the forest, doing `action` from minute 0 to minute 10. */
const journeyDoing = (action) =>
  withJourney(journeyOn(FOREST), {
    current: {
      activity: { kind: "rule", ruleId: 1, action },
      startMinute: 0,
      endMinute: 10,
      stepTo: null,
    },
  });

/** `state` with the body changed by `change`. */
const withBody = (state, change) =>
  withJourney(state, { body: { ...state.journey.body, ...change } });

/** `state` of a player who knows nothing yet and of a cold mage, which brings a discovery each minute. */
const unknowing = (state) => ({
  ...withBody(state, { temperature: -50 }),
  understanding: newUnderstanding(),
});

/** Lets every settled request be handled. */
const settle = () => new Promise((resolve) => setImmediate(resolve));

/** A scene in sight whose clock and pictures the case drives. */
function setUp(driven = {}) {
  let now = 5000;
  const requests = [];
  const opened = [];
  const released = [];
  const looks = [];
  const draws = [];
  let asked = [];
  const waits = [];
  const ended = [];
  const host = createSceneHost({
    ...sceneSurroundings({
      readLook: (map) => {
        looks.push(map);
        return "the look";
      },
      now: () => now,
      requestFrame: (run) => asked.push(run),
      cancelFrame: () => (asked = []),
      ...driven,
    }),
    createCanvas: () => fakeCanvas((kind) => ({ kind })),
    openStage(parts) {
      opened.push(parts);
      return {
        draw: (shown, _size, _view, shares) => draws.push({ shown, shares }),
        release: () => released.push(parts),
      };
    },
    loadPicture: (href) =>
      new Promise((resolve, reject) =>
        requests.push({
          href,
          answer: (lost) => (lost ? reject(new Error("lost")) : resolve(href)),
        }),
      ),
    later: (run) => waits.push(run),
  });
  host.subscribeEffectEnd(() => ended.push("ended"));
  host.enter();
  host.attach(emptyPlace());
  return {
    host,
    opened,
    released,
    looks,
    ended,
    /** Answers the requests: none of those `but` matches, and those of `lost` with a failure. */
    async arrive({ but = /^$/, lost = /^$/ } = {}) {
      for (const request of requests.splice(0))
        if (but.test(request.href)) requests.push(request);
        else request.answer(lost.test(request.href));
      await settle();
    },
    /** Passes `ms` and runs the frames asked for. */
    frame(ms) {
      now += ms;
      for (const run of asked.splice(0)) run();
    },
    /** Passes `ms` and runs what was put off. */
    pass(ms) {
      now += ms;
      for (const run of waits.splice(0)) run();
    },
    last: () => draws.at(-1)?.shown,
    shares: () => draws.at(-1).shares,
  };
}

/** A scene that has drawn the journey `state`. */
async function standing(state, driven) {
  const bench = setUp(driven);
  bench.host.read(journeyShown(state), []);
  await bench.arrive();
  assert.ok(bench.last(), "precondition: the journey is drawn");
  return bench;
}

/** The journey in the last minute before the step over the border, and what the step brings. */
function overTheBorder(from, to, change = (state) => state) {
  const before = change(aboutToEnter(journeyOn(from), SEED, from, to));
  const { state, events } = advanceJourney(before, 1);
  assert.deepEqual(state.journey.character.at, to, "precondition: it entered");
  return { before, state, events };
}

/** The scene that has just read the step from the forest into the wasteland. */
async function crossing(change, driven) {
  const step = overTheBorder(AT_BORDER, WASTELAND, change);
  const bench = await standing(step.before, driven);
  assert.deepEqual(bench.shares(), FOREST_ALONE, "precondition");
  bench.host.read(journeyShown(step.state), step.events);
  return { ...bench, ...step };
}

/** The shares of the forest, the wasteland and the dead zone, in thousandths. */
const thousandths = (shares) => shares.map((share) => Math.round(share * 1000));

test("at a border the picture passes into the next land over 1.5 s on the stage that stands", async () => {
  // decision: D-1490 "At a border one picture passes into the other over a second and a half, the same at every pace of the journey"
  // decision: D-550 "The scene of a journey is drawn the same way, by that library on that canvas."
  assert.equal(journeyTile(SEED, AT_BORDER).land, "forest", "precondition");
  assert.equal(journeyTile(SEED, WASTELAND).land, "wasteland", "precondition");
  const bench = await crossing();
  assert.deepEqual(bench.shares(), FOREST_ALONE);
  const seen = [375, 375, 375, 374].map((ms) => {
    bench.frame(ms);
    return thousandths(bench.shares());
  });
  assert.deepEqual(seen.slice(0, 3), [
    [844, 156, 0],
    [500, 500, 0],
    [156, 844, 0],
  ]);
  assert.notEqual(bench.shares()[1], 1);
  assert.equal(bench.last().moves, true);
  bench.frame(1);
  assert.deepEqual(bench.shares(), WASTELAND_ALONE);
  assert.equal(bench.opened.length, 1);
  assert.deepEqual(bench.released, []);
});

test("the stage of a journey opens with the landscape and the light of every land, once all their pictures have come", async () => {
  // decision: D-552 "The scene of a journey asks at the start for the pictures of every land and comes once all of them have loaded"
  const bench = setUp();
  bench.host.read(journeyShown(journeyOn(FOREST)), []);
  await bench.arrive({ but: /dead-zone/ });
  assert.equal(bench.opened.length, 0);
  assert.equal(bench.host.snapshot().condition, "waiting");
  await bench.arrive();
  const [{ landscape, others }] = bench.opened;
  assert.deepEqual(
    [landscape, ...others.map((other) => other.landscape)].map(
      ({ layout }) => layout,
    ),
    [SCENE_LAYOUTS.forest1, SCENE_LAYOUTS.wasteland1, SCENE_LAYOUTS.deadZone1],
  );
  assert.deepEqual(bench.looks, [MAPS.forest, MAPS.wasteland, MAPS.deadZone]);
  assert.equal(bench.host.snapshot().condition, "drawn");
});

test("a journey whose pictures of one land fail twice shows no scene", async () => {
  // decision: D-552 "The scene of a journey asks at the start for the pictures of every land and comes once all of them have loaded"
  const bench = setUp();
  bench.host.read(journeyShown(journeyOn(FOREST)), []);
  await bench.arrive({ lost: /dead-zone/ });
  // The wait before the second try.
  bench.pass(3000);
  await settle();
  await bench.arrive({ lost: /dead-zone/ });
  assert.equal(bench.opened.length, 0);
  assert.equal(bench.host.snapshot().condition, "not-drawn");
});

test("„Pauza” holds the passage midway, and „Wznów” goes on from what is seen", async () => {
  // decision: D-532 "The scene also draws from the turns of a fight a function of the simulation computed from the game state, from which of them have had their time and from what moment the rest divide the time that is left, from where a thing it draws stands and how far its movement has gone, from which land of a journey its picture passes and how far that passage has gone, from whether its pictures have loaded, and from whether the browser can draw it."
  // decision: D-1491 "„Wznów” pressed earlier cuts the effect and leaves the passage to run on to its end, and „Pauza” holds it midway, from where „Wznów” goes on."
  const bench = await crossing();
  bench.frame(750);
  const paused = withJourney(bench.state, { paused: true });
  bench.host.read(journeyShown(paused), []);
  bench.frame(5000);
  assert.deepEqual(thousandths(bench.shares()), [500, 500, 0]);
  assert.equal(bench.last().moves, false);
  // The game state tells nothing of it: another scene of the same state shows the new land whole.
  assert.deepEqual((await standing(paused)).shares(), WASTELAND_ALONE);
  bench.host.read(journeyShown(withJourney(paused, { paused: false })), []);
  assert.deepEqual(thousandths(bench.shares()), [500, 500, 0]);
  bench.frame(375);
  assert.deepEqual(thousandths(bench.shares()), [156, 844, 0]);
});

test("a step back before the passage is over goes on from what is seen, without a jump", async () => {
  const bench = await crossing();
  bench.frame(750);
  const back = advanceJourney(
    aboutToEnter(journeyOn(WASTELAND), SEED, WASTELAND, AT_BORDER),
    1,
  );
  bench.host.read(journeyShown(back.state), back.events);
  assert.deepEqual(thousandths(bench.shares()), [500, 500, 0]);
  bench.frame(750);
  assert.deepEqual(thousandths(bench.shares()), [750, 250, 0]);
  bench.frame(750);
  assert.deepEqual(bench.shares(), FOREST_ALONE);
});

test("at a discovery and at a death the passage ends during the stop, before the effect does", async () => {
  // decision: D-1491 "At a discovery and at a death the passage at a border ends during the stop, together with the effect"
  const found = await crossing(unknowing);
  assert.ok(found.state.journey.discovery, "precondition: it stopped");
  found.frame(750);
  assert.deepEqual(thousandths(found.shares()), [500, 500, 0]);
  assert.ok(found.last().momentEnds >= 6500, "the effect lasts as long");
  found.frame(750);
  assert.deepEqual(found.shares(), WASTELAND_ALONE);

  // A minute that kills brings no step, so a death finds a passage that an earlier minute began.
  const died = await crossing();
  died.frame(750);
  const { state, events } = advanceJourney(
    withBody(died.state, { temperature: 0, health: 0.01 }),
    1,
  );
  assert.ok(state.journey.death, "precondition: it died");
  died.host.read(journeyShown(state), events);
  assert.deepEqual(thousandths(died.shares()), [500, 500, 0]);
  died.frame(375);
  assert.deepEqual(thousandths(died.shares()), [156, 844, 0]);
  assert.ok(died.last().momentEnds >= 6500, "the effect lasts as long");
  assert.deepEqual(died.ended, []);
  died.frame(375);
  assert.deepEqual(died.shares(), WASTELAND_ALONE);
  died.pass(60_000);
  assert.deepEqual(died.ended, ["ended"]);
});

test("„Wznów” in the middle of a discovery's effect lets the passage run on to its end", async () => {
  // decision: D-1491 "„Wznów” pressed earlier cuts the effect and leaves the passage to run on to its end"
  const bench = await crossing(unknowing);
  bench.frame(750);
  assert.ok(bench.state.journey.discovery, "precondition: it stopped");
  const going = setJourneyPaused(bench.state, false).state;
  assert.equal(going.journey.paused, false, "precondition: it goes on");
  assert.notEqual(bench.last().momentEnds, null, "precondition: it plays");
  bench.host.read(journeyShown(going), []);
  assert.equal(bench.last().momentEnds, null, "the effect is cut");
  assert.deepEqual(thousandths(bench.shares()), [500, 500, 0]);
  bench.frame(375);
  assert.deepEqual(thousandths(bench.shares()), [156, 844, 0]);
  bench.frame(375);
  assert.deepEqual(bench.shares(), WASTELAND_ALONE);
});

// No rule brings an attack on a journey yet, so the fight is put into the state here.
test("a fight that begins in the middle of a passage brings the camera closer and leaves the passage to run on", async () => {
  const bench = await crossing();
  bench.frame(750);
  const { minute } = bench.state.journey;
  const combat = {
    creatureId: "wolf",
    attackMinute: minute,
    resolveMinute: minute + 5,
  };
  const attacked = withJourney(bench.state, {
    current: null,
    activeCombat: combat,
    lastCombat: { ...combat, result: null },
  });
  bench.host.read(journeyShown(attacked), [
    { kind: "attacked", minute, creature: "wolf" },
  ]);
  assert.deepEqual(thousandths(bench.shares()), [500, 500, 0]);
  assert.equal(bench.last().view.width, 336, "the camera starts where it was");
  bench.frame(375);
  assert.deepEqual(thousandths(bench.shares()), [156, 844, 0]);
  bench.frame(375);
  assert.deepEqual(bench.shares(), WASTELAND_ALONE);
  assert.equal(bench.last().view.width, 262.5, "the camera has come closer");
  assert.equal(bench.opened.length, 1);
  assert.equal(bench.host.snapshot().condition, "drawn");
});

test("the landscape stands at once under reduced motion, after a start and where nobody saw the step", async () => {
  // decision: D-1490 "After a load, after a return to the screen and under reduced motion the landscape of the land stands at once."
  const { before, state, events } = overTheBorder(AT_BORDER, WASTELAND);
  const entered = journeyShown(state);

  const still = await standing(before, { reducedMotion: steady(true) });
  still.host.read(entered, events);
  assert.deepEqual(still.shares(), WASTELAND_ALONE, "reduced motion");

  const anew = await standing(before);
  anew.host.read(entered, [{ kind: "journeyStarted", seed: SEED }]);
  assert.deepEqual(anew.shares(), WASTELAND_ALONE, "start");

  const loaded = await standing(before);
  loaded.host.newGame();
  loaded.host.read(entered, []);
  assert.deepEqual(loaded.shares(), WASTELAND_ALONE, "load");

  const loadedMidway = await crossing();
  loadedMidway.frame(750);
  loadedMidway.host.newGame();
  loadedMidway.host.read(entered, []);
  assert.deepEqual(loadedMidway.shares(), WASTELAND_ALONE, "load midway");

  const away = await standing(before);
  away.host.leave();
  away.host.read(entered, events);
  away.host.enter();
  assert.deepEqual(away.shares(), WASTELAND_ALONE, "left screen");

  const tabInFront = watched(true);
  const hidden = await standing(before, { tabInFront });
  tabInFront.set(false);
  tabInFront.set(true);
  hidden.host.read(entered, events);
  assert.deepEqual(hidden.shares(), WASTELAND_ALONE, "hidden tab");

  const midway = await crossing();
  midway.frame(750);
  midway.host.leave();
  midway.host.enter();
  assert.deepEqual(midway.shares(), WASTELAND_ALONE, "left midway");

  let place;
  const watchPlace = (_place, told) => {
    place = told;
    return () => {};
  };
  const scrolled = await crossing(undefined, { watchPlace });
  scrolled.frame(750);
  place.inWindow(false);
  place.inWindow(true);
  assert.deepEqual(scrolled.shares(), WASTELAND_ALONE, "scrolled out midway");

  const reducedMotion = watched(false);
  const asked = await crossing(undefined, { reducedMotion });
  asked.frame(750);
  reducedMotion.set(true);
  assert.deepEqual(asked.shares(), WASTELAND_ALONE, "asked for midway");
});

test("a start and a „Restart” of a journey place the mage at once, with no walk from where it stood", async () => {
  for (const events of [
    [{ kind: "journeyStarted", seed: SEED }],
    [{ kind: "journeyEnded" }, { kind: "journeyStarted", seed: SEED }],
  ]) {
    const bench = await standing(journeyDoing(STICKS));
    assert.equal(characterOf(bench.last()).x, AT_STICKS, "precondition");
    bench.host.read(journeyShown(journeyDoing(WANDER)), events);
    assert.equal(characterOf(bench.last()).x, AT_EDGE);
  }
});

// Catches a return to the screen that walks the mage from where the player last saw it, and one that plays
// the effect of an end nobody saw (D-322).
test("a journey that went on off its screen is drawn at once as it stands at the entry", async () => {
  const going = journeyDoing(STICKS);
  const later = withJourney(journeyDoing(WANDER), { minute: 7 });
  const moved = await standing(going);
  assert.equal(characterOf(moved.last()).x, AT_STICKS, "precondition");
  moved.host.leave();
  moved.host.enter();
  moved.host.read(journeyShown(later), []);
  assert.equal(characterOf(moved.last()).x, AT_EDGE);

  const ended = withJourney(going, {
    minute: 7,
    current: null,
    death: { minute: 7, cause: "cold" },
  });
  const over = await standing(going);
  over.host.leave();
  over.host.enter();
  over.host.read(journeyShown(ended), []);
  assert.equal(over.last().momentEnds, null);
});

test("the map run of another character seen after the journey shows nothing the scene held of it", async () => {
  const map = doing({ kind: "explore" });
  const noRun = { ...map, run: null };
  for (const between of [[], [noRun]]) {
    const bench = await standing(journeyDoing(STICKS));
    for (const state of between) bench.host.read(state, []);
    bench.host.read(map, []);
    await bench.arrive();
    assert.equal(characterOf(bench.last()).x, AT_EDGE, `${between.length}`);
  }
});

test("a journey that came back to the camp or ended in a death ends the scene with its moment", async () => {
  const going = aboutToEnter(journeyOn(FOREST), SEED, FOREST, CAMP);
  const back = advanceJourney(going, 1);
  assert.ok(back.state.journey.completion, "precondition: it came back");
  const dead = {
    state: withJourney(going, {
      current: null,
      death: { minute: going.journey.minute, cause: "cold" },
    }),
    events: [
      { kind: "characterDied", minute: going.journey.minute, cause: "cold" },
    ],
  };
  for (const [end, { state, events }, gold] of [
    ["return", back, 1],
    ["death", dead, 0],
  ]) {
    const bench = await standing(going);
    bench.host.read(journeyShown(state), events);
    assert.notEqual(bench.last().momentEnds, null, end);
    assert.deepEqual(bench.ended, [], end);
    bench.pass(60_000);
    assert.deepEqual(bench.ended, ["ended"], end);
    assert.equal(bench.last().strengths.gold, gold, end);
  }
});

test("the badge of a journey begins a bar of its own after its „Restart”", async () => {
  await withPage(async (page) => {
    const state = journeyShown(journeyDoing(STICKS));
    const { draw, scene } = await mounted(page, state);
    const fill = () => scene().querySelector(".scene-badge-fill");
    const first = fill();
    assert.ok(first, "precondition: the badge stands");
    await draw(state, [{ kind: "journeyStarted", seed: SEED }]);
    assert.notEqual(fill(), first);
  });
});
