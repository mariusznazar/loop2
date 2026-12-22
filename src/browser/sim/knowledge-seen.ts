import type { GameState, KnowledgeSeen, Understanding } from "./types.js";

/** The lengths of the five counted lists of an Understanding, by the key of each list (D-531). */
export function understandingCounts(
  understanding: Understanding,
): KnowledgeSeen {
  return {
    trees: understanding.trees.length,
    actions: understanding.actions.length,
    conditions: understanding.conditions.length,
    items: understanding.items.length,
    creatures: understanding.creatures.length,
  };
}

/**
 * The game state at the player's entering of the screen Wiedza (D-531): each count set to the length
 * of its list. Where no list is longer than its count the very state given comes back, not a copy,
 * since the view's store sends no save for a result that is the state it holds (D-207).
 */
export function enterKnowledge(state: GameState): GameState {
  const counts = understandingCounts(state.understanding);
  const seen = state.knowledgeSeen;
  const grown =
    counts.trees > seen.trees ||
    counts.actions > seen.actions ||
    counts.conditions > seen.conditions ||
    counts.items > seen.items ||
    counts.creatures > seen.creatures;
  return grown ? { ...state, knowledgeSeen: counts } : state;
}
