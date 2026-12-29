import type { MapId } from "./data/maps.js";
import type { CharacterId, EarningLoop, GameState, MapRun } from "./types.js";

/** The map run of an earning loop, or null while the loop waits before its next one (D-241). Pure. */
export function runOfLoop(loop: EarningLoop): MapRun | null {
  return loop.run;
}

/**
 * Whether the character is at the camp: neither on the map run of its earning loop nor the character of
 * the manual map run the game holds, so one whose loop waits is at the camp (D-447, D-179). Pure.
 */
export function isAtCamp(state: GameState, characterId: CharacterId): boolean {
  const loop = state.loops[characterId];
  return (
    (loop === undefined || runOfLoop(loop) === null) &&
    state.run?.character.id !== characterId
  );
}

/** The map the earning loop goes to, on it now or once its wait ends. Pure. */
export function mapOfLoop(loop: EarningLoop): MapId {
  return loop.run === null ? loop.waiting.mapId : loop.run.mapId;
}
