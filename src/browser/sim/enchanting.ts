import type { Fight } from "./combat-spells.js";
import { ENCHANTMENTS } from "./data/enchanting.js";
import type { Enchantment, Piece } from "./pieces.js";
import type { WeaponPower } from "./types.js";

/** The power a piece carries now (D-791), none for no piece and for a piece with none. */
export function powerOf(piece: Piece | null): Enchantment | undefined {
  return piece?.enchantment;
}

/**
 * The fight after the power of the weapon that struck, after the damage of its blow, and the power
 * that acted (D-791). `piece` is the weapon as it stood before the blow, so a weapon that breaks at
 * it still gives its power; `null` for a weapon counted in pieces. One power acts in an encounter,
 * and none on a creature the blow beat. „żar” waits while the creature burns and „szron” while it is
 * slowed or stunned: a power that waits is not spent. The fight given is not changed.
 */
export function powerAtBlow(
  fight: Fight,
  piece: Piece | null,
): { fight: Fight; power?: WeaponPower } {
  const enchantment = powerOf(piece);
  if (
    enchantment === undefined ||
    fight.powerActed ||
    fight.creatureHealth === 0
  )
    return { fight };
  const { kind, value } = enchantment;
  const { stun, burn, slow } = fight.lasting;
  const acted = { ...fight, powerActed: true };
  if (kind === "flame")
    return { fight: { ...acted, flame: value }, power: kind };
  if (kind === "ember" && burn === undefined) {
    const left = {
      kind: "burn" as const,
      damage: value,
      turns: ENCHANTMENTS.ember.turns,
      recast: "refused" as const,
    };
    return {
      fight: { ...acted, lasting: { ...fight.lasting, burn: left } },
      power: kind,
    };
  }
  if (kind === "frost" && slow === undefined && stun === undefined) {
    const left = {
      kind: "slow" as const,
      turns: value,
      recast: "refused" as const,
      takesNext: true,
    };
    return {
      fight: { ...acted, lasting: { ...fight.lasting, slow: left } },
      power: kind,
    };
  }
  return { fight };
}

/**
 * What „płomyk” leaves of a blow of the creature, taken after the waiting reduction and before the
 * shield (D-791): by itself it never brings a blow to zero, and a blow of 0 stays 0.
 */
export function afterFlame(blow: number, flame: number): number {
  return blow > 0 ? Math.max(1, blow - flame) : 0;
}
