import { ITEMS } from "./data/items.js";
import { bindingBlowsOf } from "./skills.js";
import type {
  CharacterSkills,
  GearSlot,
  ItemId,
  RunCharacter,
  WeaponId,
  Wear,
} from "./types.js";

/** Whether `item` is a kind of weapon: an item whose row of the data carries a weapon (D-144). */
export function isWeapon(item: ItemId): item is WeaponId {
  return ITEMS[item].weapon !== undefined;
}

/**
 * The kinds of weapon: the items of the data, in the data's order, whose row carries a weapon
 * (D-144). Read from the table at each call, so an item laid on the data is read too.
 */
export function weaponItems(): WeaponId[] {
  return (Object.keys(ITEMS) as ItemId[]).filter(isWeapon);
}

/** The counts of blows of a new character: 0 lost by every kind of weapon (D-145). */
export function newWear(): Wear {
  return Object.fromEntries(weaponItems().map((id) => [id, 0])) as Wear;
}

/**
 * The blows of wear the character has lost with `item` (D-145): the count of its kind of weapon, and 0
 * for an item that is no weapon, which wears none.
 */
export function lostBlows(wear: Wear, item: ItemId): number {
  return isWeapon(item) ? wear[item] : 0;
}

/**
 * The counts of blows after „Napraw — {rzecz}” repaired `item` (D-145): the count of its kind of weapon
 * lowered by the blows the mark of repair of its row gives back, to 0 at the lowest; the counts as they
 * were for an item that is no weapon or carries no mark. The counts passed are not changed.
 */
export function repairedWear(wear: Wear, item: ItemId): Wear {
  const repair = ITEMS[item].repair;
  if (repair === undefined || !isWeapon(item)) return wear;
  return { ...wear, [item]: Math.max(0, wear[item] - repair.blows) };
}

/** Whether two counts of blows hold the same number for every kind of weapon of the data. */
export function sameWear(left: Wear, right: Wear): boolean {
  return weaponItems().every((weapon) => left[weapon] === right[weapon]);
}

/**
 * The limit of blows of a weapon for a character holding `skills` (D-145, D-379): the blows its data
 * give, with the blows more of the bought ranks of „Mocne wiązanie” for a weapon whose row carries the
 * mark of binding. The blow that reaches the limit breaks the piece.
 */
export function blowLimit(skills: CharacterSkills, weapon: WeaponId): number {
  const row = ITEMS[weapon].weapon;
  if (row === undefined) throw new Error(`wear: ${weapon} is no weapon`);
  return row.blows + bindingBlowsOf(skills, weapon);
}

/**
 * The character after it struck with the piece of `weapon` that `slot` holds (D-145): its kind of
 * weapon has lost one blow more, and where that blow reaches the weapon's limit for the character's
 * skills, the piece breaks, `slot` is left empty and the count of its kind is 0. Only the strike wears
 * a weapon, after the piece that it took into an empty hand is there (D-457). A slot that holds no
 * piece of `weapon` is a fault of the caller. The character passed is not changed.
 */
export function struck(
  character: RunCharacter,
  weapon: WeaponId,
  slot: GearSlot,
): { character: RunCharacter; broke: boolean } {
  if (character.gear[slot] !== weapon)
    throw new Error(`wear: ${slot} holds no ${weapon} to strike with`);
  const lost = character.wear[weapon] + 1;
  if (lost < blowLimit(character.skills, weapon))
    return {
      character: { ...character, wear: { ...character.wear, [weapon]: lost } },
      broke: false,
    };
  return {
    character: {
      ...character,
      gear: { ...character.gear, [slot]: null },
      wear: { ...character.wear, [weapon]: 0 },
    },
    broke: true,
  };
}
