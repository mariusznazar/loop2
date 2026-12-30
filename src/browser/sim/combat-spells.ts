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
 * What the turns of an encounter carry from one to the next: the health of both sides, the stamina of
 * both (D-1260), the place of the creature's next move in its sequence (D-1240), the damage a waiting „płomyk” takes off the creature's
 * next blow that hits and whether the one power of an enchanted weapon has acted (D-791), the practice
 * gathered, the character as its gear and backpack stand, its nature energy and its Otulina, the lasting
 * effects on the creature (D-140), and whether „Podmuch” ended the encounter in flight (D-146).
 */
export type Fight = {
  characterHealth: number;
  creatureHealth: number;
  /** Null for a character that fights with nature energy. */
  stamina: number | null;
  /** Null for a creature without a defence. */
  creatureStamina: number | null;
  nextMove: number;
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

/** The lasting effects on a creature, at most one of a kind; `turns` are those still to come. */
export type LastingEffects = {
  stun?: Extract<LastingEffect, { kind: "stun" }>;
  burn?: Extract<LastingEffect, { kind: "burn" }>;
};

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
 * a creature that loses turns, and with „Podsycenie” adds a turn to the burning of a creature it does not
 * beat (D-581). The creature does not defend against a spell (D-1262). The caller picked the spell, so the
 * energy reaches its price. Inputs stay unchanged.
 */
export function castInCombat(
  fight: Fight,
  action: Action,
  skills: CharacterSkills,
): { fight: Fight; damage: number } {
  const effect = (ACTIONS[action.kind] as ActionDef).combat;
  const natureEnergy = paidNatureEnergy(
    fight.natureEnergy,
    natureEnergyCost(action, skills),
  );
  const paid: Fight = {
    ...fight,
    natureEnergy,
    practice: practiced(fight.practice, action.kind),
  };
  if (effect !== undefined && "endsInFlight" in effect)
    return { fight: { ...paid, fled: true }, damage: 0 };
  const base = combatDamage(action, null);
  if (base === null) {
    if (effect?.leaves !== undefined) return { fight: paid, damage: 0 };
    throw new Error(`combat: ${action.kind} is no spell of combat`);
  }
  const { stun, burn } = fight.lasting;
  const damage =
    base +
    skillBonus(skills, "damage", action.kind) +
    (stun ? skillBonus(skills, "losingDamage", action.kind) : 0);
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
 * The fight with `effect`, one the data give an action of `kind`, left on the creature, its numbers
 * raised by the bought ranks of `skills` (D-498, D-581), its turns set and never added to those still
 * to come (D-140).
 */
export function leftOn(
  fight: Fight,
  effect: LastingEffect,
  kind: Action["kind"],
  skills: CharacterSkills,
): Fight {
  const left = raisedBy(effect, kind, skills);
  return { ...fight, lasting: { ...fight.lasting, [effect.kind]: left } };
}

/** The effect of the data as the character's bought ranks leave it on the creature. */
function raisedBy(
  effect: LastingEffect,
  kind: Action["kind"],
  skills: CharacterSkills,
): LastingEffect {
  if (effect.kind === "burn")
    return {
      ...effect,
      damage: effect.damage + skillBonus(skills, "burnDamage"),
      turns: effect.turns + skillBonus(skills, "burnTurns"),
    };
  if (effect.kind === "stun")
    return {
      ...effect,
      turns: effect.turns + skillBonus(skills, "lostTurns", kind),
    };
  return effect;
}

/**
 * The creature under its lasting effects right before its move (D-140): the fire takes its damage, the
 * creature's health never below 0, and has one turn fewer to come. In a turn the creature loses,
 * `losing`, its lost turns are one fewer too; those left on it in this very turn wait for the next.
 * `burnt` is what the record holds of the fire, absent where none burns.
 */
export function underEffects(
  fight: Fight,
  losing: boolean,
): { fight: Fight; burnt: CombatCreatureEffects["burn"] } {
  const { stun, burn } = fight.lasting;
  const damage = Math.min(burn?.damage ?? 0, fight.creatureHealth);
  const creatureHealth = fight.creatureHealth - damage;
  const lasting: LastingEffects = {};
  const stunTurns = (stun?.turns ?? 0) - (losing ? 1 : 0);
  if (stun !== undefined && stunTurns > 0)
    lasting.stun = { ...stun, turns: stunTurns };
  if (burn !== undefined && burn.turns > 1)
    lasting.burn = { ...burn, turns: burn.turns - 1 };
  return {
    fight: { ...fight, creatureHealth, lasting },
    burnt: burn && { damage, creatureHealth, ends: burn.turns === 1 },
  };
}

/**
 * Otulina after a blow of the creature that hit, whatever damage the shield left of it (D-58, D-141):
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
