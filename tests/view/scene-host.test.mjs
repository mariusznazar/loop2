// The life of the scene in the page: when its canvas is drawn, at what times, and what ends what runs.
// The host runs with a drawing side that records what it is given and with a clock, frames, pictures, a
// tab and a place in the page that each case drives by hand. Every place and time is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { restart } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  SCENE_KINDS,
  SCENE_LAYOUTS,
} from "../../dist/browser/sim/data/scene-landscape.js";
import {
  createSceneHost,
  pageSurroundings,
} from "../../dist/browser/view/scene-host.js";
import { completeRevelation } from "../sim/understanding-fixture.mjs";
import {
  characterOf,
  doing,
  fileOf,
  image,
  onTile,
  sent,
  waiting,
  withRun,
} from "./scene-timeline-fixture.mjs";
import {
  emptyPlace,
  fakeCanvas,
  sceneSurroundings,
  watched,
} from "./scene-surroundings-fixture.mjs";

const EXPLORE = { kind: "explore" };
const STICKS = { kind: "gather", resource: "stick" };

// The left edge of the character's frame at the sticks, at the right edge and in the clearing; a walk lasts 640 ms.
const AT_STICKS = 42;
const AT_EDGE = 275;
const CLEARING = 144;
const HALF_WAY = 158.5;

const paused = (state) => ({ ...state, paused: true });
const dead = () =>
  withRun(doing(STICKS), { death: { minute: 4, cause: "hunger" } });
const DIED = { kind: "characterDied", minute: 4, cause: "hunger" };
// The first and the last frame of the mage's fall, of its six.
const FALL_BEGINS = ["mage-death", 0];
const LIES = ["mage-death", 5];

/** The sticks gathered: the reading that carries it sends an icon to the character for 300 ms. */
const GATHERED = {
  kind: "activityFinished",
  minute: 10,
  activity: { kind: "rule", ruleId: 1, action: STICKS },
};
const withSticks = (count) => {
  const state = doing(STICKS);
  const { character } = state.run;
  return withRun(state, {
    character: {
      ...character,
      backpack: { ...character.backpack, stick: count },
    },
  });
};

/** Lets every settled request be handled. */
const settle = () => new Promise((resolve) => setImmediate(resolve));

function setUp(driven = {}) {
  let now = 5000;
  let size = { width: 672, height: 304 };
  let frames = 0;
  let watcher = null;
  const asked = new Map();
  const requests = [];
  const waits = [];
  const hrefs = [];
  const canvases = [];
  const opened = [];
  const released = [];
  const draws = [];
  const reducedMotion = watched(false);
  const tab = watched(true);
  const density = watched(1);
  const host = createSceneHost({
    ...sceneSurroundings({
      readLook: () => "the look",
      now: () => now,
      requestFrame(run) {
        asked.set((frames += 1), run);
        return frames;
      },
      cancelFrame: (frame) => asked.delete(frame),
      reducedMotion,
      tabInFront: tab,
      density,
      sizeOf: () => size,
      watchPlace(_place, told) {
        watcher = told;
        return () => {
          if (watcher === told) watcher = null;
        };
      },
    }),
    createCanvas() {
      const canvas = fakeCanvas((kind) => ({ kind }));
      canvases.push(canvas);
      return canvas;
    },
    openStage(parts) {
      opened.push(parts);
      return {
        draw: (shown, at) =>
          draws.push({ shown, size: at, inPage: parts.canvas.parent !== null }),
        release: () => released.push(parts),
      };
    },
    loadPicture: (href) =>
      new Promise((resolve, reject) => {
        hrefs.push(href);
        requests.push((lost) =>
          lost?.includes(href)
            ? reject(new Error("lost"))
            : resolve(`picture ${href}`),
        );
      }),
    later: (run) => waits.push(run),
    ...driven,
  });
  const bench = {
    host,
    canvases,
    opened,
    draws,
    requests,
    hrefs,
    released,
    waits,
    reducedMotion,
    tab,
    density,
    pass(ms) {
      now += ms;
    },
    asked: () => asked.size,
    /** Runs the frames asked for, `ms` later. */
    frame(ms) {
      now += ms;
      const due = [...asked.values()];
      asked.clear();
      for (const run of due) run();
    },
    resize(width, height) {
      size = { width, height };
      watcher.resized();
    },
    scroll: (inside) => watcher.inWindow(inside),
    /** Answers every request; those of `lost` fail. */
    async arrive(...lost) {
      for (const answer of requests) answer(lost);
      await settle();
    },
    /** What was drawn since the last call. */
    drawn: () => draws.splice(0).map(({ shown }) => shown),
  };
  return bench;
}

/** A scene in sight, drawn, that has read `state`; what was drawn on the way is forgotten. */
async function standing(state) {
  const bench = setUp();
  const place = emptyPlace();
  bench.host.enter();
  const detach = bench.host.attach(place);
  // The reading names the map, whose pictures the host then asks for.
  bench.host.read(state, []);
  await bench.arrive();
  // Precondition: the scene is in sight and drawn.
  assert.ok(bench.drawn().length > 0);
  return { ...bench, place, detach };
}

