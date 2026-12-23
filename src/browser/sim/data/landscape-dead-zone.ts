/**
 * Martwa strefa: charred trunks and cracks in cracked ash-grey earth, with no trace of snow, before ash hills
 * with the poles of a burnt forest, and the layouts of its three maps (D-314, D-622).
 */
import type { ScenePicture } from "./scene.js";
import type { SceneKind, SceneLayout } from "./scene-landscape.js";

const PICTURES = {
  trunkTall: {
    file: "dead-zone-trunk-tall.png",
    width: 50,
    height: 96,
    frames: 1,
  },
  trunkForked: {
    file: "dead-zone-trunk-forked.png",
    width: 72,
    height: 92,
    frames: 1,
  },
  trunkLeaning: {
    file: "dead-zone-trunk-leaning.png",
    width: 68,
    height: 80,
    frames: 1,
  },
  trunkFallen: {
    file: "dead-zone-trunk-fallen.png",
    width: 108,
    height: 32,
    frames: 1,
  },
  stump: { file: "dead-zone-stump.png", width: 48, height: 38, frames: 1 },
  far: { file: "dead-zone-far.png", width: 336, height: 44, frames: 1 },
  crackBroad: {
    file: "dead-zone-crack-broad.png",
    width: 200,
    height: 120,
    frames: 1,
  },
  crackLong: {
    file: "dead-zone-crack-long.png",
    width: 86,
    height: 150,
    frames: 1,
  },
  crackSmall: {
    file: "dead-zone-crack-small.png",
    width: 104,
    height: 60,
    frames: 1,
  },
} as const satisfies Record<string, ScenePicture>;

export const DEAD_ZONE = {
  name: "Martwa strefa",
  pictures: PICTURES,
  ground: { file: "dead-zone-ground.png", width: 32, height: 32, frames: 1 },
  still: "dead-zone-scene.png",
  mayLeave: {},
} as const satisfies SceneKind;

/** Nothing that stands is mirrored: every drawing is lit from the right, as the scene is. The wide cracks lie
 * behind the places of the props and of the figures or in front of them, so that nobody stands over a gap. */
export const DEAD_ZONE_LAYOUTS = {
  /** The forked trunk at the left edge, the tall one at the right, the broad crack in front of the clearing. */
  deadZone1: {
    kind: "deadZone",
    strips: [{ picture: PICTURES.far, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.crackSmall,
        x: 222,
        near: 112,
        far: 103,
        mirrored: false,
      },
      {
        picture: PICTURES.crackSmall,
        x: 66,
        near: 122,
        far: 114,
        mirrored: true,
      },
      {
        picture: PICTURES.crackBroad,
        x: 190,
        near: 151,
        far: 132,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.trunkLeaning, x: 206, y: 106, mirrored: false },
      { picture: PICTURES.stump, x: 128, y: 109, mirrored: false },
      { picture: PICTURES.trunkTall, x: 304, y: 112, mirrored: false },
      { picture: PICTURES.trunkForked, x: 50, y: 114, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 48, y: 55 }, right: { x: 304, y: 50 } },
  },
  /** A fallen trunk behind the clearing, the forked one on the right and a crack running into the distance. */
  deadZone2: {
    kind: "deadZone",
    strips: [{ picture: PICTURES.far, x: 168, y: 80, mirrored: true }],
    marks: [
      {
        picture: PICTURES.crackLong,
        x: 238,
        near: 121,
        far: 90,
        mirrored: false,
      },
      {
        picture: PICTURES.crackLong,
        x: 140,
        near: 151,
        far: 134,
        mirrored: true,
      },
      {
        picture: PICTURES.crackSmall,
        x: 264,
        near: 149,
        far: 138,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.trunkTall, x: 112, y: 106, mirrored: false },
      { picture: PICTURES.stump, x: 306, y: 107, mirrored: false },
      { picture: PICTURES.trunkFallen, x: 172, y: 111, mirrored: false },
      { picture: PICTURES.trunkForked, x: 276, y: 110, mirrored: false },
      { picture: PICTURES.trunkLeaning, x: 46, y: 115, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 48, y: 62 }, right: { x: 276, y: 60 } },
  },
  /** The tall trunk left of the middle, the fallen one on the right and the broad crack behind the clearing. */
  deadZone3: {
    kind: "deadZone",
    strips: [{ picture: PICTURES.far, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.crackBroad,
        x: 168,
        near: 124,
        far: 107,
        mirrored: true,
      },
      {
        picture: PICTURES.crackLong,
        x: 64,
        near: 151,
        far: 133,
        mirrored: true,
      },
      {
        picture: PICTURES.crackSmall,
        x: 262,
        near: 150,
        far: 137,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.trunkForked, x: 200, y: 107, mirrored: false },
      { picture: PICTURES.trunkTall, x: 86, y: 110, mirrored: false },
      { picture: PICTURES.trunkFallen, x: 270, y: 113, mirrored: false },
      { picture: PICTURES.stump, x: 36, y: 117, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 86, y: 50 }, right: { x: 212, y: 56 } },
  },
} as const satisfies Record<string, SceneLayout>;
