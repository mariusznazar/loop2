/**
 * The movements of the actions that are neither of a fight nor a gathering, and the plays that give
 * each action its movement (D-720). Actions may share a movement and a held thing.
 */
import {
  ASTRIDE,
  ASTRIDE_FAR,
  CROUCHED,
  KNEELING,
  PASSING_FAR,
  PASSING_NEAR,
  SEATED_LEG_OUT,
  STANDING,
} from "./movement-legs.js";
import type {
  DescribedMovement,
  Hand,
  MovementImage,
  PartPose,
  Plays,
} from "./movements.js";
import {
  AHEAD,
  AT_SIDE,
  BACK,
  DOWN_AHEAD,
  DOWN_BEHIND,
  HANGS,
  RISES,
  SWORD_AT_SIDE,
  UP_AHEAD,
  UP_BEHIND,
} from "./ready-hands.js";

type Parts = MovementImage["parts"];
type Arm = PartPose<"nearArm"> & PartPose<"farArm">;

/** Where an arm points on a figure facing right. */
const DOWN: Arm = { drawing: "straight" };
const LOW: Arm = { drawing: "slanted" };
const LEVEL: Arm = { drawing: "straight", turns: 1 };
const HIGH: Arm = { drawing: "slanted", turns: 1 };
const BEHIND_LEVEL: Arm = { drawing: "straight", turns: 3 };
const BEHIND_LOW: Arm = { drawing: "slanted", turns: 3 };
/** The hand before the waist, before the brow, and under the chin. */
const WAIST: Arm = { drawing: "bent" };
const BROW: Arm = { drawing: "bent", turns: 1 };
const CHEST: Arm = { drawing: "folded" };

const image = (
  torso: Parts["torso"]["drawing"],
  head: Parts["head"]["drawing"],
  arms: Record<Hand, Arm>,
  legs: Pick<Parts, "nearLeg" | "farLeg">,
  things: MovementImage["things"],
  rest: Omit<MovementImage, "parts" | "things"> = {},
): MovementImage => ({
  parts: {
    torso: { drawing: torso },
    head: { drawing: head },
    nearArm: arms.near,
    farArm: arms.far,
    ...legs,
  },
  things,
  ...rest,
});

/** „Eksploruj”: looks ahead through a spyglass, lowers it and bends over the ground. */
const EXPLORES: DescribedMovement = {
  kind: "described",
  images: [
    image(
      "upright",
      "level",
      { near: BROW, far: HIGH },
      STANDING,
      { near: AHEAD },
      { beats: 6 },
    ),
    image(
      "leaning",
      "level",
      { near: BROW, far: HIGH },
      STANDING,
      { near: AHEAD },
      { beats: 5 },
    ),
    image(
      "upright",
      "level",
      { near: WAIST, far: DOWN },
      STANDING,
      { near: AHEAD },
      { beats: 2 },
    ),
    image(
      "stooped",
      "bowed",
      { near: BEHIND_LOW, far: LOW },
      STANDING,
      { near: BACK },
      { beats: 5 },
    ),
    image(
      "upright",
      "level",
      { near: WAIST, far: DOWN },
      STANDING,
      { near: AHEAD },
      { beats: 2 },
    ),
  ],
  beatMs: 250,
  repeats: true,
  still: 0,
  weaponHand: "busy",
  holds: { near: "spyglass" },
};

/**
 * Level ahead: the sword gripped right behind its guard, the pickaxe a pixel farther than the weapons, so
 * that the wide head clears the face.
 */
const OWN_AT_SIDE: MovementImage["own"] = {
  ...SWORD_AT_SIDE,
  pickaxe: { ...AHEAD, shift: { forward: 3, up: 0 } },
};