/** The same scene half way through the walk from the sticks to the right edge. */
async function walking() {
  const bench = await standing(doing(STICKS));
  bench.host.read(doing(EXPLORE), []);
  bench.frame(320);
  // Precondition: the walk is half way.
  assert.equal(characterOf(bench.drawn().at(-1)).x, HALF_WAY);
  return bench;
}

/** The one instant drawn since the last call. */
function only(bench) {
  const drawn = bench.drawn();
  assert.equal(drawn.length, 1);
  return drawn[0];
}
const xOf = (shown) => characterOf(shown).x;

// --- the canvas, the pictures and the condition ----------------------------------------------------

test("the pictures are asked for at the first entry, and the scene waits until they have come", async () => {
  const bench = setUp();
  const place = emptyPlace();
  const told = [];
  bench.host.subscribe(() => told.push(bench.host.snapshot().condition));
  bench.host.attach(place);
  bench.host.read(doing(STICKS), []);
  assert.equal(bench.requests.length, 0);

  bench.host.enter();
  assert.ok(bench.requests.length > 0);
  const waitingSnapshot = bench.host.snapshot();
  assert.equal(waitingSnapshot.condition, "waiting");
  bench.host.read(doing(EXPLORE), []);
  assert.equal(bench.host.snapshot(), waitingSnapshot);
  assert.deepEqual(place.children, []);
  assert.equal(bench.asked(), 0);

  await bench.arrive();
  assert.deepEqual(told, ["drawn"]);
  assert.deepEqual(place.children, bench.canvases);
  assert.equal(bench.host.snapshot(), bench.host.snapshot());
});

test("the canvas is drawn in its place before the components are told that the still picture may go", async () => {
  const bench = setUp();
  bench.host.enter();
  bench.host.attach(emptyPlace());
  bench.host.read(doing(STICKS), []);
  let drawnBefore = null;
  bench.host.subscribe(() => {
    drawnBefore = bench.draws.map(({ inPage }) => inPage);
  });
  await bench.arrive();
  assert.deepEqual(drawnBefore, [true]);
});

test("the stage gets the canvas with its context, the pictures of its map and the look", async () => {
  const { opened, canvases } = await standing(doing(STICKS));
  const [{ canvas, context, pictures, look }] = opened;
  assert.equal(canvas, canvases[0]);
  assert.deepEqual(context, { kind: "webgl2" });
  assert.equal(
    pictures.get("/sprites/mage-body.png"),
    "picture /sprites/mage-body.png",
  );
  assert.equal(look, "the look");
});

test("the stage gets the landscape the data hold: the whole layout of the forest with its kind", async () => {
  const { opened } = await standing(doing(STICKS));
  const [{ landscape }] = opened;
  assert.equal(landscape.kind, SCENE_KINDS.forest);
  assert.equal(landscape.layout, SCENE_LAYOUTS.forest1);
});

test("one canvas and one set of pictures serve every entry and every game, with nothing drawn between entries", async () => {
  // decision: D-550 "The library three.js draws the scene of a map run, on one canvas in the browser"
  const bench = await standing(doing(STICKS));
  const { host, canvases, opened, requests, place } = bench;
  const asked = requests.length;
  host.leave();
  bench.frame(100);
  host.read(doing(EXPLORE), []);
  host.newGame();
  host.read(doing(STICKS), []);
  bench.resize(336, 152);
  bench.density.set(2);
  assert.deepEqual(bench.drawn(), []);
  assert.equal(bench.asked(), 0);
  host.enter();
  assert.equal(bench.drawn().length, 1);
  assert.deepEqual(place.children, canvases);
  assert.deepEqual(
    [canvases.length, opened.length, requests.length],
    [1, 1, asked],
  );
});

test("pictures that come while the player is on another screen show the scene at the next entry", async () => {
  const bench = setUp();
  bench.host.enter();
  bench.host.attach(emptyPlace());
  bench.host.read(doing(STICKS), []);
  bench.host.leave();
  await bench.arrive();
  assert.deepEqual(bench.drawn(), []);
  bench.host.enter();
  assert.equal(bench.host.snapshot().condition, "drawn");
  assert.equal(xOf(only(bench)), AT_STICKS);
});

test("being told of the same entry again changes nothing", async () => {
  const bench = await walking();
  bench.host.enter();
  assert.deepEqual(bench.drawn(), []);
  bench.frame(160);
  assert.equal(xOf(only(bench)), 216.75);
});

test("a canvas that comes into the page is drawn at once, at the size and the density of its place", async () => {
  const bench = await standing(paused(doing(STICKS)));
  bench.detach();
  assert.deepEqual(bench.place.children, []);
  bench.density.set(1.5);
  assert.deepEqual(bench.drawn(), []);
  const next = emptyPlace();
  bench.host.attach(next);
  assert.deepEqual(next.children, bench.canvases);
  assert.deepEqual(
    bench.draws.map(({ size, inPage }) => ({ ...size, inPage })),
    [{ width: 672, height: 304, density: 1.5, inPage: true }],
  );
});

