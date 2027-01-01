/**
 * The drawing side of the scene of a map run or a journey: what the scene's host asks of it and what
 * it reports back. It receives a whole description each time and knows nothing of the game, so what
 * the scene shows can be checked without drawing it (D-550). It takes no time and no random number of
 * its own, so one instant always gives one picture (D-554). three.js is imported here and in the files
 * `stage-*.ts` alone.
 */
import { Scene, WebGLRenderer, setConsoleFunction } from "three";
import { SCENE } from "../sim/data/scene.js";
import type { SceneKind, SceneLayout } from "../sim/data/scene-landscape.js";
import { USUAL_VIEW, type ViewRect } from "./scene-closer-view.js";
import type { SceneLook } from "./scene-look.js";
import type { SceneShown } from "./scene-timeline.js";
import { opacitiesOf } from "./scene-passage.js";
import { createStageCamera, frameCamera } from "./stage-camera.js";
import { createFinish } from "./stage-finish.js";
import { addLandscape } from "./stage-landscape.js";
import { addLight, drawShadows } from "./stage-light.js";
import { createOverlay } from "./stage-overlay.js";
import { addStars } from "./stage-stars.js";
import { addThings } from "./stage-things.js";
import { addWeather } from "./stage-weather.js";

/** What the canvas is asked for with its context: it is opaque, and no edge of a pixel is smoothed. */
export const STAGE_CONTEXT: WebGLContextAttributes = {
  alpha: false,
  antialias: false,
};

/** The size of the scene in the page, in CSS pixels, and how many pixels of the screen one of them has. */
export type StageSize = { width: number; height: number; density: number };

/**
 * The pictures the stage is given, each under the `href` of its sprite: those common to every scene and
 * those of the kind of place it draws.
 */
export type StagePictures = ReadonlyMap<string, HTMLImageElement>;

/** The landscape the stage draws: the layout of one map and the kind of place it is of. */
export type StageLandscape = { kind: SceneKind; layout: SceneLayout };

/** A landscape with the look of its light and its weather. */
export type StagePlace = { landscape: StageLandscape; look: SceneLook };

export type StageParts = StagePlace & {
  canvas: HTMLCanvasElement;
  context: WebGL2RenderingContext;
  pictures: StagePictures;
  /** The further places the picture can pass into, as on a journey those of the other lands (D-1490). */
  others?: readonly StagePlace[];
  /** The context is lost: nothing can be drawn until `onRegained`. */
  onLost: () => void;
  /** The context is back and the stage draws again; the canvas is empty until the next `draw`. */
  onRegained: () => void;
  /** The stage cannot go on, for an error that no call of it threw. */
  onFailed: (error: unknown) => void;
};

export type Stage = {
  /**
   * Draws one instant, as a picture that stands until the next call: the rectangle `view` of the scene on
   * the whole canvas, and the whole frame without one. `shares` says how much of the picture each place
   * makes, the one the stage is opened with first and then its `others`; they make 1 together, and
   * without them the first stands alone.
   */
  draw: (
    shown: SceneShown,
    size: StageSize,
    view?: ViewRect,
    shares?: readonly number[],
  ) => void;
  /** Gives back all the stage holds of the graphics card; it neither draws nor reports after it. */
  release: () => void;
};

/** Opens a stage on a canvas; null where it cannot draw on it. */
export type StageOpener = (parts: StageParts) => Stage | null;

/** A shader the browser could not compile, which the library tells of and does not throw. */
class StageShaderError extends Error {
  constructor() {
    super("A shader of the scene does not compile.");
    this.name = "StageShaderError";
  }
}

/**
 * The library's news of the context would stand beside the game's own line of the console (D-551), so
 * its messages of the level `log` are dropped; its warnings and errors stay.
 */
function dropLogs(): void {
  setConsoleFunction((level, message, ...rest) => {
    if (level !== "log") console[level](message, ...rest);
  });
}

/** Tells of a shader that does not compile, with the browser's words the library would have written. */
function watchShaders(
  renderer: WebGLRenderer,
  onFailed: StageParts["onFailed"],
): void {
  renderer.debug.onShaderError = (context, program, vertex, fragment) => {
    // A lost context answers for a good shader as for a bad one.
    if (context.isContextLost()) return;
    console.error(
      "THREE.WebGLProgram: Shader Error",
      context.getProgramInfoLog(program),
      context.getShaderInfoLog(vertex),
      context.getShaderInfoLog(fragment),
    );
    onFailed(new StageShaderError());
  };
}

