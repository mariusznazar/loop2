/**
 * A thing the scene of a map run shows, of one picture or a figure of layers, and the frame of a sheet it
 * shows at an instant: what the files of the timeline that put things into the scene share.
 * Pure: no page, no clock and no random number; nothing runs when the module is imported.
 */
import type { Figure, Things } from "../sim/data/figures.js";
import type { SceneLayerColumns } from "../sim/data/scene.js";
import type { MovementImage } from "../sim/data/movements.js";
import { figureLayers } from "./scene-figure.js";
import type { FigureLayer } from "./scene-figure.js";
import type { Facing, SceneTimes } from "./scene-memory.js";
import type { HeldThings } from "./scene-movement.js";
import type { ScenePlacedSprite, SceneSprite } from "./scene-sprite.js";
import { readyFrame, type Dress } from "./worn-layers.js";

/** How long a frame of a sheet shows, in milliseconds, at every pace (D-319). */
export const FRAME_MS = 160;

/** How long a short effect of an ordinary event lasts, in milliseconds, at every pace (D-317). */
export const EFFECT_MS = 300;

/** The instant asked for: its two times and whether the system's setting asks for less motion. */
export type SceneInstant = SceneTimes & { reducedMotion: boolean };

/**
 * What a thing is for the light and the shadows of the stage: a full flame or a small one, which light
 * the ground and have embers; dust, which throws no shadow; the picture of a spell or the sign of a lasting
 * effect, which throw none either and stand in the air in the plane of the characters. Only the timeline
 * sets it, from the data.
 */
export type SceneMark =
  "full-flame" | "small-flame" | "dust" | "spell" | "sign";

/**
 * A thing the scene shows. `x` is the left edge of its frame and `y` the line it stands on, in the
 * scene's pixels, exact and not rounded. `faces` is the way it faces in the scene and `mirrored`
 * whether its picture has to be turned over for that. `mark` is set on a flame, dust, a spell and a sign
 * only.
 */
export type SceneThing = {
  picture: SceneSprite;
  /** The frame of the picture that shows, counted from 0. */
  frame: number;
  x: number;
  y: number;
  faces: Facing;
  mirrored: boolean;
  grey: boolean;
  mark?: SceneMark;
};

/**
 * A layer of a figure. With `part`, counted in the cell as drawn, only those pixels of the cell show, at
 * the place where they stand in the whole layer: a half of a weapon that broke, or all
 * of one that flies.
 */
export type SceneLayer = FigureLayer & {
  part?: { left: number; top: number; width: number; height: number };
};

/**
 * A thing drawn as layers of pictures, the figure of a described movement or a ready figure, which
 * the scene treats as one (D-711). `x` is the left edge of the figure's frame and `y` the line it
 * stands on, as of a thing of one picture; `sink` rows of the frame lie below that line. Its layers,
 * from the back to the front, are placed in the frame and turned and mirrored as they show. With
 * `grey` every one of them is drawn grey.
 */
export type SceneFigure = Pick<SceneThing, "x" | "y" | "faces"> & {
  grey: boolean;
  width: number;
  height: number;
  sink: number;
  layers: readonly SceneLayer[];
};

/** The picture alone of what is drawn with it. */
export function pictureOf({
  href,
  width,
  height,
  frames,
}: SceneSprite): SceneSprite {
  return { href, width, height, frames };
}

/** The scene time passed since `start`; a frame of the page can carry a time a little before it. */
export function sinceStart(start: number, instant: SceneInstant): number {
  return Math.max(0, instant.scene - start);
}

/** The frame a sheet that runs over and over shows, its first one at `start`. */
export function loopFrame(
  sheet: Pick<SceneSprite, "frames">,
  start: number,
  instant: SceneInstant,
): number {
  return instant.reducedMotion
    ? 0
    : Math.floor(sinceStart(start, instant) / FRAME_MS) % sheet.frames;
}

/**
 * A thing on a sheet that runs over and over, its first frame at `start`, standing where `place` says;
 * the sheets of a character face right.
 */
