/**
 * The movements with which a character gathers the resources, and the row of a play that gives each
 * resource its movement; resources may share one (D-720). Both actions that gather take the same rows.
 * No hand holds what it gathers: the description of an image cannot say which side of a thing a hand that
 * carries it shows, and what is gathered flies to the character on its own (D-365).
 */
import { ASTRIDE, CROUCHED, KNEELING, STANDING } from "./movement-legs.js";
import type {
  DescribedMovement,
  MovementImage,
  PlayRow,
  WeaponPose,
} from "./movements.js";
import { AHEAD, BACK } from "./ready-hands.js";
import type { ResourceId } from "./resources.js";

/** Sticks: the near hand takes them from the ground and lays them on the far arm. */
const STICKS = {
  kind: "described",
  images: [
    {
      beats: 2,
      parts: {
        torso: { drawing: "stooped" },
        head: { drawing: "bowed" },
        nearArm: { drawing: "straight" },
        farArm: { drawing: "bent" },
        ...STANDING,
      },
    },
    {
      parts: {
        torso: { drawing: "leaning" },
        head: { drawing: "bowed" },
        nearArm: { drawing: "slanted" },
        farArm: { drawing: "bent" },
        ...STANDING,
      },
    },
    {
      beats: 2,
      parts: {
        torso: { drawing: "upright" },
        head: { drawing: "bowed" },
        nearArm: { drawing: "folded" },
        farArm: { drawing: "bent" },
        ...STANDING,
      },
    },
    {
      parts: {
        torso: { drawing: "leaning" },
        head: { drawing: "level" },
        nearArm: { drawing: "slanted" },
        farArm: { drawing: "bent" },
        ...STANDING,
      },
    },
  ],
  beatMs: 230,
  repeats: true,
  still: 0,
  weaponHand: "busy",
  holds: {},
} as const satisfies DescribedMovement;

const NEAR_HAND_PLUCKS = {
  parts: {
    torso: { drawing: "upright" },
    head: { drawing: "level" },
    nearArm: { drawing: "straight", turns: 1 },
    farArm: { drawing: "folded" },
    ...STANDING,
  },
} as const satisfies MovementImage;

const FAR_HAND_PLUCKS = {
  parts: {
    torso: { drawing: "upright" },
    head: { drawing: "level" },
    nearArm: { drawing: "folded" },
    farArm: { drawing: "straight", turns: 1 },
    ...STANDING,
  },
} as const satisfies MovementImage;

/** Berries: both hands pluck in turn at the height of the chest, the quickest of the movements. */
const BERRIES = {
  kind: "described",
  images: [
    NEAR_HAND_PLUCKS,
    FAR_HAND_PLUCKS,
    NEAR_HAND_PLUCKS,
    FAR_HAND_PLUCKS,
    NEAR_HAND_PLUCKS,
    FAR_HAND_PLUCKS,
    NEAR_HAND_PLUCKS,
    FAR_HAND_PLUCKS,
  ],
  beatMs: 160,
  repeats: true,
  still: 0,
  weaponHand: "busy",
  holds: {},
} as const satisfies DescribedMovement;

const SCRAPES_AHEAD = {
  shift: { forward: 1, up: 0 },
  parts: {
    torso: { drawing: "stooped" },
    head: { drawing: "bowed" },
    nearArm: { drawing: "slanted" },
    farArm: { drawing: "straight" },
    ...KNEELING,
  },
} as const satisfies MovementImage;

const SCRAPES_BACK = {
  parts: {
    torso: { drawing: "leaning" },
    head: { drawing: "bowed" },
    nearArm: { drawing: "straight" },
    farArm: { drawing: "straight" },
    ...KNEELING,
  },
} as const satisfies MovementImage;

/** Moss: scraped off the ground on one knee, forward and back. */
const MOSS = {
  kind: "described",
  images: [
    SCRAPES_AHEAD,
    SCRAPES_BACK,
    SCRAPES_AHEAD,
    SCRAPES_BACK,
    SCRAPES_AHEAD,
    SCRAPES_BACK,
  ],
  beatMs: 230,
  repeats: true,
  still: 0,
  weaponHand: "busy",
  holds: {},
} as const satisfies DescribedMovement;

/**
 * Fibre: gripped with both hands and pulled out with the weight of the body. The head stays level at the
 * grip: a bowed one puts the brim of the mage's hat over most of the tuft.
 */
const FIBRE = {
  kind: "described",
  images: [
    {
      beats: 3,
      parts: {
        torso: { drawing: "leaning" },
        head: { drawing: "level" },
        nearArm: { drawing: "slanted" },
        farArm: { drawing: "slanted" },
        ...ASTRIDE,
      },
    },
    {
      shift: { forward: -1, up: 0 },
      parts: {
        torso: { drawing: "upright" },
        head: { drawing: "level" },
        nearArm: { drawing: "slanted" },
        farArm: { drawing: "slanted" },
        ...ASTRIDE,
      },
    },
    {
      beats: 3,
      shift: { forward: -2, up: 0 },
      parts: {
        torso: { drawing: "upright" },
        head: { drawing: "raised" },
        nearArm: { drawing: "bent" },
        farArm: { drawing: "bent" },
        ...ASTRIDE,
      },
    },
  ],
  beatMs: 200,
  repeats: true,
  still: 2,
  weaponHand: "busy",
  holds: {},
} as const satisfies DescribedMovement;