/** „Wędruj”: an even, calm step on a staff, which stands on the ground at each step. */
const WANDERS: DescribedMovement = {
  kind: "described",
  images: [
    image(
      "upright",
      "level",
      { near: DOWN, far: WAIST },
      ASTRIDE_FAR,
      {
        far: DOWN_AHEAD,
      },
      { weapon: AT_SIDE, own: OWN_AT_SIDE },
    ),
    image(
      "upright",
      "level",
      { near: DOWN, far: LOW },
      PASSING_NEAR,
      {
        far: HANGS,
      },
      { weapon: AT_SIDE, own: OWN_AT_SIDE },
    ),
    image(
      "upright",
      "level",
      { near: LOW, far: LOW },
      ASTRIDE,
      { far: HANGS },
      {
        weapon: { ...DOWN_AHEAD, shift: { forward: 1, up: 0 } },
        own: {
          sword: AHEAD,
          pickaxe: { ...DOWN_AHEAD, shift: { forward: 1, up: 1 } },
        },
      },
    ),
    image(
      "upright",
      "level",
      { near: DOWN, far: WAIST },
      PASSING_FAR,
      {
        far: HANGS,
      },
      { weapon: AT_SIDE, own: OWN_AT_SIDE },
    ),
  ],
  beatMs: 320,
  repeats: true,
  when: "both",
  still: 2,
  weaponHand: "free",
  holds: { far: "staff" },
};

/** „Wyrzuć”: turns a sack upside down and shakes it out, within the second the action takes. */
const EMPTIES_SACK: DescribedMovement = {
  kind: "described",
  images: [
    image("upright", "bowed", { near: WAIST, far: LOW }, STANDING, {
      far: RISES,
    }),
    image("upright", "level", { near: LEVEL, far: HIGH }, STANDING, {
      far: HANGS,
    }),
    image("leaning", "level", { near: LOW, far: LEVEL }, STANDING, {
      far: DOWN_AHEAD,
    }),
    image("upright", "level", { near: LEVEL, far: HIGH }, STANDING, {
      far: HANGS,
    }),
    image(
      "leaning",
      "level",
      { near: LOW, far: LEVEL },
      STANDING,
      { far: DOWN_AHEAD },
      { beats: 2 },
    ),
  ],
  beatMs: 160,
  repeats: true,
  still: 2,
  weaponHand: "busy",
  holds: { far: "sack" },
};

/** „Wytwórz — ognisko”: kneels and lays one stone after another in a ring. */
const LAYS_HEARTH: DescribedMovement = {
  kind: "described",
  images: [
    image(
      "leaning",
      "level",
      { near: CHEST, far: LOW },
      KNEELING,
      { near: HANGS, far: HANGS },
      { beats: 3 },
    ),
    image(
      "leaning",
      "bowed",
      { near: LEVEL, far: LOW },
      KNEELING,
      { near: HANGS, far: HANGS },
      { beats: 2 },
    ),
    image(
      "leaning",
      "bowed",
      { near: LOW, far: LOW },
      KNEELING,
      { far: DOWN_AHEAD },
      { beats: 2 },
    ),
    image(
      "leaning",
      "level",
      { near: BEHIND_LOW, far: LOW },
      KNEELING,
      { far: DOWN_AHEAD },
      { beats: 2 },
    ),
  ],
  beatMs: 260,
  repeats: true,
  still: 0,
  weaponHand: "busy",
  holds: { near: "hearthStone", far: "hearthRing" },
};

/**
 * „Zapal — ognisko”: leans over the hearth, a flame over the open hand stretched low above it. The
 * flame stands past the hand, since one straight over it lies on the face.
 */
const LIGHTS_HEARTH: DescribedMovement = {
  kind: "described",
  images: [
    image(
      "leaning",
      "level",
      { near: BEHIND_LOW, far: LOW },
      ASTRIDE,
      { far: RISES },
      { beats: 2, shift: { forward: 4, up: 0 }, weapon: UP_BEHIND },
    ),
    image(
      "leaning",
      "level",
      { near: BEHIND_LOW, far: LOW },
      ASTRIDE,
      { far: UP_AHEAD },
      { shift: { forward: 4, up: 0 }, weapon: UP_BEHIND },
    ),
    image(
      "stooped",
      "level",
      { near: BEHIND_LOW, far: LOW },
      ASTRIDE,
      { far: RISES },
      { beats: 2, shift: { forward: 4, up: 0 }, weapon: UP_BEHIND },
    ),
    image(
      "stooped",
      "level",
      { near: BEHIND_LOW, far: LOW },
      ASTRIDE,
      { far: UP_AHEAD },
      { shift: { forward: 4, up: 0 }, weapon: UP_BEHIND },
    ),
  ],
  beatMs: 260,
  repeats: true,
  still: 1,
  weaponHand: "free",
  holds: { far: "palmFlame" },
};

