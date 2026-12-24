/**
 * The movements of the animals (D-834): for each creature a row for each thing it does or meets in a
 * fight. An image is one frame of one of that animal's own sheets, moved by whole pixels; the rhythm,
 * the repeating and the still picture are those of a character's movement (D-710).
 */
import type { CreatureId } from "./creatures.js";
import type { TimedMovement } from "./movements.js";
import type { SceneCreatureSheets, ScenePicture } from "./scene.js";

/**
 * The poses of a fight that an animal's other sheets lack, drawn from its own drawing (D-834): two of
 * the threat, two of a bite held off, a crouch and a leap of a dodge, a hurt, two of a lost turn, sitting
 * with the head hanging, and two of a loss of balance, reared up and then down on the chin. They stand
 * here and not in `SCENE_CREATURES`, since a sheet there is a motion played from end to end and these
 * frames are none.
 */
export const CREATURE_POSES: Partial<Record<CreatureId, ScenePicture>> = {
  wolf: { file: "wolf-poses.png", width: 64, height: 32, frames: 11 },
};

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

/** The rows of an animal that has its sheet of poses. */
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

/**
 * The same rows for an animal with no sheet of poses, on the nearest frames of its other sheets; `bared`
 * is two images with the teeth bared and the head low, between which the threat sways.
 */
const unposedRows = (
  bared: readonly [CreatureImage, CreatureImage],
): Record<Posed, CreatureMovement> => ({
  biteHeldOff: once(
    100,
    2,
    moved(WIND_UP, -1),
    moved(STRIKE, 2),
    moved(STRIKE, -4),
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
});

export const CREATURE_MOVEMENTS: Record<
  CreatureId,
  Record<CreatureDoing, CreatureMovement>
> = {
  wolf: { ...sheetRows(5), ...POSED_ROWS },
  bear: { ...sheetRows(5), ...unposedRows([at("death", 0), at("bite", 1)]) },
  fox: { ...sheetRows(4), ...unposedRows([at("bite", 2), at("bite", 1)]) },
};
