/**
 * What draws the cells of the drawings page (D-600): the stage of the game draws the whole frame on a
 * canvas that stands in no page, and in the same task the crop of a drawing is copied from it onto the
 * plain canvas the page shows. A browser keeps few contexts of WebGL and takes the oldest away over its
 * limit, so there are three at most: one for each size, kept open on the landscape and light of the chosen map,
 * and one for the backgrounds, given back after each round of them. All the unit takes from the browser
 * comes in as arguments. Nothing runs when the module is imported.
 */
import { SCENE } from "../sim/data/scene.js";
import { pageSurroundings } from "../view/scene-host.js";
import type { SceneSurroundings } from "../view/scene-host.js";
import { shownAtRest } from "../view/scene-timeline.js";
import { readyFigure, sceneFigure } from "../view/scene-thing.js";
import type { SceneShown } from "../view/scene-timeline.js";
import type { SceneFigure } from "../view/scene-thing.js";
import { STAGE_CONTEXT } from "../view/stage.js";
import type {
  Stage,
  StageOpener,
  StageParts,
  StagePictures,
} from "../view/stage.js";
import { dressOf } from "../view/worn-layers.js";
import type {
  Crop,
  DrawingCell,
  DrawingRow,
  MapScene,
  ReadyDrawing,
} from "./drawings-list.js";
import { motionFrames } from "./motion.js";
import type { MovementDrawing, Wardrobe } from "./movement-rows.js";
import type { OutfitGear } from "./outfit-choices.js";

/** Whether canvases of the page can be seen, told of all that changed at one instant together. */
export type SightWatch = {
  /** Watches one more canvas; whether it is in sight is told soon after. */
  add: (canvas: HTMLCanvasElement) => void;
  remove: (canvas: HTMLCanvasElement) => void;
  end: () => void;
};

export type DrawingSurroundings = Pick<
  SceneSurroundings,
  | "readLook"
  | "now"
  | "requestFrame"
  | "cancelFrame"
  | "reducedMotion"
  | "tabInFront"
  | "density"
> & {
  watchSight: (
    told: (changes: ReadonlyMap<HTMLCanvasElement, boolean>) => void,
  ) => SightWatch;
};

/**
 * The map everything but the backgrounds stands on, the warmth of the streak all are shown at and what
 * the figures of the characters wear and wield, null in their starting clothes with empty hands.
 */
export type DrawingChoice = MapScene & {
  warmth: number;
  gear: OutfitGear | null;
};

/** What decides whether the page shows the drawings or its sentence in their place. */
export type DrawingNews =
  | { kind: "lost" }
  /** Every lost context is back. */
  | { kind: "regained" }
  /** The unit draws no more and holds nothing; a new try is a new unit. */
  | { kind: "failed"; error: unknown };

export type DrawingUnitDeps = DrawingSurroundings & {
  createCanvas: () => HTMLCanvasElement;
  openStage: StageOpener;
  /** Every picture of the drawings, each under the `href` of its sprite. */
  pictures: StagePictures;
  tell: (news: DrawingNews) => void;
};

/** How many times its frame the scene stands on the screen (D-349). */
export type DrawingScale = 1 | 2;

/** A cell of a row as a canvas of the page shows it, in the crop of its group. */
export type DrawingPlace = {
  row: DrawingRow;
  cell: Extract<DrawingCell, { drawing: unknown }>;
  crop: Crop;
  scale: DrawingScale;
};

export type DrawingUnit = {
  /**
   * Draws the cell on the canvas while the canvas is in sight. The unit gives the canvas its count of
   * pixels and leaves its size in the page to the page. Returns the end of it.
   */
  add: (canvas: HTMLCanvasElement, place: DrawingPlace) => () => void;
  /** Sets the drawings on another map, streak or outfit, all at once. */
  choose: (choice: DrawingChoice) => void;
  /** Ends the drawing and gives back every context. */
  dispose: () => void;
};

/** WebGL 2, a stage on it or the pen of a plain canvas is not to be had in this browser. */
class DrawingUnavailableError extends Error {
  constructor(missing: string) {
    super(`The browser gives no ${missing} for the drawings.`);
    this.name = "DrawingUnavailableError";
  }
}

/** All that a picture of a cell depends on; the same picture need not be drawn twice. */
type Instant = MapScene & {
  /** Of the sheet, or the place of the image among those of a described movement or a clip. */
  frame: number;
  /** The time the weather is drawn at, 0 where it stands (D-317). */
  weatherTime: number;
  warmth: number;
  density: number;
  /** Null for a drawing that wears nothing of the choice, so it is not drawn anew with it. */
  gear: OutfitGear | null;
};