test("the end of a place that another has already followed leaves the canvas where it is", async () => {
  const bench = await standing(doing(STICKS));
  const next = emptyPlace();
  bench.host.attach(next);
  bench.detach();
  assert.deepEqual(next.children, bench.canvases);
});

// --- the map of the run ----------------------------------------------------------------------------

const picture = (name) => ({
  file: `${name}.png`,
  width: 8,
  height: 8,
  frames: 1,
});

/** A kind of place that no data hold, with one picture of its own and its ground. */
const madeUpKind = (name) => ({
  name,
  pictures: { tree: picture(`${name}-tree`) },
  ground: picture(`${name}-ground`),
  still: `${name}-scene.png`,
  mayLeave: {},
});

/**
 * Made-up landscapes under the kinds and layouts that three maps of the game name: „Las” has one
 * kind, the two deeper maps another, each with its own layout.
 */
const LANDSCAPES = {
  kinds: {
    [MAPS.forest.kind]: madeUpKind("marsh"),
    [MAPS.forestDeep.kind]: madeUpKind("dunes"),
  },
  layouts: {
    [MAPS.forest.layout]: { kind: MAPS.forest.kind },
    [MAPS.forestDeep.layout]: { kind: MAPS.forestDeep.kind },
    [MAPS.forestDeep2.layout]: { kind: MAPS.forestDeep2.kind },
  },
};
const MARSH = LANDSCAPES.kinds[MAPS.forest.kind];
const DUNES = LANDSCAPES.kinds[MAPS.forestDeep.kind];

const own = (name) => [
  `/sprites/${name}-tree.png`,
  `/sprites/${name}-ground.png`,
];

const onMap = (mapId) => withRun(doing(STICKS), { mapId });

/** A scene in sight over the made-up landscapes, drawn on „Las”. */
async function onForest() {
  const bench = setUp({ landscapes: LANDSCAPES });
  const place = emptyPlace();
  bench.host.enter();
  bench.host.attach(place);
  bench.host.read(onMap("forest"), []);
  await bench.arrive();
  // Precondition: the scene is drawn.
  assert.equal(bench.host.snapshot().condition, "drawn");
  return { ...bench, place };
}

const shownLandscape = (parts) => [
  parts.landscape.kind,
  parts.landscape.layout,
];

test("entering a map asks for the common set and that of its kind alone", async () => {
  const bench = await onForest();
  assert.ok(bench.hrefs.includes("/sprites/mage-body.png"));
  assert.deepEqual(
    bench.hrefs.filter((href) => /marsh|dunes/.test(href)),
    own("marsh"),
  );
  assert.deepEqual(shownLandscape(bench.opened[0]), [
    MARSH,
    LANDSCAPES.layouts[MAPS.forest.layout],
  ]);
});

test("a run on a map of another kind releases the stage and opens one on the same context once its pictures have come", async () => {
  // decision: D-550 "The library three.js draws the scene of a map run, on one canvas in the browser"
  // decision: D-552 "Until the pictures the scene needs for the map have loaded, the still picture of the map's kind of place"
  const bench = await onForest();
  const [first] = bench.opened;
  const asked = bench.hrefs.length;
  bench.host.read(onMap("forestDeep"), []);
  assert.deepEqual(bench.released, [first]);
  assert.equal(bench.host.snapshot().condition, "waiting");
  assert.deepEqual(bench.place.children, []);
  assert.deepEqual(bench.hrefs.slice(asked), own("dunes"));

  await bench.arrive();
  const [, second] = bench.opened;
  assert.equal(bench.opened.length, 2);
  assert.equal(second.context, first.context);
  assert.equal(second.canvas, first.canvas);
  assert.equal(shownLandscape(second)[0], DUNES);
  assert.deepEqual(bench.place.children, bench.canvases);
});

test("back on a map whose pictures have come, the new stage draws at once with no request", async () => {
  // decision: D-552 "Until the pictures the scene needs for the map have loaded, the still picture of the map's kind of place"
  const bench = await onForest();
  bench.host.read(onMap("forestDeep"), []);
  await bench.arrive();
  const asked = bench.hrefs.length;
  bench.drawn();
  bench.host.read(onMap("forest"), []);
  assert.equal(bench.host.snapshot().condition, "drawn");
  assert.equal(bench.drawn().length, 1);
  assert.equal(bench.opened.length, 3);
  assert.equal(bench.released.length, 2);
  assert.equal(bench.hrefs.length, asked);
});

test("each map's stage is opened with the look of that map's own time of day and weather", async () => {
  // decision: D-620 "The light and the weather of the scene come from the map"
  const bench = setUp({
    readLook: ({ time, weather }) => `${time} ${weather}`,
  });
  bench.host.enter();
  bench.host.attach(emptyPlace());
  for (const mapId of ["forestDeep2", "forestDeep3"]) {
    bench.host.read(onMap(mapId), []);
    await bench.arrive();
  }
  assert.deepEqual(
    bench.opened.map(({ look }) => look),
    ["morning fog", "sunset lightSnow"],
  );
});

