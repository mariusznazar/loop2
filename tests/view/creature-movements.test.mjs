// The table of the animals' movements (D-834): a row for each creature and each thing it does or meets
// in a fight, on the frames of its own sheets, timed by the rule the character's movements share.
import assert from "node:assert/strict";
import { test } from "node:test";
import { isDeepStrictEqual } from "node:util";
import {
  CREATURE_BACKS,
  CREATURE_BOXES,
  CREATURE_MOVEMENTS,
  CREATURE_POSES,
  CREATURE_SIGN_SHIFTS,
} from "../../dist/browser/sim/data/creature-movements.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { EFFECT_SIGNS } from "../../dist/browser/sim/data/fight-effects.js";
import { SCENE_CREATURES } from "../../dist/browser/sim/data/scene.js";
import {
  movementImage,
  movementLength,
} from "../../dist/browser/view/scene-movement.js";
import { decodePng } from "./png-pixels.mjs";

/** What a creature does or meets in a fight, written out. */
const THINGS_DONE = [
  "bite",
  "biteHeldOff",
  "dodge",
  "hurt",
  "lostTurn",
  "threat",
  "balanceLost",
  "fall",
  "runIn",
  "runOff",
  "blownOff",
];

/** The sheets of a creature, with that of its poses where it has one. */
const sheetsOf = (creature) => ({
  ...SCENE_CREATURES[creature],
  poses: CREATURE_POSES[creature],
});

/** The pixels of one frame of a sheet, rows of [r, g, b, a]. */
const framePixels = ({ file, width }, frame) =>
  decodePng(file).pixels.map((row) =>
    row.slice(frame * width, (frame + 1) * width),
  );

/** The row of a frame, from its top, on which the figure's lowest pixel stands. */
const lowestRow = (pixels) =>
  pixels.findLastIndex((row) => row.some(([, , , alpha]) => alpha > 0));

test("every creature has a row for each thing it does or meets in a fight", () => {
  // decision: D-834 "The game's data give each creature a description of its own for each thing it does or meets in a fight"
  // decision: D-711 "An animal moves by a description of its own, made of its own frames (D-834)."
  assert.deepEqual(
    Object.keys(CREATURE_MOVEMENTS).toSorted(),
    Object.keys(CREATURES).toSorted(),
  );
  for (const [creature, rows] of Object.entries(CREATURE_MOVEMENTS))
    assert.deepEqual(
      Object.keys(rows).toSorted(),
      THINGS_DONE.toSorted(),
      creature,
    );
});

test("every image of every row is a frame of that creature's own sheets, moved by whole pixels", () => {
  for (const [creature, rows] of Object.entries(CREATURE_MOVEMENTS))
    for (const [done, { images, beatMs, still }] of Object.entries(rows)) {
      const where = `${creature} ${done}`;
      assert.ok(beatMs > 0, where);
      assert.ok(Number.isInteger(still) && still >= 0, where);
      assert.ok(still < images.length, where);
      for (const { sheet, frame, shift } of images) {
        const picture = sheetsOf(creature)[sheet];
        assert.ok(picture, `${where} ${sheet}`);
        assert.ok(
          Number.isInteger(frame) && frame >= 0 && frame < picture.frames,
          `${where} ${sheet} ${frame}`,
        );
        if (shift !== undefined) {
          assert.ok(Number.isInteger(shift.forward), where);
          assert.ok(Number.isInteger(shift.up), where);
        }
      }
    }
});

test("a bite that takes no health looks different from one that takes it", () => {
  // decision: D-833 "A creature's bite that takes no health looks different in the scene from one that takes health"
  for (const [creature, { bite, biteHeldOff }] of Object.entries(
    CREATURE_MOVEMENTS,
  ))
    assert.notDeepEqual(biteHeldOff.images, bite.images, creature);
});

test("each creature is known by a picture of its own in each thing it does or meets in a turn", () => {
  // decision: D-833 "A creature's bite that takes no health looks different in the scene from one that takes health"
  const done = [
    "bite",
    "biteHeldOff",
    "dodge",
    "hurt",
    "lostTurn",
    "threat",
    "balanceLost",
  ];
  for (const [creature, movements] of Object.entries(CREATURE_MOVEMENTS)) {
    const pixelsOf = ({ sheet, frame }) =>
      framePixels(sheetsOf(creature)[sheet], frame);
    const rows = done.map((id) => {
      const { images, still } = movements[id];
      return {
        id,
        known: pixelsOf(images[still]),
        shown: images.map(pixelsOf),
      };
    });
    // The picture a row stands on under reduced motion is shown in no other row, moved or not.
    for (const { id, known } of rows)
      for (const other of rows)
        if (other.id !== id)
          for (const shown of other.shown)
            assert.ok(
              !isDeepStrictEqual(shown, known),
              `${creature}: ${id} in ${other.id}`,
            );
  }
});

