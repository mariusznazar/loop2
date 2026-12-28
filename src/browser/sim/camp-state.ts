// The state of the camp of a new game and of a character the camp has no entry of.
import { startingBody, startingNatureEnergy } from "./body.js";
import { mixSeed, streamState } from "./random.js";
import type { Camp, CampCharacter, CharacterId, GameState } from "./types.js";

/** An extinguished campfire, nothing left in the chest, no entry and no line of the report. */
export function newCamp(): Camp {
  return { campfireMinutes: 0, leaveAtLeast: {}, characters: {}, report: [] };
}

/**
 * The camp's entry of the character or, where it has none, the one it would start with: full, doing
 * nothing, with a camp seed of its own. So neither a new character nor an older saved game state
 * needs an entry written.
 */
export function campCharacterOf(
  state: Pick<GameState, "camp" | "madeAtMs">,
  characterId: CharacterId,
): CampCharacter {
  if (Object.hasOwn(state.camp.characters, characterId))
    return state.camp.characters[characterId];
  const seed = mixSeed(characterId, state.madeAtMs);
  return {
    satiety: startingBody().satiety,
    natureEnergy: startingNatureEnergy(),
    seed,
    pieceRandom: streamState(seed, "piece"),
    flintRandom: streamState(seed, "sparing"),
    current: null,
    stop: null,
  };
}
