/**
 * The edge of the forest: thin young trees on one side, an open meadow on the other, a low line of forest far
 * away and patches of snow over dry grass, and the layout of its one map (D-314, D-622).
 */
import type { ScenePicture } from "./scene.js";
import type { SceneKind, SceneLayout } from "./scene-landscape.js";

const PICTURES = {
  birchTall: { file: "edge-birch-tall.png", width: 46, height: 82, frames: 1 },
  birchBent: { file: "edge-birch-bent.png", width: 44, height: 70, frames: 1 },
  oak: { file: "edge-oak.png", width: 44, height: 58, frames: 1 },
  sapling: { file: "edge-sapling.png", width: 24, height: 36, frames: 1 },
  treeline: { file: "edge-treeline.png", width: 336, height: 24, frames: 1 },
  snowBroad: { file: "edge-snow-broad.png", width: 150, height: 84, frames: 1 },
  snowLong: { file: "edge-snow-long.png", width: 128, height: 56, frames: 1 },
  snowSmall: { file: "edge-snow-small.png", width: 72, height: 48, frames: 1 },
} as const satisfies Record<string, ScenePicture>;

export const FOREST_EDGE = {
  name: "Skraj lasu",
  pictures: PICTURES,
  ground: { file: "edge-ground.png", width: 32, height: 32, frames: 1 },
  still: "edge-scene.png",
  mayLeave: {},
} as const satisfies SceneKind;

/** No tree is mirrored: the trees are lit from the right, as the scene is. */
export const FOREST_EDGE_LAYOUTS = {
  /** The trees on the left thin out toward the meadow, and snow lies under the fire and the sticks. */
  forestEdge1: {
    kind: "forestEdge",
    strips: [{ picture: PICTURES.treeline, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.snowSmall,
        x: 112,
        near: 100,
        far: 95,
        mirrored: false,
      },
      { picture: PICTURES.snowLong, x: 232, near: 97, far: 92, mirrored: true },
      {
        picture: PICTURES.snowLong,
        x: 150,
        near: 105,
        far: 98,
        mirrored: false,
      },
      {
        picture: PICTURES.snowBroad,
        x: 256,
        near: 111,
        far: 101,
        mirrored: false,
      },
      {
        picture: PICTURES.snowLong,
        x: 70,
        near: 119,
        far: 111,
        mirrored: true,
      },
      {
        picture: PICTURES.snowSmall,
        x: 192,
        near: 119,
        far: 111,
        mirrored: false,
      },
      {
        picture: PICTURES.snowLong,
        x: 250,
        near: 139,
        far: 126,
        mirrored: false,
      },
      {
        picture: PICTURES.snowBroad,
        x: 104,
        near: 147,
        far: 125,
        mirrored: false,
      },
      {
        picture: PICTURES.snowSmall,
        x: 50,
        near: 150,
        far: 138,
        mirrored: true,
      },
      {
        picture: PICTURES.snowSmall,
        x: 284,
        near: 151,
        far: 143,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.birchBent, x: 26, y: 106, mirrored: false },
      { picture: PICTURES.birchTall, x: 90, y: 106, mirrored: false },
      { picture: PICTURES.oak, x: 56, y: 107, mirrored: false },
      { picture: PICTURES.birchTall, x: 144, y: 107, mirrored: false },
      { picture: PICTURES.oak, x: 120, y: 109, mirrored: false },
      { picture: PICTURES.sapling, x: 158, y: 109, mirrored: false },
      { picture: PICTURES.birchBent, x: 106, y: 111, mirrored: false },
      { picture: PICTURES.sapling, x: 130, y: 112, mirrored: false },
      { picture: PICTURES.oak, x: 74, y: 115, mirrored: false },
      { picture: PICTURES.birchTall, x: 34, y: 119, mirrored: false },
      { picture: PICTURES.sapling, x: 58, y: 120, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 90, y: 52 }, right: { x: 258, y: 64 } },
  },
} as const satisfies Record<string, SceneLayout>;
