// What the scene's host does where the scene cannot be drawn, and what it tells the screen about the
// end of the effect of a moment. The drawing side records what it is given and fails where a case tells
// it to; the clock, the frames, the timers, the pictures and the page are driven by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createSceneHost } from "../../dist/browser/view/scene-host.js";
import {
  characterOf,
  doing,
  image,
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

const PLACE = "view/scene-host.createSceneHost";
const lineOf = (code, kind = "none") =>
  `scene-not-drawn kind=${kind} code=${code} place=${PLACE}`;

const paused = (state) => ({ ...state, paused: true });
const dead = () =>
  withRun(doing(STICKS), { death: { minute: 4, cause: "hunger" } });
const DIED = { kind: "characterDied", minute: 4, cause: "hunger" };
const completed = () =>
  withRun(doing(EXPLORE), { current: null, completion: { minute: 9 } });
const COMPLETED = { kind: "mapRunCompleted", minute: 9 };
/** A state whose description cannot be computed, as a fault of the scene's own code would be. */
const broken = (patch = {}) =>
  withRun(doing(STICKS), { character: null, ...patch });

const settle = () => new Promise((resolve) => setImmediate(resolve));

/**
 * The host with its page. `faults` says what goes wrong from now on: no context, a picture that does
 * not come, or a call of the stage that throws or reports.
 */
function setUp(t) {
  let now = 5000;
  let frames = 0;
  let watcher = null;
  const faults = {};
  const asked = new Map();
  const timers = [];
  const requests = [];
  const canvases = [];
  const stages = [];
  const contexts = [];
  const draws = [];
  const steps = [];
  const lines = [];
  t.mock.method(console, "error", (line) => lines.push(line));
  const reducedMotion = watched(false);
  const tab = watched(true);
  const host = createSceneHost({
    createCanvas() {
      steps.push("canvas");
      const canvas = fakeCanvas((kind, attributes) => {
        contexts.push({ kind, attributes });
        return faults.noContext ? null : { kind };
      });
      canvases.push(canvas);
      return canvas;
    },
    openStage(parts) {
      if (faults.open) throw faults.open;
      if (faults.noStage) return null;
      // As the real stage answers a context lost before it was opened.
      if (faults.lostAtOpen) {
        parts.onLost();
        return null;
      }
      let drawing = false;
      const stage = {
        parts,
        released: 0,
        releasedWhileDrawing: false,
        draw(shown) {
          if (faults.draw) throw faults.draw;
          drawing = true;
          if (faults.report) parts.onFailed(faults.report);
          drawing = false;
          draws.push(shown);
        },
        release() {
          steps.push("release");
          stage.releasedWhileDrawing ||= drawing;
          stage.released += 1;
          if (faults.release) throw faults.release;
        },
      };
      stages.push(stage);
      return stage;
    },
    loadPicture: (href) =>
      new Promise((resolve, reject) =>
        requests.push(() =>
          faults.pictures ? reject(new Error("offline")) : resolve(href),
        ),
      ),
    later: (run, ms) => timers.push({ run, at: now + ms }),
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
      watchPlace(_place, told) {
        watcher = told;
        return () => {};
      },
    }),
  });
  const place = emptyPlace();
  let ended = 0;
  host.subscribeEffectEnd(() => (ended += 1));
  const bench = {
    host,
    faults,
    place,
    canvases,
    stages,
    contexts,
    steps,
    lines,
    reducedMotion,
    tab,
    stage: () => stages.at(-1),
    ended: () => ended,
    condition: () => host.snapshot().condition,
    frameAsked: () => asked.size,
    /** Lets `ms` pass, runs the timers that are then due and the frames asked for. */
    async pass(ms) {
      now += ms;
      for (const timer of timers.filter((one) => one.at <= now)) {
        timers.splice(timers.indexOf(timer), 1);
        timer.run();
      }
      const due = [...asked.values()];
      asked.clear();
      for (const run of due) run();
      await settle();
    },
    /** Runs the timer set last, though its time has not come. */
    early() {
      timers.pop().run();
    },
    async arrive() {
      for (const answer of requests.splice(0)) answer();
      await settle();
    },
    /** Both tries for the pictures, with the wait of 3 seconds between them. */
    async failPictures() {
      faults.pictures = true;
      await bench.arrive();
      await bench.pass(3000);
      await bench.arrive();
      faults.pictures = false;
    },
    enter() {
      host.enter();
      host.attach(place);
    },
    again() {
      host.leave();
      host.enter();
    },
    resize: () => watcher.resized(),
    drawn: () => draws.splice(0),
  };
  return bench;
}

