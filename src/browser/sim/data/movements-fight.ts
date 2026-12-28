/**
 * The character's movements of a fight and their plays: one for each action of a fight and one for each
 * state of the character that is no action (D-720, D-833). „Załóż”, which a fight holds too, stands with
 * the actions outside a fight in `movements-doings.ts`. Each
 * differs from the others by the shape of the whole body, since a hand takes a few pixels and is not
 * told apart on a phone. An action plays once and ends on the place it began at, so that the next turn
 * starts from there; a blow and a kick leap over the gap to the creature and back.
 */
import type { ItemDef, TargetProperty } from "./items.js";
import { ITEMS } from "./items.js";
import { ASTRIDE, CROUCHED, KNEELING, STANDING } from "./movement-legs.js";
import type {
  DescribedMovement,
  Hand,
  MovementImage,
  PartPose,
  PlayRow,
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
  UP_BEHIND,
} from "./ready-hands.js";

type Parts = MovementImage["parts"];
type Arm = PartPose<"nearArm"> & PartPose<"farArm">;
type Legs = Pick<Parts, "nearLeg" | "farLeg">;

/** Where an arm points on a figure facing right. */
const DOWN: Arm = { drawing: "straight" };
const LOW: Arm = { drawing: "slanted" };
const LEVEL: Arm = { drawing: "straight", turns: 1 };
const HIGH: Arm = { drawing: "slanted", turns: 1 };
const BEHIND_HIGH: Arm = { drawing: "slanted", turns: 2 };
const BEHIND_LEVEL: Arm = { drawing: "straight", turns: 3 };
const BEHIND_LOW: Arm = { drawing: "slanted", turns: 3 };
/** The hand before the waist, and under the chin. */
const WAIST: Arm = { drawing: "bent" };
const CHEST: Arm = { drawing: "folded" };

/** The near knee lifted to the waist, and the same leg thrown out level. */
const KNEE_UP: Legs = {
  nearLeg: { drawing: "bent" },
  farLeg: { drawing: "straight" },
};
const LEG_OUT: Legs = {
  nearLeg: { drawing: "straight", turns: 1 },
  farLeg: { drawing: "straight" },
};

/** The near arm, and the thing in its hand, behind the head, so that they leave the face free (D-832). */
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

const image = (
  torso: Parts["torso"]["drawing"],
  head: Parts["head"]["drawing"],
  arms: Record<Hand, Arm>,
  legs: Legs,
  rest: Omit<MovementImage, "parts"> = {},
): MovementImage => ({
  parts: {
    torso: { drawing: torso },
    head: { drawing: head },
    nearArm: arms.near,
    farArm: arms.far,
    ...legs,
  },
  ...rest,
});

/** An image with the near arm and its thing behind the head. */
const fighting = (...given: Parameters<typeof image>): MovementImage => ({
  order: FACE_FREE,
  ...image(...given),
});

/** Off the place by whole pixels: ahead and up. */
const shift = (forward: number, up = 0) => ({ forward, up });

/** „Uderz”: leaps in with the weapon over the shoulder and cuts it down on the creature. */
const STRIKES: DescribedMovement = {
  kind: "described",
  images: [
    fighting("upright", "level", { near: BEHIND_HIGH, far: LOW }, ASTRIDE, {
      beats: 2,
      things: { near: UP_BEHIND },
    }),
    fighting("upright", "level", { near: BEHIND_HIGH, far: LOW }, KNEE_UP, {
      shift: shift(8, 4),
      things: { near: UP_BEHIND },
    }),
    fighting("leaning", "level", { near: LEVEL, far: BEHIND_LOW }, ASTRIDE, {
      beats: 3,
      shift: shift(14),
      things: { near: DOWN_AHEAD },
    }),
    fighting("upright", "level", { near: LOW, far: LOW }, KNEE_UP, {
      shift: shift(6, 2),
      things: { near: DOWN_AHEAD },
    }),
    fighting("upright", "level", { near: WAIST, far: WAIST }, STANDING, {
      things: { near: UP_AHEAD },
    }),
  ],
  beatMs: 50,
  repeats: false,
  still: 2,
  weaponHand: "busy",
  holds: { near: null },
};

