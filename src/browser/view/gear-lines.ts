// The line of the gear under the backpack line on the screen of a map run (D-311, D-455): the main
// hand first, with the blows its weapon has left (D-467), then the pockets, each piece named with the
// words of its place and of its item. The same words of the wear serve the screen Postać (D-467).
import { GEAR_PLACES, GEAR_SLOTS, type GearSlot } from "../sim/data/gear.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import type { CharacterSkills, Gear, Wear } from "../sim/types.js";
import { blowLimit, isWeapon, lostBlows } from "../sim/wear.js";

/** The words of a name with a capital first letter, as a row of the old game writes an item. */
function capitalized(name: string): string {
  return name.charAt(0).toUpperCase() + name.slice(1);
}

/**
 * The words of the wear of a weapon (D-467): „{Przedmiot} — {n} z {limit} ciosów”, as in „Tłuk — 14 z
 * 20 ciosów”, {n} being the blows the weapon has left, its limit for a character holding `skills` (the
 * data's blows and the bought ranks of „Mocne wiązanie”) less the blows `wear` says its kind has lost,
 * and {limit} that limit; null for an item that is no weapon, which wears none. Pure.
 */
export function wearWords(
  item: ItemId,
  wear: Wear,
  skills: CharacterSkills,
): string | null {
  if (!isWeapon(item)) return null;
  const limit = blowLimit(skills, item);
  const left = limit - lostBlows(wear, item);
  return `${capitalized(ITEMS[item].name)} — ${left} z ${limit} ciosów`;
}

/**
 * The line of the gear of a character of a map run: „Wyposażenie: ” and the main hand's piece with the
 * words of its place (for instance „patyk w ręku”) and, where the piece is a weapon, its blows left in
 * brackets right after (for instance „tłuk w ręku (Tłuk — 14 z 20 ciosów)”), then each item the pockets
 * hold with its count, in the order the pockets first hold it (for instance „2 × opatrunek pod ręką”, the
 * count left out for one piece); „nic” where the character holds nothing. Pure: it reads the character
 * and changes nothing.
 */
export function gearLine(character: {
  gear: Gear;
  wear: Wear;
  skills: CharacterSkills;
}): string {
  const { gear, wear, skills } = character;
  const parts: string[] = [];
  if (gear.mainHand !== null) {
    const worn = wearWords(gear.mainHand, wear, skills);
    parts.push(
      `${ITEMS[gear.mainHand].name} ${GEAR_PLACES.mainHand.line}${worn === null ? "" : ` (${worn})`}`,
    );
  }
  const pockets = new Map<ItemId, number>();
  for (const slot of Object.keys(GEAR_SLOTS) as GearSlot[]) {
    const item = gear[slot];
    if (GEAR_SLOTS[slot] !== "pocket" || item === null) continue;
    pockets.set(item, (pockets.get(item) ?? 0) + 1);
  }
  for (const [item, count] of pockets) {
    const piece = count === 1 ? "" : `${count} × `;
    parts.push(`${piece}${ITEMS[item].name} ${GEAR_PLACES.pocket.line}`);
  }
  return parts.length === 0
    ? "Wyposażenie: nic"
    : `Wyposażenie: ${parts.join(", ")}`;
}
