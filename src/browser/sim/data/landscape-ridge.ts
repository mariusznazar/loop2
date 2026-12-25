/**
 * The ridge: teeth of rock on bare rock, ice and blown snow, its broken edge behind them, and past the drop
 * far peaks; the layouts of its maps (D-314, D-622).
 */
import type { ScenePicture } from "./scene.js";
import type { SceneKind, SceneLayout } from "./scene-landscape.js";

const PICTURES = {
  needle: { file: "ridge-needle.png", width: 50, height: 95, frames: 1 },
  fin: { file: "ridge-fin.png", width: 124, height: 72, frames: 1 },
  shards: { file: "ridge-shards.png", width: 74, height: 50, frames: 1 },
  peaksBroad: {
    file: "ridge-peaks-broad.png",
    width: 336,
    height: 66,
    frames: 1,
  },
  peaksLone: {
    file: "ridge-peaks-lone.png",
    width: 336,
    height: 66,
    frames: 1,
  },
  edgeLeft: { file: "ridge-edge-left.png", width: 336, height: 74, frames: 1 },
  edgeRight: {
    file: "ridge-edge-right.png",
    width: 336,
    height: 74,
    frames: 1,
  },
  edgeNotch: {
    file: "ridge-edge-notch.png",
    width: 336,
    height: 74,
    frames: 1,
  },
  iceBroad: { file: "ridge-ice-broad.png", width: 170, height: 110, frames: 1 },
  iceSmall: { file: "ridge-ice-small.png", width: 90, height: 66, frames: 1 },
  snowBroad: {
    file: "ridge-snow-broad.png",
    width: 200,
    height: 100,
    frames: 1,
  },
  snowSmall: {
    file: "ridge-snow-small.png",
    width: 110,
    height: 60,
    frames: 1,
  },
} as const satisfies Record<string, ScenePicture>;

export const RIDGE = {
  name: "Grań",
  pictures: PICTURES,
  ground: { file: "ridge-ground.png", width: 32, height: 32, frames: 1 },
  still: "ridge-scene.png",
  mayLeave: {},
} as const satisfies SceneKind;

/** Nothing is mirrored: every drawing is lit from the right, as the scene is. The edge of the rock reaches
 * below the line where the ground ends; the sky between it and the peaks is the drop. */
