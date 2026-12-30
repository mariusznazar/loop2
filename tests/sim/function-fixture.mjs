// What the tests of the player's functions share: rules, functions and a game that holds them.
import { createCharacter } from "../../dist/browser/sim/game.js";
import { frozen } from "./frozen.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

export const ALWAYS = { kind: "always" };
export const EXPLORE = { kind: "explore" };
export const WANDER = { kind: "wander" };
export const rule = (id, condition, action) => ({ id, condition, action });
export const below = (kind, value) => ({ kind, value });
export const all = (...parts) => ({ connective: "all", parts });
export const any = (...parts) => ({ connective: "any", parts });

/** A function whose next rule takes the number after the highest of `rules`. */
export function functionOf(id, name, rules, kind = "map") {
  const nextRuleId = Math.max(0, ...rules.map((each) => each.id)) + 1;
  return { id, name, kind, rules, nextRuleId };
}

/** A program of one group „Grupa” under „Zawsze” for each list of rules. */
export function programOf(...lists) {
  const ids = lists.flat().map((each) => each.id);
  return {
    tripPlan: { take: [], bring: [] },
    groups: lists.map((rules, index) => ({
      id: index + 1,
      name: "Grupa",
      condition: ALWAYS,
      rules,
    })),
    nextGroupId: lists.length + 1,
    nextRuleId: Math.max(0, ...ids) + 1,
  };
}

export function saved(id, name, program, kind = "map") {
  return { id, name, kind, program, contentRevision: 0 };
}

/**
 * A knowing game with Ala (1), the programs and functions given, whose next function takes 20. It is
 * frozen, so an act that writes into it throws.
 */
export function gameWith(programs, functions) {
  const { state } = createCharacter(withEdgeSolved(newKnowingGame()), "Ala");
  return frozen({
    ...state,
    programs,
    nextProgramId: 10,
    ...(functions && { functions, nextFunctionId: 20 }),
  });
}

/** The program numbered `id` on the list of `state`. */
export const listed = (state, id) =>
  state.programs.find((each) => each.id === id);

/** The function numbered `id` on the list of `state`. */
export const listedFunction = (state, id) =>
  state.functions.find((each) => each.id === id);

/** The content of `held` with the condition of the rule numbered `id` replaced. */
export function withCondition(held, id, condition) {
  return {
    rules: held.rules.map((each) =>
      each.id === id ? { ...each, condition } : each,
    ),
    nextRuleId: held.nextRuleId,
  };
}
