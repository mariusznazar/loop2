import type { MapId } from "./data/maps.js";
import { mapRunEnded } from "./run-end.js";
import type { CharacterId, EarningLoop, GameState, MapRun } from "./types.js";

/** The map run of an earning loop, or null while the loop waits before its next one (D-241). Pure. */
export function runOfLoop(loop: EarningLoop): MapRun | null {
  return loop.run;
}

/** Whether the journey the game holds, going on, paused or ended, is the one of this character. Pure. */
export function isOnJourney(
  state: GameState,
  characterId: CharacterId,
): boolean {
  return state.journey?.character.id === characterId;
}

/** Whether the journey of this character goes on, paused or not: the game holds it and it has not ended. Pure. */
export function journeyGoesOn(
  state: GameState,
  characterId: CharacterId,
): boolean {
  return isOnJourney(state, characterId) && !mapRunEnded(state.journey!);
}

/**
 * Whether the character is at the camp: on no journey, neither on the map run of its earning loop nor
 * the character of the manual map run the game holds, so one whose loop waits is at the camp (D-447,
 * D-179). Pure.
 */
export function isAtCamp(state: GameState, characterId: CharacterId): boolean {
  const loop = state.loops[characterId];
  return (
    (loop === undefined || runOfLoop(loop) === null) &&
    state.run?.character.id !== characterId &&
    !isOnJourney(state, characterId)
  );
}

/** The map the earning loop goes to, on it now or once its wait ends. Pure. */
export function mapOfLoop(loop: EarningLoop): MapId {
  return loop.run === null ? loop.waiting.mapId : loop.run.mapId;
}
