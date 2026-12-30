/**
 * The movements of the animals (D-834): for each creature a row for each thing it does or meets in a
 * fight. An image is one frame of one of that animal's own sheets, moved by whole pixels; the rhythm,
 * the repeating and the still picture are those of a character's movement (D-710).
 */
import type { LastingEffect } from "./actions.js";
import type { CreatureId } from "./creatures.js";
import type { TimedMovement } from "./movements.js";
import type { SceneCreatureSheets, ScenePicture } from "./scene.js";

/**
 * The poses of a fight that an animal's other sheets lack, drawn from its own drawing (D-834): two of
 * the threat, two of a bite held off, a crouch and a leap of a dodge, a hurt, two of a lost turn, sitting
 * with the head hanging, and two of a loss of balance: the wolf reared up and then down on the chin, the
 * bear and the fox thrown forward over the forelegs and then on the back with the paws up. The wolf
 * dodges in the second of the bite held off, the pose it circles in, and is thrown back from a bite in
 * that of the leap. They stand here and not in `SCENE_CREATURES`, since a sheet there is a motion played
 * from end to end and these frames are none.
 */
export const CREATURE_POSES: Record<CreatureId, ScenePicture> = {
  wolf: { file: "wolf-poses.png", width: 64, height: 32, frames: 11 },
  bear: { file: "bear-poses.png", width: 64, height: 64, frames: 11 },
  fox: { file: "fox-poses.png", width: 64, height: 64, frames: 11 },
};

/**
 * The box of each creature standing, in pixels of its first idle frame, with the right and bottom edges
 * left out. The places of a spell and a sign on a creature are shares of it (D-833).
 */
export const CREATURE_BOXES: Record<
  CreatureId,
  { left: number; right: number; top: number; bottom: number }
> = {
  wolf: { left: 1, right: 63, top: 0, bottom: 32 },
  bear: { left: 2, right: 62, top: 11, bottom: 60 },
  fox: { left: 7, right: 63, top: 17, bottom: 48 },
};

/**
 * How many pixels the back of each creature lies lower than where it stands, under the fire of
 * `EFFECT_SIGNS`, in each frame of a sheet; 0 where it lies as high or higher. A sign goes down by it, or
 * it would hang in the air over a creature that crouches or falls. The sheets left out sink no sign:
 * `idle` is how the creature stands, and no effect is on one that runs in or off.
 */
export const CREATURE_BACKS: Record<
  CreatureId,
  Partial<Record<CreatureImage["sheet"], readonly number[]>>
> = {
  wolf: {
    bite: [0, 3, 0, 2, 1],
    death: [0, 5, 10, 14],
    poses: [0, 1, 4, 1, 9, 0, 0, 0, 0, 2, 1],
  },
  bear: {
    bite: [0, 3, 0],
    death: [3, 5, 11, 17],
    poses: [1, 1, 1, 0, 14, 0, 0, 4, 4, 0, 5],
  },
  fox: {
    bite: [0, 0, 1, 0],
    death: [1, 3, 11, 10],
    poses: [0, 0, 1, 1, 0, 0, 0, 4, 4, 0, 0],
  },
};

/**
 * How far the sign of an effect goes with the part of a creature it stands at, by whole pixels the way
 * the creature faces and up, in a frame whose drawing carries that part away while the frame itself
 * stays. No effect stands at such a part today, so every sign goes with the frame alone.
 */
export const CREATURE_SIGN_SHIFTS: Partial<
  Record<
    CreatureId,
    Partial<
      Record<
        CreatureImage["sheet"],
        Readonly<Record<number, SignShifts | undefined>>
      >
    >
  >
> = {};

export type SignShifts = Partial<
  Record<LastingEffect["kind"], { forward: number; up: number }>
>;

export type CreatureImage = {
  /** One of the creature's sheets in `SCENE_CREATURES`, or `poses`, its sheet in `CREATURE_POSES`. */
  sheet: keyof SceneCreatureSheets | "poses";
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

/** The things done whose poses the four sheets of an animal lack. */
type Posed =
  "biteHeldOff" | "dodge" | "hurt" | "lostTurn" | "threat" | "balanceLost";

/** The mouth shut before the bite, in every animal's bite sheet. */
const WIND_UP: CreatureImage = { sheet: "bite", frame: 1 };
/** The mouth open at the bite. */
const STRIKE: CreatureImage = { sheet: "bite", frame: 2 };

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

/** The rows that the four sheets of an animal hold. */
const sheetRows = (
  runFrames: number,
): Record<Exclude<CreatureDoing, Posed>, CreatureMovement> => ({
  bite: once(100, 1, moved(WIND_UP, -1), moved(STRIKE, 4, 2), at("idle", 0, 1)),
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
});

/** The rows on the sheet of poses, whose frames stand in the same order in every animal's. */
const POSED_ROWS: Record<Posed, CreatureMovement> = {
  // The bite stops short and the animal is thrown back from what held it off.
  biteHeldOff: once(
    100,
    1,
    moved(WIND_UP, -1),
    at("poses", 2, 2),
    at("poses", 3, -3),
    at("poses", 3, -4),
  ),
  dodge: once(
    100,
    1,
    at("poses", 4, -1),
    at("poses", 5, -5, 3),
    at("poses", 5, -7, 1),
    at("idle", 0, -2),
  ),
  hurt: once(
    100,
    0,
    at("poses", 6, -3),
    at("poses", 6, -4),
    at("poses", 6, -2),
    at("idle", 0),
  ),
  lostTurn: once(
    100,
    0,
    moved(at("poses", 7), 0, 2),
    at("poses", 8),
    at("poses", 7),
  ),
  threat: {
    images: [at("poses", 0), at("poses", 1, 1)],
    beatMs: 200,
    repeats: true,
    still: 0,
  },
  balanceLost: once(
    100,
    2,
    at("poses", 9, -2),
    at("poses", 9, -4),
    at("poses", 10, -3),
    at("idle", 0, -1),
  ),
};

export const CREATURE_MOVEMENTS: Record<
  CreatureId,
  Record<CreatureDoing, CreatureMovement>
> = {
  // The wolf's reared pose is close to its bite held off, so it shows for one beat, off the ground, and
  // the chin-down pose for two. Its dodge is the pose of its circling, moved back, so that the strike
  // passes it; that pose leaves its bite held off.
  wolf: {
    ...sheetRows(5),
    ...POSED_ROWS,
    biteHeldOff: once(
      100,
      1,
      moved(WIND_UP, -1),
      at("poses", 2, 2),
      at("poses", 5, -3),
      at("poses", 5, -4),
    ),
    dodge: once(
      100,
      1,
      at("poses", 3, -4),
      at("poses", 3, -7),
      at("poses", 3, -7),
      at("idle", 0, -2),
    ),
    balanceLost: once(
      100,
      1,
      at("poses", 9, -2, 2),
      at("poses", 10, -4),
      at("poses", 10, -3),
      at("idle", 0, -1),
    ),
  },
  bear: { ...sheetRows(5), ...POSED_ROWS },
  fox: { ...sheetRows(4), ...POSED_ROWS },
};
