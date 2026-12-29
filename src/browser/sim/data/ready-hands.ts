/**
 * The near hand of each ready frame of each archetype and how the weapon the character wields lies in it
 * (D-540), by the column of the frame in the pictures of the layers. A finished frame keeps no point of
 * its hand, so it is written here: the place and the depth are those the materials of the character give
 * (`joinFigure` in `scripts/mage-sprites.mjs`), and a test holds the two together. The ways a held thing can
 * point, which the movements and these frames share, stand here too.
 */
import type { ArchetypeId } from "./archetypes.js";
import type { CellPixel } from "./figures.js";
import type { ThingId, ThingPose, WeaponPose } from "./movements.js";

export type ReadyHand = CellPixel & {
  /** The rank of the near arm in the frame, 0 the farthest. */
  depth: number;
  weapon: WeaponPose;
  /** The poses of the weapons that need one of their own here, as a long one does near the face. */
  own?: Readonly<Partial<Record<ThingId, ReadyPose>>>;
};

/** A pose in a ready frame, which may lay the weapon under the head, the part right below the near arm. */
type ReadyPose = WeaponPose & { behindHead?: true };

/** Where a held thing points on a figure facing right; the movements share these names. */
export const HANGS: ThingPose = { drawing: "straight" };
export const AHEAD: ThingPose = { drawing: "straight", turns: 1 };
export const RISES: ThingPose = { drawing: "straight", turns: 2 };
export const BACK: ThingPose = { drawing: "straight", turns: 3 };
export const DOWN_AHEAD: ThingPose = { drawing: "slanted" };
export const UP_AHEAD: ThingPose = { drawing: "slanted", turns: 1 };
export const UP_BEHIND: ThingPose = { drawing: "slanted", turns: 2 };
export const DOWN_BEHIND: ThingPose = { drawing: "slanted", turns: 3 };

/**
 * Level ahead from an arm that hangs, held behind its middle, so that the hand covers little of a short
 * weapon and the longest one clears the ground.
 */
export const AT_SIDE: WeaponPose = {
  ...AHEAD,
  shift: { forward: 2, up: 0 },
};

/**
 * The sword at the side in place of `AT_SIDE`: that shift would put the hand on its pommel, so the hand
 * stays right behind the guard (D-540).
 */
export const SWORD_AT_SIDE = {
  sword: AHEAD,
} as const satisfies Readonly<Partial<Record<ThingId, WeaponPose>>>;

