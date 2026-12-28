/**
 * The movements of the actions that the branches with no number open (D-772), and the plays that give
 * one for each action (D-720): first the three outside a fight, then the two of a fight. A movement of a
 * fight plays once and ends on the place it began at, so that the next turn starts from there.
 */
import {
  ASTRIDE,
  CROUCHED,
  KNEELING,
  PASSING_FAR,
  STANDING,
} from "./movement-legs.js";
import { withTargetInHand } from "./movements-fight.js";
import type {
  DescribedMovement,
  MovementImage,
  PartPose,
  Plays,
} from "./movements.js";
import {
  AHEAD,
  AT_SIDE,
  DOWN_AHEAD,
  DOWN_BEHIND,
  HANGS,
  SWORD_AT_SIDE,
  UP_AHEAD,
} from "./ready-hands.js";

type Arm = PartPose<"nearArm"> & PartPose<"farArm">;
type Legs = Pick<MovementImage["parts"], "nearLeg" | "farLeg">;

/** Where an arm points on a figure facing right. */
const DOWN: Arm = { drawing: "straight" };
const LOW: Arm = { drawing: "slanted" };
const LEVEL: Arm = { drawing: "straight", turns: 1 };
const HIGH: Arm = { drawing: "slanted", turns: 1 };
const BEHIND_HIGH: Arm = { drawing: "slanted", turns: 2 };
const BEHIND_LEVEL: Arm = { drawing: "straight", turns: 3 };
const BEHIND_LOW: Arm = { drawing: "slanted", turns: 3 };
/** The hand before the waist. */
const WAIST: Arm = { drawing: "bent" };

/** The near leg swept out low at the paw of a creature, over a bent far one. */
const LEG_LOW_OUT: Legs = {
  nearLeg: { drawing: "ahead" },
  farLeg: { drawing: "bent" },
};

/** The near arm, and the thing in its hand, behind the head, so that they leave the face free. */
const FACE_FREE = [
  "farArm",
  "farLeg",
  "nearLeg",
  "torso",
  "nearArm",
  "head",
] as const;

/** The kicking leg before the coat, which would hide half of it. */
const LEG_FREE = [
  "farArm",
  "farLeg",
  "torso",
  "nearLeg",
  "nearArm",
  "head",
] as const;

/** „Rozbierz — ognisko”: drives a crowbar down under the hearth and leans back on it to pry it up. */
const PRIES_HEARTH: DescribedMovement = {
  kind: "described",
  images: [
    {
      parts: {
        torso: { drawing: "upright" },
        head: { drawing: "level" },
        nearArm: LEVEL,
        farArm: LEVEL,
        ...ASTRIDE,
      },
      things: { near: HANGS },
      beats: 2,
    },
    {
      parts: {
        torso: { drawing: "stooped" },
        head: { drawing: "bowed" },
        nearArm: LOW,
        farArm: LOW,
        ...ASTRIDE,
      },
      things: { near: HANGS },
      beats: 2,
      shift: { forward: 3, up: 0 },
    },
    {
      parts: {
        torso: { drawing: "upright" },
        head: { drawing: "raised" },
        nearArm: LOW,
        farArm: LOW,
        ...ASTRIDE,
      },
      things: { near: AHEAD },
      beats: 3,
      shift: { forward: -2, up: 0 },
    },
  ],
  beatMs: 240,
  repeats: true,
  still: 2,
  weaponHand: "busy",
  holds: { near: "crowbar" },
};

/**
 * „Przywołaj”: walks on the spot with an arm swung high, and rings a bell that the food is to follow.
 * The bell stays below the hat, under the badge of the action.
 */
const RINGS_BELL: DescribedMovement = {
  kind: "described",
  images: [
    {
      parts: {
        torso: { drawing: "upright" },
        head: { drawing: "raised" },
        nearArm: BEHIND_LOW,
        farArm: HIGH,
        ...STANDING,
      },
      things: { far: HANGS },
      beats: 2,
      weapon: DOWN_BEHIND,
      own: { pickaxe: { ...DOWN_BEHIND, shift: { forward: 0, up: 1 } } },
    },
    {
      parts: {
        torso: { drawing: "leaning" },
        head: { drawing: "raised" },
        nearArm: BEHIND_LEVEL,
        farArm: LEVEL,
        ...PASSING_FAR,
      },
      things: { far: DOWN_AHEAD },
      beats: 2,
      shift: { forward: 0, up: 1 },
      weapon: DOWN_BEHIND,
    },
  ],
  beatMs: 170,
  repeats: true,
  still: 0,
  weaponHand: "free",
  holds: { far: "bell" },
};

/**
 * „Wielka odnowa”: kneels over a ring of light, takes it up with both hands and stands with it held out
 * whole. It leans back with it, since at the right edge the ring would leave the scene.
 */