/** „Skrzesaj — ognisko”: on one knee over the hearth, strikes sparks onto a wisp of dry grass. */
const STRIKES_OVER_HEARTH: DescribedMovement = {
  kind: "described",
  images: [
    image("leaning", "bowed", { near: LEVEL, far: LOW }, KNEELING, {
      near: HANGS,
      far: AHEAD,
    }),
    image(
      "leaning",
      "bowed",
      { near: LOW, far: LOW },
      KNEELING,
      { near: DOWN_AHEAD, far: AHEAD },
      { shift: { forward: 1, up: 0 } },
    ),
  ],
  beatMs: 260,
  repeats: true,
  still: 1,
  weaponHand: "busy",
  holds: { near: "fireSteel", far: "dryGrass" },
};

/** „Zasil”: stoops to put a log into the fire and straightens up for the next. */
const FEEDS_FIRE: DescribedMovement = {
  kind: "described",
  images: [
    image(
      "upright",
      "level",
      { near: WAIST, far: WAIST },
      STANDING,
      { near: AHEAD },
      { beats: 2 },
    ),
    image("leaning", "level", { near: LOW, far: LOW }, ASTRIDE, {
      near: AHEAD,
    }),
    image(
      "stooped",
      "bowed",
      { near: LEVEL, far: LOW },
      ASTRIDE,
      { near: AHEAD },
      { beats: 3 },
    ),
    image("stooped", "bowed", { near: LOW, far: LOW }, ASTRIDE, {}),
    image(
      "upright",
      "level",
      { near: BEHIND_LOW, far: DOWN },
      STANDING,
      {},
      { beats: 2 },
    ),
  ],
  beatMs: 260,
  repeats: true,
  still: 2,
  weaponHand: "busy",
  holds: { near: "splitLog" },
};

/**
 * „Zapal”: a hand comes to the end of a branch, and the branch goes up burning. Its slanted drawing is
 * the branch not lit yet. It goes no higher than the hat, since the badge of the action stands over the
 * head.
 */
const LIGHTS_BRANCH: DescribedMovement = {
  kind: "described",
  images: [
    image(
      "upright",
      "level",
      { near: LOW, far: DOWN },
      STANDING,
      { far: UP_AHEAD },
      { beats: 2 },
    ),
    image(
      "upright",
      "bowed",
      { near: LEVEL, far: DOWN },
      STANDING,
      { far: UP_AHEAD },
      { beats: 3 },
    ),
    image(
      "upright",
      "level",
      { near: DOWN, far: LEVEL },
      STANDING,
      { far: RISES },
      { beats: 5 },
    ),
  ],
  beatMs: 260,
  repeats: true,
  still: 2,
  weaponHand: "busy",
  holds: { far: "burningBranch" },
};

/** „Skrzesaj”: crouches and strikes sparks onto the wrapped end of a branch held out ahead. */
const STRIKES_ON_BRANCH: DescribedMovement = {
  kind: "described",
  images: [
    image("upright", "level", { near: HIGH, far: LOW }, CROUCHED, {
      near: HANGS,
      far: UP_AHEAD,
    }),
    image("leaning", "bowed", { near: LEVEL, far: LOW }, CROUCHED, {
      near: DOWN_AHEAD,
      far: UP_AHEAD,
    }),
  ],
  beatMs: 300,
  repeats: true,
  still: 1,
  weaponHand: "busy",
  holds: { near: "fireSteel", far: "tinderBranch" },
};

/** „Zjedz”: seated, a hand goes from the bowl to the mouth. */
const EATS: DescribedMovement = {
  kind: "described",
  images: [
    image(
      "leaning",
      "bowed",
      { near: LEVEL, far: LOW },
      CROUCHED,
      { far: HANGS },
      { beats: 2 },
    ),
    image("upright", "level", { near: LEVEL, far: WAIST }, CROUCHED, {
      near: RISES,
      far: HANGS,
    }),
    image(
      "upright",
      "raised",
      { near: CHEST, far: WAIST },
      CROUCHED,
      { near: RISES, far: HANGS },
      { beats: 3 },
    ),
  ],
  beatMs: 260,
  repeats: true,
  still: 1,
  weaponHand: "busy",
  holds: { near: "berryBite", far: "bowl" },
};

