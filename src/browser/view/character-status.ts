import { MAPS } from "../sim/data/maps.js";
import { runOfLoop } from "../sim/loop-state.js";
import type { CharacterId, GameState } from "../sim/types.js";
import { campLine } from "./camp-lines.js";

/**
 * Whether the character is at the camp (D-447): neither on the map run of an earning loop nor the
 * character of the manual map run the game holds. A character whose earning loop waits for its whole
 * set (D-179) is at the camp, and so is one whose loop was stopped. Being at the camp does not say the
 * character can be sent, which `takesPick` answers. Pure.
 */
export function inCamp(state: GameState, characterId: CharacterId): boolean {
  const loop = state.loops[characterId];
  return (
    (loop === undefined || runOfLoop(loop) === null) &&
    (state.run === null || state.run.character.id !== characterId)
  );
}

/**
 * The first line of the frame of what a character does, on the screen Postać and on its card on
 * Siedziba (D-447): the line of the camp, `campLine`, where the character is at the camp (`inCamp`),
 * which a character whose earning loop waits is; „Przejście:
 * {mapa} · minuta {m}” while its manual map run goes on or waits in a pause, ended by „ · postać
 * zginęła” or „ · mapa rozwiązana” once the map run has ended and waits for „Restart” or „Zakończ”, the
 * minute being the one the clock in the header of that map run writes; and null for a character on the
 * map run of an earning loop, whose frame holds the line of the earning loop in its place (D-244). Pure.
 */
export function statusLine(
  state: GameState,
  characterId: CharacterId,
): string | null {
  if (inCamp(state, characterId)) return campLine(state, characterId);
  if (state.loops[characterId] !== undefined) return null;
  const run = state.run;
  // Not in the camp, so the character is the map run's; the check narrows the type.
  if (run === null) return null;
  const minute = run.death?.minute ?? run.completion?.minute ?? run.minute;
  const line = `Przejście: ${MAPS[run.mapId].name} · minuta ${minute}`;
  if (run.death !== null) return `${line} · postać zginęła`;
  if (run.completion !== null) return `${line} · mapa rozwiązana`;
  return line;
}
