/**
 * What the camp picture of Siedziba holds at a moment (D-1690, D-1691), as a list in the order of
 * painting, in the pixels of the picture's drawing, and the next moment at which it changes. The
 * numbers stand in the game's data and the characters come from `camp-figures.ts`. Pure; nothing
 * runs when the module is imported.
 */
import { CAMP_PICTURE, CAMP_SITTING } from "../sim/data/camp-scene.js";
import type { CampOval } from "../sim/data/camp-scene.js";
import { ARCHETYPE_FIGURES } from "../sim/data/figures.js";
import type { DescribedMovement } from "../sim/data/movements.js";
import { SCENE_MAGES, type ScenePicture } from "../sim/data/scene.js";
import type { CharacterId, GameState } from "../sim/types.js";
import type { CampFigure } from "./camp-figures.js";
import type { FigureLayer } from "./scene-figure.js";
import {
  GAME_MOVEMENTS,
  movementImage,
  movementLength,
} from "./scene-movement.js";
import { FRAME_MS, readyFigure, sceneFigure } from "./scene-thing.js";
import { dressOf } from "./worn-layers.js";

/** A part of a picture and where its top left corner lies. */
type Cut = {
  picture: ScenePicture;
  sx: number;
  sy: number;
  width: number;
  height: number;
  x: number;
  y: number;
};

/**
 * One thing to paint. An oval is laid about its middle `x`, `y`. A figure is the layers of its frame,
 * whose top left corner is at `x`, `y`. The arrow stands on the whole picture alone.
 */
export type CampItem =
  | (Cut & {
      kind: "sprite" | "arrow";
      grey?: true;
      /** The character whose exclamation mark this is. */
      over?: CharacterId;
    })
  | { kind: "figure"; layers: readonly FigureLayer[]; x: number; y: number }
  | {
      kind: "shadow" | "light";
      x: number;
      y: number;
      rx: number;
      ry: number;
    };

export type CampMoment = {
  camp: Pick<GameState["camp"], "campfireMinutes">;
  figures: readonly CampFigure[];
  /** The character the arrow stands over, or null. */
  chosen: CharacterId | null;
  nowMs: number;
  reducedMotion: boolean;
};

const { width: WIDTH, height: HEIGHT, fire, signs } = CAMP_PICTURE;

const headOf = ({ movement }: CampFigure) =>
  movement === CAMP_SITTING
    ? CAMP_PICTURE.figure.sitting
    : CAMP_PICTURE.figure.standing;

/** The box of a figure on the picture, by which a press is measured. */
export function campFigureBox(figure: CampFigure) {
  const { width } = CAMP_PICTURE.figure;
  const height = headOf(figure);
  return { x: figure.x - width / 2, y: figure.y - height, width, height };
}

const within = (value: number, most: number) =>
  Math.min(most, Math.max(0, value));

/**
 * The top left corner of the part of the picture the close-up of a figure shows: about the middle of
 * the figure, and higher by what the mark over a stopped one needs to show whole.
 */
export function campCloseUp(figure: CampFigure): { x: number; y: number } {
  const { width, height } = CAMP_PICTURE.closeUp;
  const box = campFigureBox(figure);
  const { above, blank } = signs.stopped;
  const middle = Math.round(box.y + box.height / 2 - height / 2);
  const top = figure.stopped ? Math.min(middle, box.y - above - blank) : middle;
  return {
    x: within(Math.round(figure.x - width / 2), WIDTH - width),
    y: within(top, HEIGHT - height),
  };
}

/** A whole frame of a picture that stands by the middle of its width and its bottom edge. */
function standing(
  picture: ScenePicture,
  { x, y }: { x: number; y: number },
  frame = 0,
): Cut {
  const { width, height } = picture;
  return {
    picture,
    sx: frame * width,
    sy: 0,
    width,
    height,
    x: Math.round(x - width / 2),
    y: y - height,
  };
}

/** The forest, with its bottom rows drawn once more right under it. */
function ground(): CampItem[] {
  const { picture, up, repeatedRows } = CAMP_PICTURE.ground;
  const { width, height } = picture;
  const whole = { kind: "sprite", picture, sx: 0, width, x: 0 } as const;
  return [
    { ...whole, sy: 0, height, y: -up },
    {
      ...whole,
      sy: height - repeatedRows,
      height: repeatedRows,
      y: height - up,
    },
  ];
}

/** How the campfire of the picture burns with so many minutes of burning left (D-1690). */
export function campfireBurning(minutes: number): "out" | "low" | "full" {
  if (minutes === 0) return "out";
  return minutes <= fire.lowMinutes ? "low" : "full";
}

function campfire(
  minutes: number,
  nowMs: number,
  reducedMotion: boolean,
): CampItem {
  const burning = campfireBurning(minutes);
  const picture = burning === "low" ? fire.low : fire.full;
  const moves = burning !== "out" && !reducedMotion;
  const frame = moves ? Math.floor(nowMs / FRAME_MS) % picture.frames : 0;
  return {
    kind: "sprite",
    ...standing(picture, fire, frame),
    ...(burning === "out" && { grey: true }),
  };
}