export const READY_HANDS: Readonly<Record<ArchetypeId, readonly ReadyHand[]>> =
  {
    elementalMage: [
      // Standing.
      {
        x: 27,
        y: 55,
        depth: 5,
        weapon: AT_SIDE,
        own: {
          sword: AHEAD,
          pickaxe: { ...AHEAD, shift: { forward: 3, up: -1 } },
        },
      },
      {
        x: 27,
        y: 56,
        depth: 5,
        weapon: AT_SIDE,
        own: {
          sword: AHEAD,
          pickaxe: { ...AHEAD, shift: { forward: 3, up: 0 } },
        },
      },
      {
        x: 27,
        y: 56,
        depth: 5,
        weapon: AT_SIDE,
        own: {
          sword: AHEAD,
          pickaxe: { ...AHEAD, shift: { forward: 3, up: 0 } },
        },
      },
      {
        x: 27,
        y: 55,
        depth: 5,
        weapon: AT_SIDE,
        own: {
          sword: AHEAD,
          pickaxe: { ...AHEAD, shift: { forward: 3, up: -1 } },
        },
      },
      // Running.
      {
        x: 23,
        y: 53,
        depth: 5,
        weapon: DOWN_AHEAD,
        own: {
          sword: AHEAD,
          pickaxe: { ...DOWN_AHEAD, shift: { forward: 0, up: 1 } },
        },
      },
      {
        x: 27,
        y: 55,
        depth: 5,
        weapon: AT_SIDE,
        own: {
          sword: AHEAD,
          pickaxe: { ...AHEAD, shift: { forward: 3, up: -1 } },
        },
      },
      { x: 35, y: 52, depth: 5, weapon: DOWN_AHEAD, own: { sword: AHEAD } },
      {
        x: 35,
        y: 52,
        depth: 5,
        weapon: { ...DOWN_AHEAD, shift: { forward: 1, up: 0 } },
        own: { sword: AHEAD },
      },
      {
        x: 27,
        y: 56,
        depth: 5,
        weapon: AT_SIDE,
        own: {
          sword: AHEAD,
          pickaxe: { ...AHEAD, shift: { forward: -3, up: 0 } },
          ironPickaxe: { ...AHEAD, shift: { forward: -4, up: 0 } },
        },
      },
      {
        x: 23,
        y: 53,
        depth: 5,
        weapon: DOWN_AHEAD,
        own: {
          sword: AHEAD,
          pickaxe: { ...DOWN_AHEAD, shift: { forward: 0, up: 1 } },
        },
      },
      // Dying.
      {
        x: 31,
        y: 46,
        depth: 5,
        weapon: { ...DOWN_AHEAD, shift: { forward: 2, up: -3 } },
        own: {
          sword: { ...DOWN_AHEAD, shift: { forward: 0, up: -1 } },
          spear: { ...DOWN_AHEAD, shift: { forward: 4, up: -5 } },
        },
      },
      {
        x: 33,
        y: 47,
        depth: 5,
        weapon: { ...HANGS, shift: { forward: -1, up: -3 } },
        own: {
          sword: {
            ...DOWN_AHEAD,
            shift: { forward: 0, up: -1 },
            behindHead: true,
          },
          spear: { ...DOWN_BEHIND, shift: { forward: -4, up: -5 } },
          pickaxe: { ...HANGS, shift: { forward: -2, up: -3 } },
        },
      },
      {
        x: 26,
        y: 60,
        depth: 5,
        weapon: AHEAD,
        own: { pickaxe: { ...UP_BEHIND, shift: { forward: 0, up: 0 } } },
      },
      {
        x: 40,
        y: 59,
        depth: 5,
        weapon: { ...AHEAD, shift: { forward: 1, up: -1 } },
        own: {
          sword: { ...AHEAD, shift: { forward: 0, up: -1 } },
          pickaxe: { ...UP_BEHIND, shift: { forward: -2, up: 3 } },
          ironPickaxe: { ...UP_BEHIND, shift: { forward: -4, up: 3 } },
        },
      },
      {
        x: 43,
        y: 58,
        depth: 5,
        weapon: AHEAD,
        own: { pickaxe: { ...UP_AHEAD, shift: { forward: 1, up: 0 } } },
      },
      {
        x: 28,
        y: 60,
        depth: 5,
        weapon: { ...UP_BEHIND, shift: { forward: -1, up: 1 } },
        own: {
          sword: BACK,
          spear: { ...UP_BEHIND, shift: { forward: -3, up: 2 } },
        },
      },
    ],
    cook: [
      // Standing.
      { x: 28, y: 54, depth: 5, weapon: AT_SIDE, own: { sword: AHEAD } },
      { x: 28, y: 54, depth: 5, weapon: AT_SIDE, own: { sword: AHEAD } },
      { x: 28, y: 54, depth: 5, weapon: AT_SIDE, own: { sword: AHEAD } },
      { x: 28, y: 54, depth: 5, weapon: AT_SIDE, own: { sword: AHEAD } },
      // Running.
      {
        x: 22,
        y: 53,
        depth: 5,
        weapon: DOWN_AHEAD,
        own: {
          sword: AHEAD,
          pickaxe: { ...DOWN_AHEAD, shift: { forward: 0, up: 1 } },
        },
      },
      { x: 28, y: 54, depth: 5, weapon: AT_SIDE, own: { sword: AHEAD } },
      { x: 35, y: 51, depth: 5, weapon: DOWN_AHEAD, own: { sword: AHEAD } },
      { x: 34, y: 52, depth: 5, weapon: DOWN_AHEAD, own: { sword: AHEAD } },
      { x: 28, y: 55, depth: 5, weapon: AT_SIDE, own: { sword: AHEAD } },
      {
        x: 22,
        y: 53,
        depth: 5,
        weapon: { ...DOWN_AHEAD, shift: { forward: 0, up: 1 } },
        own: {
          sword: AHEAD,
          pickaxe: { ...DOWN_AHEAD, shift: { forward: 0, up: 2 } },
        },
      },
      // Dying.
      {
        x: 29,
        y: 45,
        depth: 5,
        weapon: { ...AHEAD, shift: { forward: 1, up: -1 } },
        own: { sword: AHEAD },
      },
      {
        x: 32,
        y: 46,
        depth: 5,
        weapon: { ...DOWN_AHEAD, shift: { forward: 0, up: -3 } },
        own: {
          sword: { ...DOWN_AHEAD, shift: { forward: 1, up: -1 } },
          pickaxe: { ...DOWN_AHEAD, shift: { forward: 0, up: -1 } },
        },
      },
      {
        x: 26,
        y: 58,
        depth: 5,
        weapon: AHEAD,
        own: { pickaxe: { ...UP_BEHIND, shift: { forward: 0, up: 0 } } },
      },
      {
        x: 33,
        y: 61,
        depth: 5,
        weapon: { ...AHEAD, shift: { forward: 1, up: 1 } },
        own: {
          sword: AHEAD,
          pickaxe: { ...UP_BEHIND, shift: { forward: 0, up: 0 } },
        },
      },
      {
        x: 38,
        y: 59,
        depth: 5,
        weapon: { ...AHEAD, shift: { forward: 1, up: 0 } },
        own: {
          sword: AHEAD,
          pickaxe: {
            ...UP_BEHIND,
            shift: { forward: -4, up: 1 },
            behindHead: true,
          },
        },
      },
      {
        x: 40,
        y: 57,
        depth: 5,
        weapon: { ...BACK, shift: { forward: -3, up: -1 } },
        own: {
          sword: { ...BACK, shift: { forward: 1, up: -1 }, behindHead: true },
          spear: { ...BACK, shift: { forward: -8, up: 0 } },
          pickaxe: {
            ...UP_BEHIND,
            shift: { forward: -1, up: -2 },
            behindHead: true,
          },
        },
      },
      {
        x: 27,
        y: 55,
        depth: 4,
        weapon: BACK,
        own: { pickaxe: { ...RISES, shift: { forward: 0, up: 1 } } },
      },
      { x: 26, y: 49, depth: 4, weapon: UP_BEHIND, own: { sword: BACK } },
    ],
    craftsman: [
      // Standing.
      { x: 30, y: 54, depth: 5, weapon: AT_SIDE, own: { sword: AHEAD } },
      { x: 30, y: 54, depth: 5, weapon: AT_SIDE, own: { sword: AHEAD } },
      { x: 30, y: 54, depth: 5, weapon: AT_SIDE, own: { sword: AHEAD } },
      { x: 30, y: 54, depth: 5, weapon: AT_SIDE, own: { sword: AHEAD } },
      // Running.
      {
        x: 23,
        y: 53,
        depth: 5,
        weapon: DOWN_AHEAD,
        own: {
          sword: AHEAD,
          pickaxe: { ...DOWN_AHEAD, shift: { forward: 0, up: 1 } },
        },
      },
      { x: 29, y: 54, depth: 5, weapon: AT_SIDE, own: { sword: AHEAD } },
      { x: 35, y: 51, depth: 5, weapon: DOWN_AHEAD, own: { sword: AHEAD } },
      { x: 35, y: 52, depth: 5, weapon: DOWN_AHEAD, own: { sword: AHEAD } },
      { x: 29, y: 56, depth: 5, weapon: AT_SIDE, own: { sword: AHEAD } },
      {
        x: 23,
        y: 54,
        depth: 5,
        weapon: { ...DOWN_AHEAD, shift: { forward: 0, up: 1 } },
        own: {
          sword: AHEAD,
          pickaxe: { ...DOWN_AHEAD, shift: { forward: 0, up: 2 } },
        },
      },
      // Dying.
      {
        x: 30,
        y: 45,
        depth: 5,
        weapon: { ...AHEAD, shift: { forward: 1, up: -1 } },
        own: { sword: AHEAD },
      },
      {
        x: 32,
        y: 46,
        depth: 5,
        weapon: { ...DOWN_AHEAD, shift: { forward: 0, up: -1 } },
        own: { sword: { ...DOWN_AHEAD, shift: { forward: 1, up: -1 } } },
      },
      {
        x: 27,
        y: 60,
        depth: 5,
        weapon: AHEAD,
        own: { pickaxe: { ...UP_BEHIND, shift: { forward: 0, up: 0 } } },
      },
      {
        x: 33,
        y: 61,
        depth: 5,
        weapon: { ...AHEAD, shift: { forward: 1, up: 1 } },
        own: {
          sword: AHEAD,
          pickaxe: { ...UP_BEHIND, shift: { forward: 0, up: 0 } },
          ironPickaxe: { ...UP_BEHIND, shift: { forward: -1, up: 0 } },
        },
      },
      {
        x: 38,
        y: 60,
        depth: 5,
        weapon: { ...AHEAD, shift: { forward: 1, up: 0 } },
        own: {
          sword: AHEAD,
          pickaxe: {
            ...UP_BEHIND,
            shift: { forward: -4, up: 1 },
            behindHead: true,
          },
        },
      },
      {
        x: 40,
        y: 59,
        depth: 5,
        weapon: { ...BACK, shift: { forward: -1, up: -1 } },
        own: {
          sword: { ...AHEAD, behindHead: true },
          spear: { ...BACK, shift: { forward: -8, up: 0 } },
          pickaxe: {
            ...UP_BEHIND,
            shift: { forward: -1, up: -2 },
            behindHead: true,
          },
        },
      },
      {
        x: 26,
        y: 60,
        depth: 4,
        weapon: BACK,
        own: { pickaxe: { ...RISES, shift: { forward: 0, up: 1 } } },
      },
      { x: 25, y: 54, depth: 4, weapon: UP_BEHIND, own: { sword: BACK } },
    ],
  };
