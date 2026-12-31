// What the rules of a program do in the rounds of a fight, apart from the fight itself and from the
// program, both of which read it, so that neither depends on the other for it.
import { ACTIONS, type ActionDef } from "./data/actions.js";
import { isGonePart } from "./gone-parts.js";
import { isFunctionUse } from "./program-functions.js";
import type {
  CombatExchange,
  FightTurn,
  ProgramRule,
  RuleId,
} from "./types.js";

/**
 * Whose turn of a round a rule works in: „Odskocz” in the creature's, every other action of combat in
 * the character's (D-1263). Null for a rule whose action is carried out outside a fight, whether it
 * works in one too, as „Załóż”, or not, and for a use of a function.
 */
export function turnOfRule({
  action,
}: Pick<ProgramRule, "action">): FightTurn | null {
  if (isGonePart(action) || isFunctionUse(action)) return null;
  const effect = (ACTIONS[action.kind] as ActionDef).combat;
  if (effect === undefined) return null;
  return "avoids" in effect ? "creature" : "character";
}

/** The rules a round carried out: that of the character's action and that of its dodge. */
export function rulesOfRound({
  characterAction,
  creatureAction,
}: CombatExchange): RuleId[] {
  const played = characterAction === null ? [] : [characterAction.ruleId];
  if (
    creatureAction?.kind === "strike" &&
    creatureAction.defence?.kind === "dodge"
  )
    played.push(creatureAction.defence.ruleId);
  return played;
}
