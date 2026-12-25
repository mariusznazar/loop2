/**
 * The frame each cell of a row of the drawings page shows at a time, or the image of its described
 * movement or clip. The frame time is the scene timeline's (`FRAME_MS`); the death's rest and the frame of a sheet at a time are the page's own, since
 * the game plays its sheets by another formula. The page holds only which motion takes which. All cells
 * of a row share one clock and one period, the longest of them, so the same motion starts in all of them
 * together at every repetition; a shorter cell waits on its last frame. A described movement or a clip gives its
 * image by its own time, resting on its last image as a death does where it does not repeat.
 * Nothing runs when the module is imported.
 */
import type { TimedMovement } from "../sim/data/movements.js";
import { movementImage, movementLength } from "../view/scene-movement.js";
import { FRAME_MS } from "../view/scene-thing.js";
import type { DrawingCell, DrawingRow } from "./drawings-list.js";

/** How long a death rests on its last frame before it starts again, in milliseconds. */
const DEATH_REST_MS = 1000;

/** How long all frames of a creature's run and death take together, in milliseconds. */
const CREATURE_FAST_MS = 300;

/** The motions a creature plays through within `CREATURE_FAST_MS`; every other motion ticks at `FRAME_MS`. */
const CREATURE_FAST_MOTIONS: ReadonlySet<string> = new Set(["run", "death"]);

/** The sheet of a cell that shows frames: its number of frames and whether it stands on its first frame. */
function sheetOf(cell: DrawingCell): { frames: number; still: boolean } | null {
  if (!("drawing" in cell)) return null;
  if (cell.drawing.kind === "ready")
    return { frames: cell.drawing.columns.frames, still: false };
  if (cell.drawing.kind !== "sprite") return null;
  return { frames: cell.drawing.picture.frames, still: cell.drawing.still };
}

/**
 * The frame a sheet of `frames` frames shows after `elapsed` milliseconds, each frame lasting `perFrame`,
 * stopping on its last frame once the sheet has run through.
 */
function frameAt(frames: number, elapsed: number, perFrame: number): number {
  return Math.min(Math.floor(elapsed / perFrame), frames - 1);
}

/** How long each frame of a sheet of `frames` frames shows in this row, in milliseconds. */
function perFrameOf(row: DrawingRow, frames: number): number {
  return row.kind === "creatures" && CREATURE_FAST_MOTIONS.has(row.key)
    ? CREATURE_FAST_MS / frames
    : FRAME_MS;
}

/** The place in `images` of the image a described movement or a clip shows at `time`. */
function imageAt(
  movement: TimedMovement<{ beats?: number }>,
  time: number,
  reducedMotion: boolean,
): number {
  const { images, repeats } = movement;
  let clock: number | null = null;
  if (!reducedMotion) {
    clock = Math.max(0, time);
    if (!repeats) clock %= movementLength(movement) + DEATH_REST_MS;
  }
  return images.indexOf(movementImage(movement, clock));
}

/**
 * The frame of each cell of the row at `time`, in milliseconds from the start of its clock, in the order
 * of the cells. A death plays once and rests on its last frame before it starts again. Under reduced
 * motion a loop stands on its first frame and a death on its last. A cell with no sheet, such as a
 * background or a missing picture, and a still cell show frame 0. A cell of a described movement or a
 * clip gives the place of its image among its images.
 */
export function motionFrames(
  row: DrawingRow,
  time: number,
  reducedMotion: boolean,
): number[] {
  const sheets = row.cells.map(sheetOf);
  const rest = row.key === "death" ? DEATH_REST_MS : 0;
  const play = Math.max(
    0,
    ...row.cells.map((_, index) => {
      const sheet = sheets[index];
      return sheet === null ? 0 : sheet.frames * perFrameOf(row, sheet.frames);
    }),
  );
  const period = play > 0 ? play + rest : 0;
  const clock = period > 0 ? Math.max(0, time) % period : 0;
  return sheets.map((sheet, index) => {
    const cell = row.cells[index];
    if ("drawing" in cell && cell.drawing.kind === "movement")
      return imageAt(cell.drawing.movement, time, reducedMotion);
    if ("drawing" in cell && cell.drawing.kind === "clip")
      return imageAt(cell.drawing.clip, time, reducedMotion);
    if (sheet === null || sheet.still) return 0;
    if (reducedMotion) return rest > 0 ? sheet.frames - 1 : 0;
    return frameAt(sheet.frames, clock, perFrameOf(row, sheet.frames));
  });
}
