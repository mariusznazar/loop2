// The host, the memory and the view of the scene on a journey: a start and „Restart” begin the scene
// anew, a step into another land loads its landscape at once, a return and a death end the scene with
// their moment, and the map run of another character holds nothing of the journey. The host runs with a
// drawing side that records what it is given, and the world is that of one seed written here.
import { assert, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { SCENE_LAYOUTS } from "../../dist/browser/sim/data/scene-landscape.js";
import { advanceJourney } from "../../dist/browser/sim/journey.js";
import { journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import {
  newJourneyWorld,
  revealJourneyTile,
} from "../../dist/browser/sim/journey-world.js";
import { journeyShown } from "../../dist/browser/sim/outing.js";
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
} from "./scene-surroundings-fixture.mjs";
import { mounted } from "./scene-view-fixture.mjs";

const SEED = 204219582;
const CAMP = { q: 0, r: 0 };
const FOREST = { q: 0, r: 1 };
const AT_BORDER = { q: 0, r: 3 };
const WASTELAND = { q: 0, r: 4 };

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

/** Lets every settled request be handled. */
const settle = () => new Promise((resolve) => setImmediate(resolve));

/** A scene in sight whose clock and pictures the case drives. */
function setUp() {
  let now = 5000;
  const requests = [];
  const opened = [];
  const released = [];
  const looks = [];
  const draws = [];
  const waits = [];
  const ended = [];
  const host = createSceneHost({
    ...sceneSurroundings({
      readLook: (map) => {
        looks.push(map);
        return "the look";
      },
      now: () => now,
    }),
    createCanvas: () => fakeCanvas((kind) => ({ kind })),
    openStage(parts) {
      opened.push(parts);
      return {
        draw: (shown) => draws.push(shown),
        release: () => released.push(parts),
      };
    },
    loadPicture: (href) =>
      new Promise((resolve) => requests.push(() => resolve(href))),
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
    async arrive() {
      for (const answer of requests.splice(0)) answer();
      await settle();
    },
    /** Passes `ms` and runs what was put off. */
    pass(ms) {
      now += ms;
      for (const run of waits.splice(0)) run();
    },
    last: () => draws.at(-1),
  };
}

/** A scene that has drawn the journey `state`. */
async function standing(state) {
  const bench = setUp();
  bench.host.read(journeyShown(state), []);
  await bench.arrive();
  assert.ok(bench.last(), "precondition: the journey is drawn");
  return bench;
}

test("a step into another land loads its landscape at once and draws the scene in it", async () => {
  // decision: D-550 "The scene of a journey is drawn the same way, by that library on that canvas."
  assert.equal(journeyTile(SEED, AT_BORDER).land, "forest", "precondition");
  assert.equal(journeyTile(SEED, WASTELAND).land, "wasteland", "precondition");
  const before = aboutToEnter(journeyOn(AT_BORDER), SEED, AT_BORDER, WASTELAND);
  const bench = await standing(before);
  assert.equal(bench.opened.at(-1).landscape.layout, SCENE_LAYOUTS.forest1);

  const { state, events } = advanceJourney(before, 1);
  bench.host.read(journeyShown(state), events);
  await bench.arrive();

  assert.equal(bench.opened.at(-1).landscape.layout, SCENE_LAYOUTS.wasteland1);
  assert.equal(bench.looks.at(-1), MAPS.wasteland);
  assert.equal(bench.released.length, 1);
  assert.equal(bench.released[0].landscape.layout, SCENE_LAYOUTS.forest1);
  assert.equal(bench.host.snapshot().condition, "drawn");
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
