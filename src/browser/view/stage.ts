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

export type StageParts = {
  canvas: HTMLCanvasElement;
  context: WebGL2RenderingContext;
  pictures: StagePictures;
  look: SceneLook;
  landscape: StageLandscape;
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
   * the whole canvas, and the whole frame without one.
   */
  draw: (shown: SceneShown, size: StageSize, view?: ViewRect) => void;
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

export const openStage: StageOpener = (parts) => {
  const { canvas, context, onLost, onRegained, onFailed } = parts;
  if (context.isContextLost()) {
    // Lost while no stage stood on it. Told as a loss, so that the next entry takes a new canvas.
    onLost();
    return null;
  }
  // Made before the renderer: where a picture is missing, nothing is held yet on the graphics card.
  const scene = new Scene();
  const weather = addWeather(scene, parts.look);
  const { bend } = weather;
  const releaseStars = addStars(scene, parts.look);
  const releaseLandscape = addLandscape(scene, { ...parts, bend });
  const things = addThings(scene, parts);
  const light = addLight(scene, parts);
  const camera = createStageCamera();
  dropLogs();
  const renderer = new WebGLRenderer({ canvas, context });
  drawShadows(renderer);
  watchShaders(renderer, onFailed);
  const finish = createFinish(renderer, parts.look);
  const overlay = createOverlay(renderer, parts.look);
  let drawnSize: StageSize | null = null;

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
    finish.fit();
  }

  /** Everything on the graphics card is made anew, so the finish is asked again whether it can work. */
  function regained(): void {
    drawnSize = null;
    onRegained();
  }

  // After the library's own listeners, which make its state anew before `onRegained` draws.
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", regained);

  return {
    draw(shown, size, view = USUAL_VIEW) {
      fit(size);
      const pixel = canvas.width / SCENE.width;
      frameCamera(camera, view);
      things.show(shown, pixel, view);
      weather.show(shown, pixel, view);
      light.show(shown);
      finish.draw(scene, camera, shown.strengths, view);
      overlay.draw(shown);
    },
    release() {
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", regained);
      releaseStars();
      releaseLandscape();
      things.release();
      weather.release();
      light.release();
      finish.release();
      overlay.release();
      // The next stage may open on this canvas and context, so the context is put back as it was given
      // and is not lost on purpose.
      renderer.resetState();
      renderer.dispose();
    },
  };
};