/** A scene in sight, drawn, that has read `state`; what was drawn on the way is forgotten. */
async function standing(t, state) {
  const bench = setUp(t);
  bench.enter();
  // The reading names the map, whose pictures the host then asks for.
  bench.host.read(state, []);
  await bench.arrive();
  // Precondition: the scene is drawn.
  assert.ok(bench.drawn().length > 0);
  assert.equal(bench.condition(), "drawn");
  return bench;
}

// --- a browser that cannot draw --------------------------------------------------------------------

test("a browser without WebGL 2 gets the sentence at the first entry, before the pictures", async (t) => {
  const bench = setUp(t);
  bench.faults.noContext = true;
  bench.enter();
  assert.equal(bench.condition(), "not-drawn");
  assert.deepEqual(bench.lines, [lineOf("webgl-unavailable")]);
  await bench.arrive();
  bench.host.read(doing(STICKS), []);
  assert.equal(bench.condition(), "not-drawn");
  assert.deepEqual(bench.place.children, []);
  assert.equal(bench.stages.length, 0);
  assert.equal(bench.lines.length, 1);
});

test("the context is asked for again at each entry, and a failed try again writes no second line", async (t) => {
  const bench = setUp(t);
  bench.faults.noContext = true;
  bench.enter();
  bench.host.read(doing(STICKS), []);
  await bench.arrive();
  bench.again();
  assert.equal(bench.condition(), "not-drawn");
  assert.equal(bench.lines.length, 1);
  bench.faults.noContext = false;
  bench.again();
  assert.equal(bench.condition(), "drawn");
  assert.deepEqual(bench.place.children, bench.canvases);
});

test("a context that draws without a graphics card is taken", async (t) => {
  const bench = await standing(t, doing(STICKS));
  assert.equal(bench.contexts[0].kind, "webgl2");
  assert.notEqual(
    bench.contexts[0].attributes.failIfMajorPerformanceCaveat,
    true,
  );
});

test("pictures that failed twice are not drawn until the next entry, which tries them again", async (t) => {
  // decision: D-552 "Where that fails too, the player sees the still picture with the sentence, as D-551 gives, and the game tries to load the pictures again at the next entry to the screen of a map run."
  const bench = setUp(t);
  bench.enter();
  bench.host.read(doing(STICKS), []);
  await bench.failPictures();
  assert.equal(bench.condition(), "not-drawn");
  assert.deepEqual(bench.lines, [lineOf("pictures-missing")]);
  bench.again();
  assert.equal(bench.condition(), "waiting");
  await bench.arrive();
  assert.equal(bench.condition(), "drawn");
  assert.equal(bench.lines.length, 1);
});

test("with no context and no pictures the scene returns only when both are there", async (t) => {
  const bench = setUp(t);
  bench.faults.noContext = true;
  bench.enter();
  bench.host.read(doing(STICKS), []);
  await bench.failPictures();
  assert.deepEqual(bench.lines, [lineOf("webgl-unavailable")]);
  bench.faults.noContext = false;
  bench.again();
  assert.equal(bench.condition(), "waiting");
  await bench.arrive();
  assert.equal(bench.condition(), "drawn");
});

test("a canvas on which the stage cannot draw is not drawn, as one without a context", async (t) => {
  const bench = setUp(t);
  bench.faults.noStage = true;
  bench.enter();
  bench.host.read(doing(STICKS), []);
  await bench.arrive();
  assert.equal(bench.condition(), "not-drawn");
  assert.deepEqual(bench.lines, [lineOf("webgl-unavailable")]);
  assert.deepEqual(bench.place.children, []);
});

// --- a lost context --------------------------------------------------------------------------------

