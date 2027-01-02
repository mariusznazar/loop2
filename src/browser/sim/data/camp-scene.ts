/**
 * The numbers and names the camp picture at the top of Siedziba is drawn from (D-1690, D-1691), in
 * the pixels of its drawing: data alone. A thing stands by the middle of its picture and the line it
 * stands on, its bottom edge; a character by the middle of its figure and that line.
 */
import type { CAMP_ACTIONS } from "./camp-programs.js";
import type { DescribedMovement } from "./movements.js";
import { AHEAD, UP_BEHIND } from "./ready-hands.js";
import { CAMP, SCENE_FED, SCENE_FIRE, type ScenePicture } from "./scene.js";

/** A place of a character and the way it faces there. */
export type CampPlace = { x: number; y: number; faces: "right" | "left" };

/**
 * Whether an action takes something from the chest; "bySkills" where that hangs on the skills of the
 * character, as the sticks of a lighting by the spell do (D-63), which the simulation tells.
 */
export type TakesFromChest = boolean | "bySkills";

/** The half axes of an oval on the ground and how far above the line of its thing its middle lies. */
export type CampOval = { rx: number; ry: number; up: number };

export const CAMP_PICTURE = {
  width: 336,
  height: 160,
  /**
   * The still picture of the forest of the scene, drawn `up` pixels above the top edge, with its
   * bottom `repeatedRows` rows drawn once more right under it, to the bottom edge of the picture.
   */
  ground: {
    picture: {
      file: "forest-scene.png",
      width: 336,
      height: 152,
      frames: 1,
    },
    up: 22,
    repeatedRows: 32,
  },
  /** The campfire of the camp; `low` shows at `lowMinutes` of burning left or fewer. */
  fire: {
    full: SCENE_FIRE.picture,
    low: SCENE_FIRE.low.picture,
    lowMinutes: 60,
    x: 158,
    y: 134,
  },
  chest: { picture: CAMP.chest, x: 206, y: 116 },
  log: { picture: SCENE_FED.backgrounds.wanderers[0].picture, x: 108, y: 118 },
  /** The places at the fire, in the order they are given out, each facing it. */
  places: [
    { x: 130, y: 137, faces: "right" },
    { x: 184, y: 142, faces: "left" },
    { x: 98, y: 121, faces: "right" },
    { x: 122, y: 122, faces: "right" },
    { x: 226, y: 140, faces: "left" },
    { x: 246, y: 124, faces: "left" },
    { x: 98, y: 143, faces: "right" },
    { x: 182, y: 157, faces: "left" },
    { x: 136, y: 157, faces: "right" },
    { x: 256, y: 154, faces: "left" },
    { x: 66, y: 150, faces: "right" },
    { x: 210, y: 157, faces: "left" },
    { x: 48, y: 134, faces: "right" },
    { x: 284, y: 146, faces: "left" },
    { x: 112, y: 158, faces: "right" },
    { x: 276, y: 130, faces: "left" },
  ],
  /**
   * A character past the last place takes the place of its number less the count of places, once for
   * each round, moved this far for each further round: away from the middle and up, inside the picture.
   */
  furtherRound: { outward: 7, up: 4 },
  /** Where a character stands at the chest, and how long its way there, its stay and its way back last. */
  atChest: {
    x: 188,
    y: 119,
    faces: "right",
    thereMs: 1200,
    stayMs: 600,
    backMs: 1200,
  },
  takesFromChest: {
    eat: true,
    lightCampfire: "bySkills",
    flintCampfire: true,
    lanternCampfire: true,
    feedCampfire: true,
    craft: true,
    cookDish: true,
    cookPot: true,
    dress: true,
  },
  /** The part of the picture the close-up shows, and how many times its pixels it is drawn. */
  closeUp: { width: 84, height: 51, scale: 4 },
  /**
   * The box of a figure, by which a press is measured: its width about the middle and how far above
   * its line the head reaches, standing or at work and sitting, in any outfit.
   */
  figure: { width: 32, standing: 34, sitting: 31 },
  /**
   * The signs over a head, each its cell of the picture. The top of what it draws, `blank` empty rows
   * under the top of the cell, stands `above` pixels above the head. The arrow stands `overMark` pixels
   * higher where the exclamation mark stands under it.
   */
  signs: {
    picture: { file: "camp-signs.png", width: 11, height: 11, frames: 2 },
    stopped: { cell: 0, above: 12, blank: 0 },
    chosen: { cell: 1, above: 8, blank: 5, overMark: 13 },
  },
  /**
   * The soft ovals on the ground, each laid of `rings` ovals one inside another, every one of the
   * opacity `opacity`: the contact shadow under a figure or a thing, its half axes, the oval `up`
   * pixels above the line of the thing; and the light of a burning campfire about the fire.
   */
  shadows: {
    rings: 3,
    opacity: 0.08,
    figure: { rx: 11, ry: 3, up: 0 },
    chest: { rx: 15, ry: 4, up: 1 },
    log: { rx: 24, ry: 4, up: 3 },
    fire: { rx: 17, ry: 5, up: 2 },
  },
  light: { rings: 5, opacity: 0.035, rx: 75, ry: 30 },
  /** The shortest time from one painting of the picture to the next: at most 20 a second. */
  fastestMs: 50,
} as const satisfies {
  width: number;
  height: number;
  ground: { picture: ScenePicture; up: number; repeatedRows: number };
  fire: {
    full: ScenePicture;
    low: ScenePicture;
    lowMinutes: number;
    x: number;
    y: number;
  };
  chest: { picture: ScenePicture; x: number; y: number };
  log: { picture: ScenePicture; x: number; y: number };
  places: readonly CampPlace[];
  furtherRound: { outward: number; up: number };
  atChest: CampPlace & { thereMs: number; stayMs: number; backMs: number };
  takesFromChest: Record<keyof typeof CAMP_ACTIONS, TakesFromChest>;
  closeUp: { width: number; height: number; scale: number };
  figure: { width: number; standing: number; sitting: number };
  signs: {
    picture: ScenePicture;
    stopped: { cell: number; above: number; blank: number };
    chosen: { cell: number; above: number; blank: number; overMark: number };
  };
  shadows: {
    rings: number;
    opacity: number;
    figure: CampOval;
    chest: CampOval;
    log: CampOval;
    fire: CampOval;
  };
  light: { rings: number; opacity: number; rx: number; ry: number };
  fastestMs: number;
};

