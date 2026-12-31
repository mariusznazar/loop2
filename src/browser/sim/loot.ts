import { backpackRoom } from "./character.js";
import type { SkillId } from "./data/skills.js";
import { CREATURES, type CreatureId } from "./data/creatures.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { piecesFitting, placesOf } from "./places.js";
import type { Backpack, RunCharacter, TripEntry } from "./types.js";

/**
 * The loot of a beaten attack, in the game minute its turns resolve: the pieces taken into the backpack
 * and the pieces lost, each list in the order of the creature's row. Not kept in the game state (D-340).
 */
export type LootEvent = {
  kind: "looted";
  minute: number;
  creature: CreatureId;
  taken: TripEntry[];
  lost: TripEntry[];
};

/** The character after its loot, and the event of the loot, which is null where the creature leaves none. */
export type Looting = { character: RunCharacter; event: LootEvent | null };

/**
 * The loot of a beaten `creature` in `minute` into the backpack of `character` (D-480): each piece goes in
 * in the order of the creature's row where it fits whole into the free places of the backpack under its
 * height, the character's carrying capacity raised by the item worn on „Plecy” where one is worn
 * (D-64); the pieces with no room are lost (D-460). A carcass comes only up to the number `bring`, the
 * list „Wynieś” of the map run, asks for, and the rest of it is no loot at all. No action and no time is
 * spent. The character and the creature's data are not changed.
 */
export function lootBeaten(
  character: RunCharacter,
  creature: CreatureId,
  minute: number,
  suppressed: readonly SkillId[],
  bring: readonly TripEntry[],
): Looting {
  const row = CREATURES[creature].loot;
  if (row.length === 0) return { character, event: null };
  const backpack: Backpack = { ...character.backpack };
  let room = backpackRoom(character, suppressed);
  const taken: TripEntry[] = [];
  const lost: TripEntry[] = [];
  for (const entry of row) {
    const { item } = entry;
    const count = wantedOf(entry, backpack, bring);
    const kept = Math.min(count, piecesFitting(item, room));
    room -= kept * placesOf(item);
    backpack[item] += kept;
    if (kept > 0) taken.push({ item, count: kept });
    if (count > kept) lost.push({ item, count: count - kept });
  }
  return {
    character: { ...character, backpack },
    event: { kind: "looted", minute, creature, taken, lost },
  };
}

/**
 * The pieces of a row's entry that the character is to take: all of them, but of a carcass no more than
 * the list „Wynieś” asks beyond those the backpack holds, since it takes places that a program which does
 * not ask for it needs for its supplies (D-480).
 */
function wantedOf(
  { item, count }: TripEntry,
  backpack: Backpack,
  bring: readonly TripEntry[],
): number {
  if (!isCarcass(item)) return count;
  const listed = bring.find((entry) => entry.item === item)?.count ?? 0;
  return Math.max(0, Math.min(count, listed - backpack[item]));
}

/** A carcass is what the data give something to dress into. */
export function isCarcass(item: ItemId): boolean {
  return "dressing" in ITEMS[item];
}
