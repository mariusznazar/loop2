import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { CAMPFIRE } from "../../dist/browser/sim/data/campfire.js";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { FURNACE } from "../../dist/browser/sim/data/furnace.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
import { newGame } from "../../dist/browser/sim/game.js";
import { newUnderstanding } from "../../dist/browser/sim/understanding.js";

/**
 * An Understanding that holds everything the data lists: every action, every condition, every
 * item, the campfire, the furnace and every archetype. Read from the data, so it stays full as the data grows.
 */
export function fullUnderstanding() {
  return {
    trees: Object.keys(SKILLS),
    actions: Object.keys(ACTIONS),
    conditions: Object.keys(CONDITIONS),
    items: [...Object.keys(ITEMS), CAMPFIRE.id, FURNACE.id],
    creatures: Object.keys(CREATURES),
    archetypes: Object.keys(ARCHETYPES),
  };
}

/**
 * The six lists of an Understanding or of a discovery, each empty unless the caller names it. A test
 * that names only the lists it needs stays the same when a new list joins them.
 */
function withEmptyLists(lists) {
  return {
    actions: [],
    conditions: [],
    items: [],
    trees: [],
    creatures: [],
    archetypes: [],
    ...lists,
  };
}

/**
 * An Understanding of the lists named in `lists`; the lists it leaves out are empty, but for the
 * archetypes, which are those of a new game.
 */
export function completeUnderstanding(lists = {}) {
  const { archetypes } = newUnderstanding();
  return withEmptyLists({ archetypes, ...lists });
}

/** What a discovery revealed, from the lists named in `lists`; the lists it leaves out are empty. */
export function completeRevelation(lists = {}) {
  return withEmptyLists(lists);
}

/** A new game whose Understanding holds everything: the start of a test of the other rules. */
export function newKnowingGame() {
  return { ...newGame(), understanding: fullUnderstanding() };
}

/**
 * The game state with the first map, Skraj lasu, solved: the state from which Las, the map that
 * Skraj lasu opens, can be sent to (D-149). `state` stays unchanged.
 */
export function withEdgeSolved(state) {
  return { ...state, solvedMaps: ["forestEdge", ...state.solvedMaps] };
}

/**
 * `state` with every character of the team having completed each map the game has solved: the state
 * from which each of them may run an earning loop on any of those maps (D-490), and in which its
 * manual map run of one pays no practice (D-489). `state` stays unchanged.
 */
export function completedByAll(state) {
  return {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        completedMaps: [...state.solvedMaps],
      })),
    },
  };
}
