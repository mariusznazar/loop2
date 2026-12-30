import { JOURNEY } from "./data/lands.js";
import type { ResourceId } from "./data/resources.js";
import { hexDistance } from "./hex.js";
import { CAMP } from "./journey-tiles.js";
import { revealedTile, type JourneyWorld } from "./journey-world.js";
import type { Hex } from "./types.js";

export type JourneyWay = { tile: Hex; minutes: number; next: Hex };

/** The six tiles beside a tile, as steps from it, in the order that settles ties: row, then column. */
const BESIDE: readonly Hex[] = [
  { q: 0, r: -1 },
  { q: 1, r: -1 },
  { q: -1, r: 0 },
  { q: 1, r: 0 },
  { q: -1, r: 1 },
  { q: 0, r: 1 },
];

/** Whether `a` wins a tie with `b`: the smaller row, then in one row the smaller column, which is q. */
const comesBefore = (a: Hex, b: Hex): boolean =>
  a.r < b.r || (a.r === b.r && a.q < b.q);

/**
 * The way to a tile. A world of a journey has no obstacles and a way leads over unrevealed tiles too
 * (D-1166), so it is as long as the distance and every neighbour one step nearer starts one.
 */
function wayTo(from: Hex, tile: Hex): JourneyWay {
  const steps = hexDistance(from, tile);
  const next =
    BESIDE.map(({ q, r }) => ({ q: from.q + q, r: from.r + r })).find(
      (beside) => hexDistance(beside, tile) === steps - 1,
    ) ?? from;
  return { tile, minutes: steps * JOURNEY.stepMinutes, next };
}

export function wayToCamp(from: Hex): JourneyWay {
  return wayTo(from, CAMP);
}

/** The way to the nearest revealed tile that holds a piece of the resource, if any does. */
export function wayToResource(
  world: JourneyWorld,
  from: Hex,
  resource: ResourceId,
): JourneyWay | null {
  let goal: Hex | null = null;
  let steps = Infinity;
  for (const at of world.revealed.values()) {
    const distance = hexDistance(from, at);
    const wins =
      distance < steps ||
      (distance === steps && goal !== null && comesBefore(at, goal));
    if (!wins) continue;
    const holds = revealedTile(world, at)?.resources.some(
      ({ id, stock }) => id === resource && stock > 0,
    );
    if (!holds) continue;
    goal = at;
    steps = distance;
  }
  return goal && wayTo(from, goal);
}
