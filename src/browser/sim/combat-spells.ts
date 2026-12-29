import { minutesToPossibleAttack } from "./attack-cooldown.js";
import { paidNatureEnergy } from "./body.js";
import { ACTIONS, type ActionDef, type LastingEffect } from "./data/actions.js";
import { natureEnergyCost } from "./action-price.js";
import { combatDamage } from "./program.js";
import { practiced, skillBonus } from "./skills.js";
import { wrapLeft } from "./spells.js";
import type {
  Action,
  CharacterSkills,
  CombatCreatureEffects,
  MapRun,
  Practice,
  RunCharacter,
  Wrap,
} from "./types.js";

/**
 * What the turns of an encounter carry from one to the next: the health of both sides, the one reduction
 * waiting for the next damaging strike with whether a dodge set it (D-144), the damage a waiting
 * „płomyk” takes off the creature's next blow and whether the one power of an enchanted weapon has
 * acted (D-791), the practice gathered, the
 * character as its gear and backpack stand, its nature energy and its Otulina, the lasting effects on
 * the creature (D-140), and whether „Podmuch” ended the encounter in flight (D-146).
 */
export type Fight = {
  characterHealth: number;
  creatureHealth: number;
  pendingReduction: number;
  /** Whether the waiting reduction was set by „Odskocz”, the only one that gives practice of the dodge. */
  pendingDodge: boolean;
  /** 0 where no „płomyk” waits. */
  flame: number;
  powerActed: boolean;
  practice: Practice;
  character: RunCharacter;
  natureEnergy: number;
  wrap: Wrap | null;
  lasting: LastingEffects;
  fled: boolean;
};

/**
 * The lasting effects on a creature, at most one of a kind; `turns` of each that has them are those
 * still to come, and `takesNext` says whether slowing takes the next of them, every other one
 * counted from the cast.
 */
export type LastingEffects = {
  stun?: Extract<LastingEffect, { kind: "stun" }>;
  burn?: Extract<LastingEffect, { kind: "burn" }>;
  slow?: Extract<LastingEffect, { kind: "slow" }> & { takesNext: boolean };
  blowCut?: Extract<LastingEffect, { kind: "blowCut" }>;
};

/**
 * Whether a character of `skills` acts first in every turn of an encounter, also one in which the
 * creature attacked: with a bought branch whose data give the first strike, „Rozbłysk” (D-140).
 */
export function actsFirst(skills: CharacterSkills): boolean {
  return skillBonus(skills, "firstStrike") > 0;
}

/** Whether an action of combat is a spell: one whose data give it a price in nature energy (D-144). */
export function isCombatSpell(kind: Action["kind"]): boolean {
  const def = ACTIONS[kind] as ActionDef;
  return def.combat !== undefined && def.natureEnergy !== undefined;
}

/**
 * The fight after the character carried out a spell of combat in its turn, and the damage it dealt:
 * the nature energy of the spell taken in the turn, from what the turns before left (D-141), one
 * practice of the tree the spell grows (D-193, D-150), and what it does at once (D-144): „Iskra” its
 * damage of the data and the bought ranks of „Mocniejsza iskra”, taken off the creature's health down
 * to 0; „Podmuch” the flight that ends the encounter (D-146); „Zawierucha”, „Żar” and „Szron” nothing
 * at once, their effect being the one `leftOn` leaves. „Iskra” also deals the damage of „Kruchy lód” to
 * a slowed creature, and with „Podsycenie” adds a turn to the burning of a creature it does not beat
 * (D-581). The caller picked the spell, so the energy reaches its price. Inputs stay unchanged.
 */
export function castInCombat(
  fight: Fight,
  action: Action,
  skills: CharacterSkills,
): { fight: Fight; damage: number } {
  const effect = (ACTIONS[action.kind] as ActionDef).combat;
  const paid: Fight = {
    ...fight,
    natureEnergy: paidNatureEnergy(
      fight.natureEnergy,
      natureEnergyCost(action, skills),
    ),
    practice: practiced(fight.practice, action.kind),
  };
  if (effect !== undefined && "endsInFlight" in effect)
    return { fight: { ...paid, fled: true }, damage: 0 };
  const base = combatDamage(action, null);
  if (base === null) {
    if (effect?.leaves !== undefined) return { fight: paid, damage: 0 };
    throw new Error(`combat: ${action.kind} is no spell of combat`);
  }
  const { burn, slow } = fight.lasting;
  const damage =
    base +
    skillBonus(skills, "damage", action.kind) +
    (slow ? skillBonus(skills, "slowedDamage", action.kind) : 0);
  const creatureHealth = Math.max(0, fight.creatureHealth - damage);
  const fed =
    creatureHealth > 0 ? skillBonus(skills, "burnFeed", action.kind) : 0;
  return {
    fight: {
      ...paid,
      creatureHealth,
      lasting: burn
        ? { ...fight.lasting, burn: { ...burn, turns: burn.turns + fed } }
        : fight.lasting,
    },
    damage,
  };
}