/** „Kopnij”: a leg thrown out level at the creature, both arms flung back. */
const KICKS: DescribedMovement = {
  kind: "described",
  images: [
    fighting("leaning", "level", { near: WAIST, far: WAIST }, KNEE_UP, {
      beats: 2,
      shift: shift(5, 2),
      weapon: DOWN_AHEAD,
    }),
    fighting(
      "upright",
      "level",
      { near: BEHIND_LEVEL, far: BEHIND_LOW },
      LEG_OUT,
      { beats: 4, shift: shift(14), order: LEG_FREE, weapon: DOWN_BEHIND },
    ),
    fighting("upright", "level", { near: DOWN, far: DOWN }, KNEE_UP, {
      shift: shift(6, 2),
      weapon: AT_SIDE,
      own: SWORD_AT_SIDE,
    }),
    fighting("upright", "level", { near: DOWN, far: DOWN }, STANDING, {
      weapon: AT_SIDE,
      own: SWORD_AT_SIDE,
    }),
  ],
  beatMs: 50,
  repeats: false,
  still: 0,
  weaponHand: "free",
  holds: {},
};

/** „Odskocz”: springs up and back, lands in a deep crouch and comes back. */
const DODGES: DescribedMovement = {
  kind: "described",
  images: [
    fighting("leaning", "level", { near: LEVEL, far: LEVEL }, CROUCHED, {
      beats: 2,
      shift: shift(-8, 9),
      weapon: DOWN_AHEAD,
    }),
    fighting("stooped", "level", { near: LOW, far: LEVEL }, CROUCHED, {
      beats: 4,
      shift: shift(-15),
      weapon: { ...UP_AHEAD, shift: shift(1, 1) },
    }),
    fighting("leaning", "level", { near: DOWN, far: LOW }, ASTRIDE, {
      shift: shift(-7),
      weapon: AT_SIDE,
      own: SWORD_AT_SIDE,
    }),
    fighting("upright", "level", { near: DOWN, far: DOWN }, STANDING, {
      weapon: AT_SIDE,
      own: SWORD_AT_SIDE,
    }),
  ],
  beatMs: 50,
  repeats: false,
  still: 1,
  weaponHand: "free",
  holds: {},
};

/** „Iskra”: a lunge like a fencer's, one hand thrust out and the other thrown back. */
const SPARKS: DescribedMovement = {
  kind: "described",
  images: [
    fighting("upright", "level", { near: BEHIND_LEVEL, far: WAIST }, STANDING, {
      beats: 2,
      weapon: DOWN_BEHIND,
    }),
    fighting("leaning", "level", { near: BEHIND_HIGH, far: LEVEL }, ASTRIDE, {
      beats: 5,
      shift: shift(4),
      weapon: UP_BEHIND,
    }),
    fighting("upright", "level", { near: DOWN, far: LOW }, STANDING, {
      weapon: AT_SIDE,
      own: SWORD_AT_SIDE,
    }),
  ],
  beatMs: 50,
  repeats: false,
  still: 1,
  weaponHand: "free",
  holds: {},
};

/** „Podmuch”: stooped with both arms far behind the back, then flings the wind ahead with both. */
const GUSTS: DescribedMovement = {
  kind: "described",
  images: [
    fighting(
      "stooped",
      "level",
      { near: BEHIND_LEVEL, far: BEHIND_LEVEL },
      ASTRIDE,
      { beats: 3, weapon: DOWN_BEHIND },
    ),
    fighting("leaning", "level", { near: LOW, far: LOW }, ASTRIDE, {
      weapon: UP_AHEAD,
    }),
    fighting("upright", "raised", { near: LEVEL, far: HIGH }, ASTRIDE, {
      beats: 3,
      shift: shift(3),
      weapon: DOWN_AHEAD,
    }),
    fighting("upright", "level", { near: DOWN, far: DOWN }, STANDING, {
      weapon: AT_SIDE,
      own: SWORD_AT_SIDE,
    }),
  ],
  beatMs: 50,
  repeats: false,
  still: 0,
  weaponHand: "free",
  holds: {},
};