/** A canvas of the page with what it is to show, and what it shows; null while it shows nothing valid. */
type Placed = DrawingPlace & {
  canvas: HTMLCanvasElement;
  inSight: boolean;
  drawn: Instant | null;
};

type Due = { placed: Placed; instant: Instant };

const same = (one: Instant | null, other: Instant): boolean =>
  one?.frame === other.frame &&
  one.landscape === other.landscape &&
  one.hour === other.hour &&
  one.weatherTime === other.weatherTime &&
  one.warmth === other.warmth &&
  one.density === other.density &&
  one.gear === other.gear;

const isBackground = ({ cell }: DrawingPlace): boolean =>
  cell.drawing.kind === "landscape";

/** Whether a later instant can show another frame of the cell. */
const moves = ({ cell: { drawing } }: DrawingPlace): boolean => {
  if (drawing.kind === "movement") return drawing.movement.images.length > 1;
  if (drawing.kind === "clip") return drawing.clip.images.length > 1;
  if (drawing.kind === "ready") return drawing.columns.frames > 1;
  return (
    drawing.kind === "sprite" && !drawing.still && drawing.picture.frames > 1
  );
};

const dressed = ({ archetype, layers }: Wardrobe, gear: OutfitGear | null) =>
  dressOf(archetype, gear, layers);

/** The figure of a ready motion in one of its frames, facing right as its sheets do. */
function readyShown(
  { figure, wardrobe, columns, x, y, grey }: ReadyDrawing,
  frame: number,
  gear: OutfitGear | null,
): SceneFigure {
  // The cell gives the lower edge of the frame, the scene takes the line the figure stands on.
  const place = { faces: "right", x, y: y - figure.sink } as const;
  const dress = dressed(wardrobe, gear);
  const column = columns.first + frame;
  return { ...readyFigure(figure, dress, column, place), grey };
}

/** The figure of a described movement in one of its images, once at each place it stands (D-711). */
function figuresOf(
  { figure, movement, held, things, stands, wardrobe }: MovementDrawing,
  image: number,
  gear: OutfitGear | null,
): SceneFigure[] {
  const dress = wardrobe && dressed(wardrobe, gear);
  // The list gives a figure that lacks a drawing of the movement a gap, never a cell.
  return stands.map(({ faces, x, y }) => {
    // The cell gives the lower edge of the frame, the scene takes the line the figure stands on.
    const place = { faces, x, y: y - figure.sink };
    const posed = movement.images[image];
    return sceneFigure(figure, posed, held, things, place, dress);
  });
}

/** The cell as the scene would show it alone, with all but the warmth and the weather at rest. */
function shownOf(
  { cell: { drawing } }: DrawingPlace,
  { frame, warmth, weatherTime, gear }: Instant,
): SceneShown {
  const things: SceneShown["things"] = [];
  if (drawing.kind === "ready") things.push(readyShown(drawing, frame, gear));
  if (drawing.kind === "movement")
    things.push(...figuresOf(drawing, frame, gear));
  if (drawing.kind === "clip")
    things.push(
      ...drawing.clip.images[frame].sprites.map((sprite) => ({
        ...sprite,
        grey: false,
      })),
    );
  if (drawing.kind === "sprite") {
    const { picture, x, y, grey, mark } = drawing;
    // As its sheet is drawn, so it is never turned over.
    const facing = { faces: "right", mirrored: false } as const;
    things.push({ picture, frame, x, y, ...facing, grey, mark });
  }
  return { ...shownAtRest(things, warmth), weatherTime };
}

/**
 * Copies the crop onto the canvas of the page, one pixel of the screen for each of the source. Where the
 * density gives a pixel of the scene no whole number of them, the edges of the crop go to the nearest.
 */
function copyCrop(
  source: HTMLCanvasElement,
  crop: Crop,
  canvas: HTMLCanvasElement,
): void {
  const across = source.width / SCENE.width;
  const down = source.height / SCENE.height;
  const left = Math.round(crop.x * across);
  const top = Math.round(crop.y * down);
  const width = Math.round((crop.x + crop.width) * across) - left;
  const height = Math.round((crop.y + crop.height) * down) - top;
  // Setting a size, even the same one, empties a canvas and sets its pen back.
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
  const pen = canvas.getContext("2d");
  if (pen === null) throw new DrawingUnavailableError("pen");
  pen.imageSmoothingEnabled = false;
  pen.drawImage(source, left, top, width, height, 0, 0, width, height);
}

/** One context of WebGL on a canvas outside the page, with at most one stage on it. */
type Surface = {
  /** Draws the cell and copies it onto its canvas; false where the context turns out lost. */
  draw: (due: Due) => boolean;
  /** Gives back the stage and the context; the surface tells nothing after it. */
  close: () => void;
};

