/**
 * The scene's host: the one object of the page that owns the canvas of the scene, its pictures, its
 * memory and its loop of frames, a memory of the page that game views built one after another share
 * (D-407, D-532). It decides when a frame is drawn (D-555) and at what times; what the frame holds
 * comes from `scene-timeline.ts` and the drawing from a stage. All it takes from the browser comes in
 * as arguments, so its life is checked without one.
 */
import type { GameEvent } from "../sim/run.js";
import type { GameState } from "../sim/types.js";
import { readSceneLook } from "./scene-look.js";
import type { SceneLook } from "./scene-look.js";
import { advanceMemory, firstMemory, runsEnded } from "./scene-memory.js";
import type { SceneMemory } from "./scene-memory.js";
import { sceneDrawing } from "./scene-picture.js";
import type { SceneDrawing } from "./scene-picture.js";
import { createScenePictures } from "./scene-pictures.js";
import { reachedAt, sceneAt, walkSettled } from "./scene-timeline.js";
import type { SceneInstant, SceneShown } from "./scene-timeline.js";
import { STAGE_CONTEXT } from "./stage.js";
import type { Stage, StageOpener, StagePictures, StageSize } from "./stage.js";

/** A value of the browser that changes by itself; `watch` returns the end of the watching. */
export type Watched<Value> = {
  value: () => Value;
  watch: (changed: () => void) => () => void;
};

/** What the browser tells of the place of the scene in the page. */
export type PlaceWatcher = {
  resized: () => void;
  /** Told soon after the watching starts too; never, where the browser cannot tell it. */
  inWindow: (inside: boolean) => void;
};

/** What the host takes from the window. `now` is the clock of both times of the scene, in milliseconds. */
export type SceneSurroundings = {
  readLook: () => SceneLook;
  now: () => number;
  requestFrame: (run: () => void) => number;
  cancelFrame: (frame: number) => void;
  reducedMotion: Watched<boolean>;
  tabInFront: Watched<boolean>;
  density: Watched<number>;
  /** The inner size of the place, in CSS pixels. */
  sizeOf: (place: HTMLElement) => { width: number; height: number };
  watchPlace: (place: HTMLElement, watcher: PlaceWatcher) => () => void;
};

export type SceneHostDeps = SceneSurroundings & {
  createCanvas: () => HTMLCanvasElement;
  openStage: StageOpener;
  /** Loads one picture by its URL, ready to be drawn; rejects where it cannot. */
  loadPicture: (href: string) => Promise<HTMLImageElement>;
  later: (run: () => void, ms: number) => void;
};

/** `drawn` while the canvas shows the scene; `waiting` while its pictures are on their way. */
export type SceneCondition = "drawn" | "waiting";

/** What components draw the place of the scene from; the same object until it changes. */
export type SceneSnapshot = { readonly condition: SceneCondition };

/** What the elements of the page over the canvas show, of the same instant as the canvas. */
export type SceneElements = SceneShown["elements"];

export type SceneHost = {
  /** The player came to the screen of a map run; nothing where the player is on it already. */
  enter: () => void;
  /** The player left that screen. */
  leave: () => void;
  /** Whether the end-of-run window covers the scene. */
  cover: (covered: boolean) => void;
  /** Another game view takes the scene over; its first reading is a first draw. */
  newGame: () => void;
  /** The game state, with the events of the simulation call that returned it. */
  read: (state: GameState, events: readonly GameEvent[]) => void;
  /**
   * Gives the host the empty place of the scene in the page, into which it puts the canvas while the
   * scene is drawn. Called where the page changes, such as in a layout effect, so that the frame drawn
   * in it is there before the browser paints. Returns the end of it, which takes the canvas out.
   */
  attach: (place: HTMLElement) => () => void;
  snapshot: () => SceneSnapshot;
  subscribe: (changed: () => void) => () => void;
  /** Of the last frame drawn, the same object until the next; null before the first of a game. */
  elements: () => SceneElements | null;
  /** Calls `changed` in each frame, after the canvas is drawn. */
  subscribeElements: (changed: () => void) => () => void;
};

const NO_EVENTS: readonly GameEvent[] = [];