test("another map of the same kind takes a new stage with its own layout", async () => {
  const bench = await onForest();
  bench.host.read(onMap("forestDeep"), []);
  await bench.arrive();
  bench.host.read(onMap("forestDeep2"), []);
  assert.equal(bench.opened.length, 3);
  assert.deepEqual(shownLandscape(bench.opened[2]), [
    DUNES,
    LANDSCAPES.layouts[MAPS.forestDeep2.layout],
  ]);
});

test("„Restart” and a load of the same map keep the stage", async () => {
  const bench = await onForest();
  const again = restart(onMap("forest"));
  bench.host.read(again.state, again.events);
  bench.host.newGame();
  bench.host.read(onMap("forest"), []);
  assert.equal(bench.opened.length, 1);
  assert.deepEqual(bench.released, []);
});

test("pictures that come after the player has left for another map open nothing and are kept", async () => {
  const bench = setUp({ landscapes: LANDSCAPES });
  bench.host.enter();
  bench.host.attach(emptyPlace());
  bench.host.read(onMap("forest"), []);
  bench.host.read(onMap("forestDeep"), []);
  const [toForest, toDeep] = [
    bench.requests.slice(0, -2),
    bench.requests.slice(-2),
  ];
  for (const answer of toForest) answer();
  await settle();
  assert.deepEqual(bench.opened, []);
  assert.equal(bench.host.snapshot().condition, "waiting");
  for (const answer of toDeep) answer();
  await settle();
  assert.equal(bench.opened.length, 1);
  const asked = bench.hrefs.length;
  bench.host.read(onMap("forest"), []);
  assert.equal(bench.host.snapshot().condition, "drawn");
  assert.equal(bench.hrefs.length, asked);
});

test("a broken picture of one kind does not take the scene from a map of another", async (t) => {
  t.mock.method(console, "error", () => {});
  const bench = await onForest();
  const [broken] = own("dunes");
  bench.host.read(onMap("forestDeep"), []);
  await bench.arrive(broken);
  bench.waits[0]();
  await settle();
  await bench.arrive(broken);
  assert.equal(bench.host.snapshot().condition, "not-drawn");
  bench.host.read(onMap("forest"), []);
  assert.equal(bench.host.snapshot().condition, "drawn");
});

test("a set that fails after the player has left for another map takes nothing from that one", async () => {
  const bench = await onForest();
  const [broken] = own("dunes");
  bench.host.read(onMap("forestDeep"), []);
  bench.host.read(onMap("forest"), []);
  await bench.arrive(broken);
  bench.waits[0]();
  await settle();
  await bench.arrive(broken);
  assert.equal(bench.host.snapshot().condition, "drawn");
});

test("a map read off the screen asks for its pictures only at the next entry", async () => {
  const bench = await onForest();
  const asked = bench.hrefs.length;
  bench.host.leave();
  bench.host.read(onMap("forestDeep"), []);
  assert.equal(bench.hrefs.length, asked);
  bench.host.enter();
  assert.deepEqual(bench.hrefs.slice(asked), own("dunes"));
});

// --- time ------------------------------------------------------------------------------------------

test("while the scene goes on it is drawn frame by frame, each frame at its own time", async () => {
  const bench = await standing(doing(STICKS));
  bench.host.read(doing(EXPLORE), []);
  assert.equal(xOf(only(bench)), AT_STICKS);
  assert.equal(bench.asked(), 1);
  bench.frame(160);
  assert.equal(xOf(only(bench)), 100.25);
  bench.frame(480);
  assert.equal(xOf(only(bench)), AT_EDGE);
  assert.equal(bench.asked(), 1);
});

test("a walk and a short effect go by their time, though no frame was drawn in the meantime", async () => {
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  const bench = await standing(withSticks(0));
  bench.host.read({ ...withSticks(1) }, [GATHERED]);
  assert.notEqual(only(bench).elements.flight, null);
  bench.host.read(
    withRun(withSticks(1), { current: doing(EXPLORE).run.current }),
    [],
  );
  bench.drawn();
  bench.frame(5000);
  const shown = only(bench);
  assert.equal(shown.elements.flight, null);
  assert.equal(xOf(shown), AT_EDGE);
});

test("a stop holds a walk where it is, and the scene goes on with it from there", async () => {
  const bench = await walking();
  bench.host.read(paused(doing(EXPLORE)), []);
  assert.equal(xOf(only(bench)), HALF_WAY);
  assert.equal(bench.asked(), 0);
  bench.pass(60_000);
  bench.host.read(doing(EXPLORE), []);
  assert.equal(xOf(only(bench)), HALF_WAY);
  bench.frame(160);
  assert.equal(xOf(only(bench)), 216.75);
});

test("a walk whose target changes starts from the place reached at that instant", async () => {
  // decision: D-319 "A target that changes on the way turns the mage from the place it has reached"
  const bench = await walking();
  bench.pass(160);
  bench.host.read(doing(STICKS), []);
  assert.equal(xOf(only(bench)), 216.75);
  bench.frame(320);
  assert.equal(xOf(only(bench)), 129.375);
});