/** The far arm before the legs, and before the torso. */
const FAR_ARM_BEFORE_LEGS = [
  "farLeg",
  "nearLeg",
  "farArm",
  "torso",
  "head",
  "nearArm",
] as const;
const FAR_ARM_BEFORE_BODY = [
  "farLeg",
  "nearLeg",
  "torso",
  "farArm",
  "head",
  "nearArm",
] as const;

/** „Opatrz”: seated with a leg out, winds a dressing round it. */
const TENDS: DescribedMovement = {
  kind: "described",
  images: [
    image(
      "leaning",
      "bowed",
      { near: WAIST, far: LEVEL },
      SEATED_LEG_OUT,
      { far: HANGS },
      { order: FAR_ARM_BEFORE_LEGS },
    ),
    image(
      "leaning",
      "bowed",
      { near: LOW, far: LOW },
      SEATED_LEG_OUT,
      { far: HANGS },
      { order: FAR_ARM_BEFORE_LEGS },
    ),
    image("leaning", "bowed", { near: LOW, far: LOW }, SEATED_LEG_OUT, {
      far: HANGS,
    }),
    image("upright", "bowed", { near: WAIST, far: LEVEL }, SEATED_LEG_OUT, {
      far: HANGS,
    }),
  ],
  beatMs: 280,
  repeats: true,
  still: 1,
  weaponHand: "busy",
  holds: { far: "bandage" },
};

/**
 * „Załóż”: draws a belt round the waist and stands with it buckled, once and within a second. The
 * slanted drawing of the belt is the belt worn.
 */
const PUTS_ON: DescribedMovement = {
  kind: "described",
  images: [
    image(
      "upright",
      "level",
      { near: LOW, far: LEVEL },
      STANDING,
      { far: HANGS },
      { beats: 2 },
    ),
    image(
      "upright",
      "bowed",
      { near: BEHIND_LOW, far: LOW },
      STANDING,
      { far: BACK },
      { beats: 2 },
    ),
    image(
      "upright",
      "level",
      { near: BEHIND_LOW, far: BEHIND_LOW },
      STANDING,
      { near: DOWN_AHEAD },
      { beats: 2 },
    ),
  ],
  beatMs: 150,
  repeats: false,
  still: 1,
  weaponHand: "busy",
  holds: { near: "belt", far: "belt" },
};

/** „Wytwórz”: on one knee, swings a hammer from over the head onto a block. */
const HAMMERS: DescribedMovement = {
  kind: "described",
  images: [
    image(
      "upright",
      "level",
      { near: BROW, far: LOW },
      KNEELING,
      { near: UP_BEHIND, far: HANGS },
      { beats: 3 },
    ),
    image("upright", "bowed", { near: LEVEL, far: LOW }, KNEELING, {
      near: UP_AHEAD,
      far: HANGS,
    }),
    image(
      "leaning",
      "bowed",
      { near: CHEST, far: LOW },
      KNEELING,
      { near: AHEAD, far: DOWN_AHEAD },
      { beats: 2 },
    ),
  ],
  beatMs: 130,
  repeats: true,
  still: 0,
  weaponHand: "busy",
  holds: { near: "hammer", far: "woodBlock" },
};

/**
 * „Odłup” and „Rozłup”: the swing of „Wytwórz” with the pickaxe of the main hand. The far hand holds
 * nothing, since what is struck is the rock, the prop the character turns to (D-720).
 */
const PICKS: DescribedMovement = { ...HAMMERS, holds: { near: "pickaxe" } };