/**
 * A character that sits on the ground: one still image of drawings the figures have, no movement of a
 * doing, so it stands apart from `MOVEMENTS`. Its arms rest and its weapon stays in the hand.
 */
export const CAMP_SITTING = {
  kind: "described",
  images: [
    {
      parts: {
        torso: { drawing: "upright" },
        head: { drawing: "level" },
        nearArm: { drawing: "straight" },
        farArm: { drawing: "straight" },
        // The legs stretched along the ground: folded ones read as standing at the sizes of the picture.
        nearLeg: { drawing: "straight", turns: 1 },
        farLeg: { drawing: "straight", turns: 1 },
      },
      // The hand lies low beside a seated body, so each weapon lies raised off the ground: level ahead,
      // and the club and the pickaxes, whose heads would reach into it, behind.
      weapon: { ...AHEAD, shift: { forward: 2, up: 2 } },
      own: {
        sword: { ...AHEAD, shift: { forward: 0, up: 2 } },
        club: { ...UP_BEHIND, shift: { forward: -1, up: 2 } },
        pickaxe: { ...UP_BEHIND, shift: { forward: 0, up: 2 } },
        ironPickaxe: { ...UP_BEHIND, shift: { forward: -2, up: 2 } },
      },
    },
  ],
  beatMs: 1000,
  repeats: true,
  still: 0,
  weaponHand: "free",
  holds: {},
} as const satisfies DescribedMovement;
