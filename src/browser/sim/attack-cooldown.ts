import type { MapDef } from "./data/map-defs.js";
import { MAPS } from "./data/maps.js";
import type { Ground, MapRun } from "./types.js";

/** What the count of the quiet before an attack reads of a map run. */
type Quiet = Pick<MapRun, "minute" | "attackCooldownStart" | "lastCombat">;

/**
 * The game minutes left to the first minute in which an attacker of `cooldownMinutes` can be drawn; 0
 * from that minute on. The quiet is counted from the start of the map run or the end of the latest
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
 * Whether fewer than `minutes` game minutes are left to the first minute in which the map can draw an
 * attack (D-376): never on a map with no attacks and never on a journey; among several creatures the
 * shortest quiet counts.
 * `null` in a fight, whose last fight has no result yet, where there is nothing to ask about.
 * Draws nothing, so a seed gives the same attacks whether a program reads this or not.
 */
export function attackPossibleWithin(
  run: Quiet & Ground,
  minutes: number,
): boolean | null {
  if (run.lastCombat !== null && run.lastCombat.result === null) return null;
  if ("world" in run) return false;
  const map: MapDef = MAPS[run.mapId];
  return (map.attackers ?? []).some(
    (attacker) =>
      minutesToPossibleAttack(run, attacker.cooldownMinutes) < minutes,
  );
}
