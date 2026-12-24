/**
 * The things a hand can hold (D-711), by their identifiers, apart from the figures that hold them.
 * The weapons share one sheet, two cells for each; a thing that is never shown aslant, or looks the
 * same both ways, names one cell twice.
 */
import type { CellPixel, HeldThing, Things } from "./figures.js";
import type { ScenePicture } from "./scene.js";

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

export const THINGS: Things = {
  stick: weapon(0, { x: 8, y: 7 }, { x: 7, y: 7 }),
  club: weapon(2, { x: 9, y: 6 }, { x: 6, y: 6 }),
  stoneKnife: weapon(4, { x: 9, y: 7 }, { x: 7, y: 7 }),
  spear: weapon(6, { x: 9, y: 9 }, { x: 7, y: 7 }),
  fangKnife: weapon(8, { x: 8, y: 7 }, { x: 7, y: 7 }),
  bandage: {
    picture: { file: "held-bandage.png", width: 8, height: 14, frames: 1 },
    straight: { cell: 0, grip: { x: 4, y: 3 } },
    slanted: { cell: 0, grip: { x: 4, y: 3 } },
  },
  poultice: {
    picture: { file: "held-poultice.png", width: 11, height: 12, frames: 1 },
    straight: { cell: 0, grip: { x: 5, y: 1 } },
    slanted: { cell: 0, grip: { x: 5, y: 1 } },
  },
  belt: {
    picture: { file: "held-belt.png", width: 15, height: 24, frames: 2 },
    straight: { cell: 0, grip: { x: 4, y: 7 } },
    slanted: { cell: 1, grip: { x: 0, y: 2 } },
  },
};
