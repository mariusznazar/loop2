/**
 * The clearcut: stumps, lying logs and a stack of wood on snow with sawdust, and far away a wall of forest
 * with a gap in it, and the layouts of its two maps (D-314, D-622). The logs are much thicker than the
 * sticks to gather and show their cut faces.
 */
import type { ScenePicture } from "./scene.js";
import type { SceneKind, SceneLayout } from "./scene-landscape.js";

/** The logs and the walls are drawn for each side and not mirrored: the light comes from the right. */
const PICTURES = {
  stack: { file: "clearcut-stack.png", width: 78, height: 53, frames: 1 },
  logRight: {
    file: "clearcut-log-right.png",
    width: 104,
    height: 30,
    frames: 1,
  },
  logLeft: { file: "clearcut-log-left.png", width: 84, height: 33, frames: 1 },
  stumpBroad: {
    file: "clearcut-stump-broad.png",
    width: 44,
    height: 27,
    frames: 1,
  },
  stumpHigh: {
    file: "clearcut-stump-high.png",
    width: 30,
    height: 31,
    frames: 1,
  },
  wallRight: {
    file: "clearcut-wall-right.png",
    width: 336,
    height: 46,
    frames: 1,
  },
  wallLeft: {
    file: "clearcut-wall-left.png",
    width: 336,
    height: 46,
    frames: 1,
  },
  sawdustBroad: {
    file: "clearcut-sawdust-broad.png",
    width: 150,
    height: 94,
    frames: 1,
  },
  sawdustSmall: {
    file: "clearcut-sawdust-small.png",
    width: 84,
    height: 58,
    frames: 1,
  },
} as const satisfies Record<string, ScenePicture>;

export const CLEARCUT = {
  name: "Wyręb",
  pictures: PICTURES,
  ground: { file: "clearcut-ground.png", width: 32, height: 32, frames: 1 },
  still: "clearcut-scene.png",
  mayLeave: {},
} as const satisfies SceneKind;

export const CLEARCUT_LAYOUTS = {
  /** The stack on the left, a log across the middle and the gap in the forest right of it. */
  clearcut1: {
    kind: "clearcut",
    strips: [{ picture: PICTURES.wallRight, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.sawdustSmall,
        x: 250,
        near: 108,
        far: 102,
        mirrored: false,
      },
      {
        picture: PICTURES.sawdustBroad,
        x: 200,
        near: 121,
        far: 108,
        mirrored: false,
      },
      {
        picture: PICTURES.sawdustSmall,
        x: 72,
        near: 121,
        far: 113,
        mirrored: false,
      },
      {
        picture: PICTURES.sawdustBroad,
        x: 236,
        near: 149,
        far: 130,
        mirrored: true,
      },
    ],
    things: [
      { picture: PICTURES.stumpBroad, x: 238, y: 107, mirrored: false },
      { picture: PICTURES.stumpHigh, x: 278, y: 105, mirrored: false },
      { picture: PICTURES.logRight, x: 166, y: 112, mirrored: false },
      { picture: PICTURES.stack, x: 52, y: 117, mirrored: false },
      { picture: PICTURES.stumpBroad, x: 304, y: 120, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 56, y: 72 }, right: { x: 262, y: 50 } },
  },
  /** The stack on the right behind the clearing, a log on the left and the gap left of the middle. */
  clearcut2: {
    kind: "clearcut",
    strips: [{ picture: PICTURES.wallLeft, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.sawdustSmall,
        x: 142,
        near: 110,
        far: 103,
        mirrored: true,
      },
      {
        picture: PICTURES.sawdustBroad,
        x: 226,
        near: 122,
        far: 109,
        mirrored: true,
      },
      {
        picture: PICTURES.sawdustBroad,
        x: 160,
        near: 151,
        far: 137,
        mirrored: false,
      },
      {
        picture: PICTURES.sawdustSmall,
        x: 270,
        near: 150,
        far: 138,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.stumpHigh, x: 194, y: 105, mirrored: false },
      { picture: PICTURES.stumpHigh, x: 112, y: 106, mirrored: false },
      { picture: PICTURES.stumpBroad, x: 142, y: 111, mirrored: false },
      { picture: PICTURES.stack, x: 252, y: 112, mirrored: false },
      { picture: PICTURES.logLeft, x: 52, y: 114, mirrored: false },
      { picture: PICTURES.stumpHigh, x: 312, y: 119, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 70, y: 54 }, right: { x: 256, y: 70 } },
  },
} as const satisfies Record<string, SceneLayout>;
