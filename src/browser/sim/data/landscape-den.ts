/**
 * The den: a ledge of rock with the dark mouth of a cave under it and bones, on dry rusty earth with hoarfrost,
 * and the layouts of its two maps (D-314, D-622).
 */
import type { ScenePicture } from "./scene.js";
import type { SceneKind, SceneLayout } from "./scene-landscape.js";

const PICTURES = {
  ledge: { file: "den-ledge.png", width: 158, height: 88, frames: 1 },
  slab: { file: "den-slab.png", width: 88, height: 42, frames: 1 },
  ribs: { file: "den-ribs.png", width: 74, height: 34, frames: 1 },
  skull: { file: "den-skull.png", width: 50, height: 30, frames: 1 },
  far: { file: "den-far.png", width: 336, height: 20, frames: 1 },
  bones: { file: "den-bones.png", width: 62, height: 22, frames: 1 },
  frostBroad: {
    file: "den-frost-broad.png",
    width: 170,
    height: 100,
    frames: 1,
  },
  frostSmall: { file: "den-frost-small.png", width: 90, height: 60, frames: 1 },
} as const satisfies Record<string, ScenePicture>;

export const DEN = {
  name: "Legowisko",
  pictures: PICTURES,
  ground: { file: "den-ground.png", width: 32, height: 32, frames: 1 },
  still: "den-scene.png",
  mayLeave: {},
} as const satisfies SceneKind;

/** Nothing that stands is mirrored: every drawing is lit from the right, as the scene is. The mouth of the
 * cave lies clear of the fire, of the bush, the one prop of these maps, and of the waiting character. */
export const DEN_LAYOUTS = {
  /** The ledge near on the left, where the dust leaves its cave dark, the ribs and the low rock on the right. */
  den1: {
    kind: "den",
    strips: [{ picture: PICTURES.far, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.frostSmall,
        x: 226,
        near: 107,
        far: 100,
        mirrored: false,
      },
      {
        picture: PICTURES.frostBroad,
        x: 214,
        near: 136,
        far: 122,
        mirrored: false,
      },
      {
        picture: PICTURES.frostSmall,
        x: 70,
        near: 150,
        far: 138,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.slab, x: 290, y: 108, mirrored: false },
      { picture: PICTURES.ribs, x: 242, y: 111, mirrored: false },
      { picture: PICTURES.ledge, x: 106, y: 117, mirrored: false },
      { picture: PICTURES.bones, x: 46, y: 119, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 96, y: 34 }, right: { x: 290, y: 72 } },
  },
  /** The ledge on the right, its cave between the clearing and the bush, the ribs near on the left. */
  den2: {
    kind: "den",
    strips: [{ picture: PICTURES.far, x: 168, y: 80, mirrored: true }],
    marks: [
      {
        picture: PICTURES.frostBroad,
        x: 90,
        near: 109,
        far: 99,
        mirrored: false,
      },
      {
        picture: PICTURES.frostSmall,
        x: 120,
        near: 131,
        far: 121,
        mirrored: false,
      },
      {
        picture: PICTURES.frostBroad,
        x: 190,
        near: 151,
        far: 137,
        mirrored: true,
      },
    ],
    things: [
      { picture: PICTURES.slab, x: 96, y: 107, mirrored: false },
      { picture: PICTURES.skull, x: 128, y: 110, mirrored: false },
      { picture: PICTURES.ledge, x: 244, y: 112, mirrored: false },
      { picture: PICTURES.bones, x: 218, y: 113, mirrored: false },
      { picture: PICTURES.ribs, x: 54, y: 117, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 94, y: 72 }, right: { x: 230, y: 30 } },
  },
} as const satisfies Record<string, SceneLayout>;
