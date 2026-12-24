/**
 * The scene's host: the one object of the page that owns the canvas of the scene, its pictures, its
 * memory and its loop of frames, a memory of the page that game views built one after another share
 * (D-407, D-532). It decides when a frame is drawn (D-555) and at what times; what the frame holds
 * comes from `scene-timeline.ts` and the drawing from a stage, opened for the map of the run: another
 * map takes its place with a new stage on the same context (D-550). It also knows why the scene
 * cannot be drawn (D-551) and tells the screen when the effect of a moment is over. All it takes from the
 * browser comes in as arguments, so its life is checked without one.
 */
import { MAPS } from "../sim/data/maps.js";
import type { MapId } from "../sim/data/maps.js";
import type { GameEvent } from "../sim/run.js";
import type { GameState } from "../sim/types.js";
import { errorWords } from "./last-resort.js";
import { mapLandscape, mapLook } from "./map-landscape.js";
import type { LandscapeTables } from "./map-landscape.js";
import type { SceneHour, SceneLook } from "./scene-look.js";
import {
  advanceMemory,
  firstMemory,
  momentSettled,
  runsEnded,
} from "./scene-memory.js";
import type { MomentShown, SceneMemory } from "./scene-memory.js";
import { endEffectBegins } from "./scene-moments.js";
import { sceneDrawing } from "./scene-picture.js";
import type { SceneDrawing } from "./scene-picture.js";
import { createScenePictures } from "./scene-pictures.js";
import { reachedAt, sceneAt, walkSettled } from "./scene-timeline.js";
import type { SceneShown } from "./scene-timeline.js";
import type { SceneInstant } from "./scene-thing.js";
import { STAGE_CONTEXT } from "./stage.js";
import type { Stage, StageLandscape, StageOpener, StageSize } from "./stage.js";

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
  /** The look in the light of a map; with no map, in that of a clear noon. */
  readLook: (map?: SceneHour) => SceneLook;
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
  /** The tables the landscape of a map is found in; left out, those of the game. */
  landscapes?: LandscapeTables;
};

/**
 * `drawn` while the canvas shows the scene; `waiting` while its pictures are on their way; `not-drawn`
 * while it cannot be drawn, which wins over `waiting`.
 */
export type SceneCondition = "drawn" | "waiting" | "not-drawn";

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
  /** Calls `ended` once for each moment of the scene, when its effect is over or cannot go on (D-322). */
  subscribeEffectEnd: (ended: () => void) => () => void;
};

const NO_EVENTS: readonly GameEvent[] = [];

