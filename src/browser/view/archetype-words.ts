import { ARCHETYPES, type ArchetypeId } from "../sim/data/archetypes.js";
import type { GameState } from "../sim/types.js";
import { capitalized } from "./capitalized.js";

/** The word of an archetype in the game's sentences, in lower case and with a capital first letter. */
export type ArchetypeWords = { lower: string; capital: string };

// One object per archetype, so the same word is the same object each time: a memo keyed on it holds
// while the game is drawn again (D-382).
const WORDS = Object.fromEntries(
  Object.entries(ARCHETYPES).map(([id, def]) => [
    id,
    { lower: def.word, capital: capitalized(def.word) },
  ]),
) as Record<ArchetypeId, ArchetypeWords>;

/** The words of an archetype, read from its data. */
export function archetypeWords(archetype: ArchetypeId): ArchetypeWords {
  return WORDS[archetype];
}

/**
 * The words of the character of the map run in `state`, taken from the team's character that the run
 * names. A run without its character is a state the game never holds, so it stops here rather than
 * naming another archetype.
 */
export function runnerWords(state: GameState): ArchetypeWords {
  const run = state.run;
  if (run === null) throw new Error("runnerWords: no map run is in progress");
  const runner = state.team.characters.find(
    (character) => character.id === run.character.id,
  );
  if (runner === undefined)
    throw new Error(`runnerWords: no team character ${run.character.id}`);
  return archetypeWords(runner.archetypeId);
}
