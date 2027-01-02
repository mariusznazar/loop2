/**
 * The layers of a figure on a two-dimensional canvas (D-711), at their own pixels, each cell mirrored
 * first and turned after. Nothing runs when the module is imported.
 */
import type { QuarterTurns } from "../sim/data/figure-parts.js";
import type { FigureLayer } from "./scene-figure.js";
import { spriteOf } from "./scene-sprite.js";

/** A matrix of the pen, in the order `setTransform` takes it. */
type Matrix = [number, number, number, number, number, number];

/**
 * The placing of a cell of the pen, with its left and top edges as turned at `x`, `y`, for each count of
 * quarter turns against the clock. Written out in whole numbers, so that no pixel is blended.
 */
const TURNED: Record<
  QuarterTurns,
  (x: number, y: number, width: number, height: number) => Matrix
> = {
  0: (x, y) => [1, 0, 0, 1, x, y],
  1: (x, y, width) => [0, -1, 1, 0, x, y + width],
  2: (x, y, width, height) => [-1, 0, 0, -1, x + width, y + height],
  3: (x, y, _width, height) => [0, 1, -1, 0, x + height, y],
};

/** The matrix that mirrors a cell `width` wide within itself and then places it by `matrix`. */
const mirror = ([a, b, c, d, e, f]: Matrix, width: number): Matrix => [
  -a,
  -b,
  c,
  d,
  e + a * width,
  f + b * width,
];

/**
 * Draws the layers from the back to the front, `left` and `top` pixels from the corner of the canvas,
 * and leaves the pen with no transform. `pictures` holds the picture of every layer under its URL.
 */
export function drawLayers(
  pen: CanvasRenderingContext2D,
  layers: readonly FigureLayer[],
  pictures: ReadonlyMap<string, CanvasImageSource>,
  left = 0,
  top = 0,
): void {
  pen.imageSmoothingEnabled = false;
  for (const { picture, cell, x, y, turns, mirrored } of layers) {
    const { width, height, frames } = picture;
    const placed = TURNED[turns](left + x, top + y, width, height);
    pen.setTransform(...(mirrored ? mirror(placed, width) : placed));
    pen.drawImage(
      pictures.get(spriteOf(picture).href)!,
      (cell % frames) * width,
      Math.floor(cell / frames) * height,
      width,
      height,
      0,
      0,
      width,
      height,
    );
  }
  pen.resetTransform();
}
