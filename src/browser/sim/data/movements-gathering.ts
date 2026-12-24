/**
 * The movements with which a character gathers the resources, and the row of a play that gives each
 * resource its own (D-364). Both actions that gather take the same rows. The hands are empty: the
 * description of an image cannot say which side of a thing a hand that carries it shows, and what is
 * gathered flies to the character on its own (D-365).
 */
import type { DescribedMovement, MovementImage, PlayRow } from "./movements.js";
import type { ResourceId } from "./resources.js";

type Parts = MovementImage["parts"];

const STANDING = {
  nearLeg: { drawing: "straight" },
  farLeg: { drawing: "straight" },
} as const satisfies Partial<Parts>;

const CROUCHED = {
  nearLeg: { drawing: "bent" },
  farLeg: { drawing: "bent" },
} as const satisfies Partial<Parts>;

/** The far foot flat ahead and the near knee on the ground. */
const KNEELING = {
  nearLeg: { drawing: "bent", turns: 3 },
  farLeg: { drawing: "bent" },
} as const satisfies Partial<Parts>;

const ASTRIDE = {
  nearLeg: { drawing: "ahead" },
  farLeg: { drawing: "behind" },
} as const satisfies Partial<Parts>;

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
  holds: {},
} as const satisfies DescribedMovement;

const TWISTS_UP = {
  parts: {
    torso: { drawing: "leaning" },
    head: { drawing: "bowed" },
    nearArm: { drawing: "slanted" },
    farArm: { drawing: "bent" },
    ...CROUCHED,
  },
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
} as const satisfies MovementImage;

/** A mushroom: twisted out by the far hand in a crouch that does not rise, the near one on the knee. */
const MUSHROOM = {
  kind: "described",
  images: [TWISTS_DOWN, TWISTS_UP, TWISTS_DOWN, TWISTS_UP],
  beatMs: 350,
  repeats: true,
  still: 0,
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
} as const satisfies Partial<
  Record<ResourceId, Partial<PlayRow<keyof typeof GATHERING_MOVEMENTS>>>
>;