function openSurface(
  deps: DrawingUnitDeps,
  told: Pick<StageParts, "onLost" | "onRegained" | "onFailed">,
): Surface {
  const canvas = deps.createCanvas();
  const context = canvas.getContext("webgl2", STAGE_CONTEXT);
  if (context === null) throw new DrawingUnavailableError("WebGL 2");
  let stage: Stage | null = null;
  let standsOn: MapScene | null = null;
  let closed = false;

  // The stage tells of the context while it stands, once the library has made its state anew, so that
  // nothing is drawn too early. With no stage on it the surface hears the canvas itself.
  canvas.addEventListener("webglcontextlost", (event) => {
    if (closed) return;
    // The browser brings back only a context whose loss the page has prevented.
    event.preventDefault();
    if (stage === null) told.onLost();
  });
  canvas.addEventListener("webglcontextrestored", () => {
    if (!closed && stage === null) told.onRegained();
  });

  const release = (): void => {
    const old = stage;
    stage = null;
    old?.release();
  };

  const stageOn = (asked: MapScene): Stage | null => {
    const { landscape, hour } = asked;
    if (standsOn?.landscape === landscape && standsOn.hour === hour && stage)
      return stage;
    release();
    standsOn = asked;
    const { pictures } = deps;
    const look = deps.readLook(hour);
    const parts = { canvas, context, pictures, look, landscape, ...told };
    stage = deps.openStage(parts);
    if (stage === null && !context.isContextLost())
      throw new DrawingUnavailableError("stage");
    return stage;
  };

  return {
    draw({ placed, instant }) {
      const { scale, crop } = placed;
      stageOn(instant)?.draw(shownOf(placed, instant), {
        width: SCENE.width * scale,
        height: SCENE.height * scale,
        density: instant.density,
      });
      // A context is lost before the browser tells of it, and what is drawn then is empty.
      if (context.isContextLost()) {
        told.onLost();
        return false;
      }
      copyCrop(canvas, crop, placed.canvas);
      return true;
    },
    close() {
      closed = true;
      try {
        release();
      } catch {
        // Nothing is drawn on it any more, and all the stage holds goes with the context.
      }
      context.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

/** The surfaces of the unit, three at most, and whether they can be drawn on. */
function createSurfaces(deps: DrawingUnitDeps, changed: () => void) {
  const sizes = new Map<DrawingScale, Surface>();
  /** Stands past its round only where its context was lost in it. */
  let round: Surface | null = null;
  const lost = new Set<object>();
  let toldLost = false;
  let failure: { error: unknown } | null = null;
  let ended = false;
  let calling = false;

  function end(): void {
    if (ended) return;
    ended = true;
    for (const surface of sizes.values()) surface.close();
    round?.close();
  }

  /**
   * Acts on what the stages have reported. It waits for the end of a round of calls into them, so that
   * no stage is released from inside its own call.
   */
  function settle(): void {
    if (calling || ended) return;
    if (failure !== null) {
      end();
      deps.tell({ kind: "failed", error: failure.error });
    } else {
      const isLost = lost.size > 0;
      if (isLost === toldLost) return;
      toldLost = isLost;
      deps.tell({ kind: isLost ? "lost" : "regained" });
    }
    changed();
  }

  function open(): Surface {
    const key = {};
    return openSurface(deps, {
      onLost() {
        lost.add(key);
        settle();
      },
      onRegained() {
        lost.delete(key);
        settle();
      },
      onFailed(error) {
        failure ??= { error };
        settle();
      },
    });
  }

  function sizeOf(scale: DrawingScale): Surface {
    const surface = sizes.get(scale) ?? open();
    sizes.set(scale, surface);
    return surface;
  }

  const drawOn = (surface: Surface, due: Due): boolean => {
    if (!surface.draw(due)) return false;
    due.placed.drawn = due.instant;
    return true;
  };

  /** Draws the backgrounds one landscape after another, so that each opens one stage for all its canvases. */
  function drawRound(due: readonly Due[]): void {
    for (const landscape of new Set(due.map((one) => one.instant.landscape)))
      for (const one of due) {
        if (one.instant.landscape !== landscape) continue;
        round ??= open();
        if (!drawOn(round, one)) return;
      }
    round?.close();
    round = null;
  }

  return {
    /** Whether drawings can be drawn now. */
    ready: () => !ended && lost.size === 0,
    /** Draws what `list` gives; an error of it is one of the drawing too. */
    draw(list: () => readonly Due[]): void {
      calling = true;
      try {
        const due = list();
        const figures = due.filter(({ placed }) => !isBackground(placed));
        if (figures.every((one) => drawOn(sizeOf(one.placed.scale), one)))
          drawRound(due.filter(({ placed }) => isBackground(placed)));
      } catch (error) {
        failure ??= { error };
      }
      calling = false;
      settle();
    },
    end,
  };
}

export function createDrawingUnit(
  deps: DrawingUnitDeps,
  first: DrawingChoice,
): DrawingUnit {
  let choice = first;
  const all = new Map<HTMLCanvasElement, Placed>();
  let asked: number | null = null;
  /** Told once for each hour, whose look the stylesheet of the page holds. */
  const movingHours = new Map<MapScene["hour"], boolean>();
  function weatherMoves(hour: MapScene["hour"]): boolean {
    const moving = movingHours.get(hour) ?? deps.readLook(hour).moving !== null;
    movingHours.set(hour, moving);
    return moving;
  }
  const surfaces = createSurfaces(deps, () => {
    // A context that comes back is empty, and the browser may have lost the canvases with it.
    for (const placed of all.values()) placed.drawn = null;
    draw();
  });

  /** What of the drawings in sight shows another picture now than its canvas does. */
  function dueNow(reducedMotion: boolean): Due[] {
    const now = deps.now();
    const density = deps.density.value();
    // Read once for a row, whose cells all stand at the same time.
    const frames = new Map<DrawingRow, number[]>();
    const due: Due[] = [];
    for (const placed of all.values()) {
      if (!placed.inSight) continue;
      const { row, cell } = placed;
      const shown = frames.get(row) ?? motionFrames(row, now, reducedMotion);
      frames.set(row, shown);
      const { drawing } = cell;
      // A background stands in its own map's light, with its weather as under reduced motion.
      const background = drawing.kind === "landscape";
      const { landscape, hour } = background ? drawing : choice;
      const moving = !background && !reducedMotion && weatherMoves(hour);
      const wears = drawing.kind === "ready" || drawing.kind === "movement";
      const instant: Instant = {
        frame: shown[row.cells.indexOf(cell)] ?? 0,
        landscape,
        hour,
        weatherTime: moving ? now : 0,
        warmth: choice.warmth,
        density,
        gear: wears ? choice.gear : null,
      };
      if (!same(placed.drawn, instant)) due.push({ placed, instant });
    }
    return due;
  }

  /** Draws all that is due in this one frame, and goes on only while something in sight moves (D-555). */
  function draw(): void {
    if (asked !== null) deps.cancelFrame(asked);
    asked = null;
    if (!surfaces.ready() || !deps.tabInFront.value()) return;
    const reducedMotion = deps.reducedMotion.value();
    surfaces.draw(() => dueNow(reducedMotion));
    if (reducedMotion || !surfaces.ready()) return;
    const goesOn = (one: Placed): boolean =>
      one.inSight &&
      (moves(one) || (!isBackground(one) && weatherMoves(choice.hour)));
    if (![...all.values()].some(goesOn)) return;
    asked ??= deps.requestFrame(() => {
      asked = null;
      draw();
    });
  }

  const sight = deps.watchSight((changes) => {
    for (const [canvas, inSight] of changes) {
      const placed = all.get(canvas);
      if (placed !== undefined) placed.inSight = inSight;
    }
    draw();
  });
  const watches = [
    deps.reducedMotion.watch(draw),
    deps.tabInFront.watch(draw),
    deps.density.watch(draw),
  ];

  return {
    add(canvas, place) {
      const placed = { ...place, canvas, inSight: false, drawn: null };
      all.set(canvas, placed);
      sight.add(canvas);
      return () => {
        // The canvas may have been given another cell since.
        if (all.get(canvas) !== placed) return;
        all.delete(canvas);
        sight.remove(canvas);
      };
    },
    choose(next) {
      choice = next;
      draw();
    },
    dispose() {
      for (const end of watches) end();
      sight.end();
      surfaces.end();
      draw();
    },
  };
}

/** What the unit takes from the page of a real browser. */
export function drawingSurroundings(
  view: Window & typeof globalThis,
): DrawingSurroundings {
  return {
    ...pageSurroundings(view),
    watchSight(told) {
      // One observer for all the canvases tells of them in one call, so one round of drawing serves all
      // that come into sight together.
      const observer = new view.IntersectionObserver((entries) => {
        const changes = new Map<HTMLCanvasElement, boolean>();
        for (const { target, isIntersecting } of entries)
          changes.set(target as HTMLCanvasElement, isIntersecting);
        told(changes);
      });
      return {
        add: (canvas) => observer.observe(canvas),
        remove: (canvas) => observer.unobserve(canvas),
        end: () => observer.disconnect(),
      };
    },
  };
}