export function sheetThing(
  picture: SceneSprite,
  start: number,
  instant: SceneInstant,
  place: Pick<SceneThing, "x" | "y" | "faces">,
): SceneThing {
  return {
    picture,
    frame: loopFrame(picture, start, instant),
    ...place,
    mirrored: place.faces === "left",
    grey: false,
  };
}

/** The bend sheet of a character, the layers that dress its ready frames and their columns. */
export type SheetWearer = {
  bend: SceneSprite;
  figure: Pick<Figure, "frame" | "sink">;
  dress: Dress;
  columns: Record<"idle" | "run", SceneLayerColumns>;
};

/**
 * The character on one of its sheets, its frames counted from `start`: a figure of its dress, save on
 * the bend sheet, which stays one finished picture (D-710).
 */
export function onSheet(
  { figure, dress, columns, bend }: SheetWearer,
  sheet: "idle" | "run" | "bend",
  start: number,
  instant: SceneInstant,
  place: Pick<SceneThing, "x" | "y" | "faces">,
): SceneThing | SceneFigure {
  if (sheet === "bend") return sheetThing(bend, start, instant, place);
  const column =
    columns[sheet].first + loopFrame(columns[sheet], start, instant);
  return readyFigure(figure, dress, column, place);
}

/** A thing drawn where its placed sprite stands: its first frame, facing right and in colour. */
export function thingOf(
  sprite: ScenePlacedSprite,
  look: Partial<Omit<SceneThing, "picture">> = {},
): SceneThing {
  return {
    picture: pictureOf(sprite),
    frame: 0,
    x: sprite.x,
    y: sprite.y,
    faces: "right",
    mirrored: false,
    grey: false,
    ...look,
  };
}

/**
 * The share, from 0, of its time that a short effect started at `start` has run; null where its time is
 * over, also where no frame was drawn while it ran.
 */
export function effectShare(
  start: number,
  instant: SceneInstant,
): number | null {
  const passed = sinceStart(start, instant);
  return passed < EFFECT_MS ? passed / EFFECT_MS : null;
}

/** The frame of a sheet played once through the time of an effect; under reduced motion `still`. */
export function onceFrame(
  sheet: Pick<SceneSprite, "frames">,
  share: number,
  instant: SceneInstant,
  still = 0,
): number {
  return instant.reducedMotion
    ? still
    : Math.min(Math.floor(share * sheet.frames), sheet.frames - 1);
}

/** How far a thing that runs `distance` in the time of an effect has come; nowhere under reduced motion. */
export function ran(
  distance: number,
  share: number,
  instant: SceneInstant,
): number {
  return instant.reducedMotion ? 0 : distance * share;
}

/**
 * A figure in one image of a described movement, standing where `place` says, its `y` the line it
 * stands on, in its own cells or in a `dress`. Throws where the figure lacks a drawing of the image,
 * which the caller has ruled out.
 */
export function sceneFigure(
  figure: Figure,
  image: MovementImage,
  held: HeldThings,
  things: Things,
  place: Pick<SceneFigure, "x" | "y" | "faces">,
  dress?: Dress,
): SceneFigure {
  const layers = figureLayers(figure, image, held, things, place.faces, dress);
  if (layers === null) throw new Error("the figure cannot draw the movement");
  const { frame, sink } = figure;
  return { ...place, ...frame, sink, grey: false, layers };
}

/**
 * A figure in one frame of the ready sheets, by its column in the layers' frames pictures, in every
 * layer of its dress, standing where `place` says and mirrored whole when it faces left.
 */
export function readyFigure(
  { frame, sink }: Pick<Figure, "frame" | "sink">,
  dress: Dress,
  column: number,
  place: Pick<SceneFigure, "x" | "y" | "faces">,
): SceneFigure {
  const layers = readyFrame(dress, column, place.faces === "left");
  return { ...place, ...frame, sink, grey: false, layers };
}