test("a lost context is not drawn at once, and a regained one draws the current moment", async (t) => {
  // decision: D-551 "Once the browser can draw the scene again, the scene comes back by itself at the current moment of the map run."
  const bench = await standing(t, doing(STICKS));
  bench.stage().parts.onLost();
  assert.equal(bench.condition(), "not-drawn");
  assert.deepEqual(bench.place.children, []);
  assert.deepEqual(bench.lines, [lineOf("context-lost")]);
  bench.host.read(doing(EXPLORE), []);
  await bench.pass(1000);
  assert.deepEqual(bench.drawn(), []);
  assert.equal(bench.frameAsked(), 0);
  bench.stage().parts.onRegained();
  assert.equal(bench.condition(), "drawn");
  assert.deepEqual(bench.place.children, bench.canvases);
  assert.equal(bench.drawn().length, 1);
  assert.equal(bench.lines.length, 1);
});

test("a context still lost at the next entry gives way to a new canvas, the old one released first", async (t) => {
  const bench = await standing(t, doing(STICKS));
  bench.stage().parts.onLost();
  bench.steps.length = 0;
  bench.again();
  assert.deepEqual(bench.steps, ["release", "canvas"]);
  assert.equal(bench.condition(), "drawn");
  assert.deepEqual(bench.place.children, [bench.canvases[1]]);
  assert.equal(bench.stages.length, 2);
});

/** What the browser dispatches on a canvas; the loss is one it lets the page prevent. */
function tell(canvas, type) {
  const event = new Event(type, { cancelable: true });
  canvas.dispatchEvent(event);
  return event;
}

test("a context lost while the pictures load, with no stage to hear it, comes back by itself", async (t) => {
  // decision: D-551 "Once the browser can draw the scene again, the scene comes back by itself at the current moment of the map run."
  const bench = setUp(t);
  bench.enter();
  bench.host.read(doing(STICKS), []);
  // Without this the browser never restores a context.
  assert.equal(
    tell(bench.canvases[0], "webglcontextlost").defaultPrevented,
    true,
  );
  assert.equal(bench.condition(), "not-drawn");
  await bench.arrive();
  assert.equal(bench.stages.length, 0);
  tell(bench.canvases[0], "webglcontextrestored");
  assert.equal(bench.condition(), "drawn");
  assert.equal(bench.drawn().length, 1);
  assert.deepEqual(bench.lines, [lineOf("context-lost")]);
});

test("a context found lost as the stage is opened comes back by itself", async (t) => {
  const bench = setUp(t);
  bench.faults.lostAtOpen = true;
  bench.enter();
  bench.host.read(doing(STICKS), []);
  await bench.arrive();
  assert.equal(bench.condition(), "not-drawn");
  delete bench.faults.lostAtOpen;
  tell(bench.canvases[0], "webglcontextrestored");
  assert.equal(bench.condition(), "drawn");
  assert.deepEqual(bench.lines, [lineOf("context-lost")]);
});

for (const [name, after] of [
  ["restored", ["webglcontextlost", "webglcontextrestored"]],
  ["still lost", ["webglcontextlost"]],
])
  test(`a context lost after a fault of the scene and ${name} does not keep the next entry from drawing`, async (t) => {
    const bench = await standing(t, doing(STICKS));
    bench.stage().parts.onFailed(new TypeError());
    for (const type of after) tell(bench.canvases[0], type);
    // The fault of the scene holds until the next entry, whatever the context does.
    assert.equal(bench.condition(), "not-drawn");
    bench.again();
    assert.equal(bench.condition(), "drawn");
    assert.equal(bench.canvases.length, name === "still lost" ? 2 : 1);
  });

// --- a fault of the scene's own code ---------------------------------------------------------------

const FAULTS = {
  "opening the stage throws": async (bench, error) => {
    bench.faults.open = error;
    bench.enter();
    bench.host.read(doing(STICKS), []);
    await bench.arrive();
  },
  "drawing throws": async (bench, error) => {
    bench.enter();
    bench.host.read(doing(STICKS), []);
    bench.faults.draw = error;
    await bench.arrive();
  },
  "the stage reports a failure while it draws": async (bench, error) => {
    bench.enter();
    bench.host.read(doing(STICKS), []);
    bench.faults.report = error;
    await bench.arrive();
  },
  "the stage reports a failure between its calls": async (bench, error) => {
    bench.enter();
    bench.host.read(doing(STICKS), []);
    await bench.arrive();
    bench.stage().parts.onFailed(error);
  },
};

