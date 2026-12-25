// The frames of the drawings page's motions (D-600): every expected frame below is worked out by hand
// from the tempos of the spec, 160 ms a frame for a character's motions, a creature's idle and bite,
// the flames and the dust, all frames of a creature's run and death within 300 ms, a rest of one second
// on the last frame after a death, and no motion of the page's own that is not in the list.
import assert from "node:assert/strict";
import { test } from "node:test";
import { DRAWINGS_MODULES } from "./drawings-modules.mjs";

const { motionFrames } = await import(
  new URL("drawings/motion.js", DRAWINGS_MODULES)
);

/** A cell of a row with a sheet of `frames` frames; `still` stands on its first frame. */
const cell = (frames, { still = false } = {}) => ({
  label: `${frames}`,
  loads: [],
  drawing: {
    kind: "sprite",
    picture: { href: "sprite.png", width: 64, height: 64, frames },
    x: 0,
    y: 136,
    grey: false,
    still,
  },
});

/** A row of one motion of one figure, as the drawings list gives it. */
const row = (kind, key, cells) => ({ kind, key, label: key, cells });

/** The frames of the cells of the row at the time, in the order of the cells. */
const framesAt = (rowOf, time, reducedMotion = false) =>
  motionFrames(rowOf, time, reducedMotion);

test("a character's idle loop shows each frame for 160 ms and starts over after 640 ms", () => {
  const idle = row("characters", "idle", [cell(4)]);
  assert.deepEqual(framesAt(idle, 0), [0]);
  assert.deepEqual(framesAt(idle, 159), [0]);
  assert.deepEqual(framesAt(idle, 160), [1]);
  assert.deepEqual(framesAt(idle, 480), [3]);
  assert.deepEqual(framesAt(idle, 639), [3]);
  assert.deepEqual(framesAt(idle, 640), [0]);
  assert.deepEqual(framesAt(idle, 1280 + 160), [1]);
});

test("a creature's run fits all its frames within 300 ms, so two creatures of different frame counts run together", () => {
  // A 5-frame sheet shows each frame for 60 ms and a 4-frame one for 75 ms: both end at 300 ms.
  const run = row("creatures", "run", [cell(5), cell(4)]);
  assert.deepEqual(framesAt(run, 0), [0, 0]);
  assert.deepEqual(framesAt(run, 120), [2, 1]);
  assert.deepEqual(framesAt(run, 240), [4, 3]);
  assert.deepEqual(framesAt(run, 299), [4, 3]);
  assert.deepEqual(framesAt(run, 300), [0, 0]);
  assert.deepEqual(framesAt(run, 600 + 120), [2, 1]);
});

test("a creature's bite shows each frame for 160 ms, not within 300 ms", () => {
  const bite = row("creatures", "bite", [cell(5)]);
  assert.deepEqual(framesAt(bite, 159), [0]);
  assert.deepEqual(framesAt(bite, 160), [1]);
  // Five frames of 160 ms run for 800 ms, so the fifth frame, 4, shows at 640 ms.
  assert.deepEqual(framesAt(bite, 640), [4]);
  assert.deepEqual(framesAt(bite, 800), [0]);
});

test("two cells of different lengths start together at every repetition and the shorter waits on its last frame", () => {
  // A character's run of 6 frames lasts 960 ms; one of 4 frames lasts 640 ms, then waits on frame 3.
  const run = row("characters", "run", [cell(6), cell(4)]);
  assert.deepEqual(framesAt(run, 0), [0, 0]);
  assert.deepEqual(framesAt(run, 640), [4, 3]);
  assert.deepEqual(framesAt(run, 800), [5, 3]);
  assert.deepEqual(framesAt(run, 959), [5, 3]);
  assert.deepEqual(framesAt(run, 960), [0, 0]);
  assert.deepEqual(framesAt(run, 1280), [2, 2]);
  assert.deepEqual(framesAt(run, 1920), [0, 0]);
});

test("a character's death plays once at 160 ms a frame, rests one second on its last frame and starts again", () => {
  // The mage's death has 6 frames: 960 ms of play, then 1000 ms of rest, a period of 1960 ms.
  const death = row("characters", "death", [cell(6)]);
  assert.deepEqual(framesAt(death, 0), [0]);
  assert.deepEqual(framesAt(death, 800), [5]);
  assert.deepEqual(framesAt(death, 959), [5]);
  assert.deepEqual(framesAt(death, 1500), [5]);
  assert.deepEqual(framesAt(death, 1959), [5]);
  assert.deepEqual(framesAt(death, 1960), [0]);
  assert.deepEqual(framesAt(death, 1960 + 800), [5]);
});

test("a creature's death plays its 4 frames within 300 ms, then rests one second on the last", () => {
  // Each frame shows for 75 ms; the play ends at 300 ms and the period is 1300 ms.
  const death = row("creatures", "death", [cell(4)]);
  assert.deepEqual(framesAt(death, 0), [0]);
  assert.deepEqual(framesAt(death, 75), [1]);
  assert.deepEqual(framesAt(death, 225), [3]);
  assert.deepEqual(framesAt(death, 299), [3]);
  assert.deepEqual(framesAt(death, 300), [3]);
  assert.deepEqual(framesAt(death, 1299), [3]);
  assert.deepEqual(framesAt(death, 1300), [0]);
});

