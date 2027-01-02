/**
 * The painter of the camp picture of Siedziba (D-1690, D-1691): it loads the pictures the camp needs
 * and paints what `camp-scene.ts` lists on the canvas of the whole picture and on that of the
 * close-up, a part of it about the chosen character, without the arrow and the marks of the others. It wakes only at the next
 * moment the picture changes, and not at all while the screen is not shown. Until the pictures have
 * come, and where one fails or there is no flat canvas, the canvases stay clear, so that the page
 * keeps the still ground under them. What it takes from the browser comes in as arguments; nothing
 * runs when the module is imported.
 */
import type { ArchetypeId } from "../sim/data/archetypes.js";
import { CAMP_ACTIONS } from "../sim/data/camp-programs.js";
import { CAMP_PICTURE } from "../sim/data/camp-scene.js";
import type { ScenePicture } from "../sim/data/scene.js";
import { ARCHETYPE_LAYERS } from "../sim/data/worn-things.js";
import type { CharacterId, GameState } from "../sim/types.js";
import { campFigures, type CampMemory } from "./camp-figures.js";
import { campCloseUp, campPicture, type CampItem } from "./camp-scene.js";
import { drawLayers } from "./figure-canvas.js";
import { errorWords } from "./last-resort.js";
import { GAME_MOVEMENTS, playedMovements } from "./scene-movement.js";
import {
  layersOfArchetype,
  onceByFile,
  WEAPON_PICTURES,
} from "./scene-pictures.js";
import { spriteOf } from "./scene-sprite.js";

/** How the picture of an extinguished campfire is greyed, as that of the scene is (D-316). */
const EXTINGUISHED = "grayscale(1) brightness(0.55)";

let held: ScenePicture[] | undefined;

/** The things the movements of the actions of the camp hold, worked out once, as every wake asks. */
function heldPictures(): ScenePicture[] {
  const { movements, plays, things } = GAME_MOVEMENTS;
  const kinds = Object.keys(CAMP_ACTIONS) as (keyof typeof CAMP_ACTIONS)[];
  const ofCamp = Object.fromEntries(kinds.map((kind) => [kind, plays[kind]]));
  return (held ??= playedMovements(movements, ofCamp, things).flatMap((one) =>
    Object.values(one.held).flatMap((id) => things[id]?.picture ?? []),
  ));
}

/** The pictures the camp picture needs with characters of these archetypes, each file once. */
export function campPictures(
  archetypes: readonly ArchetypeId[],
): ScenePicture[] {
  const { ground, fire, chest, log, signs } = CAMP_PICTURE;
  const worn = archetypes.flatMap((archetype) =>
    layersOfArchetype(ARCHETYPE_LAYERS[archetype]).flatMap(
      ({ frames, parts }) => [frames, parts],
    ),
  );
  return onceByFile([
    ground.picture,
    fire.full,
    fire.low,
    chest.picture,
    log.picture,
    signs.picture,
    ...(archetypes.length > 0 ? [...WEAPON_PICTURES, ...heldPictures()] : []),
    ...worn,
  ]);
}

/** What the painter paints: the camp as read and the canvases of the page it is painted on. */
export type CampView = {
  whole: HTMLCanvasElement;
  /** The canvas of the close-up, or null where none is open. */
  closeUp: HTMLCanvasElement | null;
  camp: Pick<GameState["camp"], "campfireMinutes">;
  memory: CampMemory;
  /** The chosen character, whom the arrow marks and the close-up follows. */
  chosen: CharacterId | null;
  reducedMotion: boolean;
};

export type CampPainterDeps = {
  /** Loads one picture by its URL, ready to be drawn; rejects where it cannot. */
  loadPicture: (href: string) => Promise<CanvasImageSource>;
  /** The clock the readings of `CampMemory` are taken by, in milliseconds. */
  now: () => number;
  /** Runs `run` after `ms`; returns what calls it off. */
  later: (run: () => void, ms: number) => () => void;
  /** The colour of the light of a fire, the token `--scene-firelight` of the page. */
  firelight: () => string;
};

export type CampPainter = {
  /**
   * Takes what is to be seen now and paints it where it differs from what stands; null where the
   * screen is not shown or the page is hidden, which ends every wake.
   */
  show: (view: CampView | null) => void;
};

type Pictures = ReadonlyMap<string, CanvasImageSource>;

/** Lays the ovals one inside another, so that the edge of the whole is soft. */
function oval(
  pen: CanvasRenderingContext2D,
  item: Extract<CampItem, { rx: number }>,
  firelight: string,
  left: number,
  top: number,
): void {
  const { rings, opacity } =
    item.kind === "light" ? CAMP_PICTURE.light : CAMP_PICTURE.shadows;
  pen.save();
  // A shadow keeps the black a canvas starts with.
  if (item.kind === "light") pen.fillStyle = firelight;
  pen.globalAlpha = opacity;
  for (let ring = rings; ring > 0; ring -= 1) {
    pen.beginPath();
    pen.ellipse(
      item.x - left,
      item.y - top,
      (item.rx * ring) / rings,
      (item.ry * ring) / rings,
      0,
      0,
      2 * Math.PI,
    );
    pen.fill();
  }
  pen.restore();
}