function figureItem(figure: CampFigure, reducedMotion: boolean): CampItem {
  const { archetypeId, gear, movement, held, ms, x, y, faces } = figure;
  const drawn = ARCHETYPE_FIGURES[archetypeId];
  const dress = dressOf(archetypeId, gear);
  const left = x - drawn.frame.width / 2;
  const place = { x: left, y, faces };
  let layers: readonly FigureLayer[];
  if (movement.kind === "sheet") {
    const { first, frames } = SCENE_MAGES[archetypeId][movement.sheet];
    const frame = reducedMotion ? 0 : Math.floor(ms / FRAME_MS) % frames;
    ({ layers } = readyFigure(drawn, dress, first + frame, place));
  } else {
    const image = movementImage(movement, reducedMotion ? null : ms);
    const { things } = GAME_MOVEMENTS;
    ({ layers } = sceneFigure(drawn, image, held, things, place, dress));
  }
  return {
    kind: "figure",
    layers,
    x: left,
    y: y - drawn.frame.height + drawn.sink,
  };
}

const shadow = (at: { x: number; y: number }, oval: CampOval): CampItem => ({
  kind: "shadow",
  x: at.x,
  y: at.y - oval.up,
  rx: oval.rx,
  ry: oval.ry,
});

/** A sign over the head of a figure, `above` pixels over it. */
function sign(
  figure: CampFigure,
  { cell, blank }: { cell: number; blank: number },
  above: number,
): Cut {
  const { picture } = signs;
  const { width, height } = picture;
  return {
    picture,
    sx: cell * width,
    sy: 0,
    width,
    height,
    x: Math.round(figure.x - width / 2),
    y: campFigureBox(figure).y - above - blank,
  };
}

function signItems(
  figures: readonly CampFigure[],
  chosen: CharacterId | null,
): CampItem[] {
  const marks = figures
    .filter(({ stopped }) => stopped)
    .map((figure): CampItem => ({
      kind: "sprite",
      over: figure.id,
      ...sign(figure, signs.stopped, signs.stopped.above),
    }));
  const arrows = figures
    .filter(({ id }) => id === chosen)
    .map((figure): CampItem => {
      const { above, overMark } = signs.chosen;
      const raised = figure.stopped ? above + overMark : above;
      return { kind: "arrow", ...sign(figure, signs.chosen, raised) };
    });
  return [...marks, ...arrows];
}

/** The milliseconds until a described movement shows its next image; null for a still one. */
function untilNextImage(
  movement: DescribedMovement,
  ms: number,
): number | null {
  const { images, beatMs, repeats } = movement;
  if (images.length === 1) return null;
  const length = movementLength(movement);
  const passed = repeats ? ms % length : ms;
  let end = 0;
  for (const { beats = 1 } of images) {
    end += beats * beatMs;
    if (passed < end) return end - passed;
  }
  return null;
}

/** The next moment at which the picture changes by itself, or null where nothing moves. */
function nextChange({
  camp,
  figures,
  nowMs,
  reducedMotion,
}: CampMoment): number | null {
  if (reducedMotion) return null;
  const moments = figures.flatMap(({ movement, ms }) => {
    // A character on a sheet walks, so its place may change at any moment.
    if (movement.kind === "sheet") return [nowMs];
    const wait = untilNextImage(movement, ms);
    return wait === null ? [] : [nowMs + wait];
  });
  if (camp.campfireMinutes > 0)
    moments.push((Math.floor(nowMs / FRAME_MS) + 1) * FRAME_MS);
  return moments.length === 0 ? null : Math.min(...moments);
}

/**
 * The picture at a moment: the ground, the light of a burning fire, a contact shadow under each thing
 * and figure, then the things and the figures by their bottom line, the lower one in front, then the
 * exclamation marks and the arrow over the chosen character.
 */
export function campPicture(moment: CampMoment): {
  items: CampItem[];
  nextMs: number | null;
} {
  const { camp, figures, chosen, nowMs, reducedMotion } = moment;
  const { chest, log, shadows } = CAMP_PICTURE;
  const minutes = camp.campfireMinutes;
  const { rx, ry } = CAMP_PICTURE.light;
  const light: CampItem[] =
    minutes > 0 ? [{ kind: "light", x: fire.x, y: fire.y, rx, ry }] : [];
  const things = [
    {
      line: chest.y,
      under: shadow(chest, shadows.chest),
      item: {
        kind: "sprite",
        ...standing(chest.picture, chest),
      } as CampItem,
    },
    {
      line: log.y,
      under: shadow(log, shadows.log),
      item: { kind: "sprite", ...standing(log.picture, log) } as CampItem,
    },
    {
      line: fire.y,
      under: shadow(fire, shadows.fire),
      item: campfire(minutes, nowMs, reducedMotion),
    },
    ...figures.map((figure) => ({
      line: figure.y,
      under: shadow(figure, shadows.figure),
      item: figureItem(figure, reducedMotion),
    })),
  ].sort((one, other) => one.line - other.line);
  return {
    items: [
      ...ground(),
      ...light,
      ...things.map(({ under }) => under),
      ...things.map(({ item }) => item),
      ...signItems(figures, chosen),
    ],
    nextMs: nextChange(moment),
  };
}