const RAISES_LIGHT: DescribedMovement = {
  kind: "described",
  images: [
    {
      parts: {
        torso: { drawing: "stooped" },
        head: { drawing: "bowed" },
        nearArm: LOW,
        farArm: LOW,
        ...KNEELING,
      },
      things: { near: AHEAD },
      beats: 3,
      shift: { forward: -3, up: 0 },
    },
    {
      parts: {
        torso: { drawing: "leaning" },
        head: { drawing: "level" },
        nearArm: LOW,
        farArm: LEVEL,
        ...CROUCHED,
      },
      things: { near: AHEAD },
      shift: { forward: -3, up: 0 },
    },
    {
      parts: {
        torso: { drawing: "upright" },
        head: { drawing: "raised" },
        nearArm: LEVEL,
        farArm: LEVEL,
        ...ASTRIDE,
      },
      things: { near: AHEAD },
      beats: 4,
      shift: { forward: -4, up: 0 },
    },
  ],
  beatMs: 300,
  repeats: true,
  still: 2,
  weaponHand: "busy",
  holds: { near: "lightHoop" },
};

/**
 * „Rzuć”: draws the weapon back over the shoulder, steps in and flings it, and the hand stays empty. The
 * play gives the hand the weapon thrown. Where the last image with it ends, the scene lets it fly.
 */
const THROWS: DescribedMovement = {
  kind: "described",
  images: [
    {
      parts: {
        torso: { drawing: "upright" },
        head: { drawing: "raised" },
        nearArm: BEHIND_HIGH,
        farArm: HIGH,
        ...ASTRIDE,
      },
      things: { near: DOWN_BEHIND },
      beats: 4,
      shift: { forward: -4, up: 0 },
      order: FACE_FREE,
    },
    {
      parts: {
        torso: { drawing: "stooped" },
        head: { drawing: "level" },
        nearArm: LEVEL,
        farArm: BEHIND_LEVEL,
        ...ASTRIDE,
      },
      things: { near: AHEAD },
      shift: { forward: 5, up: 0 },
      order: FACE_FREE,
    },
    {
      parts: {
        torso: { drawing: "stooped" },
        head: { drawing: "level" },
        nearArm: LEVEL,
        farArm: BEHIND_LEVEL,
        ...ASTRIDE,
      },
      beats: 3,
      shift: { forward: 5, up: 0 },
      order: FACE_FREE,
    },
    {
      parts: {
        torso: { drawing: "upright" },
        head: { drawing: "level" },
        nearArm: DOWN,
        farArm: DOWN,
        ...STANDING,
      },
      order: FACE_FREE,
    },
  ],
  beatMs: 50,
  repeats: false,
  still: 0,
  weaponHand: "busy",
  holds: { near: null },
};

/** „Kopnij w łapę”: drops low in and sweeps a leg out along the ground. */
const KICKS_PAW: DescribedMovement = {
  kind: "described",
  images: [
    {
      parts: {
        torso: { drawing: "stooped" },
        head: { drawing: "level" },
        nearArm: WAIST,
        farArm: LOW,
        ...CROUCHED,
      },
      beats: 2,
      shift: { forward: 6, up: 0 },
      order: FACE_FREE,
      weapon: UP_AHEAD,
    },
    {
      parts: {
        torso: { drawing: "upright" },
        head: { drawing: "bowed" },
        nearArm: BEHIND_LOW,
        farArm: BEHIND_LEVEL,
        ...LEG_LOW_OUT,
      },
      beats: 4,
      shift: { forward: 13, up: 0 },
      order: LEG_FREE,
      weapon: DOWN_BEHIND,
      own: {
        sword: { ...DOWN_BEHIND, shift: { forward: 0, up: 1 } },
        pickaxe: { ...DOWN_BEHIND, shift: { forward: 0, up: 2 } },
      },
    },
    {
      parts: {
        torso: { drawing: "leaning" },
        head: { drawing: "level" },
        nearArm: DOWN,
        farArm: LOW,
        ...CROUCHED,
      },
      shift: { forward: 5, up: 0 },
      order: FACE_FREE,
      weapon: AHEAD,
      own: { pickaxe: UP_AHEAD },
    },
    {
      parts: {
        torso: { drawing: "upright" },
        head: { drawing: "level" },
        nearArm: DOWN,
        farArm: DOWN,
        ...STANDING,
      },
      order: FACE_FREE,
      weapon: AT_SIDE,
      own: SWORD_AT_SIDE,
    },
  ],
  beatMs: 50,
  repeats: false,
  still: 1,
  weaponHand: "free",
  holds: {},
};

export const BRANCH_MOVEMENTS = {
  pryHearth: PRIES_HEARTH,
  ringBell: RINGS_BELL,
  raiseLight: RAISES_LIGHT,
  throwWeapon: THROWS,
  kickPaw: KICKS_PAW,
} satisfies Readonly<Record<string, DescribedMovement>>;

/** The movement of each action that a branch with no number opens. */
export const BRANCH_PLAYS = {
  dismantleCampfire: { movements: "pryHearth" },
  summon: { movements: "ringBell" },
  greatRenewal: { movements: "raiseLight" },
  throwWeapon: {
    movements: "throwWeapon",
    targets: withTargetInHand("weapon", "piece-by-piece"),
  },
  kickPaw: { movements: "kickPaw" },
} as const satisfies Plays<keyof typeof BRANCH_MOVEMENTS>;