/** Why the scene cannot be drawn, as the line in the console names it. */
type NotDrawnCause =
  "webgl-unavailable" | "context-lost" | "pictures-missing" | "scene-error";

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
    /** The moment whose effect plays; null where none does. */
    playing(): MomentShown | null {
      return memory?.moment?.playing ? memory.moment : null;
    },
    endMoment() {
      if (memory?.moment) memory = momentSettled(memory, memory.moment);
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
      if (now === covered) return;
      covered = now;
      // Watched anew once uncovered, so that a frame is drawn at once, before the observer speaks.
      if (!now) watch();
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

/**
 * The calls into the scene's code, none of which may break the screen: an error thrown by one, or
 * reported by the stage during it, is told to `failed` once the call is over, so that the stage is
 * not released from inside its own call.
 */
function createGuard(failed: (error: unknown) => void) {
  let calling = false;
  let reported: { error: unknown } | null = null;
  return {
    /** What the call returns; null where it failed. */
    run<Value>(call: () => Value): { value: Value } | null {
      let result: { value: Value } | null = null;
      calling = true;
      try {
        result = { value: call() };
      } catch (error) {
        reported ??= { error };
      }
      calling = false;
      if (reported === null) return result;
      const { error } = reported;
      reported = null;
      failed(error);
      return null;
    },
    report: (error: unknown): void => {
      if (calling) reported ??= { error };
      else failed(error);
    },
  };
}

/**
 * The canvas, the pictures, the map of the run and the stage for it, and the causes for which the
 * stage cannot draw.
 */
function createDrawing(
  deps: SceneHostDeps,
  guard: ReturnType<typeof createGuard>,
  changed: () => void,
) {
  let canvas: HTMLCanvasElement | null = null;
  let context: WebGL2RenderingContext | null = null;
  /** The map of the run with the landscape it is shown in; null before the first run read. */
  let map: { id: MapId; landscape: StageLandscape } | null = null;
  let stage: Stage | null = null;
  /** The map the stage was opened for. */
  let stageMap: MapId | null = null;
  /** Each cause that holds with the name of its error, the first one first. */
  const causes = new Map<NotDrawnCause, string>();

  const hold = (cause: NotDrawnCause, kind = "none") => {
    causes.set(cause, kind);
  };
  const set = createScenePictures<HTMLImageElement>({
    loadPicture: deps.loadPicture,
    later: deps.later,
    // What ends for a kind the player has left is kept by the loader and changes nothing here.
    onLoaded(kind) {
      if (kind === map?.landscape.kind) changed();
    },
    onFailed(kind) {
      if (kind !== map?.landscape.kind) return;
      hold("pictures-missing");
      changed();
    },
  });
  /** Asks for the pictures the map of the run still lacks. */
  const load = () => {
    if (map !== null) set.load(map.landscape.kind);
  };

  function release(): void {
    const old = stage;
    stage = null;
    try {
      old?.release();
    } catch {
      // The scene is not drawn already, and a second cause of it writes no line.
    }
  }

  /** A loss and a return of the context, as the stage reports them or the canvas with no stage. */
  const lost = () => {
    hold("context-lost");
    changed();
  };
  const regained = () => {
    causes.delete("context-lost");
    changed();
  };

  /**
   * The stage hears its context while it stands. With none, while the pictures load or after a fault of
   * the scene, the host hears the canvas, so that the scene still comes back by itself (D-551).
   */
  function listen(made: HTMLCanvasElement): void {
    made.addEventListener("webglcontextlost", (event) => {
      // The browser restores only a context whose loss the page has prevented.
      event.preventDefault();
      if (made === canvas && stage === null) lost();
    });
    made.addEventListener("webglcontextrestored", () => {
      if (made === canvas && stage === null) regained();
    });
  }

  return {
    canvas: () => canvas,
    load,
    /** Takes the map of the run; true where it is another than before. */
    follow(id: MapId): boolean {
      if (id === map?.id) return false;
      map = { id, landscape: mapLandscape(MAPS[id], deps.landscapes) };
      // Those that failed were for the map before; this one asks for its own.
      causes.delete("pictures-missing");
      return true;
    },
    /** The stage while it can draw. */
    stage: () => (causes.size === 0 ? stage : null),
    has: (cause: NotDrawnCause) => causes.has(cause),
    condition(): SceneCondition {
      if (causes.size > 0) return "not-drawn";
      return stage === null ? "waiting" : "drawn";
    },
    /** The line of the console for the first cause that holds, with nothing of the player (D-252). */
    line(): string {
      const [[code, kind] = []] = causes;
      return `scene-not-drawn kind=${String(kind)} code=${String(code)} place=view/scene-host.createSceneHost`;
    },
    /** Asks for the context first, so that a browser that has none is known before the pictures come. */
    prepare() {
      if (canvas === null) {
        canvas = deps.createCanvas();
        listen(canvas);
      }
      context ??= canvas.getContext("webgl2", STAGE_CONTEXT);
      if (context === null) hold("webgl-unavailable");
      load();
    },
    /** Gives up a stage of another map and opens that of this one once all it draws with is there. */
    open() {
      if (stage !== null && stageMap !== map?.id) release();
      if (stage !== null || causes.size > 0) return;
      if (!canvas || !context || !map) return;
      const pictures = set.of(map.landscape.kind);
      if (!pictures) return;
      const { id, landscape } = map;
      const parts = { canvas, context, pictures, landscape };
      stageMap = id;
      const opened = guard.run(() => {
        stage = deps.openStage({
          ...parts,
          look: deps.readLook(MAPS[id]),
          onLost: lost,
          onRegained: regained,
          onFailed: guard.report,
        });
        return stage;
      });
      // A stage that found its context lost has told so, which is the whole cause.
      const refused = opened !== null && opened.value === null;
      if (refused && !causes.has("context-lost")) hold("webgl-unavailable");
    },
    /** Gives the stage up for an error of the scene's code. */
    fail(error: unknown) {
      release();
      hold("scene-error", errorWords(error).kind);
    },
    /**
     * Drops every cause for a new try at an entry. A context still lost gives way to a new canvas, its
     * stage released first.
     */
    retry() {
      if (causes.has("context-lost")) {
        release();
        canvas?.remove();
        canvas = null;
        context = null;
      }
      causes.clear();
    },
  };
}

/**
 * Tells the screen once that the effect of a moment is over (D-322): by a timer at its end, so that no
 * frame has to be drawn then, and at once where it cannot play. A moment told of stands on its last
 * image from then on.
 */
function createMomentEnds(
  deps: SceneHostDeps,
  readings: ReturnType<typeof createReadings>,
  guard: ReturnType<typeof createGuard>,
  inSight: () => boolean,
) {
  const listeners = createListeners();
  let timed: MomentShown | null = null;

  function follow(): void {
    const moment = readings.playing();
    if (moment === null) return;
    let ends: number | null = null;
    if (inSight()) {
      const shown = guard.run(() => readings.shown());
      // A failure has told of the moment itself.
      if (shown === null) return;
      ends = shown.value?.momentEnds ?? null;
    }
    if (ends === null) {
      readings.endMoment();
      listeners.tell();
    } else if (timed !== moment) {
      timed = moment;
      deps.later(() => {
        if (timed === moment) timed = null;
        follow();
      }, ends - deps.now());
    }
  }

  return { follow, tell: listeners.tell, subscribe: listeners.subscribe };
}

export function createSceneHost(deps: SceneHostDeps): SceneHost {
  const readings = createReadings(deps.now, deps.reducedMotion.value);
  const sight = createSight(deps, { sight: draw, size: sizeChanged });
  const frames = createFrames(deps, draw);
  const guard = createGuard(fail);
  const drawing = createDrawing(deps, guard, conditionChanged);
  const ends = createMomentEnds(
    deps,
    readings,
    guard,
    () => !sight.hidden() && drawing.stage() !== null,
  );
  const snapshots = createListeners();
  const elementChanges = createListeners();
  let snapshot: SceneSnapshot = { condition: "waiting" };
  let elements: SceneElements | null = null;
  let drawnSize: StageSize | null = null;
  let unwatch = () => {};
  let latest: { state: GameState; events: readonly GameEvent[] } | null = null;
  /** The events of the reading being taken into the memory, none at other times. */
  let arriving = NO_EVENTS;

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
    const drawn = guard.run(() => {
      const shown = readings.shown();
      if (shown !== null) stage.draw(shown, size, shown.view);
      return shown;
    });
    if (drawn === null || drawn.value === null) return false;
    drawnSize = size;
    elements = drawn.value.elements;
    elementChanges.tell();
    return drawn.value.moves;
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
   * the components are told, so the still picture goes only where the scene stands already. Each change
   * into `not-drawn` writes one line.
   */
  function conditionChanged(): void {
    drawing.open();
    const canvas = drawing.canvas();
    if (drawing.stage() === null) canvas?.remove();
    else if (canvas !== null) sight.place()?.append(canvas);
    draw();
    ends.follow();
    const condition = drawing.condition();
    if (condition === snapshot.condition) return;
    if (condition === "not-drawn") console.error(drawing.line());
    snapshot = { condition };
    snapshots.tell();
  }

  /**
   * An error of the scene's code: the loop stops and the stage goes until the next entry. The memory is
   * dropped, so that the next try draws the moment then current as a first draw, which plays nothing.
   */
  function fail(error: unknown): void {
    if (drawing.has("scene-error")) return;
    drawing.fail(error);
    const cut = readings.playing() !== null || endEffectBegins(arriving);
    readings.forget();
    if (cut) ends.tell();
    conditionChanged();
  }

  /** Takes a reading into the memory; false where it brings nothing new or fails. */
  function take(state: GameState, events: readonly GameEvent[]): boolean {
    arriving = events;
    const taken = guard.run(() => readings.take(state, events));
    arriving = NO_EVENTS;
    return taken?.value === true;
  }

  /** Takes the map of the run of `state`, where it has one; null where that fails. */
  function followMap(state: GameState): { value: boolean } | null {
    const id = state.run?.mapId;
    return guard.run(() => id !== undefined && drawing.follow(id));
  }

  /** A new try of everything that failed, at an entry to the screen of a map run. */
  function tryAgain(): void {
    const failed = drawing.has("scene-error");
    drawing.retry();
    // A run read while a fault of the scene held may be of another map.
    if (latest !== null) followMap(latest.state);
    drawing.prepare();
    if (failed && latest !== null) take(latest.state, latest.events);
    conditionChanged();
  }

  /** Ends what runs, after the screen is told of a moment that cannot go on. */
  function endRuns(): void {
    ends.follow();
    readings.endRuns();
  }

  /** A change of the setting in either direction plays nothing again (D-317). */
  function motionChanged(): void {
    endRuns();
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
      tryAgain();
    },
    leave() {
      if (!sight.entered()) return;
      sight.setEntered(false);
      unwatch();
      endRuns();
      draw();
    },
    cover(covered) {
      sight.setCovered(covered);
      if (covered) endRuns();
      draw();
    },
    newGame() {
      readings.forget();
      latest = null;
      elements = null;
      elementChanges.tell();
      draw();
    },
    read(state, events) {
      const fresh = events !== latest?.events;
      latest = { state, events };
      if (drawing.has("scene-error")) {
        // Nothing of the scene's code runs before the next entry, so no effect will play.
        if (fresh && endEffectBegins(events)) ends.tell();
        return;
      }
      const moved = followMap(state);
      // Entering a map asks for its pictures; off the screen the next entry does.
      if (moved?.value && sight.entered()) drawing.load();
      if (moved === null || !take(state, events)) return;
      ends.follow();
      // An effect whose turn comes while the scene is hidden is overdue at the return (D-317).
      if (sight.hidden()) readings.endRuns();
      if (moved.value) conditionChanged();
      else draw();
    },
    attach(place) {
      sight.setPlace(place);
      conditionChanged();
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
    subscribeEffectEnd: ends.subscribe,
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
    readLook: (map) =>
      mapLook(view.getComputedStyle(page.documentElement), map),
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
