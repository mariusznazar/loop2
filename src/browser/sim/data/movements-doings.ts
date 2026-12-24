/**
 * The movements of the actions that are neither of a fight nor a gathering, and the plays that give
 * each action its own (D-720), but for the four „Zaklnij”, which repeat those of „Otul”. Each other
 * action differs from every other by the thing in the hand and by the whole body, since the hands alone
 * are too small to be told apart on a phone.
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
  ThingPose,
} from "./movements.js";

type Parts = MovementImage["parts"];
type Arm = PartPose<"nearArm"> & PartPose<"farArm">;

/** Where an arm points on a figure facing right. */
const DOWN: Arm = { drawing: "straight" };
const LOW: Arm = { drawing: "slanted" };
const LEVEL: Arm = { drawing: "straight", turns: 1 };
const HIGH: Arm = { drawing: "slanted", turns: 1 };
const BEHIND_HIGH: Arm = { drawing: "slanted", turns: 2 };
const BEHIND_LEVEL: Arm = { drawing: "straight", turns: 3 };
const BEHIND_LOW: Arm = { drawing: "slanted", turns: 3 };
/** The hand before the waist, before the brow, and under the chin. */
const WAIST: Arm = { drawing: "bent" };
const BROW: Arm = { drawing: "bent", turns: 1 };
const CHEST: Arm = { drawing: "folded" };

/** Where a held thing points; one that has no way of its own hangs. */
const HANGS: ThingPose = { drawing: "straight" };
const AHEAD: ThingPose = { drawing: "straight", turns: 1 };
const RISES: ThingPose = { drawing: "straight", turns: 2 };
const BACK: ThingPose = { drawing: "straight", turns: 3 };
const DOWN_AHEAD: ThingPose = { drawing: "slanted" };
const UP_AHEAD: ThingPose = { drawing: "slanted", turns: 1 };
const UP_BEHIND: ThingPose = { drawing: "slanted", turns: 2 };
const DOWN_BEHIND: ThingPose = { drawing: "slanted", turns: 3 };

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
  holds: { near: "spyglass" },
};

/** „Wędruj”: an even, calm step on a staff, which stands on the ground at each step. */
const WANDERS: DescribedMovement = {
  kind: "described",
  images: [
    image("upright", "level", { near: DOWN, far: WAIST }, ASTRIDE_FAR, {
      far: DOWN_AHEAD,
    }),
    image("upright", "level", { near: DOWN, far: LOW }, PASSING_NEAR, {
      far: HANGS,
    }),
    image("upright", "level", { near: LOW, far: LOW }, ASTRIDE, { far: HANGS }),
    image("upright", "level", { near: DOWN, far: WAIST }, PASSING_FAR, {
      far: HANGS,
    }),
  ],
  beatMs: 320,
  repeats: true,
  when: "both",
  still: 2,
  holds: { far: "staff" },
};

/**
 * „Idź”: a quick step, a hand reaching ahead and an empty basket in the other behind. The hand reaches
 * low, since a level arm lies over the face like a spyglass.
 */
const WALKS_FOR: DescribedMovement = {
  kind: "described",
  images: [
    image("leaning", "level", { near: BEHIND_LOW, far: LOW }, ASTRIDE, {
      near: HANGS,
    }),
    image(
      "leaning",
      "level",
      { near: BEHIND_LOW, far: LOW },
      PASSING_FAR,
      { near: HANGS },
      { shift: { forward: 0, up: 1 } },
    ),
    image("leaning", "level", { near: BEHIND_LOW, far: LOW }, ASTRIDE_FAR, {
      near: HANGS,
    }),
    image(
      "leaning",
      "level",
      { near: BEHIND_LOW, far: LOW },
      PASSING_NEAR,
      { near: HANGS },
      { shift: { forward: 0, up: 1 } },
    ),
  ],
  beatMs: 150,
  repeats: true,
  when: "both",
  still: 0,
  holds: { near: "basket" },
};

/** The bundle lies on the back, so the arm that holds it is drawn before the head. */
const LOADED = [
  "farArm",
  "farLeg",
  "nearLeg",
  "torso",
  "nearArm",
  "head",
] as const;

