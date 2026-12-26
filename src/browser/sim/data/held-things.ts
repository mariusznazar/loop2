/**
 * The things a hand can hold (D-711), by their identifiers, apart from the figures that hold them.
 * The weapons share one sheet, two cells for each, and the pickaxe has its own; the things of the actions outside a fight, of which
 * „Ucisk” takes two, stand in `things-doings.ts`.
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
 * The weapons, which the hand that strikes holds between the blows too, and the pickaxe, which is in
 * that hand as a weapon is, though it is none (D-540).
 */
export const WEAPON_THINGS: Things = {
  stick: weapon(0, { x: 8, y: 7 }, { x: 7, y: 7 }),
  club: weapon(2, { x: 9, y: 7 }, { x: 6, y: 6 }),
  stoneKnife: weapon(4, { x: 9, y: 7 }, { x: 7, y: 7 }),
  spear: weapon(6, { x: 9, y: 10 }, { x: 7, y: 7 }),
  fangKnife: weapon(8, { x: 8, y: 7 }, { x: 7, y: 7 }),
  pickaxe: HELD_PICKAXE,
};

export const THINGS: Things = { ...WEAPON_THINGS, ...DOING_THINGS };
