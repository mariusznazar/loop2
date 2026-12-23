/**
 * The lair: fallen trees and great root plates with a dark hollow under one of them, on snow and dark litter
 * before a tangle of storm-broken forest, and the layout of its one map (D-314, D-622).
 */
import type { ScenePicture } from "./scene.js";
import type { SceneKind, SceneLayout } from "./scene-landscape.js";

const PICTURES = {
  den: { file: "lair-den.png", width: 136, height: 82, frames: 1 },
  uprooted: { file: "lair-uprooted.png", width: 112, height: 62, frames: 1 },
  fallen: { file: "lair-fallen.png", width: 132, height: 56, frames: 1 },
  snapped: { file: "lair-snapped.png", width: 58, height: 92, frames: 1 },
  wall: { file: "lair-wall.png", width: 336, height: 62, frames: 1 },
  litterBroad: {
    file: "lair-litter-broad.png",
    width: 170,
    height: 112,
    frames: 1,
  },
  litterSmall: {
    file: "lair-litter-small.png",
    width: 96,
    height: 66,
    frames: 1,
  },
} as const satisfies Record<string, ScenePicture>;

export const LAIR = {
  name: "Matecznik",
  pictures: PICTURES,
  ground: { file: "lair-ground.png", width: 32, height: 32, frames: 1 },
  still: "lair-scene.png",
  mayLeave: {},
} as const satisfies SceneKind;

/** Nothing that stands is mirrored: every drawing is lit from the right, as the scene is. */
export const LAIR_LAYOUTS = {
  /** The hollow right of the middle behind the clearing, the smaller root plate at the left edge. */
  lair1: {
    kind: "lair",
    strips: [{ picture: PICTURES.wall, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.litterSmall,
        x: 66,
        near: 121,
        far: 111,
        mirrored: false,
      },
      {
        picture: PICTURES.litterBroad,
        x: 206,
        near: 121,
        far: 110,
        mirrored: false,
      },
      {
        picture: PICTURES.litterBroad,
        x: 146,
        near: 149,
        far: 129,
        mirrored: false,
      },
      {
        picture: PICTURES.litterSmall,
        x: 274,
        near: 147,
        far: 134,
        mirrored: true,
      },
    ],
    things: [
      { picture: PICTURES.fallen, x: 146, y: 106, mirrored: false },
      { picture: PICTURES.snapped, x: 306, y: 106, mirrored: false },
      { picture: PICTURES.snapped, x: 32, y: 107, mirrored: false },
      { picture: PICTURES.uprooted, x: 66, y: 111, mirrored: false },
      { picture: PICTURES.den, x: 230, y: 112, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 28, y: 55 }, right: { x: 214, y: 50 } },
  },
} as const satisfies Record<string, SceneLayout>;