/** „Napraw”: seated, winds a cord round and round a handle. */
const BINDS_HANDLE: DescribedMovement = {
  kind: "described",
  images: [
    image("leaning", "bowed", { near: WAIST, far: LOW }, CROUCHED, {
      near: AHEAD,
      far: UP_AHEAD,
    }),
    image("upright", "bowed", { near: LOW, far: LOW }, CROUCHED, {
      near: AHEAD,
      far: UP_AHEAD,
    }),
    image("upright", "level", { near: LEVEL, far: LOW }, CROUCHED, {
      near: AHEAD,
      far: UP_AHEAD,
    }),
    image("upright", "level", { near: HIGH, far: LOW }, CROUCHED, {
      near: AHEAD,
      far: UP_AHEAD,
    }),
  ],
  beatMs: 220,
  repeats: true,
  still: 0,
  weaponHand: "busy",
  holds: { near: "cordBall", far: "cordedHandle" },
};

/** „Naostrz”: kneels and draws the blade of a hatchet or a pickaxe to and fro over a whetstone. */
const SHARPENS: DescribedMovement = {
  kind: "described",
  images: [
    image("leaning", "bowed", { near: CHEST, far: LOW }, KNEELING, {
      near: AHEAD,
      far: HANGS,
    }),
    image("leaning", "bowed", { near: LEVEL, far: LOW }, KNEELING, {
      near: AHEAD,
      far: HANGS,
    }),
  ],
  beatMs: 240,
  repeats: true,
  still: 0,
  weaponHand: "busy",
  holds: { near: "hatchet", far: "whetstone" },
};

/** „Załataj”: seated, the hand with the needle draws the thread high up and comes back. */
const SEWS: DescribedMovement = {
  kind: "described",
  images: [
    image(
      "leaning",
      "bowed",
      { near: WAIST, far: LEVEL },
      CROUCHED,
      { near: HANGS, far: DOWN_BEHIND },
      { beats: 2 },
    ),
    image("upright", "bowed", { near: WAIST, far: LEVEL }, CROUCHED, {
      near: HANGS,
      far: HANGS,
    }),
    image(
      "upright",
      "level",
      { near: WAIST, far: HIGH },
      CROUCHED,
      { near: HANGS, far: HANGS },
      { beats: 3 },
    ),
    image("upright", "bowed", { near: WAIST, far: LEVEL }, CROUCHED, {
      near: HANGS,
      far: HANGS,
    }),
  ],
  beatMs: 240,
  repeats: true,
  still: 2,
  weaponHand: "busy",
  holds: { near: "clothPiece", far: "needle" },
};

/** „Otul”: spreads the arms with a band of warm light and folds them over the chest. */
const WRAPS: DescribedMovement = {
  kind: "described",
  images: [
    image(
      "upright",
      "raised",
      { near: BEHIND_LEVEL, far: LEVEL },
      STANDING,
      { near: HANGS, far: HANGS },
      { beats: 3 },
    ),
    image("upright", "level", { near: CHEST, far: LEVEL }, STANDING, {
      near: DOWN_BEHIND,
      far: HANGS,
    }),
    image(
      "upright",
      "bowed",
      { near: CHEST, far: CHEST },
      STANDING,
      { near: DOWN_BEHIND, far: DOWN_BEHIND },
      { beats: 4, order: FAR_ARM_BEFORE_BODY },
    ),
  ],
  beatMs: 260,
  repeats: true,
  still: 0,
  weaponHand: "busy",
  holds: { near: "lightRibbon", far: "lightRibbon" },
};

/** „Wyczuj”: stands still with the hand level ahead, and only the forked rod in it dips. */
const SENSES: DescribedMovement = {
  kind: "described",
  images: [
    image(
      "upright",
      "level",
      { near: LEVEL, far: DOWN },
      STANDING,
      { near: AHEAD },
      { beats: 5 },
    ),
    image("upright", "level", { near: LEVEL, far: DOWN }, STANDING, {
      near: DOWN_AHEAD,
    }),
    image("upright", "level", { near: LEVEL, far: DOWN }, STANDING, {
      near: AHEAD,
    }),
    image(
      "upright",
      "level",
      { near: LEVEL, far: DOWN },
      STANDING,
      { near: DOWN_AHEAD },
      { beats: 2 },
    ),
  ],
  beatMs: 170,
  repeats: true,
  still: 0,
  weaponHand: "busy",
  holds: { near: "dowsingRod" },
};

