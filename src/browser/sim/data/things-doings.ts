/**
 * The things a character holds while it does what is neither a fight nor a gathering (D-720), one
 * drawing file for each, so that a later drawing takes the place of one alone. A thing that is never
 * shown aslant, or looks the same both ways, names one cell twice. What seems to glow gives no light:
 * the scene lights it as any held thing.
 */
import type { Things } from "./figures.js";

export const DOING_THINGS = {
  spyglass: {
    picture: { file: "held-spyglass.png", width: 7, height: 15, frames: 1 },
    straight: { cell: 0, grip: { x: 2, y: 1 } },
    slanted: { cell: 0, grip: { x: 2, y: 1 } },
  },
  staff: {
    picture: { file: "held-staff.png", width: 24, height: 28, frames: 2 },
    straight: { cell: 0, grip: { x: 4, y: 17 } },
    slanted: { cell: 1, grip: { x: 12, y: 12 } },
  },
  basket: {
    picture: { file: "held-basket.png", width: 15, height: 12, frames: 1 },
    straight: { cell: 0, grip: { x: 7, y: 1 } },
    slanted: { cell: 0, grip: { x: 7, y: 1 } },
  },
  brushwood: {
    picture: { file: "held-brushwood.png", width: 25, height: 11, frames: 1 },
    straight: { cell: 0, grip: { x: 14, y: 8 } },
    slanted: { cell: 0, grip: { x: 14, y: 8 } },
  },
  sack: {
    picture: { file: "held-sack.png", width: 17, height: 18, frames: 2 },
    straight: { cell: 0, grip: { x: 5, y: 0 } },
    slanted: { cell: 1, grip: { x: 3, y: 0 } },
  },
  hearthStone: {
    picture: { file: "held-hearth-stone.png", width: 11, height: 9, frames: 1 },
    straight: { cell: 0, grip: { x: 5, y: 3 } },
    slanted: { cell: 0, grip: { x: 5, y: 3 } },
  },
  palmFlame: {
    picture: { file: "held-palm-flame.png", width: 11, height: 12, frames: 2 },
    straight: { cell: 0, grip: { x: 4, y: 0 } },
    slanted: { cell: 1, grip: { x: 0, y: 2 } },
  },
  fireSteel: {
    picture: { file: "held-fire-steel.png", width: 17, height: 10, frames: 2 },
    straight: { cell: 0, grip: { x: 4, y: 1 } },
    slanted: { cell: 1, grip: { x: 4, y: 2 } },
  },
  dryGrass: {
    picture: { file: "held-dry-grass.png", width: 12, height: 12, frames: 2 },
    straight: { cell: 0, grip: { x: 3, y: 1 } },
    slanted: { cell: 1, grip: { x: 1, y: 1 } },
  },
  splitLog: {
    picture: { file: "held-split-log.png", width: 17, height: 17, frames: 2 },
    straight: { cell: 0, grip: { x: 2, y: 4 } },
    slanted: { cell: 1, grip: { x: 4, y: 4 } },
  },
  burningBranch: {
    picture: {
      file: "held-burning-branch.png",
      width: 16,
      height: 23,
      frames: 2,
    },
    straight: { cell: 0, grip: { x: 4, y: 2 } },
    slanted: { cell: 1, grip: { x: 4, y: 3 } },
  },
  tinderBranch: {
    picture: {
      file: "held-tinder-branch.png",
      width: 8,
      height: 16,
      frames: 1,
    },
    straight: { cell: 0, grip: { x: 4, y: 4 } },
    slanted: { cell: 0, grip: { x: 4, y: 4 } },
  },
  bowl: {
    picture: { file: "held-bowl.png", width: 12, height: 8, frames: 1 },
    straight: { cell: 0, grip: { x: 6, y: 6 } },
    slanted: { cell: 0, grip: { x: 6, y: 6 } },
  },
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
    picture: { file: "held-belt.png", width: 7, height: 20, frames: 1 },
    straight: { cell: 0, grip: { x: 3, y: 6 } },
    slanted: { cell: 0, grip: { x: 3, y: 6 } },
  },
  hammer: {
    picture: { file: "held-hammer.png", width: 15, height: 15, frames: 2 },
    straight: { cell: 0, grip: { x: 4, y: 1 } },
    slanted: { cell: 1, grip: { x: 2, y: 2 } },
  },
  woodBlock: {
    picture: { file: "held-wood-block.png", width: 11, height: 8, frames: 1 },
    straight: { cell: 0, grip: { x: 5, y: 6 } },
    slanted: { cell: 0, grip: { x: 5, y: 6 } },
  },
  cordedHandle: {
    picture: {
      file: "held-corded-handle.png",
      width: 17,
      height: 21,
      frames: 2,
    },
    straight: { cell: 0, grip: { x: 4, y: 3 } },
    slanted: { cell: 1, grip: { x: 4, y: 5 } },
  },
  hatchet: {
    picture: { file: "held-hatchet.png", width: 10, height: 17, frames: 1 },
    straight: { cell: 0, grip: { x: 7, y: 1 } },
    slanted: { cell: 0, grip: { x: 7, y: 1 } },
  },
  whetstone: {
    picture: { file: "held-whetstone.png", width: 14, height: 5, frames: 1 },
    straight: { cell: 0, grip: { x: 1, y: 2 } },
    slanted: { cell: 0, grip: { x: 1, y: 2 } },
  },
  needle: {
    picture: { file: "held-needle.png", width: 11, height: 17, frames: 2 },
    straight: { cell: 0, grip: { x: 1, y: 5 } },
    slanted: { cell: 1, grip: { x: 4, y: 3 } },
  },
  clothPiece: {
    picture: { file: "held-cloth-piece.png", width: 14, height: 12, frames: 1 },
    straight: { cell: 0, grip: { x: 3, y: 1 } },
    slanted: { cell: 0, grip: { x: 3, y: 1 } },
  },
  lightRibbon: {
    picture: {
      file: "held-light-ribbon.png",
      width: 16,
      height: 18,
      frames: 2,
    },
    straight: { cell: 0, grip: { x: 3, y: 1 } },
    slanted: { cell: 1, grip: { x: 2, y: 1 } },
  },
  dowsingRod: {
    picture: { file: "held-dowsing-rod.png", width: 17, height: 16, frames: 2 },
    straight: { cell: 0, grip: { x: 5, y: 1 } },
    slanted: { cell: 1, grip: { x: 1, y: 2 } },
  },
  lightOrb: {
    picture: { file: "held-light-orb.png", width: 11, height: 11, frames: 1 },
    straight: { cell: 0, grip: { x: 5, y: 0 } },
    slanted: { cell: 0, grip: { x: 5, y: 0 } },
  },
  plainHandle: {
    picture: { file: "held-plain-handle.png", width: 6, height: 27, frames: 1 },
    straight: { cell: 0, grip: { x: 2, y: 8 } },
    slanted: { cell: 0, grip: { x: 2, y: 8 } },
  },
} as const satisfies Things;