/** „Zawierucha”: rises off the ground and whirls with the arms spread wide. */
const WHIRLS: DescribedMovement = {
  kind: "described",
  images: [
    fighting("upright", "level", { near: BEHIND_LEVEL, far: LEVEL }, STANDING, {
      beats: 2,
      shift: shift(0, 4),
      weapon: DOWN_BEHIND,
    }),
    fighting("upright", "level", { near: BEHIND_LOW, far: HIGH }, KNEE_UP, {
      shift: shift(0, 7),
      weapon: DOWN_BEHIND,
    }),
    fighting(
      "upright",
      "raised",
      { near: BEHIND_LEVEL, far: LEVEL },
      STANDING,
      {
        beats: 2,
        shift: shift(0, 9),
        weapon: DOWN_BEHIND,
      },
    ),
    fighting("upright", "level", { near: BEHIND_HIGH, far: LOW }, KNEE_UP, {
      shift: shift(0, 7),
      weapon: UP_BEHIND,
    }),
    fighting("upright", "level", { near: BEHIND_LEVEL, far: LEVEL }, STANDING, {
      shift: shift(0, 3),
      weapon: DOWN_BEHIND,
    }),
    fighting("upright", "level", { near: DOWN, far: DOWN }, STANDING, {
      weapon: AT_SIDE,
      own: SWORD_AT_SIDE,
    }),
  ],
  beatMs: 50,
  repeats: false,
  still: 2,
  weaponHand: "free",
  holds: {},
};

/** „Żar”: gathers the fire with both arms high and hurls it down at the creature. */
const HURLS_FIRE: DescribedMovement = {
  kind: "described",
  images: [
    fighting("upright", "raised", { near: BEHIND_HIGH, far: HIGH }, STANDING, {
      beats: 4,
      shift: shift(0, 3),
      weapon: DOWN_BEHIND,
    }),
    fighting("stooped", "bowed", { near: LOW, far: LEVEL }, ASTRIDE, {
      beats: 3,
      shift: shift(3),
      weapon: AHEAD,
    }),
    fighting("upright", "level", { near: DOWN, far: DOWN }, STANDING, {
      weapon: AT_SIDE,
      own: SWORD_AT_SIDE,
    }),
  ],
  beatMs: 50,
  repeats: false,
  still: 0,
  weaponHand: "free",
  holds: {},
};

/** „Szron”: drops to a knee and lays a hand on the ground, from which the frost runs. */
const FREEZES: DescribedMovement = {
  kind: "described",
  images: [
    fighting("upright", "level", { near: LEVEL, far: DOWN }, KNEE_UP, {
      weapon: DOWN_AHEAD,
      own: { sword: UP_AHEAD },
    }),
    fighting("stooped", "bowed", { near: DOWN, far: BEHIND_LEVEL }, KNEELING, {
      beats: 6,
      weapon: { ...AHEAD, shift: shift(1, 1) },
      own: { sword: AHEAD, pickaxe: { ...UP_BEHIND, shift: shift(1, 1) } },
    }),
    fighting("upright", "level", { near: DOWN, far: DOWN }, STANDING, {
      weapon: AT_SIDE,
      own: SWORD_AT_SIDE,
    }),
  ],
  beatMs: 50,
  repeats: false,
  still: 1,
  weaponHand: "free",
  holds: {},
};

/**
 * „Ucisk”: sinks down with a straight back and presses the thing to the wound with both hands, twice. The
 * straight back tells it from a blow held off, which leans forward.
 */
const PRESSES: DescribedMovement = {
  kind: "described",
  images: [
    fighting("upright", "bowed", { near: CHEST, far: LOW }, CROUCHED, {
      things: { near: HANGS },
    }),
    fighting("upright", "bowed", { near: CHEST, far: CHEST }, CROUCHED, {
      beats: 3,
      things: { near: HANGS },
    }),
    fighting("upright", "bowed", { near: CHEST, far: LOW }, CROUCHED, {
      things: { near: HANGS },
    }),
    fighting("upright", "bowed", { near: CHEST, far: CHEST }, CROUCHED, {
      beats: 2,
      things: { near: HANGS },
    }),
    fighting("upright", "level", { near: DOWN, far: DOWN }, STANDING),
  ],
  beatMs: 50,
  repeats: false,
  still: 1,
  weaponHand: "busy",
  holds: { near: null },
};

