/**
 * The ravine: steep walls of bare earth on both sides with hanging roots, a narrow strip of sky, a frozen
 * stream and snow on the bottom, and the layouts of its three maps (D-314, D-622).
 */
import type { ScenePicture } from "./scene.js";
import type { SceneKind, SceneLayout } from "./scene-landscape.js";

/**
 * The pictures of the ravine. The walls of each side are drawn for that side and not mirrored: the light
 * comes from the right, so the left walls face it and the right ones stand in their own shade.
 */
const PICTURES = {
  wallNearLeft: {
    file: "ravine-wall-near-left.png",
    width: 78,
    height: 120,
    frames: 1,
  },
  wallNearRight: {
    file: "ravine-wall-near-right.png",
    width: 78,
    height: 120,
    frames: 1,
  },
  wallHangingLeft: {
    file: "ravine-wall-hanging-left.png",
    width: 114,
    height: 116,
    frames: 1,
  },
  wallHangingRight: {
    file: "ravine-wall-hanging-right.png",
    width: 114,
    height: 116,
    frames: 1,
  },
  wallFarLeft: {
    file: "ravine-wall-far-left.png",
    width: 152,
    height: 100,
    frames: 1,
  },
  wallFarRight: {
    file: "ravine-wall-far-right.png",
    width: 152,
    height: 100,
    frames: 1,
  },
  bend: { file: "ravine-bend.png", width: 148, height: 58, frames: 1 },
  stream: { file: "ravine-stream.png", width: 112, height: 190, frames: 1 },
  slide: { file: "ravine-slide.png", width: 38, height: 19, frames: 1 },
} as const satisfies Record<string, ScenePicture>;

export const RAVINE = {
  name: "Jar",
  pictures: PICTURES,
  ground: { file: "ravine-ground.png", width: 32, height: 32, frames: 1 },
  still: "ravine-scene.png",
  mayLeave: {},
} as const satisfies SceneKind;

/**
 * How much of the sky the mist lays over the foot of the far wall, and at most over the ground and the walls
 * before it: enough to tell mist, and the far wall still stands on the ground between the others.
 */
const IN_MIST = 0.65;

export const RAVINE_LAYOUTS = {
  /** The gap in the middle, the stream on the right and the overhang on the left. */
  ravine1: {
    kind: "ravine",
    strips: [{ picture: PICTURES.bend, x: 168, y: 80, mirrored: false }],
    marks: [
      { picture: PICTURES.stream, x: 214, near: 152, far: 91, mirrored: false },
    ],
    things: [
      { picture: PICTURES.slide, x: 86, y: 112, mirrored: false },
      { picture: PICTURES.slide, x: 214, y: 105, mirrored: true },
    ],
    walls: [
      { picture: PICTURES.wallFarLeft, side: "left", y: 102, mirrored: false },
      {
        picture: PICTURES.wallFarRight,
        side: "right",
        y: 100,
        mirrored: false,
      },
      {
        picture: PICTURES.wallHangingLeft,
        side: "left",
        y: 118,
        mirrored: false,
      },
      {
        picture: PICTURES.wallNearRight,
        side: "right",
        y: 121,
        mirrored: false,
      },
    ],
    groundEnd: null,
    mostFootHaze: IN_MIST,
    plaques: { left: { x: 85, y: 40 }, right: { x: 270, y: 40 } },
  },
  /** The gap on the left, with the stream running out of it to the left edge, and one long wall on the right. */
  ravine2: {
    kind: "ravine",
    strips: [{ picture: PICTURES.bend, x: 136, y: 80, mirrored: true }],
    marks: [
      { picture: PICTURES.stream, x: 92, near: 152, far: 91, mirrored: true },
    ],
    things: [
      { picture: PICTURES.slide, x: 275, y: 114, mirrored: false },
      { picture: PICTURES.slide, x: 309, y: 119, mirrored: true },
    ],
    walls: [
      {
        picture: PICTURES.wallHangingLeft,
        side: "left",
        y: 116,
        mirrored: false,
      },
      {
        picture: PICTURES.wallFarRight,
        side: "right",
        y: 112,
        mirrored: false,
      },
    ],
    groundEnd: null,
    plaques: { left: { x: 85, y: 40 }, right: { x: 240, y: 40 } },
  },
  /** The gap on the right behind the overhang, the great wall on the left and slides under it. */
  ravine3: {
    kind: "ravine",
    strips: [{ picture: PICTURES.bend, x: 200, y: 80, mirrored: false }],
    marks: [
      { picture: PICTURES.stream, x: 258, near: 152, far: 91, mirrored: true },
    ],
    things: [
      { picture: PICTURES.slide, x: 124, y: 107, mirrored: true },
      { picture: PICTURES.slide, x: 78, y: 115, mirrored: true },
    ],
    walls: [
      { picture: PICTURES.wallFarLeft, side: "left", y: 104, mirrored: false },
      { picture: PICTURES.wallNearLeft, side: "left", y: 121, mirrored: false },
      {
        picture: PICTURES.wallHangingRight,
        side: "right",
        y: 117,
        mirrored: false,
      },
    ],
    groundEnd: null,
    mostFootHaze: IN_MIST,
    plaques: { left: { x: 110, y: 40 }, right: { x: 250, y: 40 } },
  },
} as const satisfies Record<string, SceneLayout>;
