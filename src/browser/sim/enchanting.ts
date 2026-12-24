import { fitsSlot, gearSlots, holds, itemName, lacking } from "./character.js";
import type { Fight } from "./combat-spells.js";
import { ACTIONS, type ActionDef } from "./data/actions.js";
import {
  ENCHANTING_PIECE,
  ENCHANTMENTS,
  type EnchantmentKind,
} from "./data/enchanting.js";
import { WIELDING_SLOT, type GearSlot } from "./data/gear.js";
import type { ItemId } from "./data/items.js";
import type { MapId } from "./data/maps.js";
import type { SkillId } from "./data/skills.js";
import { wearLimit, type Enchantment, type Piece } from "./pieces.js";
import { skillBonus } from "./skills.js";
import { suppressedOn } from "./understanding.js";
import type { Action, MapRun, RunCharacter, WeaponPower } from "./types.js";

/** An action „Zaklnij” with its target. */
export type EnchantingAction = Extract<
  Action,
  { kind: "enchantFlame" | "enchantEmber" | "enchantFrost" | "enchantWarmth" }
>;

/** Whether a map that suppresses `suppressed` silences the powers in things, for every character (D-120). */
export function silencesPowers(suppressed: readonly SkillId[]): boolean {
  return suppressed.includes("enchanting");
}

/**
 * The power a piece carries now on the map `mapId` (D-791): none for no piece, for a piece with none
 * and on a map that silences powers, where the piece keeps its enchantment (D-120).
 */
export function powerOf(
  piece: Piece | null,
  mapId: MapId | undefined,
): Enchantment | undefined {
  return silencesPowers(suppressedOn(mapId)) ? undefined : piece?.enchantment;
}

/**
 * The fight after the power of the weapon that struck, after the damage of its blow, and the power
 * that acted (D-791). `piece` is the weapon as it stood before the blow, so a weapon that breaks at
 * it still gives its power; `null` for a weapon counted in pieces. One power acts in an encounter,
 * and none on a creature the blow beat. „żar” waits while the creature burns and „szron” while it is
 * slowed or stunned: a power that waits is not spent. No power acts on a map `mapId` that silences
 * them. The fight given is not changed.
 */
export function powerAtBlow(
  fight: Fight,
  piece: Piece | null,
  mapId: MapId,
): { fight: Fight; power?: WeaponPower } {
  const enchantment = powerOf(piece, mapId);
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

/**
 * The game minutes of warmth left to the worn clothing after the run's minute (D-58, D-791): for a
 * piece that carries „ciepło”, to the end of the minutes it holds, counted from the start of the map
 * run, or to the break of the piece, whichever comes first; the longest among the warm pieces, so two
 * do not add up, and null where none warms, as on a map that silences powers.
 */
export function clothingWarmthLeft(
  run: Pick<MapRun, "mapId" | "minute" | "character">,
): number | null {
  const left = Object.values(run.character.gearPieces).flatMap((piece) => {
    const enchantment = powerOf(piece, run.mapId);
    if (piece === null || enchantment?.kind !== "warmth") return [];
    const minutes = Math.min(
      enchantment.value - run.minute,
      wearLimit(piece) - piece.wear,
    );
    return minutes > 0 ? [minutes] : [];
  });
  return left.length === 0 ? null : Math.max(...left);
}

/**
 * The warmth the worn clothing gives the body in the step of the game minute that follows the run's
 * (D-58, D-71). Asked before that step wears the clothing, so the minute in which a piece breaks
 * still warms.
 */
export function clothingWarmth(
  run: Pick<MapRun, "mapId" | "minute" | "character">,
): number {
  return clothingWarmthLeft(run) === null
    ? 0
    : ENCHANTMENTS.warmth.degreesPerMinute;
}

/** The power the data of an action „Zaklnij” name. */
function powerPutBy(action: EnchantingAction): EnchantmentKind {
  return (ACTIONS[action.kind] as ActionDef).enchants!;
}

/**
 * The slot of the piece of `item` that a mage can put `power` into: the main hand for a weapon, the
 * slot it is worn in for a piece of clothing; null where the character holds or wears no such piece.
 */
function enchantedSlot(
  character: Pick<RunCharacter, "gear">,
  power: EnchantmentKind,
  item: ItemId,
): GearSlot | null {
  const slots: GearSlot[] =
    ENCHANTMENTS[power].into === "weapon"
      ? [WIELDING_SLOT]
      : gearSlots().filter((slot) => fitsSlot(item, slot));
  return slots.find((slot) => character.gear[slot] === item) ?? null;
}

/** Whether a piece that carries `held` takes `power`: „płomyk” alone gives way (D-791). */
function givesWay(held: Enchantment, power: EnchantmentKind): boolean {
  return held.kind === "flame" && (power === "ember" || power === "frost");
}

/**
 * Why „Zaklnij” cannot enchant its target now (D-792, D-380): null where it can. The reasons come in
 * this order: no weapon of the target in the main hand or no clothing of it worn, „nic do
 * zaklęcia”; an enchantment on the piece that does not give way, „już zaklęte: {rzecz}”; then the
 * lack of the fang in the backpack.
 */
export function enchantRefusal(
  character: Pick<RunCharacter, "gear" | "gearPieces" | "backpack">,
  action: EnchantingAction,
): string | null {
  const power = powerPutBy(action);
  const slot = enchantedSlot(character, power, action.item);
  if (slot === null) return "nic do zaklęcia";
  // What the piece holds, not what acts: a map that silences powers takes no enchantment off.
  const held = character.gearPieces[slot]?.enchantment;
  if (held !== undefined && !givesWay(held, power))
    return `już zaklęte: ${itemName(action.item)}`;
  return holds(character.backpack, ENCHANTING_PIECE)
    ? null
    : lacking(character.backpack, ENCHANTING_PIECE);
}

/** The number a piece gets from `power` as the ranks of the one that enchants give it now (D-470). */
function powerValue(
  skills: RunCharacter["skills"],
  power: EnchantmentKind,
): number {
  const def = ENCHANTMENTS[power];
  return def.value + ("raisedBy" in def ? skillBonus(skills, def.raisedBy) : 0);
}

/**
 * The backpack and the pieces of the gear after „Zaklnij” put its power, with the number the
 * character's ranks give it now, into the piece and the fang left the backpack; null where it cannot be carried out, in the cases
 * `enchantRefusal` names, a garment that broke in the minutes of the enchanting among them. The
 * inputs are not changed.
 */
export function enchanted(
  character: Pick<RunCharacter, "gear" | "gearPieces" | "backpack" | "skills">,
  action: EnchantingAction,
): Pick<RunCharacter, "backpack" | "gearPieces"> | null {
  if (enchantRefusal(character, action) !== null) return null;
  const power = powerPutBy(action);
  const slot = enchantedSlot(character, power, action.item)!;
  const { item, count } = ENCHANTING_PIECE;
  return {
    backpack: {
      ...character.backpack,
      [item]: character.backpack[item] - count,
    },
    gearPieces: {
      ...character.gearPieces,
      [slot]: {
        ...character.gearPieces[slot]!,
        enchantment: {
          kind: power,
          value: powerValue(character.skills, power),
        },
      },
    },
  };
}