/** „Odnów”: holds a handle upright and passes a ball of light along it. */
const RENEWS: DescribedMovement = {
  kind: "described",
  images: [
    image(
      "upright",
      "bowed",
      { near: LOW, far: LEVEL },
      STANDING,
      { near: AHEAD, far: RISES },
      { beats: 2 },
    ),
    image("upright", "level", { near: LEVEL, far: LEVEL }, STANDING, {
      near: AHEAD,
      far: RISES,
    }),
    image("upright", "level", { near: HIGH, far: LEVEL }, STANDING, {
      near: AHEAD,
      far: RISES,
    }),
    image("upright", "level", { near: LEVEL, far: LEVEL }, STANDING, {
      near: AHEAD,
      far: RISES,
    }),
  ],
  beatMs: 320,
  repeats: true,
  still: 1,
  weaponHand: "busy",
  holds: { near: "lightOrb", far: "plainHandle" },
};

export const DOING_MOVEMENTS = {
  explore: EXPLORES,
  wander: WANDERS,
  emptySack: EMPTIES_SACK,
  layHearth: LAYS_HEARTH,
  lightHearth: LIGHTS_HEARTH,
  strikeOverHearth: STRIKES_OVER_HEARTH,
  feedFire: FEEDS_FIRE,
  lightBranch: LIGHTS_BRANCH,
  strikeOnBranch: STRIKES_ON_BRANCH,
  eat: EATS,
  tend: TENDS,
  putOn: PUTS_ON,
  hammer: HAMMERS,
  pick: PICKS,
  bindHandle: BINDS_HANDLE,
  sharpen: SHARPENS,
  sew: SEWS,
  wrap: WRAPS,
  sense: SENSES,
  renew: RENEWS,
} satisfies Readonly<Record<string, DescribedMovement>>;

/**
 * The movement of each action. A test names an action outside a fight that has no row here. `run` is the
 * ordinary step, from the sheet that every character has.
 */
export const DOING_PLAYS = {
  explore: { movements: "explore" },
  wander: { movements: "wander" },
  walkTo: { movements: { way: "run", place: "run" } },
  walkToCampfire: { movements: { way: "run", place: "run" } },
  walkToFurnace: { movements: { way: "run", place: "run" } },
  walkToWanderers: { movements: { way: "run", place: "run" } },
  walkToCamp: { movements: { way: "run", place: "run" } },
  drop: { movements: "emptySack" },
  craftCampfire: { movements: "layHearth" },
  lightCampfire: { movements: "lightHearth" },
  flintCampfire: { movements: "strikeOverHearth" },
  lanternCampfire: {
    movements: "strikeOverHearth",
    things: { near: "lantern" },
  },
  feedCampfire: { movements: "feedFire" },
  lightFurnace: { movements: "strikeOverHearth" },
  feedFurnace: { movements: "feedFire" },
  rekindleFurnace: { movements: "feedFire" },
  lightItem: { movements: "lightBranch" },
  flintItem: { movements: "strikeOnBranch" },
  eat: { movements: "eat" },
  // The stoop of „Zasil” hands a portion down to them; its one prop stands for every food (D-720).
  feed: { movements: "feedFire", things: { near: "berryBite" } },
  tend: {
    movements: "tend",
    targets: { poultice: { things: { far: "poultice" } } },
  },
  equip: { movements: "putOn" },
  craft: { movements: "hammer" },
  reforge: { movements: "hammer" },
  repair: { movements: "bindHandle" },
  sharpen: {
    movements: "sharpen",
    targets: {
      pickaxe: { things: { near: "pickaxe" } },
      ironPickaxe: { things: { near: "ironPickaxe" } },
    },
  },
  chip: { movements: "pick", turnsToProp: true },
  split: { movements: "pick", turnsToProp: true },
  patch: { movements: "sew" },
  wrap: { movements: "wrap" },
  sense: { movements: "sense" },
  renew: { movements: "renew" },
  enchantFlame: { movements: "wrap" },
  enchantEmber: { movements: "wrap" },
  enchantFrost: { movements: "wrap" },
  enchantWarmth: { movements: "wrap" },
} as const satisfies Plays<keyof typeof DOING_MOVEMENTS | "run">;