/** „Idź — ognisko”: a stooped, heavy step under a bundle of brushwood. */
const CARRIES_WOOD: DescribedMovement = {
  kind: "described",
  images: [
    image(
      "stooped",
      "level",
      { near: BEHIND_HIGH, far: LOW },
      ASTRIDE,
      { near: HANGS },
      { order: LOADED },
    ),
    image(
      "stooped",
      "level",
      { near: BEHIND_HIGH, far: DOWN },
      PASSING_FAR,
      { near: HANGS },
      { order: LOADED },
    ),
    image(
      "stooped",
      "level",
      { near: BEHIND_HIGH, far: LOW },
      ASTRIDE_FAR,
      { near: HANGS },
      { order: LOADED },
    ),
    image(
      "stooped",
      "level",
      { near: BEHIND_HIGH, far: DOWN },
      PASSING_NEAR,
      { near: HANGS },
      { order: LOADED },
    ),
  ],
  beatMs: 420,
  repeats: true,
  when: "both",
  still: 0,
  holds: { near: "brushwood" },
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
      { beats: 2, shift: { forward: 4, up: 0 } },
    ),
    image(
      "leaning",
      "level",
      { near: BEHIND_LOW, far: LOW },
      ASTRIDE,
      { far: UP_AHEAD },
      { shift: { forward: 4, up: 0 } },
    ),
    image(
      "stooped",
      "level",
      { near: BEHIND_LOW, far: LOW },
      ASTRIDE,
      { far: RISES },
      { beats: 2, shift: { forward: 4, up: 0 } },
    ),
    image(
      "stooped",
      "level",
      { near: BEHIND_LOW, far: LOW },
      ASTRIDE,
      { far: UP_AHEAD },
      { shift: { forward: 4, up: 0 } },
    ),
  ],
  beatMs: 260,
  repeats: true,
  still: 1,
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
  still: 2,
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
  holds: { near: "hammer", far: "woodBlock" },
};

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
  holds: { near: "cordBall", far: "cordedHandle" },
};

/** „Naostrz”: kneels and draws the blade of a hatchet to and fro over a whetstone. */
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
  holds: { near: "lightOrb", far: "plainHandle" },
};

export const DOING_MOVEMENTS = {
  explore: EXPLORES,
  wander: WANDERS,
  walkFor: WALKS_FOR,
  carryWood: CARRIES_WOOD,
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
  bindHandle: BINDS_HANDLE,
  sharpen: SHARPENS,
  sew: SEWS,
  wrap: WRAPS,
  sense: SENSES,
  renew: RENEWS,
} satisfies Readonly<Record<string, DescribedMovement>>;

/** The movement of each action. A test names an action outside a fight that has no row here. */
export const DOING_PLAYS = {
  explore: { movements: "explore" },
  wander: { movements: "wander" },
  walkTo: { movements: "walkFor" },
  walkToCampfire: { movements: "carryWood" },
  drop: { movements: "emptySack" },
  craftCampfire: { movements: "layHearth" },
  lightCampfire: { movements: "lightHearth" },
  flintCampfire: { movements: "strikeOverHearth" },
  feedCampfire: { movements: "feedFire" },
  lightItem: { movements: "lightBranch" },
  flintItem: { movements: "strikeOnBranch" },
  eat: { movements: "eat" },
  tend: {
    movements: "tend",
    targets: { poultice: { things: { far: "poultice" } } },
  },
  equip: { movements: "putOn" },
  craft: { movements: "hammer" },
  repair: { movements: "bindHandle" },
  sharpen: { movements: "sharpen" },
  patch: { movements: "sew" },
  wrap: { movements: "wrap" },
  sense: { movements: "sense" },
  renew: { movements: "renew" },
  // The four „Zaklnij” repeat the movement of „Otul”, with its thing (D-720).
  enchantFlame: { movements: "wrap" },
  enchantEmber: { movements: "wrap" },
  enchantFrost: { movements: "wrap" },
  enchantWarmth: { movements: "wrap" },
} as const satisfies Plays<keyof typeof DOING_MOVEMENTS>;
