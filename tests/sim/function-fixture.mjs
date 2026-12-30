// What the tests of the player's functions share: rules, functions and a game that holds them.
import assert from "node:assert/strict";
import {
  createCharacter,
  setPaused,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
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

/** A part of a rule under the mark of the variable `id`: a thing, or a number. */
export const thing = (id, part) => ({ ...part, thingVariable: id });
export const number = (id, part) => ({ ...part, numberVariable: id });

export const thingVariable = (id, initial, name = `rzecz ${id}`) => ({
  id,
  name,
  kind: "thing",
  initial,
});
export const numberVariable = (
  id,
  condition,
  initial,
  name = `liczba ${id}`,
) => ({ id, name, kind: "number", condition, initial });

/** `held` with `variables`, the next one numbered after the highest of them. */
export function withVariables(held, ...variables) {
  const nextVariableId = Math.max(0, ...variables.map(({ id }) => id)) + 1;
  return { ...held, variables, nextVariableId };
}

/** What the rules of `program` do, in reading order. */
export const actionsOf = (program) =>
  program.groups.flatMap(({ rules }) => rules.map(({ action }) => action));

/** Fails where the saved document of `state` does not load back into the state it was made of. */
export function assertLoadsBack(state) {
  const held = state.run ? setPaused(state, true).state : state;
  const stamped = withSaveTime(held, 1_760_000_000_000);
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(savedGame(stamped))));
  assert.deepEqual(loaded, {
    ok: true,
    state: JSON.parse(JSON.stringify(stamped)),
  });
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