test("a walk cut by a death stops at the place reached and the character falls there", async () => {
  const bench = await walking();
  bench.pass(160);
  bench.host.read(dead(), [DIED]);
  const fallen = characterOf(only(bench));
  assert.deepEqual([fileOf(fallen), fallen.x], ["mage-death", 216.75]);
});

test("a character whose walk is over turns to the creature that attacks it", async () => {
  // decision: D-316 "What attacks the character stands on the right of the character, facing it, or on its left where its frame does not fit inside the scene on the right"
  // From the right edge it walked left to the clearing, so it faces left when the wolf comes on its right.
  const bench = await standing(doing(EXPLORE));
  bench.host.read(waiting(), []);
  bench.frame(700);
  assert.equal(characterOf(bench.drawn().at(-1)).faces, "left");
  const combat = { creatureId: "wolf", attackMinute: 181, resolveMinute: 186 };
  bench.host.read(
    withRun(sent(), {
      current: null,
      minute: 181,
      activeCombat: combat,
      lastCombat: { ...combat, result: null },
    }),
    [{ kind: "attacked", minute: 181, creature: "wolf" }],
  );
  const mage = characterOf(only(bench));
  assert.deepEqual([mage.x, mage.faces], [CLEARING, "right"]);
});

test("the effect of a death plays frame by frame while the scene stands, then no frame is asked for", async () => {
  // decision: D-555 "At each change of what is to be seen, in the player's pause too, it draws one frame all the same"
  const bench = await standing(doing(STICKS));
  bench.pass(90_000);
  bench.host.read(dead(), [DIED]);
  const first = only(bench);
  assert.deepEqual(image(characterOf(first)), FALL_BEGINS);
  const length = first.momentEnds - 95_000;
  assert.ok(length > 0);
  bench.frame(length - 1);
  assert.equal(only(bench).moves, true);
  assert.equal(bench.asked(), 1);
  bench.frame(1);
  assert.deepEqual(image(characterOf(only(bench))), LIES);
  assert.equal(bench.asked(), 0);
});

// --- when a frame is drawn -------------------------------------------------------------------------

test("in the player's pause each change of what is to be seen draws one frame and no more", async () => {
  // decision: D-555 "Where time stands and nothing in the scene changes, and where the scene is out of sight, the scene draws no further frames."
  // decision: D-555 "At each change of what is to be seen, in the player's pause too, it draws one frame all the same"
  const state = paused(doing(STICKS));
  const bench = await standing(state);
  const changes = {
    "a new reading": () =>
      bench.host.read(paused(withRun(state, { minute: 5 })), []),
    "a change of the size": () => bench.resize(336, 152),
    "a change of the density": () => bench.density.set(2),
    "less motion": () => bench.reducedMotion.set(true),
    "motion again": () => bench.reducedMotion.set(false),
    "the tab back in front": () => {
      bench.tab.set(false);
      bench.tab.set(true);
    },
    "the scene scrolled back": () => {
      bench.scroll(false);
      bench.scroll(true);
    },
    "the window gone": () => {
      bench.host.cover(true);
      bench.host.cover(false);
    },
    "the screen entered": () => {
      bench.host.leave();
      bench.host.enter();
    },
    "„Restart” in the pause": () => {
      const again = restart(state);
      bench.host.read(paused(again.state), again.events);
    },
  };
  for (const [name, change] of Object.entries(changes)) {
    change();
    assert.equal(bench.drawn().length, 1, name);
    assert.equal(bench.asked(), 0, name);
  }
});

test("what changes nothing to be seen draws nothing in the pause", async () => {
  // decision: D-555 "Where time stands and nothing in the scene changes, and where the scene is out of sight, the scene draws no further frames."
  const state = paused(doing(STICKS));
  const bench = await standing(state);
  // The clock reads the game five times a second and gives the same state with a new, empty list.
  bench.host.read(state, []);
  // The browser tells the size and the place once more where the watching of the place starts.
  bench.resize(672, 304);
  bench.scroll(true);
  assert.deepEqual(bench.drawn(), []);
  assert.equal(bench.asked(), 0);
});

test("a change of the size is drawn at once at the new size", async () => {
  const bench = await standing(paused(doing(STICKS)));
  bench.resize(336, 152);
  assert.deepEqual(
    bench.draws.map(({ size }) => size),
    [{ width: 336, height: 152, density: 1 }],
  );
});

test("a place with no size yet is drawn as soon as it has one", async () => {
  const bench = await standing(doing(STICKS));
  bench.resize(0, 0);
  bench.host.read(doing(EXPLORE), []);
  assert.deepEqual(bench.drawn(), []);
  assert.equal(bench.asked(), 0);
  bench.resize(336, 152);
  assert.equal(bench.drawn().length, 1);
  assert.equal(bench.asked(), 1);
});

test("a drawing regained in the pause draws the present moment once, and nothing before it", async () => {
  const bench = await standing(paused(doing(STICKS)));
  bench.opened[0].onLost();
  bench.host.read(paused(doing(STICKS, { minute: 5 })), []);
  assert.deepEqual(bench.drawn(), []);
  bench.opened[0].onRegained();
  assert.equal(xOf(only(bench)), AT_STICKS);
  assert.equal(bench.asked(), 0);
});

