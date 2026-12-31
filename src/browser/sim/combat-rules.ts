// What the rules of a program do in the rounds of a fight, apart from the fight itself and from the
// program, both of which read it, so that neither depends on the other for it.
import type { CombatExchange, RuleId } from "./types.js";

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
