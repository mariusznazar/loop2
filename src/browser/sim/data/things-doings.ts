/**
 * The things a character holds while it does what is neither a fight nor a gathering (D-720), one
 * drawing file for each, so that a later drawing takes the place of one alone. A thing that is never
 * shown aslant, or looks the same both ways, names one cell twice, or shows another state of itself in
 * the second, such as the block being struck or the belt worn. What seems to glow gives no light:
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
  sack: {
    picture: { file: "held-sack.png", width: 17, height: 18, frames: 2 },
    straight: { cell: 0, grip: { x: 5, y: 0 } },
    slanted: { cell: 1, grip: { x: 3, y: 0 } },
  },
  hearthStone: {
    picture: { file: "held-hearth-stone.png", width: 13, height: 9, frames: 1 },
    straight: { cell: 0, grip: { x: 6, y: 1 } },
    slanted: { cell: 0, grip: { x: 6, y: 1 } },
  },
  hearthRing: {
    picture: { file: "held-hearth-ring.png", width: 20, height: 9, frames: 2 },
    straight: { cell: 0, grip: { x: 3, y: 1 } },
    slanted: { cell: 1, grip: { x: 3, y: 1 } },
  },
  palmFlame: {
    picture: { file: "held-palm-flame.png", width: 12, height: 12, frames: 2 },
    straight: { cell: 0, grip: { x: 11, y: 0 } },
    slanted: { cell: 1, grip: { x: 0, y: 0 } },
  },
  fireSteel: {
    picture: { file: "held-fire-steel.png", width: 19, height: 10, frames: 2 },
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
      width: 12,
      height: 23,
      frames: 2,
    },
    straight: { cell: 0, grip: { x: 4, y: 7 } },
    slanted: { cell: 1, grip: { x: 2, y: 2 } },
  },
  tinderBranch: {
    picture: {
      file: "held-tinder-branch.png",
      width: 8,
      height: 19,
      frames: 1,
    },
    straight: { cell: 0, grip: { x: 4, y: 5 } },
    slanted: { cell: 0, grip: { x: 4, y: 5 } },
  },
  bowl: {
    picture: { file: "held-bowl.png", width: 12, height: 8, frames: 1 },
    straight: { cell: 0, grip: { x: 6, y: 6 } },
    slanted: { cell: 0, grip: { x: 6, y: 6 } },
  },
  berryBite: {
    picture: { file: "held-berry-bite.png", width: 7, height: 7, frames: 1 },
    straight: { cell: 0, grip: { x: 3, y: 0 } },
    slanted: { cell: 0, grip: { x: 3, y: 0 } },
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
    picture: { file: "held-belt.png", width: 15, height: 24, frames: 2 },
    straight: { cell: 0, grip: { x: 4, y: 7 } },
    slanted: { cell: 1, grip: { x: 0, y: 2 } },
  },
  hammer: {
    picture: { file: "held-hammer.png", width: 15, height: 15, frames: 2 },
    straight: { cell: 0, grip: { x: 4, y: 1 } },
    slanted: { cell: 1, grip: { x: 2, y: 2 } },
  },
  woodBlock: {
    picture: { file: "held-wood-block.png", width: 15, height: 11, frames: 2 },
    straight: { cell: 0, grip: { x: 5, y: 6 } },
    slanted: { cell: 1, grip: { x: 5, y: 9 } },
  },
  cordedHandle: {
    picture: {
      file: "held-corded-handle.png",
      width: 18,
      height: 26,
      frames: 2,
    },
    straight: { cell: 0, grip: { x: 4, y: 4 } },
    slanted: { cell: 1, grip: { x: 3, y: 4 } },
  },
  cordBall: {
    picture: { file: "held-cord-ball.png", width: 8, height: 13, frames: 1 },
    straight: { cell: 0, grip: { x: 4, y: 2 } },
    slanted: { cell: 0, grip: { x: 4, y: 2 } },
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
    picture: { file: "held-cloth-piece.png", width: 18, height: 13, frames: 1 },
    straight: { cell: 0, grip: { x: 8, y: 3 } },
    slanted: { cell: 0, grip: { x: 8, y: 3 } },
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
    straight: { cell: 0, grip: { x: 5, y: 1 } },
    slanted: { cell: 0, grip: { x: 5, y: 1 } },
  },
  plainHandle: {
    picture: { file: "held-plain-handle.png", width: 6, height: 27, frames: 1 },
    straight: { cell: 0, grip: { x: 2, y: 14 } },
    slanted: { cell: 0, grip: { x: 2, y: 14 } },
  },
  crowbar: {
    picture: { file: "held-crowbar.png", width: 8, height: 18, frames: 1 },
    straight: { cell: 0, grip: { x: 3, y: 5 } },
    slanted: { cell: 0, grip: { x: 3, y: 5 } },
  },
  bell: {
    picture: { file: "held-bell.png", width: 12, height: 15, frames: 2 },
    straight: { cell: 0, grip: { x: 5, y: 1 } },
    slanted: { cell: 1, grip: { x: 2, y: 1 } },
  },
  lightHoop: {
    picture: { file: "held-light-hoop.png", width: 21, height: 21, frames: 1 },
    straight: { cell: 0, grip: { x: 10, y: 2 } },
    slanted: { cell: 0, grip: { x: 10, y: 2 } },
  },
  lantern: {
    picture: { file: "held-lantern.png", width: 14, height: 13, frames: 2 },
    straight: { cell: 0, grip: { x: 3, y: 0 } },
    slanted: { cell: 1, grip: { x: 2, y: 4 } },
  },
  cookingPot: {
    picture: { file: "held-pot.png", width: 15, height: 13, frames: 1 },
    straight: { cell: 0, grip: { x: 7, y: 0 } },
    slanted: { cell: 0, grip: { x: 7, y: 0 } },
  },
  ladle: {
    picture: { file: "held-ladle.png", width: 13, height: 15, frames: 2 },
    straight: { cell: 0, grip: { x: 6, y: 2 } },
    slanted: { cell: 1, grip: { x: 3, y: 2 } },
  },
} as const satisfies Things;
