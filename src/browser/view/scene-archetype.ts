/**
 * Where the figure of an archetype met at a discovery stands in the scene, and how it leaves (D-316,
 * D-322, D-541): beside the place where the scene draws the mage, which its memory keeps as the start
 * of a walk held at the stop, or else the place it stands at. The figures are told apart by the columns
 * the mage's figure takes (`SCENE_FIGHT.mageFigure`), which the figure of every archetype lies within,
 * and they stand the creature's gap apart. Pure; nothing runs when the module is imported.
 */
import { SCENE, SCENE_FIGHT } from "../sim/data/scene.js";
import { creaturePlace } from "./scene-picture.js";
import type { SceneDrawing } from "./scene-picture.js";
import type { ScenePlacedSprite } from "./scene-sprite.js";

type Side = "right" | "left";

/** The mage as the scene's memory shows it: its place, and where a walk to it started. */
type MageStands = { x: number; from: number | null };

/**
 * The met figure standing: its standing sheet placed, the way it faces, its sheets facing right, and
 * the way the mage turns to it, or null where a creature holds the mage's attention.
 */
export type MetFigure = {
  key: string;
  idle: ScenePlacedSprite;
  faces: Side;
  mageFaces: Side | null;
};

/** The met figure running off: its run sheet where it starts, and how far it runs. */
export type MetFigureOut = {
  sprite: ScenePlacedSprite;
  faces: "right";
  run: number;
};

/**
 * The left edge of the met figure's frame beside the mage's frame at `mageX` on the side given, and
 * whether the figure lies inside the scene there. The frames are of one width; a figure on the right
 * faces left and one on the left faces right, as the mage faces the other way.
 */
function beside(
  side: Side,
  mageX: number,
  width: number,
  sceneWidth: number,
): { x: number; fits: boolean } {
  const { mageFigure, gap } = SCENE_FIGHT;
  const mirroredLeft = width - 1 - mageFigure.right;
  const mirroredRight = width - 1 - mageFigure.left;
  if (side === "right") {
    const x = mageX + mageFigure.right + 1 + gap - mirroredLeft;
    return { x, fits: x + mirroredRight < sceneWidth };
  }
  const x = mageX + mirroredLeft - gap - mageFigure.right - 1;
  return { x, fits: x + mageFigure.left >= 0 };
}

/**
 * The left edge of the met figure's frame where a creature attacks in the same minute: on the mage's
 * other side, or, where the figure does not fit there, behind the creature, the creature's gap from
 * its frame.
 */
function withCreature(
  drawing: SceneDrawing,
  mageX: number,
  creatureWidth: number,
): { x: number; side: Side } {
  const { width } = drawing.mage.idle;
  const sceneWidth = drawing.background.width;
  const creature = creaturePlace(mageX, width, creatureWidth, sceneWidth);
  const other = creature.side === "right" ? "left" : "right";
  const across = beside(other, mageX, width, sceneWidth);
  if (across.fits) return { x: across.x, side: other };
  const { mageFigure, gap } = SCENE_FIGHT;
  const x =
    creature.side === "right"
      ? creature.x + creatureWidth + gap - (width - 1 - mageFigure.right)
      : creature.x - gap - mageFigure.right - 1;
  return { x, side: creature.side };
}

/** The met figure at the stop of its meeting; null where the drawing meets no archetype. */
export function metFigure(
  drawing: SceneDrawing,
  mage: MageStands,
): MetFigure | null {
  const { met, creature } = drawing;
  if (met === null) return null;
  const mageX = mage.from ?? mage.x;
  const { width } = drawing.mage.idle;
  const sceneWidth = drawing.background.width;
  const right = beside("right", mageX, width, sceneWidth);
  const { x, side } =
    creature !== null
      ? withCreature(drawing, mageX, creature.bite.width)
      : right.fits
        ? { x: right.x, side: "right" as const }
        : {
            x: beside("left", mageX, width, sceneWidth).x,
            side: "left" as const,
          };
  return {
    key: met.key,
    idle: { ...met.idle, x, y: SCENE.groundLine },
    faces: side === "right" ? "left" : "right",
    mageFaces: creature === null ? side : null,
  };
}

/**
 * How the met figure of `drawing`, the drawing of the stop, leaves where the scene goes on: from its
 * place to the right edge of the frame, as a creature that departs does; null where it met none.
 */
export function metFigureLeaves(
  drawing: SceneDrawing,
  mage: MageStands,
): MetFigureOut | null {
  const figure = metFigure(drawing, mage);
  if (figure === null || drawing.met === null) return null;
  const { x, y } = figure.idle;
  return {
    sprite: { ...drawing.met.run, x, y },
    faces: "right",
    run: drawing.background.width - x,
  };
}
