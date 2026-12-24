/**
 * The movements of the animals (D-834): for each creature a row for each thing it does or meets in a
 * fight. An image is one frame of one of that animal's own sheets, moved by whole pixels; the rhythm,
 * the repeating and the still picture are those of a character's movement (D-710).
 */
import type { CreatureId } from "./creatures.js";
import type { TimedMovement } from "./movements.js";
import type { SceneCreatureSheets } from "./scene.js";

export type CreatureImage = {
  sheet: keyof SceneCreatureSheets;
  /** Counted from 0 at the sheet's left edge. */
  frame: number;
  /** Whole pixels, the way the creature faces and up, by which it stands off its place. */
  shift?: { forward: number; up: number };
  /** Beats of the movement the image lasts; 1 where not given. */
  beats?: number;
};

export type CreatureMovement = TimedMovement<CreatureImage>;

/**
 * What a creature does or meets in a fight. `biteHeldOff` is a bite that takes no health (D-833) and
 * `balanceLost` the turn of „Podmuch”; `runIn`, `runOff` and `blownOff` are how it comes and goes.
 */
export type CreatureDoing =
  | "bite"
  | "biteHeldOff"
  | "dodge"
  | "hurt"
  | "lostTurn"
  | "threat"
  | "balanceLost"
  | "fall"
  | "runIn"
  | "runOff"
  | "blownOff";

/** The frames of an animal that differ from one animal to another. */
type Frames = {
  /** The mouth shut before the bite. */
  windUp: CreatureImage;
  /** The mouth open at the bite. */
  strike: CreatureImage;
  /** Two images with the teeth bared and the head low, between which the threat sways. */
  bared: readonly [CreatureImage, CreatureImage];
};

const at = (
  sheet: CreatureImage["sheet"],
  frame: number,
  forward = 0,
  up = 0,
): CreatureImage => ({ sheet, frame, shift: { forward, up } });

const moved = (
  image: CreatureImage,
  forward: number,
  beats = 1,
): CreatureImage => ({ ...image, shift: { forward, up: 0 }, beats });

/** A run cycle of an animal, at the beat of the scene's frames (D-319). */
const running = (frames: number): CreatureMovement => ({
  images: [
    at("run", 0),
    ...Array.from({ length: frames - 1 }, (_, index) => at("run", index + 1)),
  ],
  beatMs: 160,
  repeats: true,
  still: 0,
});

/** A movement that plays once, standing under reduced motion on the image `still`. */
const once = (
  beatMs: number,
  still: number,
  ...images: CreatureMovement["images"]
): CreatureMovement => ({ images, beatMs, repeats: false, still });

function rowsOf(
  runFrames: number,
  { windUp, strike, bared }: Frames,
): Record<CreatureDoing, CreatureMovement> {
  return {
    bite: once(
      100,
      1,
      moved(windUp, -1),
      moved(strike, 4, 2),
      at("idle", 0, 1),
    ),
    // The bite stops short and the animal is thrown back from what held it off.
    biteHeldOff: once(
      100,
      2,
      moved(windUp, -1),
      moved(strike, 2),
      moved(strike, -4),
      at("idle", 0, -2),
    ),
    dodge: once(
      100,
      1,
      at("run", 1, -3, 1),
      at("run", 2, -7, 3),
      at("run", 1, -5, 1),
      at("idle", 0, -1),
    ),
    hurt: once(
      100,
      0,
      at("death", 0, -3),
      at("death", 0, -4),
      at("death", 0, -2),
      at("idle", 0),
    ),
    lostTurn: once(100, 1, at("death", 0), at("death", 1), {
      ...at("death", 1, -1),
      beats: 2,
    }),
    threat: {
      images: [bared[0], moved(bared[1], 1)],
      beatMs: 200,
      repeats: true,
      still: 0,
    },
    balanceLost: once(
      100,
      1,
      at("death", 1, 3),
      at("run", 1, -3, 2),
      at("death", 1, -4),
      at("death", 0, -1),
    ),
    fall: once(70, 3, at("death", 0), at("death", 1), at("death", 2), {
      ...at("death", 3),
      beats: 2,
    }),
    runIn: running(runFrames),
    runOff: running(runFrames),
    // Within the 300 ms of the going of an animal driven off (D-317).
    blownOff: once(
      100,
      1,
      at("death", 0, -3, 3),
      at("death", 1, -7, 6),
      at("death", 0, -11, 3),
    ),
  };
}

export const CREATURE_MOVEMENTS: Record<
  CreatureId,
  Record<CreatureDoing, CreatureMovement>
> = {
  wolf: rowsOf(5, {
    windUp: at("bite", 1),
    strike: at("bite", 2),
    bared: [at("bite", 3), at("bite", 4)],
  }),
  bear: rowsOf(5, {
    windUp: at("bite", 1),
    strike: at("bite", 2),
    bared: [at("death", 0), at("bite", 1)],
  }),
  fox: rowsOf(4, {
    windUp: at("bite", 1),
    strike: at("bite", 2),
    bared: [at("bite", 2), at("bite", 1)],
  }),
};