for (const [name, fault] of Object.entries(FAULTS))
  test(`where ${name}, the scene is not drawn and is tried again only at the next entry`, async (t) => {
    // decision: D-551 "An error in the scene's own code ends the same way and leaves the rest of the screen working, and the scene is tried again only at the next entry to the screen of a map run."
    const bench = setUp(t);
    await fault(bench, new TypeError("the save says Ala"));
    assert.equal(bench.condition(), "not-drawn");
    assert.deepEqual(bench.place.children, []);
    assert.equal(bench.frameAsked(), 0);
    // The line carries the name of the error, no message and no stack.
    assert.deepEqual(bench.lines, [lineOf("scene-error", "TypeError")]);
    for (const stage of bench.stages) {
      assert.equal(stage.released, 1);
      assert.equal(stage.releasedWhileDrawing, false);
    }
    const opened = bench.stages.length;
    bench.drawn();
    bench.host.read(doing(EXPLORE), []);
    bench.resize();
    bench.host.cover(true);
    bench.host.cover(false);
    await bench.pass(5000);
    assert.deepEqual(bench.drawn(), []);
    assert.equal(bench.stages.length, opened);

    for (const key of Object.keys(bench.faults)) delete bench.faults[key];
    bench.again();
    assert.equal(bench.condition(), "drawn");
    assert.equal(bench.drawn().length, 1);
    assert.equal(bench.lines.length, 1);
  });

test("a description that cannot be computed is a fault of the scene, tried again at the next entry", async (t) => {
  const bench = await standing(t, doing(STICKS));
  bench.host.read(broken(), []);
  assert.equal(bench.condition(), "not-drawn");
  assert.equal(bench.stage().released, 1);
  assert.deepEqual(bench.lines, [lineOf("scene-error", "TypeError")]);
  bench.host.read(doing(EXPLORE), []);
  assert.equal(bench.condition(), "not-drawn");
  bench.again();
  assert.equal(bench.condition(), "drawn");
  assert.equal(bench.drawn().length, 1);
});

test("a fault that stays is tried once at each entry and writes no second line", async (t) => {
  const bench = await standing(t, doing(STICKS));
  bench.faults.draw = new RangeError();
  bench.host.read(doing(EXPLORE), []);
  bench.again();
  assert.equal(bench.condition(), "not-drawn");
  assert.equal(bench.stages.length, 2);
  assert.equal(bench.lines.length, 1);
});

test("a second cause during the same condition writes nothing, and the next entry clears both", async (t) => {
  const bench = await standing(t, doing(STICKS));
  const { parts } = bench.stage();
  parts.onLost();
  parts.onFailed(new TypeError());
  assert.deepEqual(bench.lines, [lineOf("context-lost")]);
  bench.again();
  assert.equal(bench.condition(), "drawn");
  assert.equal(bench.canvases.length, 2);
});

test("a stage that cannot be released either breaks nothing", async (t) => {
  const bench = await standing(t, doing(STICKS));
  bench.faults.release = new Error();
  bench.stage().parts.onFailed(new TypeError());
  assert.equal(bench.condition(), "not-drawn");
  assert.deepEqual(bench.lines, [lineOf("scene-error", "TypeError")]);
});

test("another game view taken over while the scene has failed shows nothing of the old one", async (t) => {
  const bench = await standing(t, doing(STICKS));
  bench.stage().parts.onFailed(new Error());
  bench.host.newGame();
  bench.drawn();
  bench.again();
  assert.deepEqual(bench.drawn(), []);
  bench.host.read(doing(EXPLORE), []);
  assert.equal(bench.drawn().length, 1);
});

// --- the end of the effect of a moment -------------------------------------------------------------

/** How long the effect of a moment begun at the start of the clock runs. */
const lengthOf = (shown) => shown.momentEnds - 5000;

