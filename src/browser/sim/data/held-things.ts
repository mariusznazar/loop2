/**
 * The things a hand can hold (D-711), by their identifiers, apart from the figures that hold them.
 * The weapons share one sheet, two cells for each, save the sword, which has its own as each pickaxe has;
 * the things of the actions outside a fight, of which „Ucisk” takes two, stand in `things-doings.ts`.
 */
import type { CellPixel, HeldThing, Things } from "./figures.js";
import type { ScenePicture } from "./scene.js";
import { DOING_THINGS } from "./things-doings.js";

const HELD_WEAPONS = {
  file: "held-weapons.png",
  width: 20,
  height: 20,
  frames: 10,
} as const satisfies ScenePicture;

/** A weapon of the sheet: its straight drawing in `cell`, its slanted one in the cell after it. */
function weapon(
  cell: number,
  straight: CellPixel,
  slanted: CellPixel,
): HeldThing {
  return {
    picture: HELD_WEAPONS,
    straight: { cell, grip: straight },
    slanted: { cell: cell + 1, grip: slanted },
  };
}

/** The pickaxe in two drawings of a picture of its own, gripped by its handle. */
const HELD_PICKAXE: HeldThing = {
  picture: {
    file: "held-pickaxe.png",
    width: 20,
    height: 20,
    frames: 2,
  },
  straight: { cell: 0, grip: { x: 9, y: 3 } },
  slanted: { cell: 1, grip: { x: 5, y: 5 } },
};

/**
 * The iron pickaxe, its head drawn in a picture of its own and gripped where the pickaxe is, and posed
 * as the pickaxe is, save where an image gives it a pose of its own.
 */
const HELD_IRON_PICKAXE: HeldThing = {
  picture: {
    file: "held-iron-pickaxe.png",
    width: 20,
    height: 20,
    frames: 2,
  },
  straight: { cell: 0, grip: { x: 9, y: 3 } },
  slanted: { cell: 1, grip: { x: 5, y: 5 } },
  posedAs: "pickaxe",
};

/** The sword, whose blade is too long for the grip of the other weapons, so it is held by its hilt (D-540). */
const HELD_SWORD: HeldThing = {
  picture: {
    file: "held-sword.png",
    width: 20,
    height: 20,
    frames: 2,
  },
  straight: { cell: 0, grip: { x: 9, y: 3 } },
  slanted: { cell: 1, grip: { x: 4, y: 3 } },
};

/**
 * The weapons, which the hand that strikes holds between the blows too, and the two pickaxes, which are
 * in that hand as a weapon is, though they are none (D-540).
 */
export const WEAPON_THINGS: Things = {
  stick: weapon(0, { x: 8, y: 7 }, { x: 7, y: 7 }),
  club: weapon(2, { x: 9, y: 7 }, { x: 6, y: 6 }),
  stoneKnife: weapon(4, { x: 9, y: 7 }, { x: 7, y: 7 }),
  spear: weapon(6, { x: 9, y: 10 }, { x: 7, y: 7 }),
  fangKnife: weapon(8, { x: 8, y: 7 }, { x: 7, y: 7 }),
  sword: HELD_SWORD,
  pickaxe: HELD_PICKAXE,
  ironPickaxe: HELD_IRON_PICKAXE,
};

export const THINGS: Things = { ...WEAPON_THINGS, ...DOING_THINGS };

/** What the drawings page calls a held thing that is no item, since no item gives it a name. */
export const HELD_LABELS: Readonly<Record<string, string>> = {
  spyglass: "luneta",
  staff: "kostur",
  sack: "worek",
  hearthStone: "kamień paleniska",
  hearthRing: "krąg paleniska",
  palmFlame: "płomień na dłoni",
  fireSteel: "krzesiwo w dłoni",
  dryGrass: "sucha trawa",
  splitLog: "szczapa",
  burningBranch: "płonąca gałąź",
  tinderBranch: "gałąź z hubką",
  bowl: "miseczka",
  berryBite: "kęs jagód",
  belt: "pas",
  hammer: "młotek",
  woodBlock: "klocek",
  cordedHandle: "trzonek ze sznurem",
  cordBall: "kłębek sznura",
  hatchet: "toporek",
  needle: "igła",
  clothPiece: "kawałek tkaniny",
  lightRibbon: "wstęga światła",
  dowsingRod: "różdżka",
  lightOrb: "kula światła",
  plainHandle: "goły trzonek",
  crowbar: "łom",
  bell: "dzwonek",
  lightHoop: "obręcz światła",
  cookingPot: "garnek",
  ladle: "chochla",
};