// --- out of sight and hidden -----------------------------------------------------------------------

const OUT_OF_SIGHT = {
  "in a background tab": (bench, out) => bench.tab.set(!out),
  "scrolled away": (bench, out) => bench.scroll(!out),
};
const HIDDEN = {
  "left for another screen": ({ host }, out) =>
    out ? host.leave() : host.enter(),
  "covered by the end-of-run window": ({ host }, out) => host.cover(out),
};

for (const [name, put] of Object.entries(OUT_OF_SIGHT))
  test(`a scene ${name} draws nothing while its time goes on`, async () => {
    // decision: D-555 "Where time stands and nothing in the scene changes, and where the scene is out of sight, the scene draws no further frames."
    const bench = await walking();
    put(bench, true);
    assert.equal(bench.asked(), 0);
    bench.pass(160);
    bench.host.read({ ...doing(EXPLORE) }, []);
    bench.resize(336, 152);
    assert.deepEqual(bench.drawn(), []);
    put(bench, false);
    assert.equal(xOf(only(bench)), 216.75);
    assert.equal(bench.asked(), 1);
  });

for (const [name, put] of Object.entries(HIDDEN)) {
  test(`a scene ${name} ends its walk, which is not walked again on the return`, async () => {
    // decision: D-555 "Where time stands and nothing in the scene changes, and where the scene is out of sight, the scene draws no further frames."
    const bench = await walking();
    put(bench, true);
    assert.equal(bench.asked(), 0);
    assert.deepEqual(bench.drawn(), []);
    put(bench, false);
    assert.equal(xOf(only(bench)), AT_EDGE);
  });

  test(`a scene ${name} ends its short effects and the return of its warmth`, async () => {
    // decision: D-367 "Any other reading starts none, so that an effect overdue when its turn comes, one at a stop or in a reading that carries several ends, is dropped; an effect already running finishes, standing still while the scene does, unless the map run is left, the scene is hidden"
    // decision: D-620 "A loss of the streak takes the warmth back over 2 s"
    const bench = await standing(withRun(withSticks(0), { streak: 480 }));
    bench.host.read(withRun(withSticks(1), { streak: 0 }), [GATHERED]);
    const running = only(bench);
    assert.notEqual(running.elements.flight, null);
    assert.equal(running.strengths.warmth, 1);
    put(bench, true);
    put(bench, false);
    const shown = only(bench);
    assert.equal(shown.elements.flight, null);
    assert.equal(shown.strengths.warmth, 0);
  });

  test(`a moment of a scene ${name} stands on its last image on the return`, async () => {
    // decision: D-317 "The three moments in which time stands still"
    const bench = await standing(doing(STICKS));
    bench.host.read(dead(), [DIED]);
    assert.deepEqual(image(characterOf(only(bench))), FALL_BEGINS);
    put(bench, true);
    put(bench, false);
    const shown = only(bench);
    assert.deepEqual(image(characterOf(shown)), LIES);
    assert.equal(shown.momentEnds, null);
    assert.equal(bench.asked(), 0);
  });

  test(`what comes to a scene ${name} is over on the return`, async () => {
    // decision: D-317 "An effect of an ordinary event is a short sign of one event"
    const bench = await standing(withSticks(0));
    put(bench, true);
    bench.host.read(
      withRun(withSticks(1), { current: doing(EXPLORE).run.current }),
      [GATHERED],
    );
    put(bench, false);
    const shown = only(bench);
    assert.equal(shown.elements.flight, null);
    assert.equal(xOf(shown), AT_EDGE);
  });
}

test("a place told to be outside while its screen was hidden is drawn at once at the entry", async () => {
  const bench = await standing(doing(STICKS));
  bench.host.leave();
  bench.scroll(false);
  bench.host.enter();
  assert.equal(bench.drawn().length, 1);
  assert.equal(bench.asked(), 1);
  bench.scroll(false);
  assert.equal(bench.asked(), 0);
});

// --- the props that come and go --------------------------------------------------------------------

const holding = (stock) => onTile(doing(EXPLORE), stock);
/** The opacity of the sticks in the scene, 1 for a full picture; null where they do not show. */
const sticksIn = (shown) => {
  const sticks = shown.things.find((thing) => fileOf(thing) === "sticks.png");
  return sticks === undefined ? null : (sticks.opacity ?? 1);
};

/** A scene in sight whose sticks came 150 ms ago, so that they are half way. */
async function sticksComing() {
  const bench = await standing(holding({}));
  bench.host.read(holding({ stick: 1 }), []);
  bench.frame(150);
  // Precondition: the change is half way.
  assert.equal(sticksIn(bench.drawn().at(-1)), 0.5);
  return bench;
}

test("the player's pause holds a prop on its way however long it lasts, and it goes on from there", async () => {
  // decision: D-1012 "A prop appears from transparent to full and vanishes the other way over 300 ms at every pace"
  const bench = await sticksComing();
  bench.host.read(paused(holding({ stick: 1 })), []);
  assert.equal(bench.asked(), 0);
  bench.pass(60_000);
  bench.resize(336, 152);
  assert.equal(sticksIn(bench.drawn().at(-1)), 0.5);
  bench.host.read(holding({ stick: 1 }), []);
  bench.frame(75);
  assert.equal(sticksIn(bench.drawn().at(-1)), 0.75);
});