/** A blow taken: thrown back with the far arm flung up and the chin in the air. */
const TAKES_HIT: DescribedMovement = {
  kind: "described",
  images: [
    fighting("upright", "raised", { near: LEVEL, far: HIGH }, ASTRIDE, {
      beats: 2,
      shift: shift(-5, 2),
      weapon: UP_AHEAD,
    }),
    fighting("upright", "raised", { near: BEHIND_LOW, far: LOW }, ASTRIDE, {
      beats: 4,
      shift: shift(-7),
      weapon: DOWN_BEHIND,
      own: {
        sword: { ...DOWN_BEHIND, shift: shift(0, 1) },
        pickaxe: { ...DOWN_BEHIND, shift: shift(0, 2) },
      },
    }),
    fighting("leaning", "bowed", { near: DOWN, far: DOWN }, STANDING, {
      shift: shift(-3),
      weapon: AT_SIDE,
      own: SWORD_AT_SIDE,
    }),
    fighting("upright", "level", { near: DOWN, far: DOWN }, STANDING, {
      weapon: AT_SIDE,
      own: SWORD_AT_SIDE,
    }),
  ],
  beatMs: 50,
  repeats: false,
  still: 1,
  weaponHand: "free",
  holds: {},
};

/** A blow held off: braced low against it on both arms, and pushed back a little. */
const HOLDS_OFF: DescribedMovement = {
  kind: "described",
  images: [
    fighting("leaning", "bowed", { near: LEVEL, far: LEVEL }, CROUCHED, {
      beats: 3,
      weapon: DOWN_AHEAD,
      own: { sword: UP_AHEAD },
    }),
    fighting("leaning", "bowed", { near: LEVEL, far: LEVEL }, CROUCHED, {
      beats: 4,
      shift: shift(-3),
      weapon: DOWN_AHEAD,
      own: { sword: UP_AHEAD },
    }),
    fighting("upright", "level", { near: DOWN, far: DOWN }, STANDING, {
      weapon: AT_SIDE,
      own: SWORD_AT_SIDE,
    }),
  ],
  beatMs: 50,
  repeats: false,
  still: 0,
  weaponHand: "free",
  holds: {},
};

/** Readiness: feet wide and hands before the body, rocking slowly. */
const STANDS_READY: DescribedMovement = {
  kind: "described",
  images: [
    fighting("leaning", "level", { near: WAIST, far: LOW }, ASTRIDE, {
      weapon: DOWN_AHEAD,
      own: { sword: UP_AHEAD },
    }),
    fighting("leaning", "level", { near: WAIST, far: WAIST }, ASTRIDE, {
      shift: shift(1),
      weapon: DOWN_AHEAD,
      own: { sword: UP_AHEAD },
    }),
  ],
  beatMs: 400,
  repeats: true,
  still: 0,
  weaponHand: "free",
  holds: {},
};

export const FIGHT_MOVEMENTS = {
  strike: STRIKES,
  kick: KICKS,
  dodge: DODGES,
  castSpark: SPARKS,
  castGust: GUSTS,
  castGale: WHIRLS,
  castEmber: HURLS_FIRE,
  castFrost: FREEZES,
  pressWound: PRESSES,
  takeHit: TAKES_HIT,
  holdOffHit: HOLDS_OFF,
  standReady: STANDS_READY,
} satisfies Readonly<Record<string, DescribedMovement>>;

/**
 * The near hand given to the thing the action is done with, for every item whose row holds the property
 * that gives the action its targets, so that a new item needs no line here (D-832); with `kept` only for
 * those the game keeps that way.
 */
export const withTargetInHand = (
  property: TargetProperty,
  kept?: ItemDef["keeping"],
): Record<string, Pick<PlayRow, "targetInHand">> =>
  Object.fromEntries(
    Object.entries(ITEMS)
      .filter(
        ([, item]) =>
          item[property] !== undefined &&
          (kept === undefined || item.keeping === kept),
      )
      .map(([id]) => [id, { targetInHand: "near" }]),
  );

/** The movement of each action of a fight and of each state. A test names one that has no row here. */
export const FIGHT_PLAYS = {
  strike: { movements: "strike", targets: withTargetInHand("weapon") },
  kick: { movements: "kick" },
  dodge: { movements: "dodge" },
  spark: { movements: "castSpark" },
  gust: { movements: "castGust" },
  gale: { movements: "castGale" },
  ember: { movements: "castEmber" },
  frost: { movements: "castFrost" },
  pressure: { movements: "pressWound", targets: withTargetInHand("healing") },
  hitTaken: { movements: "takeHit" },
  hitHeldOff: { movements: "holdOffHit" },
  readiness: { movements: "standReady" },
} as const satisfies Plays<keyof typeof FIGHT_MOVEMENTS>;