/** Paints the items on a canvas whose top left corner stands at `left`, `top` of the picture. */
function paint(
  pen: CanvasRenderingContext2D,
  items: readonly CampItem[],
  pictures: Pictures,
  firelight: string,
  { x: left, y: top }: { x: number; y: number },
): void {
  pen.clearRect(0, 0, pen.canvas.width, pen.canvas.height);
  pen.imageSmoothingEnabled = false;
  for (const item of items) {
    if (item.kind === "figure") {
      drawLayers(pen, item.layers, pictures, item.x - left, item.y - top);
    } else if ("rx" in item) {
      oval(pen, item, firelight, left, top);
    } else {
      const { picture, sx, sy, width, height, x, y, grey } = item;
      if (grey) pen.filter = EXTINGUISHED;
      pen.drawImage(
        pictures.get(spriteOf(picture).href)!,
        sx,
        sy,
        width,
        height,
        x - left,
        y - top,
        width,
        height,
      );
      if (grey) pen.filter = "none";
    }
  }
}

/** Gives the canvas its size, which clears it, only where it has another. */
function sized(canvas: HTMLCanvasElement, width: number, height: number) {
  const fits = canvas.width === width && canvas.height === height;
  if (!fits) Object.assign(canvas, { width, height });
  return fits;
}

export function createCampPainter(deps: CampPainterDeps): CampPainter {
  const pictures = new Map<string, CanvasImageSource>();
  const asked = new Set<string>();
  let view: CampView | null = null;
  let failed = false;
  let callOff = () => {};
  let paintedAt = -Infinity;
  /** What stands on the canvases: the canvases and the list painted on them. */
  let painted: { canvases: unknown[]; list: string } | null = null;

  function fail(kind: string, code: string): void {
    if (failed) return;
    failed = true;
    callOff();
    for (const canvas of painted?.canvases ?? [])
      if (canvas !== null) {
        const one = canvas as HTMLCanvasElement;
        one.getContext("2d")?.clearRect(0, 0, one.width, one.height);
      }
    console.error(
      `camp-not-drawn kind=${kind} code=${code} place=view/camp-canvas.createCampPainter`,
    );
  }

  function load(href: string): void {
    if (asked.has(href)) return;
    asked.add(href);
    deps.loadPicture(href).then(
      (picture) => {
        pictures.set(href, picture);
        wake();
      },
      (error: unknown) => fail(errorWords(error).kind, "pictures-missing"),
    );
  }

  function draw(shown: CampView, nowMs: number): number | null {
    const { whole, closeUp, camp, memory, chosen, reducedMotion } = shown;
    const figures = campFigures(memory, nowMs, { reducedMotion });
    const needed = campPictures(figures.map((figure) => figure.archetypeId))
      .map((picture) => spriteOf(picture).href)
      .filter((href) => !pictures.has(href));
    // Each picture that comes wakes the painter again.
    if (needed.length > 0) {
      needed.forEach(load);
      return null;
    }
    const moment = { camp, figures, chosen, nowMs, reducedMotion };
    const { items, nextMs } = campPicture(moment);
    const followed = figures.find(({ id }) => id === chosen);
    const crop = followed ? campCloseUp(followed) : null;
    const list = JSON.stringify([items, crop]);
    const { width, height } = CAMP_PICTURE;
    const small = CAMP_PICTURE.closeUp;
    const wholeStands = sized(whole, width, height);
    const closeStands =
      closeUp === null || sized(closeUp, small.width, small.height);
    const stands =
      wholeStands &&
      closeStands &&
      painted?.list === list &&
      painted.canvases[0] === whole &&
      painted.canvases[1] === closeUp;
    if (stands) return nextMs;
    const pen = whole.getContext("2d");
    const closePen = closeUp?.getContext("2d");
    if (pen === null || closePen === null) {
      fail("none", "canvas-unavailable");
      return null;
    }
    const firelight = deps.firelight();
    paint(pen, items, pictures, firelight, { x: 0, y: 0 });
    if (closePen) {
      // A neighbour's mark in the crop would read as that of the chosen one.
      const near = items.filter(
        (item) =>
          item.kind !== "arrow" && (!("over" in item) || item.over === chosen),
      );
      if (crop) paint(closePen, near, pictures, firelight, crop);
      else closePen.clearRect(0, 0, small.width, small.height);
    }
    painted = { canvases: [whole, closeUp], list };
    paintedAt = nowMs;
    return nextMs;
  }

  function wakeIn(ms: number): void {
    callOff = deps.later(wake, ms);
  }

  function wake(): void {
    callOff();
    callOff = () => {};
    if (view === null || failed) return;
    const nowMs = deps.now();
    const soonest = paintedAt + CAMP_PICTURE.fastestMs;
    if (nowMs < soonest) return wakeIn(soonest - nowMs);
    const nextMs = draw(view, nowMs);
    if (nextMs !== null && !failed)
      wakeIn(Math.max(nextMs - nowMs, CAMP_PICTURE.fastestMs));
  }

  return {
    show(next) {
      view = next;
      wake();
    },
  };
}
