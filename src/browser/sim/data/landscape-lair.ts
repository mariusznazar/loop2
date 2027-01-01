/**
 * The lair: fallen trees and great root plates with a dark hollow under one of them, on snow and dark litter
 * before a tangle of storm-broken forest, and the layouts of its maps (D-314, D-622).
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
  /** The hollow at the left edge, near enough to stay dark in the fog, the smaller root plate on the right. */
  lair1: {
    kind: "lair",
    strips: [{ picture: PICTURES.wall, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.litterBroad,
        x: 90,
        near: 133,
        far: 118,
        mirrored: false,
      },
      {
        picture: PICTURES.litterSmall,
        x: 246,
        near: 121,
        far: 112,
        mirrored: false,
      },
      {
        picture: PICTURES.litterBroad,
        x: 196,
        near: 150,
        far: 133,
        mirrored: false,
      },
      {
        picture: PICTURES.litterSmall,
        x: 92,
        near: 149,
        far: 139,
        mirrored: true,
      },
    ],
    things: [
      { picture: PICTURES.fallen, x: 178, y: 108, mirrored: false },
      { picture: PICTURES.snapped, x: 304, y: 109, mirrored: false },
      { picture: PICTURES.uprooted, x: 266, y: 112, mirrored: false },
      { picture: PICTURES.den, x: 92, y: 117, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 70, y: 50 }, right: { x: 227, y: 56 } },
  },
  /**
   * The hollow in the left corner, the smaller root plate right of the middle, fallen trunks behind it and a
   * snapped trunk at the right edge. The root plates stand clear of the places where a sign over the bear's
   * head comes most: its colours are lost on them (D-1243).
   */
  lair2: {
    kind: "lair",
    strips: [{ picture: PICTURES.wall, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.litterSmall,
        x: 262,
        near: 121,
        far: 112,
        mirrored: false,
      },
      {
        picture: PICTURES.litterBroad,
        x: 96,
        near: 131,
        far: 116,
        mirrored: false,
      },
      {
        picture: PICTURES.litterBroad,
        x: 226,
        near: 148,
        far: 131,
        mirrored: false,
      },
      {
        picture: PICTURES.litterSmall,
        x: 66,
        near: 150,
        far: 140,
        mirrored: true,
      },
    ],
    things: [
      { picture: PICTURES.fallen, x: 240, y: 106, mirrored: false },
      { picture: PICTURES.snapped, x: 303, y: 109, mirrored: false },
      { picture: PICTURES.uprooted, x: 216, y: 113, mirrored: false },
      { picture: PICTURES.den, x: 73, y: 109, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 40, y: 50 }, right: { x: 309, y: 50 } },
  },
  /**
   * The hollow right of the middle, behind the place where those fed on the map stand and above their
   * heads, so its line lies farther than in the other layouts (D-622); the smaller root plate at the left
   * edge, a fallen trunk between the two and a snapped one at the right edge.
   */
  lair3: {
    kind: "lair",
    strips: [{ picture: PICTURES.wall, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.litterBroad,
        x: 230,
        near: 124,
        far: 104,
        mirrored: false,
      },
      {
        picture: PICTURES.litterSmall,
        x: 64,
        near: 124,
        far: 113,
        mirrored: false,
      },
      {
        picture: PICTURES.litterBroad,
        x: 112,
        near: 150,
        far: 134,
        mirrored: false,
      },
      {
        picture: PICTURES.litterSmall,
        x: 270,
        near: 149,
        far: 139,
        mirrored: true,
      },
    ],
    things: [
      { picture: PICTURES.den, x: 227, y: 102, mirrored: false },
      { picture: PICTURES.fallen, x: 120, y: 100, mirrored: false },
      { picture: PICTURES.uprooted, x: 64, y: 111, mirrored: false },
      { picture: PICTURES.snapped, x: 303, y: 110, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    // At so far a line the snow in the air would hide the root plate and its hollow whole.
    mostFootHaze: 0.4,
    plaques: { left: { x: 22, y: 64 }, right: { x: 218, y: 52 } },
  },
} as const satisfies Record<string, SceneLayout>;