/**
 * One place with everything that stands in it, a scene of its own. The things are in each of them at the
 * same pixels, so where two places are laid one over the other the things stay sharp and only the light on
 * them passes with the landscape (D-1490).
 */
function standPlace({
  pictures,
  look,
  landscape,
}: Pick<StageParts, "pictures"> & StagePlace) {
  const scene = new Scene();
  const weather = addWeather(scene, look);
  const { bend } = weather;
  const releaseStars = addStars(scene, look);
  const releaseLandscape = addLandscape(scene, {
    pictures,
    look,
    landscape,
    bend,
  });
  const things = addThings(scene, { pictures, look });
  const light = addLight(scene, { look, landscape });
  return {
    scene,
    look,
    show: (shown: SceneShown, pixel: number, view: ViewRect) => {
      things.show(shown, pixel, view);
      weather.show(shown, pixel, view);
      light.show(shown);
    },
    release() {
      releaseStars();
      releaseLandscape();
      things.release();
      weather.release();
      light.release();
    },
  };
}

/** The share of each place where none are given: the first alone. */
const FIRST_ALONE: readonly number[] = [1];

export const openStage: StageOpener = (parts) => {
  const { canvas, context, onLost, onRegained, onFailed } = parts;
  if (context.isContextLost()) {
    // Lost while no stage stood on it. Told as a loss, so that the next entry takes a new canvas.
    onLost();
    return null;
  }
  // Made before the renderer: where a picture is missing, nothing is held yet on the graphics card.
  const { pictures, others = [] } = parts;
  const stood = [parts, ...others].map(({ look, landscape }) =>
    standPlace({ pictures, look, landscape }),
  );
  const camera = createStageCamera();
  dropLogs();
  const renderer = new WebGLRenderer({ canvas, context });
  drawShadows(renderer);
  watchShaders(renderer, onFailed);
  const places = stood.map((place) => ({
    ...place,
    finish: createFinish(renderer, place.look),
  }));
  const overlay = createOverlay(renderer, parts.look);
  let drawnSize: StageSize | null = null;
  /** Whether every place has been drawn since the context came. */
  let allDrawn = false;

  /** Fits the canvas to the pixels of the screen; a change of its size empties it. */
  function fit(size: StageSize): void {
    const { width, height, density } = size;
    if (
      width === drawnSize?.width &&
      height === drawnSize.height &&
      density === drawnSize.density
    )
      return;
    drawnSize = size;
    renderer.setPixelRatio(density);
    // The stylesheet gives the canvas its size in the page.
    renderer.setSize(width, height, false);
    for (const { finish } of places) finish.fit();
  }

  /** Everything on the graphics card is made anew, so the finish is asked again whether it can work. */
  function regained(): void {
    drawnSize = null;
    allDrawn = false;
    onRegained();
  }

  // After the library's own listeners, which make its state anew before `onRegained` draws.
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", regained);

  return {
    draw(shown, size, view = USUAL_VIEW, shares = FIRST_ALONE) {
      fit(size);
      const pixel = canvas.width / SCENE.width;
      frameCamera(camera, view);
      const drawPlace = (
        { scene, finish, show }: (typeof places)[number],
        opacity: number,
      ) => {
        show(shown, pixel, view);
        finish.draw(scene, camera, shown.strengths, view, opacity);
      };
      const opacities = opacitiesOf(shares);
      // The first drawing of a place compiles its shaders and sends its pictures, which would hold up the
      // passage at the border, so all are drawn with the first picture, which then covers them.
      if (!allDrawn)
        places.forEach((place, index) => {
          if (opacities[index] == null) drawPlace(place, 1);
        });
      allDrawn = true;
      places.forEach((place, index) => {
        const opacity = opacities[index];
        if (opacity != null) drawPlace(place, opacity);
      });
      overlay.draw(shown);
    },
    release() {
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", regained);
      for (const place of places) {
        place.release();
        place.finish.release();
      }
      overlay.release();
      // The next stage may open on this canvas and context, so the context is put back as it was given
      // and is not lost on purpose.
      renderer.resetState();
      renderer.dispose();
    },
  };
};