test("a creature's poses stand in frames of its own size, on the row its feet stand on", () => {
  assert.deepEqual(
    Object.keys(CREATURE_POSES).toSorted(),
    Object.keys(CREATURES).toSorted(),
  );
  for (const [creature, poses] of Object.entries(CREATURE_POSES)) {
    const { idle } = SCENE_CREATURES[creature];
    assert.deepEqual(
      [poses.width, poses.height],
      [idle.width, idle.height],
      creature,
    );
    const { width, height } = decodePng(poses.file);
    assert.deepEqual(
      [width, height],
      [poses.width * poses.frames, poses.height],
      poses.file,
    );
    const feet = lowestRow(framePixels(idle, 0));
    for (let frame = 0; frame < poses.frames; frame++)
      assert.equal(
        lowestRow(framePixels(poses, frame)),
        feet,
        `${poses.file} ${frame}`,
      );
  }
});

test("a row is timed by the beats of its images, as a character's movement is", () => {
  const { fall } = CREATURE_MOVEMENTS.wolf;
  // Four images of 70 ms, the last of them for two beats.
  assert.equal(movementLength(fall), 350);
  const frame = (passed, given) => movementImage(fall, passed, given).frame;
  assert.equal(frame(69, null), 0);
  assert.equal(frame(70, null), 1);
  assert.equal(frame(210, null), 3);
  assert.equal(frame(5000, null), 3, "it stands on its last image");
  // Half the time: every image lasts half as long.
  assert.equal(frame(35, 175), 1);
  assert.equal(frame(null, null), 3, "the still picture of reduced motion");
});

test("a row that repeats starts again after its last image", () => {
  const { runIn } = CREATURE_MOVEMENTS.fox;
  // Four frames of the run sheet of 160 ms each.
  assert.equal(movementLength(runIn), 640);
  assert.equal(movementImage(runIn, 640).frame, 0);
  assert.equal(movementImage(runIn, 800).frame, 1);
});

/** The bounds of the figure in pixels of a frame, with the right and bottom edges left out. */
const boundsOf = (pixels) => {
  const inked = pixels.flatMap((row, y) =>
    row.flatMap(([, , , alpha], x) => (alpha > 0 ? [{ x, y }] : [])),
  );
  return {
    left: Math.min(...inked.map(({ x }) => x)),
    right: Math.max(...inked.map(({ x }) => x)) + 1,
    top: Math.min(...inked.map(({ y }) => y)),
    bottom: Math.max(...inked.map(({ y }) => y)) + 1,
  };
};

test("each creature has the box of its figure standing, measured on its first idle frame", () => {
  assert.deepEqual(
    Object.keys(CREATURE_BOXES).toSorted(),
    Object.keys(CREATURES).toSorted(),
  );
  for (const [creature, box] of Object.entries(CREATURE_BOXES))
    assert.deepEqual(
      box,
      boundsOf(framePixels(SCENE_CREATURES[creature].idle, 0)),
      creature,
    );
});

test("each creature has how far its back sinks in every frame of a bite, a fall and a pose", () => {
  // decision: D-833 "An effect that lasts over turns (D-140) stands as a sign of its own on the creature for as long as it lasts"
  for (const [creature, sheets] of Object.entries(CREATURE_BACKS)) {
    const { left, right } = CREATURE_BOXES[creature];
    const middle =
      left + EFFECT_SIGNS.burn.images[0].place.along * (right - left);
    // The fire is some 20 pixels wide, so the back is the highest pixel of the 10 to each side.
    const back = (sheet, frame) =>
      framePixels(sheetsOf(creature)[sheet], frame).findIndex((row) =>
        row.some(([, , , alpha], x) => alpha > 0 && Math.abs(x - middle) <= 10),
      );
    const standing = back("idle", 0);
    for (const sheet of ["bite", "death", "poses"]) {
      const { frames } = sheetsOf(creature)[sheet];
      assert.deepEqual(
        sheets[sheet],
        Array.from({ length: frames }, (_, frame) =>
          Math.max(0, back(sheet, frame) - standing),
        ),
        `${creature} ${sheet}`,
      );
    }
  }
});

test("the sign at a fore paw goes by as much as the paws do in a drawing that lifts them", () => {
  // decision: D-833 "The cut of the creature's blows that „Kopnij w łapę” leaves (D-771) has its own sign too, at a fore paw, from the kick to the end of the fight."
  const { along } = EFFECT_SIGNS.blowCut.images[0].place;
  for (const [creature, sheets] of Object.entries(CREATURE_SIGN_SHIFTS)) {
    const { left, right } = CREATURE_BOXES[creature];
    const column = Math.round(left + along * (right - left));
    /** The lowest row of the paws within 6 columns of `middle`. */
    const paws = (sheet, frame, middle) =>
      lowestRow(
        framePixels(sheetsOf(creature)[sheet], frame).map((row) =>
          row.slice(middle - 6, middle + 7),
        ),
      );
    const standing = paws("idle", 0, column);
    for (const [sheet, frames] of Object.entries(sheets))
      for (const [frame, { blowCut }] of Object.entries(frames)) {
        const middle = column - blowCut.forward;
        assert.equal(
          standing - paws(sheet, Number(frame), middle),
          blowCut.up,
          `${creature} ${sheet} ${frame}`,
        );
      }
  }
});
