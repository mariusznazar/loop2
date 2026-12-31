/**
 * The movements of the work on food and the plays that give them to its actions (D-720). At a cooking
 * the character stands at the fire, holds a pot by its handle in the far hand and stirs it with a ladle
 * in the near one. At a dressing it bends over with a stone knife in the near hand and cuts; the knife
 * is a picture and no thing of the backpack (D-1313), and no carcass is seen.
 */
import { ASTRIDE, STANDING } from "./movement-legs.js";
import type { DescribedMovement, MovementImage, Plays } from "./movements.js";

/** The far arm and its pot behind the near arm, whose ladle then lies over the mouth of the pot. */
const LADLE_OVER_POT = [
  "farLeg",
  "nearLeg",
  "torso",
  "head",
  "farArm",
  "nearArm",
] as const;

/** The ladle pointing down and ahead into the pot, which hangs from its handle. */
const LADLE_IN_POT: MovementImage["things"] = {
  near: { drawing: "slanted" },
  far: { drawing: "straight" },
};

/**
 * Bends deep over the pot, drawing the ladle ahead and back through it, and straightens up to look.
 * The far arm changes with the torso so that the pot keeps its height above the ground.
 */
const STIRS: DescribedMovement = {
  kind: "described",
  images: [
    {
      parts: {
        torso: { drawing: "leaning" },
        head: { drawing: "bowed" },
        nearArm: { drawing: "straight", turns: 1 },
        farArm: { drawing: "bent" },
        ...STANDING,
      },
      things: LADLE_IN_POT,
      order: LADLE_OVER_POT,
    },
    {
      parts: {
        torso: { drawing: "stooped" },
        head: { drawing: "bowed" },
        nearArm: { drawing: "straight", turns: 1 },
        farArm: { drawing: "straight", turns: 1 },
        ...STANDING,
      },
      things: LADLE_IN_POT,
      order: LADLE_OVER_POT,
    },
    {
      parts: {
        torso: { drawing: "stooped" },
        head: { drawing: "bowed" },
        nearArm: { drawing: "folded" },
        farArm: { drawing: "straight", turns: 1 },
        ...STANDING,
      },
      things: LADLE_IN_POT,
      order: LADLE_OVER_POT,
    },
    {
      parts: {
        torso: { drawing: "leaning" },
        head: { drawing: "bowed" },
        nearArm: { drawing: "folded" },
        farArm: { drawing: "bent" },
        ...STANDING,
      },
      things: LADLE_IN_POT,
      order: LADLE_OVER_POT,
    },
    {
      parts: {
        torso: { drawing: "upright" },
        head: { drawing: "level" },
        nearArm: { drawing: "folded" },
        farArm: { drawing: "bent" },
        ...STANDING,
      },
      things: LADLE_IN_POT,
      order: LADLE_OVER_POT,
    },
  ],
  beatMs: 240,
  repeats: true,
  still: 0,
  weaponHand: "busy",
  holds: { near: "ladle", far: "cookingPot" },
};

/**
 * Bends over between planted feet, the far hand reaching down to hold, and draws the blade from ahead
 * back towards itself.
 */
const CUTS: DescribedMovement = {
  kind: "described",
  images: [
    {
      parts: {
        torso: { drawing: "stooped" },
        head: { drawing: "bowed" },
        nearArm: { drawing: "slanted" },
        farArm: { drawing: "slanted" },
        ...ASTRIDE,
      },
      things: { near: { drawing: "slanted" } },
    },
    {
      parts: {
        torso: { drawing: "stooped" },
        head: { drawing: "bowed" },
        nearArm: { drawing: "bent" },
        farArm: { drawing: "slanted" },
        ...ASTRIDE,
      },
      things: { near: { drawing: "slanted" } },
    },
    {
      parts: {
        torso: { drawing: "stooped" },
        head: { drawing: "bowed" },
        nearArm: { drawing: "bent" },
        farArm: { drawing: "slanted" },
        ...ASTRIDE,
      },
      things: { near: { drawing: "straight" } },
    },
    {
      parts: {
        torso: { drawing: "leaning" },
        head: { drawing: "bowed" },
        nearArm: { drawing: "slanted" },
        farArm: { drawing: "slanted" },
        ...ASTRIDE,
      },
      things: { near: { drawing: "slanted" } },
    },
  ],
  beatMs: 240,
  repeats: true,
  still: 0,
  weaponHand: "busy",
  holds: { near: "stoneKnife" },
};

export const COOKING_MOVEMENTS = {
  stir: STIRS,
  cut: CUTS,
} satisfies Readonly<Record<string, DescribedMovement>>;

export const COOKING_PLAYS = {
  cookDish: { movements: "stir" },
  cookPot: { movements: "stir" },
  dress: { movements: "cut" },
} as const satisfies Plays<keyof typeof COOKING_MOVEMENTS>;
