// The state of the camp of a new game and of a character the camp has no entry of, and what a
// character leaves the camp with and brings back to it.
import { startingBody, startingNatureEnergy } from "./body.js";
import { mixSeed, streamState } from "./random.js";
import type {
  Camp,
  CampCharacter,
  CharacterId,
  GameState,
  MapRun,
} from "./types.js";

/** An extinguished campfire with no embers, nothing left in the chest, no entry and no line of the report. */
export function newCamp(): Camp {
  return {
    campfireMinutes: 0,
    emberMinutesLeft: 0,
    embersUsed: false,
    leaveAtLeast: {},
    characters: {},
    report: [],
  };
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
    cookingRandom: streamState(seed, "cooking"),
    dressingRandom: streamState(seed, "dressing"),
    dish: null,
    current: null,
    stop: null,
  };
}

function withCampCharacter(
  state: GameState,
  characterId: CharacterId,
  entry: CampCharacter,
): GameState {
  const characters = { ...state.camp.characters, [characterId]: entry };
  return { ...state, camp: { ...state.camp, characters } };
}

/**
 * The state with the character back at the camp from `run`, a completed map run: the camp takes the
 * run's satiety and nature energy. After any other run the values the character left with stand.
 */
export function returnedToCamp(
  state: GameState,
  characterId: CharacterId,
  run: Pick<MapRun, "body" | "natureEnergy">,
): GameState {
  return withCampCharacter(state, characterId, {
    ...campCharacterOf(state, characterId),
    satiety: run.body.satiety,
    natureEnergy: run.natureEnergy,
  });
}

/**
 * The state with the character gone from the camp: its action broken off, so only the time spent on
 * it is lost, since ingredients leave the chest where an action ends, and its dish gone for good,
 * since no dish of the camp goes into a map run (D-1005).
 */
export function leftCamp(
  state: GameState,
  characterId: CharacterId,
): GameState {
  if (!Object.hasOwn(state.camp.characters, characterId)) return state;
  return withCampCharacter(state, characterId, {
    ...state.camp.characters[characterId],
    dish: null,
    current: null,
    stop: null,
  });
}
