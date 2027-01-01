/**
 * The arrow to the camp on the drawings of a journey (D-1476), as plain data: a shaft with an open head
 * that starts at the edge of the character's tile and points straight at the camp, as the crow flies.
 * It is one polygon, so its outline runs around the whole of it. Pure, no DOM.
 */
import { hexCenter } from "../sim/hex.js";
import { CAMP, tilesToCamp } from "../sim/journey-tiles.js";
import type { Hex } from "../sim/types.js";
import { SURROUNDINGS_STEPS } from "./tile-list.js";

/** The sizes of the arrow, each as a multiple of the radius of a tile. */
const START = 1.05;
const TIP = 2.9;
const HALF_THICKNESS = 0.085;
const BARB = 0.62;
/** The angle between the shaft and each of the two lines of the head. */
const HEAD_ANGLE = (35 * Math.PI) / 180;

/** The corners of the upper half of an arrow that lies along the x axis, from its start to its tip. */
function upperHalf(size: number): [number, number][] {
  const half = HALF_THICKNESS * size;
  const tip = TIP * size;
  const barb = BARB * size;
  const [cos, sin] = [Math.cos(HEAD_ANGLE), Math.sin(HEAD_ANGLE)];
  const outer: [number, number] = [tip - barb * cos, barb * sin];
  return [
    [START * size, half],
    // Where the inner edge of the line of the head meets the shaft.
    [tip - 2 * half * sin - (half * (1 + 2 * cos) * cos) / sin, half],
    [outer[0] - 2 * half * sin, outer[1] - 2 * half * cos],
    outer,
    [tip, 0],
  ];
}

/**
 * The points of the arrow of a character on the tile `from`, drawn with tiles of the radius `size`
 * around the camp; null while the camp is within the surroundings the small drawing shows, where its
 * campfire is seen.
 */
export function campArrow(from: Hex, size: number): string | null {
  if (tilesToCamp(from) <= SURROUNDINGS_STEPS) return null;
  const centre = hexCenter(from, size);
  const camp = hexCenter(CAMP, size);
  const way = Math.hypot(camp.x - centre.x, camp.y - centre.y);
  const [x, y] = [(camp.x - centre.x) / way, (camp.y - centre.y) / way];
  const upper = upperHalf(size);
  const lower = upper
    .slice(0, -1)
    .reverse()
    .map(([along, aside]): [number, number] => [along, -aside]);
  return [...upper, ...lower]
    .map(
      ([along, aside]) =>
        `${centre.x + along * x - aside * y},${centre.y + along * y + aside * x}`,
    )
    .join(" ");
}
