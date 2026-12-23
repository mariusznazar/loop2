/**
 * How each character and animal draws the common parts of `figure-parts.ts` (D-711), and the things
 * a hand can hold. A figure made of finished frames is the same form with fewer parts: a cell with
 * the body whole stands in the place of the torso, and the parts painted into it are null.
 */
import type { ArchetypeId } from "./archetypes.js";
import type { CreatureId } from "./creatures.js";
import type {
  FIGURE_PARTS,
  FigurePart,
  PART_KINDS,
  PartDrawing,
  PartKind,
} from "./figure-parts.js";
import type { PartPose, ThingId } from "./movements.js";
import { SCENE_CREATURES, SCENE_FIGHT, type ScenePicture } from "./scene.js";

/** A pixel of a cell, from its left and top edges. */
export type CellPixel = { x: number; y: number };

/** The columns and rows the filled pixels of a cell reach, the last ones included. */
export type FilledBox = {
  left: number;
  top: number;
  right: number;
  bottom: number;
};

/** One frame of a picture, counted from 0 at its left edge. */
export type PictureCell = { picture: ScenePicture; cell: number };

type PointsOf<Kind extends PartKind> = Readonly<
  Record<
    | (typeof PART_KINDS)[Kind]["placedBy"]
    | (typeof PART_KINDS)[Kind]["carries"][number],
    CellPixel
  >
>;

/** The drawing of a part of a figure; only the torso and the legs say how low they reach. */
export type PartCell<Kind extends PartKind> = PictureCell & {
  points: PointsOf<Kind>;
} & (Kind extends "torso" | "leg" ? { box: FilledBox } : unknown);

/** A posture of the legs, their quarter turns counted from the torso's own turn. */
export type LegsPosture = {
  near: PartPose<"nearLeg">;
  far: PartPose<"farLeg">;
};

/** A cell with `legs` shows for that posture of the legs alone, one without them for any other. */
export type TorsoCell = PartCell<"torso"> & { legs?: LegsPosture };

type DrawingsOf<Kind extends PartKind> = Readonly<
  Partial<Record<PartDrawing<Kind>, PartCell<Kind>>>
>;

export type Figure = {
  /** The way all its cells are drawn facing; points and boxes are pixels of the cell as drawn. */
  drawnFacing: "right" | "left";
  /** The figure's frame, whose middle it is mirrored about. */
  frame: { width: number; height: number };
  /** The column of the frame the base of the torso stands over when the figure faces right. */
  baseColumn: number;
  /** How many rows of the frame lie below the line the figure stands on. */
  sink: number;
  torso: Readonly<
    Partial<Record<PartDrawing<"torso">, readonly [TorsoCell, ...TorsoCell[]]>>
  >;
  /** The drawings of the other parts; null for a part the figure does not draw apart. */
  parts: {
    readonly [Part in Exclude<FigurePart, "torso">]: DrawingsOf<
      (typeof FIGURE_PARTS)[Part]["kind"]
    > | null;
  };
};

/** One drawing of a held thing: its cell and its grip, the pixel it is held by. */
export type ThingCell = { cell: number; grip: CellPixel };

/**
 * A thing a hand can hold, drawn as a figure facing right holds it. A thing that looks the same both
 * ways names one cell twice.
 */
export type HeldThing = {
  picture: ScenePicture;
  /** Hangs straight down from the grip. */
  straight: ThingCell;
  /** Points half way between down and forward. */
  slanted: ThingCell;
};

export type Things = Readonly<Partial<Record<ThingId, HeldThing>>>;

export const THINGS: Things = {};

export const ARCHETYPE_FIGURES: Readonly<Partial<Record<ArchetypeId, Figure>>> =
  {};

const WOLF = SCENE_CREATURES.wolf;

/** The animals that take from a description what their own frames allow. */
export const CREATURE_FIGURES = {
  // Its hips stand over one column in both cells, so that facing left it is drawn as its sheets are.
  wolf: {
    drawnFacing: "left",
    frame: { width: WOLF.idle.width, height: WOLF.idle.height },
    baseColumn: 19,
    sink: SCENE_FIGHT.sink.wolf,
    torso: {
      upright: [
        {
          picture: WOLF.idle,
          cell: 0,
          points: {
            base: { x: 44, y: 15 },
            neck: { x: 16, y: 12 },
            nearShoulder: { x: 22, y: 14 },
            farShoulder: { x: 20, y: 14 },
            nearHip: { x: 45, y: 15 },
            farHip: { x: 43, y: 15 },
          },
          box: { left: 0, top: 1, right: 62, bottom: 31 },
        },
      ],
      // The lunge of the bite, the head low and the rump high.
      leaning: [
        {
          picture: WOLF.bite,
          cell: 2,
          points: {
            base: { x: 44, y: 12 },
            neck: { x: 16, y: 10 },
            nearShoulder: { x: 25, y: 14 },
            farShoulder: { x: 22, y: 14 },
            nearHip: { x: 45, y: 12 },
            farHip: { x: 43, y: 12 },
          },
          box: { left: 0, top: 0, right: 63, bottom: 31 },
        },
      ],
    },
    parts: {
      farArm: null,
      farLeg: null,
      nearLeg: null,
      head: null,
      nearArm: null,
    },
  },
} as const satisfies Partial<Record<CreatureId, Figure>>;
