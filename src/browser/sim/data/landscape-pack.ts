/**
 * The pack's ground: a clearing trodden by wolves inside a ring of spruces, with a great boulder, bones and
 * paw tracks on trampled snow, and the layouts of its maps (D-314, D-622).
 */
import type { ScenePicture } from "./scene.js";
import type { SceneKind, SceneLayout } from "./scene-landscape.js";

const PICTURES = {
  boulder: { file: "pack-boulder.png", width: 74, height: 62, frames: 1 },
  snag: { file: "pack-snag.png", width: 34, height: 86, frames: 1 },
  spruce: { file: "pack-spruce.png", width: 44, height: 66, frames: 1 },
  ribs: { file: "pack-ribs.png", width: 50, height: 24, frames: 1 },
  skull: { file: "pack-skull.png", width: 38, height: 28, frames: 1 },
  wall: { file: "pack-wall.png", width: 336, height: 66, frames: 1 },
  bones: { file: "pack-bones.png", width: 46, height: 17, frames: 1 },
  tracks: { file: "pack-tracks.png", width: 40, height: 148, frames: 1 },
  tracksAcross: {
    file: "pack-tracks-across.png",
    width: 130,
    height: 96,
    frames: 1,
  },
  troddenBroad: {
    file: "pack-trodden-broad.png",
    width: 190,
    height: 118,
    frames: 1,
  },
  troddenSmall: {
    file: "pack-trodden-small.png",
    width: 110,
    height: 68,
    frames: 1,
  },
} as const satisfies Record<string, ScenePicture>;

export const PACK_GROUND = {
  name: "Wataha",
  pictures: PICTURES,
  ground: { file: "pack-ground.png", width: 32, height: 32, frames: 1 },
  still: "pack-scene.png",
  mayLeave: {},
} as const satisfies SceneKind;