export const RIDGE_LAYOUTS = {
  /** The ridge climbs on to the left; a needle of rock on the right. */
  ridge1: {
    kind: "ridge",
    strips: [
      { picture: PICTURES.peaksBroad, x: 168, y: 80, mirrored: false },
      { picture: PICTURES.edgeLeft, x: 168, y: 113, mirrored: false },
    ],
    marks: [
      {
        picture: PICTURES.snowBroad,
        x: 120,
        near: 115,
        far: 106,
        mirrored: false,
      },
      {
        picture: PICTURES.iceBroad,
        x: 216,
        near: 132,
        far: 117,
        mirrored: false,
      },
      {
        picture: PICTURES.snowBroad,
        x: 196,
        near: 151,
        far: 139,
        mirrored: false,
      },
      {
        picture: PICTURES.snowSmall,
        x: 70,
        near: 134,
        far: 124,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.shards, x: 84, y: 113, mirrored: false },
      { picture: PICTURES.needle, x: 290, y: 111, mirrored: false },
    ],
    walls: [],
    groundEnd: 105,
    plaques: { left: { x: 74, y: 74 }, right: { x: 292, y: 30 } },
  },
  /** The ridge climbs on to the right; the tilted blade of rock near on the left. */
  ridge2: {
    kind: "ridge",
    strips: [
      { picture: PICTURES.peaksLone, x: 168, y: 80, mirrored: false },
      { picture: PICTURES.edgeRight, x: 168, y: 113, mirrored: false },
    ],
    marks: [
      {
        picture: PICTURES.snowSmall,
        x: 206,
        near: 113,
        far: 106,
        mirrored: false,
      },
      {
        picture: PICTURES.snowBroad,
        x: 214,
        near: 129,
        far: 116,
        mirrored: false,
      },
      {
        picture: PICTURES.iceBroad,
        x: 112,
        near: 149,
        far: 134,
        mirrored: false,
      },
      {
        picture: PICTURES.snowSmall,
        x: 262,
        near: 150,
        far: 139,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.shards, x: 276, y: 109, mirrored: false },
      { picture: PICTURES.fin, x: 76, y: 113, mirrored: false },
    ],
    walls: [],
    groundEnd: 105,
    plaques: { left: { x: 42, y: 50 }, right: { x: 268, y: 72 } },
  },
  /** A notch between two shoulders of the ridge; a needle near on the left with shards behind it, the blade on the right. */
  ridge3: {
    kind: "ridge",
    strips: [
      { picture: PICTURES.peaksBroad, x: 168, y: 80, mirrored: false },
      { picture: PICTURES.edgeNotch, x: 168, y: 113, mirrored: false },
    ],
    marks: [
      {
        picture: PICTURES.iceBroad,
        x: 150,
        near: 118,
        far: 107,
        mirrored: false,
      },
      {
        picture: PICTURES.snowSmall,
        x: 250,
        near: 121,
        far: 113,
        mirrored: false,
      },
      {
        picture: PICTURES.snowBroad,
        x: 150,
        near: 138,
        far: 125,
        mirrored: false,
      },
      {
        picture: PICTURES.iceSmall,
        x: 264,
        near: 150,
        far: 138,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.shards, x: 98, y: 112, mirrored: false },
      { picture: PICTURES.fin, x: 262, y: 113, mirrored: false },
      { picture: PICTURES.needle, x: 40, y: 113, mirrored: false },
    ],
    walls: [],
    groundEnd: 105,
    plaques: { left: { x: 42, y: 30 }, right: { x: 222, y: 54 } },
  },
  /** The pass: the notch of the ridge stands open between two needles of rock, each with shards at its foot, and blown snow leads through it. */
  ridge4: {
    kind: "ridge",
    strips: [
      { picture: PICTURES.peaksLone, x: 168, y: 80, mirrored: false },
      { picture: PICTURES.edgeNotch, x: 168, y: 113, mirrored: false },
    ],
    marks: [
      {
        picture: PICTURES.snowSmall,
        x: 170,
        near: 114,
        far: 106,
        mirrored: false,
      },
      {
        picture: PICTURES.snowBroad,
        x: 160,
        near: 127,
        far: 115,
        mirrored: false,
      },
      {
        picture: PICTURES.iceSmall,
        x: 72,
        near: 140,
        far: 128,
        mirrored: false,
      },
      {
        picture: PICTURES.snowBroad,
        x: 184,
        near: 142,
        far: 129,
        mirrored: false,
      },
      {
        picture: PICTURES.iceSmall,
        x: 274,
        near: 133,
        far: 122,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.shards, x: 88, y: 109, mirrored: false },
      { picture: PICTURES.shards, x: 250, y: 110, mirrored: false },
      { picture: PICTURES.needle, x: 292, y: 113, mirrored: false },
      { picture: PICTURES.needle, x: 46, y: 112, mirrored: false },
    ],
    walls: [],
    groundEnd: 105,
    plaques: { left: { x: 46, y: 30 }, right: { x: 294, y: 30 } },
  },
  /** The pass drifted over: the blade of rock closes it on the left, a needle with shards at its foot stands on the right, and blown snow lies across the rock with no ice showing. */
  ridge5: {
    kind: "ridge",
    strips: [
      { picture: PICTURES.peaksBroad, x: 168, y: 80, mirrored: false },
      { picture: PICTURES.edgeNotch, x: 168, y: 113, mirrored: false },
    ],
    marks: [
      {
        picture: PICTURES.snowSmall,
        x: 196,
        near: 113,
        far: 106,
        mirrored: false,
      },
      {
        picture: PICTURES.snowBroad,
        x: 150,
        near: 123,
        far: 112,
        mirrored: false,
      },
      {
        picture: PICTURES.snowBroad,
        x: 222,
        near: 133,
        far: 120,
        mirrored: false,
      },
      {
        picture: PICTURES.snowBroad,
        x: 120,
        near: 144,
        far: 130,
        mirrored: false,
      },
      {
        picture: PICTURES.snowSmall,
        x: 254,
        near: 150,
        far: 139,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.shards, x: 224, y: 108, mirrored: false },
      { picture: PICTURES.shards, x: 262, y: 112, mirrored: false },
      { picture: PICTURES.fin, x: 78, y: 112, mirrored: false },
      { picture: PICTURES.needle, x: 298, y: 113, mirrored: false },
    ],
    walls: [],
    groundEnd: 105,
    plaques: { left: { x: 44, y: 54 }, right: { x: 300, y: 30 } },
  },
} as const satisfies Record<string, SceneLayout>;
