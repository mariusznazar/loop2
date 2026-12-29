/**
 * Where the figure of an archetype met at a discovery stands in the scene, and how it leaves (D-316,
 * D-322, D-541): beside the place where the scene draws the mage, which its memory keeps as the start
 * of a walk held at the stop, or else the place it stands at. The figures are told apart by the envelope
 * of columns `SCENE_FIGHT.mageFigure`, which the mage and the craftsman stand within and the cook reaches
 * past, and they stand `SCENE_FIGHT.metGap` apart, closer than a creature does. Pure; nothing runs when
 * the module is imported.
 */
import type { CreatureId } from "../sim/data/creatures.js";
import { SCENE, SCENE_CREATURES, SCENE_FIGHT } from "../sim/data/scene.js";
import { creaturePlace } from "./scene-fight.js";
import type { SceneDrawing, SceneMet } from "./scene-picture.js";

type Side = "right" | "left";

/** The mage as the scene's memory shows it: its place, and where a walk to it started. */
type MageStands = { x: number; from: number | null };

/**
 * The met figure standing: whom it is, the left edge of its frame and the line it stands on, the way it
 * faces, its frames facing right, and the way the mage turns to it, or null where a creature holds the
 * mage's attention.
 */
export type MetFigure = {
  met: SceneMet;
  x: number;
  y: number;
  faces: Side;
  mageFaces: Side | null;
};

/** The met figure running off: whom it is, where it starts, and how far it runs. */
export type MetFigureOut = Pick<MetFigure, "met" | "x" | "y"> & {
  faces: "right";
  run: number;
};

/**
 * The left edge of the met figure's frame beside the mage's frame at `mageX` on the side given, and
 * whether the figure lies inside the scene there. The frames are of one width; a figure on the right
 * faces left and one on the left faces right, as the mage faces the other way. Inside is judged by the
 * envelope, so the cook, who reaches past it, may be cut by up to 4 columns at the frame's edge.
 */
function beside(
  side: Side,
  mageX: number,
  width: number,
): { x: number; fits: boolean } {
  const { mageFigure, metGap } = SCENE_FIGHT;
  const mirroredLeft = width - 1 - mageFigure.right;
  const mirroredRight = width - 1 - mageFigure.left;
  if (side === "right") {
    const x = mageX + mageFigure.right + 1 + metGap - mirroredLeft;
    return { x, fits: x + mirroredRight < SCENE.width };
  }
  const x = mageX + mirroredLeft - metGap - mageFigure.right - 1;
  return { x, fits: x + mageFigure.left >= 0 };
}

/**
 * The left edge of the met figure's frame where a creature attacks in the same minute: on the mage's
 * other side, or, where the figure does not fit there, behind the creature, `SCENE_FIGHT.metGap` from
 * its frame.
 */
function withCreature(
  drawing: SceneDrawing,
  mageX: number,
  creatureWidth: number,
): { x: number; side: Side } {
  const { width } = drawing.mage.figure.frame;
  const creature = creaturePlace(mageX, width, creatureWidth, SCENE.width);
  const other = creature.side === "right" ? "left" : "right";
  const across = beside(other, mageX, width);
  if (across.fits) return { x: across.x, side: other };
  const { mageFigure, metGap } = SCENE_FIGHT;
  const x =
    creature.side === "right"
      ? creature.x + creatureWidth + metGap - (width - 1 - mageFigure.right)
      : creature.x - metGap - mageFigure.right - 1;
  return { x, side: creature.side };
}

/**
 * The met figure at the stop of its meeting; null where the drawing meets no archetype. A creature that
 * lies beaten there, `lying`, takes its side as a creature that attacks does (D-316).
 */
export function metFigure(
  drawing: SceneDrawing,
  mage: MageStands,
  lying: CreatureId | null = null,
): MetFigure | null {
  const { met } = drawing;
  const creatureWidth =
    drawing.creature?.bite.width ??
    (lying === null ? null : SCENE_CREATURES[lying].bite.width);
  if (met === null) return null;
  const mageX = mage.from ?? mage.x;
  const { width } = drawing.mage.figure.frame;
  const right = beside("right", mageX, width);
  const { x, side } =
    creatureWidth !== null
      ? withCreature(drawing, mageX, creatureWidth)
      : right.fits
        ? { x: right.x, side: "right" as const }
        : {
            x: beside("left", mageX, width).x,
            side: "left" as const,
          };
  return {
    met,
    x,
    y: SCENE.groundLine,
    faces: side === "right" ? "left" : "right",
    mageFaces: creatureWidth === null ? side : null,
  };
}

/**
 * How the met figure of `drawing`, the drawing of the stop, leaves where the scene goes on: from its
 * place to the right edge of the frame; null where it met none. `lying` is as `metFigure` takes it.
 */
export function metFigureLeaves(
  drawing: SceneDrawing,
  mage: MageStands,
  lying: CreatureId | null = null,
): MetFigureOut | null {
  const figure = metFigure(drawing, mage, lying);
  if (figure === null) return null;
  const { met, x, y } = figure;
  return { met, x, y, faces: "right", run: SCENE.width - x };
}