for (const [name, put] of Object.entries({ ...OUT_OF_SIGHT, ...HIDDEN }))
  test(`the props of a scene ${name} stand at once as the game state says on the return`, async () => {
    // decision: D-1012 "At the start of a map run, after „Restart”, after a load"
    const half = await sticksComing();
    put(half, true);
    put(half, false);
    assert.equal(sticksIn(only(half)), 1);

    const gone = await sticksComing();
    put(gone, true);
    gone.host.read(holding({}), []);
    put(gone, false);
    assert.equal(sticksIn(only(gone)), null);
  });

test("the first reading after a return to the tab, which brings the time it was hidden, changes the props at once, and the next one evenly", async () => {
  // decision: D-1012 "At the start of a map run, after „Restart”, after a load"
  const bench = await standing(holding({}));
  bench.tab.set(false);
  bench.pass(60_000);
  bench.tab.set(true);
  bench.host.read(holding({ stick: 1 }), []);
  assert.equal(sticksIn(bench.drawn().at(-1)), 1);
  bench.pass(200);
  bench.host.read(holding({}), []);
  bench.frame(150);
  assert.equal(sticksIn(bench.drawn().at(-1)), 0.5);
});

test("the props that change while the pictures of the map are on their way stand at once when it is drawn", async () => {
  // decision: D-1012 "At the start of a map run, after „Restart”, after a load"
  const bench = setUp();
  bench.host.enter();
  bench.host.attach(emptyPlace());
  bench.host.read(holding({}), []);
  bench.host.read(holding({ stick: 1 }), []);
  await bench.arrive();
  assert.equal(sticksIn(only(bench)), 1);
});

// --- reduced motion --------------------------------------------------------------------------------

test("a change to reduced motion ends a walk and a moment, and a change back plays nothing again", async () => {
  // decision: D-317 "The scene follows the system's setting for reduced motion"
  const walk = await walking();
  walk.reducedMotion.set(true);
  assert.equal(xOf(only(walk)), AT_EDGE);
  assert.equal(walk.asked(), 0);
  walk.reducedMotion.set(false);
  assert.equal(xOf(only(walk)), AT_EDGE);

  const fall = await standing(doing(STICKS));
  fall.host.read(dead(), [DIED]);
  fall.drawn();
  for (const reduced of [true, false]) {
    fall.reducedMotion.set(reduced);
    assert.deepEqual(image(characterOf(only(fall))), LIES);
    assert.equal(fall.asked(), 0);
  }
});

test("a walk that came under reduced motion is not walked after a change back", async () => {
  // decision: D-319 "At the start of a map run, after „Restart”, after a load and under the system's setting for reduced motion the mage stands at its place at once"
  const bench = await standing(doing(STICKS));
  bench.reducedMotion.set(true);
  bench.host.read(doing(EXPLORE), []);
  assert.equal(xOf(bench.drawn().at(-1)), AT_EDGE);
  bench.pass(100);
  bench.reducedMotion.set(false);
  assert.equal(xOf(only(bench)), AT_EDGE);
});

test("a short effect that stands under reduced motion is drawn away when its time is over", async () => {
  // decision: D-317 "The scene follows the system's setting for reduced motion"
  const bench = await standing(withSticks(0));
  bench.reducedMotion.set(true);
  bench.host.read(withSticks(1), [GATHERED]);
  assert.notEqual(bench.drawn().at(-1).elements.flight, null);
  bench.frame(300);
  assert.equal(only(bench).elements.flight, null);
  assert.equal(bench.asked(), 0);
});

// --- the memory of the scene -----------------------------------------------------------------------

test("a map run started puts the character at its place at once, facing as at a first draw", async () => {
  // decision: D-319 "At the start of a map run, after „Restart”, after a load"
  const bench = await standing(waiting());
  bench.host.read(doing(STICKS), []);
  bench.frame(100);
  assert.equal(characterOf(bench.drawn().at(-1)).faces, "left");
  const { events } = restart(doing(EXPLORE));
  bench.host.read(doing(EXPLORE), events);
  const mage = characterOf(only(bench));
  assert.deepEqual([mage.x, mage.faces], [AT_EDGE, "right"]);
});

test("a moment that begins with the map run started plays", async () => {
  const bench = await standing(doing(EXPLORE));
  const { events } = restart(doing(STICKS));
  bench.host.read(dead(), [...events, DIED]);
  assert.deepEqual(image(characterOf(only(bench))), FALL_BEGINS);
  assert.equal(bench.asked(), 1);
});

test("a new game view begins with a first draw, which plays nothing of what its events carry", async () => {
  // decision: D-317 "The three moments in which time stands still"
  const bench = await standing(doing(EXPLORE));
  bench.host.newGame();
  assert.equal(bench.host.elements(), null);
  assert.equal(bench.asked(), 0);
  bench.host.read(dead(), [DIED]);
  assert.deepEqual(image(characterOf(only(bench))), LIES);
});

