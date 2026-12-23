/**
 * The drawing side of the scene of a map run: what the scene's host asks of it and what it reports
 * back. It receives a whole description each time and knows nothing of the game, so what the scene
 * shows can be checked without drawing it (D-550).
 */
import type { SceneLook } from "./scene-look.js";
import type { SceneShown } from "./scene-timeline.js";

/** What the canvas is asked for with its context: it is opaque, and no edge of a pixel is smoothed. */
export const STAGE_CONTEXT: WebGLContextAttributes = {
  alpha: false,
  antialias: false,
};

/** The size of the scene in the page, in CSS pixels, and how many pixels of the screen one of them has. */
export type StageSize = { width: number; height: number; density: number };

/** The whole set of pictures of the scene, each under the `href` of its sprite. */
export type StagePictures = ReadonlyMap<string, HTMLImageElement>;

export type StageParts = {
  canvas: HTMLCanvasElement;
  context: WebGL2RenderingContext;
  pictures: StagePictures;
  look: SceneLook;
  /** The context is lost: nothing can be drawn until `onRegained`. */
  onLost: () => void;
  /** The context is back and the stage draws again; the canvas is empty until the next `draw`. */
  onRegained: () => void;
  /** The stage cannot go on, for an error that no call of it threw. */
  onFailed: (error: unknown) => void;
};

export type Stage = {
  /** Draws one instant, as a picture that stands until the next call. */
  draw: (shown: SceneShown, size: StageSize) => void;
  /** Gives back all the stage holds of the graphics card; it neither draws nor reports after it. */
  release: () => void;
};

/** Opens a stage on a canvas; null where it cannot draw on it. */
export type StageOpener = (parts: StageParts) => Stage | null;

export const openStage: StageOpener = () => null;