test("a flame or the dust, not yet named by a motion, loops at 160 ms a frame", () => {
  const flame = row("things", "full", [cell(3)]);
  assert.deepEqual(framesAt(flame, 160), [1]);
  assert.deepEqual(framesAt(flame, 320), [2]);
  assert.deepEqual(framesAt(flame, 480), [0]);
});

test("a motion the page does not know loops at 160 ms a frame, even for a creature", () => {
  const unknown = row("creatures", "dance", [cell(3)]);
  assert.deepEqual(framesAt(unknown, 0), [0]);
  assert.deepEqual(framesAt(unknown, 160), [1]);
  assert.deepEqual(framesAt(unknown, 320), [2]);
  assert.deepEqual(framesAt(unknown, 480), [0]);
});

test("under reduced motion loops stand on their first frame and deaths on their last", () => {
  const idle = row("characters", "idle", [cell(4)]);
  const run = row("creatures", "run", [cell(5), cell(4)]);
  const death = row("characters", "death", [cell(6)]);
  assert.deepEqual(framesAt(idle, 480, true), [0]);
  assert.deepEqual(framesAt(run, 120, true), [0, 0]);
  assert.deepEqual(framesAt(death, 0, true), [5]);
  assert.deepEqual(framesAt(death, 1500, true), [5]);
});

test("a still cell stands on its first frame at every time, as the extinguished fire does", () => {
  const extinguished = row("things", "extinguished", [
    cell(3, { still: true }),
  ]);
  assert.deepEqual(framesAt(extinguished, 0), [0]);
  assert.deepEqual(framesAt(extinguished, 500), [0]);
});

test("a background and a missing picture have no frames to show, so each stands on frame 0", () => {
  const background = row("landscapes", "moss", [
    {
      label: "present",
      loads: [],
      drawing: { kind: "landscape", landscape: { kind: null, layout: null } },
    },
  ]);
  const gap = row("things", "dust", [
    cell(3),
    { label: "gap", missing: ["picture.png"] },
  ]);
  assert.deepEqual(framesAt(background, 500), [0]);
  assert.deepEqual(framesAt(gap, 320), [2, 0]);
});

test("a time before the start of the clock is read as its start", () => {
  const idle = row("characters", "idle", [cell(4)]);
  assert.deepEqual(framesAt(idle, -100), [0]);
});

/**
 * A cell of a described movement of three images, 100 ms a beat and the middle one of two beats: 400 ms
 * in all, standing on the second image under reduced motion.
 */
const described = (repeats) => ({
  label: "described",
  loads: [],
  drawing: {
    kind: "movement",
    movement: {
      kind: "described",
      images: [{}, { beats: 2 }, {}],
      beatMs: 100,
      repeats,
      still: 1,
      holds: {},
    },
  },
});

/** The images of the cells of a row of a movement at each of the times. */
const imagesAt = (cells, times, reducedMotion = false) =>
  times.map((time) =>
    framesAt(row("characters", "swing", cells), time, reducedMotion),
  );

test("a described movement that repeats goes on by its own time", () => {
  assert.deepEqual(
    imagesAt([described(true)], [0, 99, 100, 299, 300, 399, 400, 1700]),
    [[0], [0], [1], [1], [2], [2], [0], [1]],
  );
});

test("a described movement that does not repeat rests on its last image and starts again", () => {
  // 400 ms of play and 1000 ms of rest, a period of 1400 ms.
  assert.deepEqual(
    imagesAt([described(false)], [100, 300, 400, 1399, 1400, 1500]),
    [[1], [2], [2], [2], [0], [1]],
  );
});

test("under reduced motion a described movement stands on its still image", () => {
  assert.deepEqual(imagesAt([described(true)], [0, 350], true), [[1], [1]]);
  assert.deepEqual(imagesAt([described(false)], [900], true), [[1]]);
});

test("the cells of a row of a described movement share one clock, and a gap among them stands on 0", () => {
  const gap = { label: "gap", missing: ["mage-parts.png"] };
  assert.deepEqual(
    imagesAt([described(false), gap, described(false)], [300, 1500]),
    [
      [2, 0, 2],
      [1, 0, 1],
    ],
  );
});

test("a cell of a clip moves by its own time and stands on its still image under reduced motion", () => {
  // Three images, 100 ms a beat and the middle one of two beats, as of a described movement.
  const clip = {
    label: "clip",
    loads: [],
    drawing: {
      kind: "clip",
      clip: {
        images: [{}, { beats: 2 }, {}],
        beatMs: 100,
        repeats: false,
        still: 1,
      },
    },
  };
  assert.deepEqual(imagesAt([clip], [0, 100, 300, 1400, 1500]), [
    [0],
    [1],
    [2],
    [0],
    [1],
  ]);
  assert.deepEqual(imagesAt([clip], [900], true), [[1]]);
});

/** A cell of a ready motion of `frames` frames drawn from the layers. */
const ready = (frames) => ({
  label: "ready",
  loads: [],
  drawing: { kind: "ready", columns: { first: 10, frames }, grey: false },
});

test("a cell of a ready motion drawn from layers plays like a sheet of as many frames", () => {
  const run = row("characters", "run", [ready(6), cell(4)]);
  assert.deepEqual(framesAt(run, 800), [5, 3]);
  assert.deepEqual(framesAt(run, 960), [0, 0]);
  const death = row("characters", "death", [ready(6)]);
  assert.deepEqual(framesAt(death, 1959), [5]);
  assert.deepEqual(framesAt(death, 1960), [0]);
  assert.deepEqual(framesAt(death, 0, true), [5]);
});
