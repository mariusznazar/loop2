/**
 * Pustkowie: single dry trees on dry rusty earth with hoarfrost and no snow, before an empty flat horizon,
 * and the layouts of its maps (D-314, D-622).
 */
import type { ScenePicture } from "./scene.js";
import type { SceneKind, SceneLayout } from "./scene-landscape.js";

const PICTURES = {
  treeBroad: {
    file: "wasteland-tree-broad.png",
    width: 104,
    height: 84,
    frames: 1,
  },
  treeBent: {
    file: "wasteland-tree-bent.png",
    width: 92,
    height: 74,
    frames: 1,
  },
  treeSlim: {
    file: "wasteland-tree-slim.png",
    width: 60,
    height: 96,
    frames: 1,
  },
  far: { file: "wasteland-far.png", width: 336, height: 15, frames: 1 },
  frostBroad: {
    file: "wasteland-frost-broad.png",
    width: 190,
    height: 110,
    frames: 1,
  },
  frostSmall: {
    file: "wasteland-frost-small.png",
    width: 100,
    height: 62,
    frames: 1,
  },
  clay: { file: "wasteland-clay.png", width: 150, height: 104, frames: 1 },
} as const satisfies Record<string, ScenePicture>;

export const WASTELAND = {
  name: "Pustkowie",
  pictures: PICTURES,
  ground: { file: "wasteland-ground.png", width: 32, height: 32, frames: 1 },
  still: "wasteland-scene.png",
  mayLeave: {},
} as const satisfies SceneKind;

/** Nothing that stands is mirrored: every drawing is lit from the right, as the scene is. No more than
 * three trees stand on a map, far apart, so that the plain stays empty. */
export const WASTELAND_LAYOUTS = {
  /** The broad tree near on the left, the bent one on the right. */
  wasteland1: {
    kind: "wasteland",
    strips: [{ picture: PICTURES.far, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.frostBroad,
        x: 206,
        near: 107,
        far: 97,
        mirrored: false,
      },
      {
        picture: PICTURES.frostSmall,
        x: 66,
        near: 127,
        far: 118,
        mirrored: false,
      },
      { picture: PICTURES.clay, x: 232, near: 136, far: 121, mirrored: false },
      {
        picture: PICTURES.frostBroad,
        x: 130,
        near: 150,
        far: 136,
        mirrored: true,
      },
    ],
    things: [
      { picture: PICTURES.treeSlim, x: 196, y: 106, mirrored: false },
      { picture: PICTURES.treeBent, x: 270, y: 110, mirrored: false },
      { picture: PICTURES.treeBroad, x: 74, y: 116, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 74, y: 54 }, right: { x: 276, y: 66 } },
  },
  /** The slim tree at the right edge, the bent one at the left and the broad one far behind the clearing. */
  wasteland2: {
    kind: "wasteland",
    strips: [{ picture: PICTURES.far, x: 168, y: 80, mirrored: true }],
    marks: [
      {
        picture: PICTURES.frostSmall,
        x: 250,
        near: 110,
        far: 102,
        mirrored: false,
      },
      { picture: PICTURES.clay, x: 104, near: 125, far: 113, mirrored: false },
      {
        picture: PICTURES.frostBroad,
        x: 212,
        near: 138,
        far: 124,
        mirrored: true,
      },
      {
        picture: PICTURES.frostSmall,
        x: 70,
        near: 150,
        far: 139,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.treeBroad, x: 150, y: 106, mirrored: false },
      { picture: PICTURES.treeSlim, x: 298, y: 112, mirrored: false },
      { picture: PICTURES.treeBent, x: 58, y: 113, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 62, y: 66 }, right: { x: 296, y: 52 } },
  },
  /** The bent tree near on the right, streaming over the clearing, the slim one on the left. */
  wasteland3: {
    kind: "wasteland",
    strips: [{ picture: PICTURES.far, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.frostBroad,
        x: 112,
        near: 111,
        far: 100,
        mirrored: true,
      },
      {
        picture: PICTURES.frostSmall,
        x: 250,
        near: 129,
        far: 120,
        mirrored: false,
      },
      {
        picture: PICTURES.frostBroad,
        x: 106,
        near: 140,
        far: 126,
        mirrored: false,
      },
      { picture: PICTURES.clay, x: 222, near: 151, far: 136, mirrored: false },
    ],
    things: [
      { picture: PICTURES.treeSlim, x: 48, y: 111, mirrored: false },
      { picture: PICTURES.treeBroad, x: 142, y: 111, mirrored: false },
      { picture: PICTURES.treeBent, x: 256, y: 118, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 46, y: 52 }, right: { x: 250, y: 64 } },
  },
  /** The broad tree near on the right, the slim one behind the clearing on the left and the bent one at the left edge, with hoarfrost over most of the ground. */
  wasteland4: {
    kind: "wasteland",
    strips: [{ picture: PICTURES.far, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.frostSmall,
        x: 196,
        near: 108,
        far: 100,
        mirrored: false,
      },
      {
        picture: PICTURES.frostBroad,
        x: 96,
        near: 122,
        far: 109,
        mirrored: false,
      },
      {
        picture: PICTURES.frostBroad,
        x: 232,
        near: 137,
        far: 122,
        mirrored: true,
      },
      { picture: PICTURES.clay, x: 150, near: 148, far: 134, mirrored: false },
      {
        picture: PICTURES.frostSmall,
        x: 66,
        near: 149,
        far: 138,
        mirrored: true,
      },
    ],
    things: [
      { picture: PICTURES.treeSlim, x: 118, y: 107, mirrored: false },
      { picture: PICTURES.treeBent, x: 53, y: 111, mirrored: false },
      { picture: PICTURES.treeBroad, x: 274, y: 112, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 57, y: 64 }, right: { x: 274, y: 52 } },
  },
  /** The wrecked wagon: the slim tree and the broad one stand on the left and nothing on the right, so that the wagon stands alone on the plain (D-622). The twigs at the horizon give the right plaque. */
  wasteland5: {
    kind: "wasteland",
    strips: [{ picture: PICTURES.far, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.frostBroad,
        x: 214,
        near: 108,
        far: 98,
        mirrored: false,
      },
      {
        picture: PICTURES.frostSmall,
        x: 84,
        near: 125,
        far: 116,
        mirrored: false,
      },
      { picture: PICTURES.clay, x: 94, near: 147, far: 133, mirrored: false },
    ],
    things: [
      { picture: PICTURES.treeBroad, x: 106, y: 104, mirrored: false },
      { picture: PICTURES.treeSlim, x: 40, y: 110, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 40, y: 50 }, right: { x: 216, y: 71 } },
  },
} as const satisfies Record<string, SceneLayout>;