/**
 * The fight with the lasting effect an action of `kind` leaves on the creature, its numbers those of
 * the data raised by the bought ranks of `skills` (D-581), its turns set and never added to those still
 * to come (D-140); the very fight for an action that leaves none.
 */
export function leftOn(
  fight: Fight,
  kind: Action["kind"],
  skills: CharacterSkills,
): Fight {
  const leaves = (ACTIONS[kind] as ActionDef).combat?.leaves;
  if (leaves === undefined) return fight;
  const left = raisedBy(leaves, skills);
  return { ...fight, lasting: { ...fight.lasting, [leaves.kind]: left } };
}

/** The effect of the data as the character's bought ranks leave it on the creature. */
function raisedBy(leaves: LastingEffect, skills: CharacterSkills) {
  if (leaves.kind === "burn")
    return {
      ...leaves,
      damage: leaves.damage + skillBonus(skills, "burnDamage"),
      turns: leaves.turns + skillBonus(skills, "burnTurns"),
    };
  if (leaves.kind === "slow")
    return {
      ...leaves,
      turns: leaves.turns + skillBonus(skills, "slowTurns"),
      takesNext: true,
    };
  return leaves;
}

/**
 * The start of a turn of the creature under its lasting effects (D-140): the fire takes its damage
 * before the creature does anything, its health never below 0; a stun takes the turn, and slowing
 * its first, third, fifth… turn, so a turn both take is lost once and counted by both. Each effect
 * with a number of turns has one fewer to come afterwards, and the cut of the blows stays. A
 * creature the fire beat does nothing and no other effect counts the turn. `effects` is what the
 * record holds of burning and slowing, absent where neither acted.
 */
export function startedTurn(fight: Fight): {
  fight: Fight;
  lost: boolean;
  effects: CombatCreatureEffects | undefined;
} {
  const { stun, burn, slow, blowCut } = fight.lasting;
  const effects: CombatCreatureEffects = {};
  let { creatureHealth } = fight;
  if (burn !== undefined) {
    const damage = Math.min(burn.damage, creatureHealth);
    creatureHealth -= damage;
    const ends = burn.turns === 1;
    effects.burn = { damage, creatureHealth, ends };
  }
  if (creatureHealth === 0)
    return { fight: { ...fight, creatureHealth }, lost: false, effects };
  const lasting: LastingEffects = {};
  if (blowCut !== undefined) lasting.blowCut = blowCut;
  if (stun !== undefined && stun.turns > 1)
    lasting.stun = { ...stun, turns: stun.turns - 1 };
  if (burn !== undefined && burn.turns > 1)
    lasting.burn = { ...burn, turns: burn.turns - 1 };
  if (slow !== undefined) {
    const takesTurn = slow.takesNext && stun === undefined;
    effects.slow = { takesTurn, ends: slow.turns === 1 };
    if (slow.turns > 1)
      lasting.slow = {
        ...slow,
        turns: slow.turns - 1,
        takesNext: !slow.takesNext,
      };
  }
  return {
    fight: { ...fight, creatureHealth, lasting },
    lost: stun !== undefined || slow?.takesNext === true,
    effects: burn === undefined && slow === undefined ? undefined : effects,
  };
}

/**
 * The damage of a blow of `strength` that would take `damage` after the waiting reduction and the
 * shield, under the cut of the creature's blows (D-771): the cut takes its part of `strength`, rounded
 * down, and never the last point of the blow.
 */
export function cutBlow(
  lasting: LastingEffects,
  strength: number,
  damage: number,
): number {
  const { blowCut } = lasting;
  if (blowCut === undefined || damage === 0) return damage;
  return Math.max(1, damage - Math.floor(strength / blowCut.divisor));
}

/**
 * Otulina after a blow of the creature, whatever damage a dodge left of it, 0 included (D-58, D-141):
 * with „Druga skóra”, one blow fewer and none after its last; an Otulina of minutes as it was. Otulina
 * takes no damage off the blow.
 */
export function struckWrap(wrap: Wrap | null): Wrap | null {
  const left = wrapLeft({ wrap });
  if (left?.kind !== "blows") return wrap;
  return left.blows > 1 ? { kind: "lasting", blowsLeft: left.blows - 1 } : null;
}

/** Whether the cooldown of an attacker of `cooldownMinutes` has passed in the map run's minute (D-142). */
export function attackCooldownPassed(
  run: Pick<MapRun, "minute" | "attackCooldownStart" | "lastCombat">,
  cooldownMinutes: number,
): boolean {
  return minutesToPossibleAttack(run, cooldownMinutes) === 0;
}
