// When an attack can come and who it is: the quiet before one, the attackers of the place where a run
// stands, and the draw among them.
import type { CreatureId } from "./data/creatures.js";
import { JOURNEY, LANDS } from "./data/lands.js";
import type { MapAttackerDef, MapDef } from "./data/map-defs.js";
import { MAPS } from "./data/maps.js";
import { journeyStanding } from "./journey-tiles.js";
import { nextRandom } from "./random.js";
import type { ActiveCombat, Ground, MapRun, RunBody } from "./types.js";

/** What the count of the quiet before an attack reads of a run. */
type Quiet = Pick<MapRun, "minute" | "attackCooldownStart" | "lastCombat">;

/** What says where a run stands: its ground, and on a journey the tile its character is on. */
type Place = Ground & Pick<RunBody, "character">;

/**
 * The game minutes left to the first minute in which an attacker of `cooldownMinutes` can be drawn; 0
 * from that minute on. The quiet is counted from the start of the run or the end of the latest
 * encounter and lasts until more than the whole cooldown has passed, or more than half of it after a
 * flight by „Podmuch” (D-142).
 */
export function minutesToPossibleAttack(
  run: Quiet,
  cooldownMinutes: number,
): number {
  const fled = run.lastCombat?.result?.outcome === "characterFled";
  const quiet = fled ? cooldownMinutes / 2 : cooldownMinutes;
  const first = run.attackCooldownStart + Math.floor(quiet) + 1;
  return Math.max(0, first - run.minute);
}

/**
 * The quiet of an opponent of a journey on a tile `tiles` from the camp: shorter the farther it is, down
 * to the shortest one of the data, which makes no quiet longer than its own.
 */
function quietAt(cooldownMinutes: number, tiles: number): number {
  const { quietShorterPerTile, shortestQuietMinutes } = JOURNEY;
  return Math.max(
    Math.min(cooldownMinutes, shortestQuietMinutes),
    cooldownMinutes - quietShorterPerTile * tiles,
  );
}

/**
 * Who can attack where a run stands: on a game map the attackers of `map`, the data of the map the run
 * is on, and on a journey those of the land of the character's tile whose distance from the camp it has
 * reached, each with its quiet there (D-1162).
 */
function attackersHere(
  run: Place,
  map: MapDef | null,
): readonly MapAttackerDef[] {
  if (!("world" in run)) {
    const here: MapDef = map ?? MAPS[run.mapId];
    return here.attackers ?? [];
  }
  const { land, tilesToCamp } = journeyStanding(run);
  return LANDS[land].attackers
    .filter(({ fromTile }) => fromTile <= tilesToCamp)
    .map(({ id, chancePerMinute, cooldownMinutes }) => ({
      id,
      chancePerMinute,
      cooldownMinutes: quietAt(cooldownMinutes, tilesToCamp),
    }));
}

/**
 * The attack of the run's game minute, or none. The attack stream is drawn only where an attacker's
 * quiet has passed. The chances of those add, so that at most one attacks, each in proportion to its
 * own. An attack on a journey holds the distance from the camp where it began, which gives the numbers
 * of its creature to its end (D-1162).
 */
export function drawAttack(
  run: Quiet & Place & Pick<RunBody, "attackRandom">,
  map: MapDef | null,
): {
  attackRandom: number;
  attack: Pick<ActiveCombat, "creatureId" | "tilesToCamp"> | null;
} {
  const ready = attackersHere(run, map).filter(
    ({ cooldownMinutes }) =>
      minutesToPossibleAttack(run, cooldownMinutes) === 0,
  );
  if (ready.length === 0) {
    return { attackRandom: run.attackRandom, attack: null };
  }
  const draw = nextRandom(run.attackRandom);
  let below = 0;
  let creatureId: CreatureId | null = null;
  for (const attacker of ready) {
    below += attacker.chancePerMinute;
    if (draw.value < below) {
      creatureId = attacker.id;
      break;
    }
  }
  return {
    attackRandom: draw.state,
    attack: creatureId && {
      creatureId,
      ...("world" in run && {
        tilesToCamp: journeyStanding(run).tilesToCamp,
      }),
    },
  };
}

/**
 * Whether fewer than `minutes` game minutes are left to the first minute in which an attack can be drawn
 * where the run stands (D-376): never where nobody attacks; among several creatures the shortest quiet
 * counts. `null` in a fight, whose last fight has no result yet, where there is nothing to ask about.
 * Draws nothing, so a seed gives the same attacks whether a program reads this or not.
 */
export function attackPossibleWithin(
  run: Quiet & Place,
  minutes: number,
): boolean | null {
  if (run.lastCombat !== null && run.lastCombat.result === null) return null;
  return attackersHere(run, null).some(
    (attacker) =>
      minutesToPossibleAttack(run, attacker.cooldownMinutes) < minutes,
  );
}