for (const [name, state, event] of [
  ["a death", dead, DIED],
  ["a completion", completed, COMPLETED],
])
  test(`the screen is told once, by a timer, that the effect of ${name} has ended`, async (t) => {
    const bench = await standing(t, doing(STICKS));
    bench.host.read(state(), [event]);
    const length = lengthOf(bench.drawn().at(-1));
    assert.ok(length > 1);
    await bench.pass(length - 1);
    assert.equal(bench.ended(), 0);
    await bench.pass(1);
    assert.equal(bench.ended(), 1);
    assert.equal(bench.drawn().at(-1).momentEnds, null);
    bench.host.read(state(), []);
    bench.again();
    await bench.pass(10_000);
    assert.equal(bench.ended(), 1);
  });

test("a timer that comes before the end of the effect waits for the rest of it", async (t) => {
  const bench = await standing(t, doing(STICKS));
  bench.host.read(dead(), [DIED]);
  const length = lengthOf(bench.drawn().at(-1));
  bench.early();
  assert.equal(bench.ended(), 0);
  await bench.pass(length);
  assert.equal(bench.ended(), 1);
});

test("a tab in the background draws nothing and the timer still tells the end", async (t) => {
  const bench = await standing(t, doing(STICKS));
  bench.host.read(dead(), [DIED]);
  const length = lengthOf(bench.drawn().at(-1));
  bench.tab.set(false);
  await bench.pass(length);
  assert.deepEqual(bench.drawn(), []);
  assert.equal(bench.ended(), 1);
});

const CUT = {
  "the screen is left": (bench) => bench.host.leave(),
  "the end-of-run window covers the scene": (bench) => bench.host.cover(true),
  "the context is lost": (bench) => bench.stage().parts.onLost(),
  "the stage fails": (bench) => bench.stage().parts.onFailed(new Error()),
  "motion is reduced": (bench) => bench.reducedMotion.set(true),
};

for (const [name, cut] of Object.entries(CUT))
  test(`where ${name} during an effect, the screen is told at once and the effect never plays again`, async (t) => {
    const bench = await standing(t, doing(STICKS));
    bench.host.read(dead(), [DIED]);
    assert.equal(bench.ended(), 0);
    bench.drawn();
    cut(bench);
    assert.equal(bench.ended(), 1);
    await bench.pass(10_000);
    bench.reducedMotion.set(false);
    bench.host.cover(false);
    bench.stage().parts.onRegained();
    bench.again();
    assert.equal(bench.ended(), 1);
    const shown = bench.drawn().at(-1);
    // Lying, on the last of the mage's six frames of dying.
    assert.deepEqual(image(characterOf(shown)), ["mage-death.png", 5]);
    assert.equal(shown.momentEnds, null);
  });

const UNSEEN = {
  "the pictures are still on their way": async (bench) => {
    bench.enter();
  },
  "the context is lost": async (bench) => {
    bench.enter();
    bench.host.read(doing(STICKS), []);
    await bench.arrive();
    bench.stage().parts.onLost();
  },
  "motion is reduced": async (bench) => {
    bench.enter();
    bench.host.read(doing(STICKS), []);
    await bench.arrive();
    bench.reducedMotion.set(true);
  },
  "the scene has failed": async (bench) => {
    bench.enter();
    bench.host.read(doing(STICKS), []);
    await bench.arrive();
    bench.stage().parts.onFailed(new Error());
  },
};

for (const [name, make] of Object.entries(UNSEEN))
  test(`where ${name} as a death begins, the screen is told at once`, async (t) => {
    // decision: D-311 "It opens of itself at the end of the map run once the scene's effect of the death or the completion has played"
    const bench = setUp(t);
    await make(bench);
    bench.host.read(doing(STICKS), []);
    assert.equal(bench.ended(), 0);
    const events = [DIED];
    bench.host.read(dead(), events);
    assert.equal(bench.ended(), 1);
    bench.host.read(dead(), events);
    assert.equal(bench.ended(), 1);
  });

test("a death whose description cannot be computed is told at once, and once", async (t) => {
  const bench = await standing(t, doing(STICKS));
  bench.host.read(broken({ death: { minute: 4, cause: "hunger" } }), [DIED]);
  assert.equal(bench.condition(), "not-drawn");
  assert.equal(bench.ended(), 1);
});

test("a death drawn as it stands, with no events of it, tells nothing", async (t) => {
  const bench = await standing(t, paused(dead()));
  bench.again();
  bench.stage().parts.onLost();
  await bench.pass(10_000);
  assert.equal(bench.ended(), 0);
});
