import { JOURNEY } from "./data/lands.js";
import type { ResourceId } from "./data/resources.js";
import { hexDistance, sameHex } from "./hex.js";
import { CAMP } from "./journey-tiles.js";
import { revealedTile, type JourneyWorld } from "./journey-world.js";
import type { Hex } from "./types.js";

export type JourneyWay = { tile: Hex; minutes: number; next: Hex };

/** The six tiles beside a tile, as steps from it, in the order that settles ties: row, then column. */
export const BESIDE: readonly Hex[] = [
  { q: 0, r: -1 },
  { q: 1, r: -1 },
  { q: -1, r: 0 },
  { q: 1, r: 0 },
  { q: -1, r: 1 },
  { q: 0, r: 1 },
];

/** Whether `a` wins a tie with `b`: the smaller row, then in one row the smaller column, which is q. */
export const comesBefore = (a: Hex, b: Hex): boolean =>
  a.r < b.r || (a.r === b.r && a.q < b.q);

/** The tiles beside `from` one step nearer to `goal`, each of which starts a shortest way (D-1166). */
const nearerBeside = (from: Hex, goal: Hex): Hex[] =>
  BESIDE.map(({ q, r }) => ({ q: from.q + q, r: from.r + r })).filter(
    (beside) => hexDistance(beside, goal) === hexDistance(from, goal) - 1,
  );

/**
 * Whether every shortest way from `from` to `goal` enters the tile of the camp, which ends a journey.
 * A way along a straight line of tiles is the only shortest one; off a line two of them share nothing
 * but their ends, so one passes the camp by. A way that sets off from the camp does not enter it.
 */
function campOnEveryWay(from: Hex, goal: Hex): boolean {
  if (sameHex(from, CAMP)) return false;
  if (sameHex(goal, CAMP)) return true;
  const straight =
    from.q === goal.q ||
    from.r === goal.r ||
    from.q + from.r === goal.q + goal.r;
  return (
    straight &&
    hexDistance(from, CAMP) + hexDistance(CAMP, goal) ===
      hexDistance(from, goal)
  );
}

/** The way to `tile` whose first step is `next`; as long as the distance, as nothing blocks one (D-1166). */
const wayBy = (from: Hex, tile: Hex, next: Hex | undefined): JourneyWay => ({
  tile,
  minutes: hexDistance(from, tile) * JOURNEY.stepMinutes,
  next: next ?? from,
});

export function wayToCamp(from: Hex): JourneyWay {
  return wayBy(from, CAMP, nearerBeside(from, CAMP)[0]);
}

/**
 * The way to the nearest of `goals` that `takes` accepts, or null with none. Of equally near ones it
 * takes one that can be reached without entering the camp, and only then the one of the smaller row and
 * column. The way itself passes the camp by wherever some shortest one does: its first step is one from
 * which the rest of the way still can (D-1166).
 */
function wayToNearest(
  from: Hex,
  goals: Iterable<Hex>,
  takes: (goal: Hex) => boolean = () => true,
): JourneyWay | null {
  let best: { goal: Hex; steps: number; throughCamp: boolean } | null = null;
  for (const goal of goals) {
    const steps = hexDistance(from, goal);
    if (best !== null && steps > best.steps) continue;
    const throughCamp = campOnEveryWay(from, goal);
    const wins =
      best === null ||
      steps < best.steps ||
      (throughCamp === best.throughCamp
        ? comesBefore(goal, best.goal)
        : best.throughCamp);
    // Asked last, since it may make the tile anew from the seed.
    if (wins && takes(goal)) best = { goal, steps, throughCamp };
  }
  if (best === null) return null;
  const { goal } = best;
  const nearer = nearerBeside(from, goal);
  const passingBy = nearer.find(
    (next) => !sameHex(next, CAMP) && !campOnEveryWay(next, goal),
  );
  return wayBy(from, goal, passingBy ?? nearer[0]);
}

/** The way to the nearest revealed tile on which a piece of each of `resources` lies (D-1230), if any does. */
export function wayToResources(
  world: JourneyWorld,
  from: Hex,
  resources: readonly ResourceId[],
): JourneyWay | null {
  return wayToNearest(from, world.revealed.values(), (at) => {
    const lying = revealedTile(world, at)?.resources ?? [];
    return resources.every((resource) =>
      lying.some(({ id, stock }) => id === resource && stock > 0),
    );
  });
}

export function wayToCampfire(
  from: Hex,
  campfires: readonly { at: Hex }[],
): JourneyWay | null {
  return wayToNearest(
    from,
    campfires.map(({ at }) => at),
  );
}
