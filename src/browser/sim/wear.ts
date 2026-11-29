import { ITEMS } from "./data/items.js";
import { bindingBlowsOf } from "./skills.js";
import type { CharacterSkills, ItemId, WeaponId, Wear } from "./types.js";

/**
 * The kinds of weapon: the items of the data, in the data's order, whose row carries a weapon
 * (D-144). Read from the table at each call, so an item laid on the data is read too.
 */
export function weaponItems(): WeaponId[] {
  return (Object.keys(ITEMS) as ItemId[]).filter(
    (id) => ITEMS[id].weapon !== undefined,
  ) as WeaponId[];
}

/** The counts of blows of a new character: 0 lost by every kind of weapon (D-145). */
export function newWear(): Wear {
  return Object.fromEntries(weaponItems().map((id) => [id, 0])) as Wear;
}

/**
 * The limit of blows of a weapon for a character holding `skills` (D-145, D-379): the blows its data
 * give, with the blows more of the bought ranks of „Mocne wiązanie” for a weapon whose row carries the
 * mark of binding. The blow that reaches the limit breaks the piece. An item that is no weapon is a
 * fault of the caller.
 */
export function blowLimit(skills: CharacterSkills, weapon: ItemId): number {
  const row = ITEMS[weapon].weapon;
  if (row === undefined) throw new Error(`wear: ${weapon} is no weapon`);
  return row.blows + bindingBlowsOf(skills, weapon);
}