// --- what the page draws over the canvas -----------------------------------------------------------

test("the elements of the page are told in each frame, after the canvas and of the same instant", async () => {
  const bench = await standing(withSticks(0));
  const told = [];
  const end = bench.host.subscribeElements(() =>
    told.push([bench.draws.length, bench.host.elements()]),
  );
  bench.host.read(withSticks(1), [GATHERED]);
  bench.frame(150);
  assert.deepEqual(
    told,
    bench.draws.map(({ shown }, index) => [index + 1, shown.elements]),
  );
  assert.equal(told.length, 2);
  // The icon rises to 6 above its landing at 118 at the half of its 300 ms.
  assert.ok(Math.abs(told[1][1].flight.y - 112) < 0.05);
  assert.equal(bench.host.elements(), bench.host.elements());
  end();
  bench.frame(16);
  assert.equal(told.length, 2);
});

test("a discovery's plaques stand in the elements of the page while the scene stands", async () => {
  const bench = await standing(doing(EXPLORE));
  const found = completeRevelation({ actions: ["explore"] });
  bench.host.read({ ...paused(doing(EXPLORE)), discovery: found }, [
    { kind: "discovered", minute: 4, ...found },
  ]);
  assert.equal(bench.host.elements().plaques[0].opacity, 0);
  bench.frame(600);
  assert.equal(bench.host.elements().plaques[0].opacity, 1);
  assert.equal(bench.asked(), 0);
});

// --- what the browser tells ------------------------------------------------------------------------

/** A window with only what is given, over the two events the host listens to. */
function windowWith(parts = {}) {
  const page = new EventTarget();
  page.visibilityState = "visible";
  return { document: page, devicePixelRatio: 1, ...parts };
}

test("a browser that has neither media queries nor observers tells of full motion and never of a place", () => {
  const page = pageSurroundings(windowWith());
  assert.equal(page.reducedMotion.value(), false);
  page.reducedMotion.watch(() => assert.fail("told"))();
  page.density.watch(() => assert.fail("told"))();
  page.watchPlace(emptyPlace(), {
    resized: () => assert.fail("told"),
    inWindow: () => assert.fail("told"),
  })();
});

test("each change of the density is told, also the second, and none after the end", () => {
  const queries = [];
  const view = windowWith({
    matchMedia(text) {
      const query = new EventTarget();
      queries.push({ text, query });
      return query;
    },
  });
  const { density } = pageSurroundings(view);
  const told = [];
  const end = density.watch(() => told.push(density.value()));
  const change = (to) => {
    view.devicePixelRatio = to;
    const { text, query } = queries.at(-1);
    query.dispatchEvent(new Event("change"));
    return text;
  };
  assert.equal(change(1.5), "(resolution: 1dppx)");
  assert.equal(change(2), "(resolution: 1.5dppx)");
  end();
  change(3);
  assert.deepEqual(told, [1.5, 2]);
});

test("the tab is in front until the page is hidden, and each change is told", () => {
  const view = windowWith();
  const { tabInFront } = pageSurroundings(view);
  const told = [];
  const end = tabInFront.watch(() => told.push(tabInFront.value()));
  for (const state of ["hidden", "visible"]) {
    view.document.visibilityState = state;
    view.document.dispatchEvent(new Event("visibilitychange"));
  }
  end();
  view.document.dispatchEvent(new Event("visibilitychange"));
  assert.deepEqual(told, [false, true]);
});

test("the place is told as in the window or outside it by the last word of the browser", () => {
  const observers = [];
  class Observer {
    constructor(tell) {
      this.tell = tell;
      this.seen = [];
      observers.push(this);
    }
    observe(place) {
      this.seen.push(place);
    }
    disconnect() {
      this.seen = [];
    }
  }
  const page = pageSurroundings(
    windowWith({ IntersectionObserver: Observer, ResizeObserver: Observer }),
  );
  const told = [];
  const place = emptyPlace();
  const end = page.watchPlace(place, {
    resized: () => told.push("size"),
    inWindow: (inside) => told.push(inside),
  });
  const [sizes, places] = observers;
  assert.deepEqual([sizes.seen, places.seen], [[place], [place]]);
  sizes.tell([]);
  places.tell([{ isIntersecting: true }, { isIntersecting: false }]);
  assert.deepEqual(told, ["size", false]);
  end();
  assert.deepEqual([sizes.seen, places.seen], [[], []]);
});

// Catches a scene that waits for the observer's word after the window over it has gone, so the frame
// drawn before the window stays in sight, and one watched anew at every repeat of the word.
test("a scene uncovered after the window is drawn at once, though told to be outside while covered", async () => {
  const bench = await standing(paused(doing(STICKS)));
  bench.host.cover(true);
  bench.scroll(false);
  bench.host.read(paused(doing(EXPLORE)), []);
  assert.deepEqual(bench.drawn(), []);
  bench.host.cover(false);
  assert.equal(bench.drawn().length, 1);
  bench.scroll(false);
  bench.host.cover(false);
  assert.deepEqual(bench.drawn(), []);
});