function createListeners() {
  const listeners = new Set<() => void>();
  return {
    tell: () => {
      for (const listener of [...listeners]) listener();
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

/**
 * The memory of the scene with its two times, both counted from the clock and never from frames, so a
 * break in the drawing delays nothing. The scene time stands while the scene does. The moment time is
 * the clock itself: the memory keeps when a moment began (D-322).
 */
function createReadings(clock: () => number, reducedMotion: () => boolean) {
  let memory: SceneMemory | null = null;
  let drawing: SceneDrawing | null = null;
  let passed = 0;
  let goingSince: number | null = null;

  function instant(): SceneInstant {
    const now = clock();
    return {
      scene: passed + (goingSince === null ? 0 : now - goingSince),
      moment: now,
      reducedMotion: reducedMotion(),
    };
  }

  return {
    /** Takes a reading; false where it brings nothing new. */
    take(state: GameState, events: readonly GameEvent[]): boolean {
      const known = events === memory?.seenEvents;
      if (state === memory?.lastState && (known || events.length === 0))
        return false;
      const now = instant();
      let before: SceneMemory;
      if (memory === null) before = firstMemory(state, events);
      else if (!known && events.some((e) => e.kind === "mapRunStarted"))
        // Its events stay new to the memory, so that a moment among them plays.
        before = firstMemory(state, NO_EVENTS);
      else before = walkSettled(memory, now);
      drawing = sceneDrawing(state);
      const reached = () => reachedAt(before, now);
      memory = advanceMemory(before, state, drawing, events, reached, now);
      passed = now.scene;
      goingSince = drawing?.standing === "going" ? now.moment : null;
      return true;
    },
    endRuns() {
      if (memory !== null) memory = runsEnded(memory);
    },
    forget() {
      memory = null;
      drawing = null;
    },
    shown(): SceneShown | null {
      return memory === null ? null : sceneAt(drawing, memory, instant());
    },
  };
}

/** Whether the scene can be seen, from the screen, the window over it, the tab and its place. */
function createSight(
  page: SceneSurroundings,
  changed: { sight: () => void; size: () => void },
) {
  let entered = false;
  let covered = false;
  let place: HTMLElement | null = null;
  let inWindow = true;
  let unwatch = () => {};

  /**
   * Watches the place anew. Until the browser tells where it lies it counts as in the window, so that
   * the first frame need not wait. The watching starts anew at each entry, since a place told to be
   * outside while its screen was hidden is not told so again where it still is after the return.
   */
  function watch(): void {
    unwatch();
    unwatch = () => {};
    inWindow = true;
    if (place === null) return;
    unwatch = page.watchPlace(place, {
      resized: changed.size,
      inWindow(inside) {
        if (inside === inWindow) return;
        inWindow = inside;
        changed.sight();
      },
    });
  }

  return {
    entered: () => entered,
    /** The player is elsewhere or the window covers the scene, which ends what runs (D-367). */
    hidden: () => !entered || covered,
    clear: () => entered && !covered && inWindow && page.tabInFront.value(),
    place: () => place,
    setEntered(now: boolean) {
      entered = now;
      if (now) watch();
    },
    setCovered(now: boolean) {
      covered = now;
    },
    setPlace(now: HTMLElement | null) {
      place = now;
      watch();
    },
  };
}

/** The frames asked of the browser, at most one at a time. */
function createFrames(page: SceneSurroundings, draw: () => void) {
  let asked: number | null = null;
  return {
    ask() {
      asked ??= page.requestFrame(() => {
        asked = null;
        draw();
      });
    },
    stop() {
      if (asked !== null) page.cancelFrame(asked);
      asked = null;
    },
  };
}

/** The canvas, the pictures and the stage on it, and whether the stage can draw. */
function createDrawing(deps: SceneHostDeps, changed: () => void) {
  let canvas: HTMLCanvasElement | null = null;
  let context: WebGL2RenderingContext | null = null;
  let pictures: StagePictures | null = null;
  let stage: Stage | null = null;
  let able = false;

  const turn = (now: boolean) => {
    able = now;
    changed();
  };
  const set = createScenePictures<HTMLImageElement>({
    loadPicture: deps.loadPicture,
    later: deps.later,
    onLoaded(loaded) {
      pictures = loaded;
      changed();
    },
    onFailed: changed,
  });

  return {
    canvas: () => canvas,
    /** The stage while it can draw. */
    stage: () => (able ? stage : null),
    /** Asks for the context first, so that a browser that has none is known before the pictures come. */
    prepare() {
      canvas ??= deps.createCanvas();
      context ??= canvas.getContext("webgl2", STAGE_CONTEXT);
      set.load();
    },
    /** Opens the stage once all it draws with is there. */
    open() {
      if (stage !== null || !canvas || !context || !pictures) return;
      stage = deps.openStage({
        canvas,
        context,
        pictures,
        look: deps.readLook(),
        onLost: () => turn(false),
        onRegained: () => turn(true),
        onFailed: () => turn(false),
      });
      able = stage !== null;
    },
  };
}

export function createSceneHost(deps: SceneHostDeps): SceneHost {
  const readings = createReadings(deps.now, deps.reducedMotion.value);
  const sight = createSight(deps, { sight: draw, size: sizeChanged });
  const frames = createFrames(deps, draw);
  const drawing = createDrawing(deps, ableChanged);
  const snapshots = createListeners();
  const elementChanges = createListeners();
  let snapshot: SceneSnapshot = { condition: "waiting" };
  let elements: SceneElements | null = null;
  let drawnSize: StageSize | null = null;
  let unwatch = () => {};

  const sizeNow = (place: HTMLElement): StageSize => ({
    ...deps.sizeOf(place),
    density: deps.density.value(),
  });

  /** Draws the present instant where it can be seen; gives whether a later one can look different. */
  function drawInstant(): boolean {
    const place = sight.place();
    const stage = drawing.stage();
    if (place === null || stage === null || !sight.clear()) return false;
    const size = sizeNow(place);
    // A place not laid out yet has no size; its first size is told as a change.
    if (size.width === 0 || size.height === 0) return false;
    const shown = readings.shown();
    if (shown === null) return false;
    stage.draw(shown, size);
    drawnSize = size;
    elements = shown.elements;
    elementChanges.tell();
    return shown.moves;
  }

  /** Draws one frame, and goes on frame by frame only while something moves in sight (D-555). */
  function draw(): void {
    if (drawInstant()) frames.ask();
    else frames.stop();
  }

  /** The browser tells the size also where the watching starts, so the size drawn at is not drawn again. */
  function sizeChanged(): void {
    const place = sight.place();
    if (place === null) return;
    const size = sizeNow(place);
    if (
      size.width !== drawnSize?.width ||
      size.height !== drawnSize.height ||
      size.density !== drawnSize.density
    )
      draw();
  }

  /**
   * Brings the page in line with whether the scene can be drawn. The canvas is drawn in its place before
   * the components are told, so the still picture goes only where the scene stands already.
   */
  function ableChanged(): void {
    drawing.open();
    const condition = drawing.stage() === null ? "waiting" : "drawn";
    const canvas = drawing.canvas();
    if (condition === "waiting") canvas?.remove();
    else if (canvas !== null) sight.place()?.append(canvas);
    draw();
    if (condition === snapshot.condition) return;
    snapshot = { condition };
    snapshots.tell();
  }

  /** A change of the setting in either direction plays nothing again (D-317). */
  function motionChanged(): void {
    readings.endRuns();
    draw();
  }

  return {
    enter() {
      if (sight.entered()) return;
      sight.setEntered(true);
      const watches = [
        deps.reducedMotion.watch(motionChanged),
        deps.tabInFront.watch(draw),
        deps.density.watch(sizeChanged),
      ];
      unwatch = () => {
        for (const end of watches) end();
      };
      drawing.prepare();
      ableChanged();
    },
    leave() {
      if (!sight.entered()) return;
      sight.setEntered(false);
      unwatch();
      readings.endRuns();
      draw();
    },
    cover(covered) {
      sight.setCovered(covered);
      if (covered) readings.endRuns();
      draw();
    },
    newGame() {
      readings.forget();
      elements = null;
      elementChanges.tell();
      draw();
    },
    read(state, events) {
      if (!readings.take(state, events)) return;
      // An effect whose turn comes while the scene is hidden is overdue at the return (D-317).
      if (sight.hidden()) readings.endRuns();
      draw();
    },
    attach(place) {
      sight.setPlace(place);
      ableChanged();
      return () => {
        if (sight.place() !== place) return;
        drawing.canvas()?.remove();
        sight.setPlace(null);
        draw();
      };
    },
    snapshot: () => snapshot,
    subscribe: snapshots.subscribe,
    elements: () => elements,
    subscribeElements: elementChanges.subscribe,
  };
}

/** A media query as the host watches it; it never holds where the browser has no media queries. */
function watchedQuery(view: Window, query: string): Watched<boolean> {
  const list =
    typeof view.matchMedia === "function" ? view.matchMedia(query) : null;
  return {
    value: () => list?.matches ?? false,
    watch(changed) {
      list?.addEventListener("change", changed);
      return () => list?.removeEventListener("change", changed);
    },
  };
}

/** The density of the screen. A query holds for one density alone, so each change takes a new one. */
function watchedDensity(view: Window): Watched<number> {
  return {
    value: () => view.devicePixelRatio,
    watch(changed) {
      let stop = () => {};
      const follow = () => {
        const query = `(resolution: ${String(view.devicePixelRatio)}dppx)`;
        stop = watchedQuery(view, query).watch(() => {
          stop();
          follow();
          changed();
        });
      };
      follow();
      return () => stop();
    },
  };
}

/** What the host takes from the page of a real browser. */
export function pageSurroundings(
  view: Window & typeof globalThis,
): SceneSurroundings {
  const page = view.document;
  return {
    readLook: () => readSceneLook(view.getComputedStyle(page.documentElement)),
    now: () => view.performance.now(),
    requestFrame: (run) => view.requestAnimationFrame(run),
    cancelFrame: (frame) => view.cancelAnimationFrame(frame),
    reducedMotion: watchedQuery(view, "(prefers-reduced-motion: reduce)"),
    tabInFront: {
      value: () => page.visibilityState !== "hidden",
      watch(changed) {
        page.addEventListener("visibilitychange", changed);
        return () => page.removeEventListener("visibilitychange", changed);
      },
    },
    density: watchedDensity(view),
    sizeOf: (place) => ({
      width: place.clientWidth,
      height: place.clientHeight,
    }),
    watchPlace(place, { resized, inWindow }) {
      const watching: { disconnect: () => void }[] = [];
      if (typeof view.ResizeObserver === "function") {
        const sizes = new view.ResizeObserver(resized);
        sizes.observe(place);
        watching.push(sizes);
      }
      if (typeof view.IntersectionObserver === "function") {
        const places = new view.IntersectionObserver((entries) => {
          const last = entries.at(-1);
          if (last !== undefined) inWindow(last.isIntersecting);
        });
        places.observe(place);
        watching.push(places);
      }
      return () => {
        for (const observer of watching) observer.disconnect();
      };
    },
  };
}