/** Nothing that stands is mirrored: every drawing is lit from the right, as the scene is. */
export const PACK_GROUND_LAYOUTS = {
  /** The boulder on the left, the ribs behind the clearing and the skull at the right edge. */
  packGround1: {
    kind: "packGround",
    strips: [{ picture: PICTURES.wall, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.troddenSmall,
        x: 236,
        near: 113,
        far: 105,
        mirrored: false,
      },
      {
        picture: PICTURES.troddenBroad,
        x: 186,
        near: 143,
        far: 118,
        mirrored: false,
      },
      {
        picture: PICTURES.tracksAcross,
        x: 250,
        near: 150,
        far: 134,
        mirrored: false,
      },
      {
        picture: PICTURES.tracks,
        x: 128,
        near: 151,
        far: 122,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.spruce, x: 118, y: 106, mirrored: false },
      { picture: PICTURES.spruce, x: 312, y: 107, mirrored: false },
      { picture: PICTURES.snag, x: 256, y: 109, mirrored: false },
      { picture: PICTURES.ribs, x: 158, y: 109, mirrored: false },
      { picture: PICTURES.bones, x: 222, y: 112, mirrored: false },
      { picture: PICTURES.boulder, x: 52, y: 117, mirrored: false },
      { picture: PICTURES.skull, x: 306, y: 119, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 56, y: 66 }, right: { x: 256, y: 62 } },
  },
  /** The boulder in the middle behind the clearing, the dead tree and the skull on the left. */
  packGround2: {
    kind: "packGround",
    strips: [{ picture: PICTURES.wall, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.troddenSmall,
        x: 92,
        near: 122,
        far: 112,
        mirrored: true,
      },
      {
        picture: PICTURES.troddenBroad,
        x: 200,
        near: 146,
        far: 120,
        mirrored: true,
      },
      {
        picture: PICTURES.tracksAcross,
        x: 96,
        near: 151,
        far: 135,
        mirrored: false,
      },
      {
        picture: PICTURES.tracks,
        x: 262,
        near: 151,
        far: 116,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.spruce, x: 86, y: 106, mirrored: false },
      { picture: PICTURES.spruce, x: 278, y: 107, mirrored: false },
      { picture: PICTURES.spruce, x: 312, y: 110, mirrored: false },
      { picture: PICTURES.boulder, x: 206, y: 112, mirrored: false },
      { picture: PICTURES.bones, x: 110, y: 112, mirrored: false },
      { picture: PICTURES.snag, x: 28, y: 117, mirrored: false },
      { picture: PICTURES.skull, x: 72, y: 119, mirrored: false },
      { picture: PICTURES.ribs, x: 296, y: 120, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 28, y: 52 }, right: { x: 210, y: 64 } },
  },
  /** The boulder on the right, the ribs in front of spruces on the left and the skull in the middle. */
  packGround3: {
    kind: "packGround",
    strips: [{ picture: PICTURES.wall, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.troddenSmall,
        x: 74,
        near: 114,
        far: 105,
        mirrored: false,
      },
      {
        picture: PICTURES.troddenBroad,
        x: 158,
        near: 145,
        far: 119,
        mirrored: false,
      },
      { picture: PICTURES.tracks, x: 196, near: 151, far: 121, mirrored: true },
      { picture: PICTURES.tracks, x: 64, near: 151, far: 124, mirrored: false },
    ],
    things: [
      { picture: PICTURES.spruce, x: 62, y: 106, mirrored: false },
      { picture: PICTURES.snag, x: 118, y: 108, mirrored: false },
      { picture: PICTURES.skull, x: 152, y: 111, mirrored: false },
      { picture: PICTURES.bones, x: 216, y: 112, mirrored: false },
      { picture: PICTURES.spruce, x: 28, y: 112, mirrored: false },
      { picture: PICTURES.boulder, x: 288, y: 113, mirrored: false },
      { picture: PICTURES.ribs, x: 52, y: 120, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 118, y: 60 }, right: { x: 290, y: 64 } },
  },
  /** The trail: paw tracks run side by side out of the ring of spruces and across the clearing, past the dead tree and gnawed bones. */
  packGround4: {
    kind: "packGround",
    strips: [{ picture: PICTURES.wall, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.troddenSmall,
        x: 168,
        near: 112,
        far: 100,
        mirrored: false,
      },
      {
        picture: PICTURES.tracks,
        x: 150,
        near: 151,
        far: 104,
        mirrored: false,
      },
      { picture: PICTURES.tracks, x: 196, near: 151, far: 104, mirrored: true },
      {
        picture: PICTURES.tracksAcross,
        x: 84,
        near: 148,
        far: 130,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.spruce, x: 96, y: 102, mirrored: false },
      { picture: PICTURES.spruce, x: 222, y: 101, mirrored: false },
      { picture: PICTURES.snag, x: 82, y: 108, mirrored: false },
      { picture: PICTURES.spruce, x: 62, y: 108, mirrored: false },
      { picture: PICTURES.bones, x: 120, y: 111, mirrored: false },
      { picture: PICTURES.spruce, x: 250, y: 106, mirrored: false },
      { picture: PICTURES.boulder, x: 292, y: 112, mirrored: false },
      { picture: PICTURES.spruce, x: 28, y: 115, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 82, y: 50 }, right: { x: 296, y: 64 } },
  },
  /** The trail farther on: paw tracks cross the clearing from the spruces on the left to what the pack has eaten, which lies under two dead trees on the right. */
  packGround5: {
    kind: "packGround",
    strips: [{ picture: PICTURES.wall, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.troddenSmall,
        x: 240,
        near: 121,
        far: 110,
        mirrored: false,
      },
      {
        picture: PICTURES.tracksAcross,
        x: 226,
        near: 137,
        far: 122,
        mirrored: false,
      },
      {
        picture: PICTURES.tracksAcross,
        x: 108,
        near: 150,
        far: 134,
        mirrored: false,
      },
      { picture: PICTURES.tracks, x: 92, near: 134, far: 104, mirrored: false },
    ],
    things: [
      { picture: PICTURES.spruce, x: 134, y: 101, mirrored: false },
      { picture: PICTURES.spruce, x: 60, y: 103, mirrored: false },
      { picture: PICTURES.spruce, x: 92, y: 105, mirrored: false },
      { picture: PICTURES.snag, x: 236, y: 107, mirrored: false },
      { picture: PICTURES.spruce, x: 38, y: 109, mirrored: false },
      { picture: PICTURES.bones, x: 176, y: 111, mirrored: false },
      { picture: PICTURES.ribs, x: 224, y: 112, mirrored: false },
      { picture: PICTURES.snag, x: 270, y: 113, mirrored: false },
      { picture: PICTURES.skull, x: 306, y: 118, mirrored: false },
      { picture: PICTURES.spruce, x: 30, y: 118, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 38, y: 70 }, right: { x: 270, y: 50 } },
  },
  /** The drive: paw tracks run in from both sides and meet on snow trodden bare, the boulder stands on the left behind the clearing and the two dead trees at the edges. */
  packGround6: {
    kind: "packGround",
    strips: [{ picture: PICTURES.wall, x: 168, y: 80, mirrored: false }],
    marks: [
      {
        picture: PICTURES.troddenSmall,
        x: 214,
        near: 113,
        far: 104,
        mirrored: true,
      },
      {
        picture: PICTURES.troddenBroad,
        x: 172,
        near: 142,
        far: 117,
        mirrored: false,
      },
      {
        picture: PICTURES.tracksAcross,
        x: 86,
        near: 146,
        far: 130,
        mirrored: false,
      },
      {
        picture: PICTURES.tracksAcross,
        x: 250,
        near: 151,
        far: 136,
        mirrored: false,
      },
      { picture: PICTURES.tracks, x: 236, near: 136, far: 108, mirrored: true },
    ],
    things: [
      { picture: PICTURES.spruce, x: 146, y: 102, mirrored: false },
      { picture: PICTURES.spruce, x: 276, y: 104, mirrored: false },
      { picture: PICTURES.spruce, x: 60, y: 106, mirrored: false },
      { picture: PICTURES.skull, x: 196, y: 110, mirrored: false },
      { picture: PICTURES.boulder, x: 104, y: 111, mirrored: false },
      { picture: PICTURES.bones, x: 238, y: 112, mirrored: false },
      { picture: PICTURES.snag, x: 304, y: 113, mirrored: false },
      { picture: PICTURES.snag, x: 28, y: 116, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 104, y: 64 }, right: { x: 304, y: 50 } },
  },
} as const satisfies Record<string, SceneLayout>;