/** A stone: gripped in a crouch and lifted to the waist, the slowest of the movements. */
const STONE = {
  kind: "described",
  images: [
    {
      beats: 2,
      parts: {
        torso: { drawing: "stooped" },
        head: { drawing: "bowed" },
        nearArm: { drawing: "straight" },
        farArm: { drawing: "straight" },
        ...CROUCHED,
      },
    },
    {
      parts: {
        torso: { drawing: "leaning" },
        head: { drawing: "level" },
        nearArm: { drawing: "straight" },
        farArm: { drawing: "straight" },
        ...CROUCHED,
      },
    },
    {
      parts: {
        torso: { drawing: "leaning" },
        head: { drawing: "level" },
        nearArm: { drawing: "slanted" },
        farArm: { drawing: "slanted" },
        ...STANDING,
      },
    },
    {
      beats: 2,
      parts: {
        torso: { drawing: "upright" },
        head: { drawing: "level" },
        nearArm: { drawing: "bent" },
        farArm: { drawing: "bent" },
        ...STANDING,
      },
    },
  ],
  beatMs: 300,
  repeats: true,
  still: 1,
  weaponHand: "busy",
  holds: {},
} as const satisfies DescribedMovement;

/** The weapon points ahead from the knee the hand rests on. */
const WEAPON_AHEAD: WeaponPose = {
  drawing: "straight",
  turns: 1,
  shift: { forward: 1, up: -1 },
};

/**
 * The sword points ahead too, gripped right behind its guard. Ahead from the knee the wide head would reach
 * into the ground, so the pickaxe points back.
 */
const OWN_ON_KNEE: MovementImage["own"] = {
  sword: { ...AHEAD, shift: { forward: 0, up: -1 } },
  pickaxe: { ...BACK, shift: { forward: -3, up: 2 } },
};

const TWISTS_UP = {
  parts: {
    torso: { drawing: "leaning" },
    head: { drawing: "bowed" },
    nearArm: { drawing: "slanted" },
    farArm: { drawing: "bent" },
    ...CROUCHED,
  },
  weapon: WEAPON_AHEAD,
  own: OWN_ON_KNEE,
} as const satisfies MovementImage;

const TWISTS_DOWN = {
  shift: { forward: 1, up: 0 },
  parts: {
    torso: { drawing: "leaning" },
    head: { drawing: "bowed" },
    nearArm: { drawing: "slanted" },
    farArm: { drawing: "slanted" },
    ...CROUCHED,
  },
  weapon: WEAPON_AHEAD,
  own: OWN_ON_KNEE,
} as const satisfies MovementImage;

/** A mushroom: twisted out by the far hand in a crouch that does not rise, the near one on the knee. */
const MUSHROOM = {
  kind: "described",
  images: [TWISTS_DOWN, TWISTS_UP, TWISTS_DOWN, TWISTS_UP],
  beatMs: 350,
  repeats: true,
  still: 0,
  weaponHand: "free",
  holds: {},
} as const satisfies DescribedMovement;

/** A herb: plucked with one jerk and held up over the head to be looked at. */
const HERB = {
  kind: "described",
  images: [
    {
      beats: 4,
      parts: {
        torso: { drawing: "stooped" },
        head: { drawing: "bowed" },
        nearArm: { drawing: "straight" },
        farArm: { drawing: "straight", turns: 3 },
        ...STANDING,
      },
    },
    {
      parts: {
        torso: { drawing: "leaning" },
        head: { drawing: "level" },
        nearArm: { drawing: "straight", turns: 1 },
        farArm: { drawing: "slanted", turns: 3 },
        ...STANDING,
      },
    },
    {
      beats: 6,
      parts: {
        torso: { drawing: "upright" },
        head: { drawing: "raised" },
        nearArm: { drawing: "straight", turns: 2 },
        farArm: { drawing: "straight" },
        ...STANDING,
      },
    },
  ],
  beatMs: 150,
  repeats: true,
  still: 2,
  weaponHand: "busy",
  holds: {},
} as const satisfies DescribedMovement;

export const GATHERING_MOVEMENTS = {
  gatherSticks: STICKS,
  gatherBerries: BERRIES,
  gatherMoss: MOSS,
  gatherFibre: FIBRE,
  gatherStone: STONE,
  gatherMushroom: MUSHROOM,
  gatherHerb: HERB,
} as const satisfies Readonly<Record<string, DescribedMovement>>;

/** The movement of each resource. A test names a resource that has no row here. */
export const GATHERING_TARGETS = {
  stick: { movements: "gatherSticks" },
  berry: { movements: "gatherBerries" },
  moss: { movements: "gatherMoss" },
  fiber: { movements: "gatherFibre" },
  stone: { movements: "gatherStone" },
  mushroom: { movements: "gatherMushroom" },
  herb: { movements: "gatherHerb" },
  // The stone's movement until the ore has one of its own.
  ore: { movements: "gatherStone" },
} as const satisfies Partial<
  Record<ResourceId, Partial<PlayRow<keyof typeof GATHERING_MOVEMENTS>>>
>;
