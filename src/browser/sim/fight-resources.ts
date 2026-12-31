// What each side of a fight has, pays and gets back (D-1260). The maximum, the start, the cost and the
// return are read here alone, so that an item, a spell or a rest changes them in one place.
import { natureEnergyCost } from "./action-price.js";
import { ACTIONS, type ActionDef } from "./data/actions.js";
import type { FightResource } from "./data/archetypes.js";
import { BALANCE } from "./data/balance.js";
import {
  CREATURES,
  type CreatureDef,
  type CreatureId,
} from "./data/creatures.js";
import type { Action, CharacterSkills } from "./types.js";

/** A resource through a fight: its cap, what the fight starts with and what a round gives back. */
export type FightPool = { max: number; start: number; regain: number };

/** „brak {zasób}: {ma} z {trzeba}” where what the character has does not reach the cost; else null. */
export function shortOfStrength(
  resource: "energii natury" | "wytrzymałości",
  has: number,
  cost: number,
): string | null {
  return has < cost ? `brak ${resource}: ${Math.floor(has)} z ${cost}` : null;
}

/**
 * Why the character's resource does not reach an action of a fight, null where it does: first the price
 * in the nature energy of a spell or a making, then the cost of the fight, in the nature energy of a
 * mage or the stamina of another (D-177, D-1260). `stamina` is left out where none is followed.
 */
export function fightStrengthRefusal(
  run: {
    hasNatureEnergy: boolean;
    natureEnergy: number;
    character: { skills: CharacterSkills };
  },
  action: Action,
  stamina: number | undefined,
): string | null {
  const { hasNatureEnergy, natureEnergy } = run;
  const { skills } = run.character;
  // A character without nature energy has no spell (D-175), so the price of one is asked of the energy.
  const price = shortOfStrength(
    "energii natury",
    natureEnergy,
    natureEnergyCost(action, skills),
  );
  if (price !== null) return price;
  const cost = fightCost(action, hasNatureEnergy, skills);
  if (hasNatureEnergy)
    return shortOfStrength("energii natury", natureEnergy, cost);
  return stamina === undefined
    ? null
    : shortOfStrength("wytrzymałości", stamina, cost);
}

/** The cap of the nature energy of a character, in a fight and outside it. */
export function natureEnergyMax(): number {
  return BALANCE.natureEnergy.max;
}

/**
 * The resource of a character in a fight. It is told by `hasNatureEnergy`, which a map run holds in
 * place of the archetype; `natureEnergy` is what the character has as the fight starts.
 */
export function characterFightPool(
  hasNatureEnergy: boolean,
  natureEnergy: number,
): FightPool & { resource: FightResource } {
  if (hasNatureEnergy) {
    const { regainPerRound } = BALANCE.natureEnergy;
    return {
      resource: "natureEnergy",
      max: natureEnergyMax(),
      start: natureEnergy,
      regain: regainPerRound,
    };
  }
  const { max, regainPerRound } = BALANCE.stamina;
  return { resource: "stamina", max, start: max, regain: regainPerRound };
}

/**
 * What `action` costs a character of `skills` in a turn of a fight, in its resource; 0 for one that
 * costs none. A spell has no cost in stamina, since a character with stamina has no spells (D-175).
 */
export function fightCost(
  action: Action,
  hasNatureEnergy: boolean,
  skills: CharacterSkills,
): number {
  const { fightCost: own } = ACTIONS[action.kind] as ActionDef;
  const resource: FightResource = hasNatureEnergy ? "natureEnergy" : "stamina";
  if (own !== undefined) return own[resource];
  return hasNatureEnergy ? natureEnergyCost(action, skills) : 0;
}

/**
 * The stamina of a creature through a fight and what one defence takes of it; null for a creature
 * that does not defend. It starts a fight full.
 */
export function creatureFightPool(
  creature: CreatureId,
): (FightPool & { cost: number }) | null {
  const { defence } = CREATURES[creature] as CreatureDef;
  if (defence === undefined) return null;
  const { max, cost, regain } = defence.stamina;
  return { max, start: max, cost, regain };
}
