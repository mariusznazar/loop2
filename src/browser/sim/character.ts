import { GEAR_SLOTS, type GearSlot } from "./data/gear.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { RESOURCES, type ResourceId } from "./data/resources.js";
import type { SkillId } from "./data/skills.js";
import { TRAITS, type Traits } from "./data/traits.js";
import { namesInRow } from "./element-words.js";
import { placesTaken } from "./places.js";
import type { Backpack, Gear, GearPieces, RunCharacter } from "./types.js";
import type { Piece } from "./pieces.js";
import { skillBonus, skillsWithout } from "./skills.js";

/** The traits of a new character, from the data; the one place traits are made. */
export function newTraits(): Traits {
  return { ...TRAITS };
}

/** An empty backpack: 0 pieces of every item. */
export function newBackpack(): Backpack {
  return Object.fromEntries(
    (Object.keys(ITEMS) as ItemId[]).map((id) => [id, 0]),
  ) as Backpack;
}

/** The places the things of the backpack take together. */
export function backpackCount(backpack: Backpack): number {
  return placesTaken(backpack);
}

/** Whether the backpack holds `count` pieces of `item`. */
export function holds(
  backpack: Backpack,
  need: { item: ItemId; count: number },
): boolean {
  return backpack[need.item] >= need.count;
}

/** The name of an item as the game writes it, in lower case: read from the item's row. */
export function itemName(item: ItemId): string {
  return ITEMS[item].name;
}

/** „patyk i jagoda leżą”, or „patyk leży”: the subject and the verb of a reason about resources. */
export function resourcesLie(resources: readonly ResourceId[]): {
  names: string;
  verb: "leży" | "leżą";
} {
  return {
    names: namesInRow(resources.map((id) => RESOURCES[id].name)),
    verb: resources.length === 1 ? "leży" : "leżą",
  };
}

/** „nie znasz miejsca, gdzie leży {rzecz}”: no known tile holds the resource, or all of several. */
export function unknownPlace(resources: readonly ResourceId[]): string {
  const { names, verb } = resourcesLie(resources);
  return `nie znasz miejsca, gdzie ${verb} ${names}`;
}

/** „brakuje {how many} × {item}”: what the backpack lacks of the pieces `need` names. */
export function lacking(
  backpack: Backpack,
  need: { item: ItemId; count: number },
): string {
  return `brakuje ${need.count - backpack[need.item]} × ${itemName(need.item)}`;
}

/**
 * `lacking` of the first entry of `needs` the backpack does not hold, in the order of the list; null where
 * it holds every one.
 */
export function lackingFirst(
  backpack: Backpack,
  needs: readonly { item: ItemId; count: number }[],
): string | null {
  const need = needs.find((each) => !holds(backpack, each));
  return need === undefined ? null : lacking(backpack, need);
}

/**
 * The backpack with every entry of `needs` taken out, or null where it does not hold every one. The
 * backpack given is not changed.
 */
export function takenFrom(
  backpack: Backpack,
  needs: readonly { item: ItemId; count: number }[],
): Backpack | null {
  if (!needs.every((need) => holds(backpack, need))) return null;
  const left = { ...backpack };
  for (const { item, count } of needs) left[item] -= count;
  return left;
}

/** „brakuje 1 × {item}” where the backpack holds no piece of `item`; null where it holds one. */
export function shortOfOne(backpack: Backpack, item: ItemId): string | null {
  const need = { item, count: 1 };
  return holds(backpack, need) ? null : lacking(backpack, need);
}

/** The backpack with `count` pieces of `item` taken out. */
export function without(
  backpack: Backpack,
  item: ItemId,
  count: number,
): Backpack {
  return { ...backpack, [item]: backpack[item] - count };
}

/** The character with `count` pieces of `item` taken out of its backpack. */
export function using(
  character: RunCharacter,
  item: ItemId,
  count: number,
): RunCharacter {
  return { ...character, backpack: without(character.backpack, item, count) };
}

/**
 * The backpack's cap, its height: the character's carrying capacity, raised by the branches bought
 * in the skills `suppressed` does not name (D-120) and by the pieces the item worn on „Plecy”
 * carries, where one is worn (D-64). `suppressed` is undefined at the camp, where no skill is.
 */
export function backpackCap(
  character: Pick<RunCharacter, "traits" | "gear" | "skills">,
  suppressed: readonly SkillId[] | undefined,
): number {
  const worn = character.gear.back;
  const raise = worn === null ? 0 : (ITEMS[worn].carries?.pieces ?? 0);
  const skills = skillsWithout(character.skills, suppressed ?? []);
  return (
    character.traits.carryingCapacity +
    skillBonus(skills, "carryingCapacity") +
    raise
  );
}

/**
 * The free places of the backpack: its height less the places its things take, and 0 for a backpack at or
 * above its height, which a loaded document leaves and which reads as full (D-386).
 */
export function backpackRoom(
  character: Pick<RunCharacter, "traits" | "gear" | "skills" | "backpack">,
  suppressed: readonly SkillId[] | undefined,
): number {
  return Math.max(
    0,
    backpackCap(character, suppressed) - backpackCount(character.backpack),
  );
}

/** The slots of the gear in the order of the data. */
export function gearSlots(): GearSlot[] {
  return Object.keys(GEAR_SLOTS) as GearSlot[];
}

/** The gear of a new character: every slot of the data holding none. */
export function newGear(): Gear {
  return Object.fromEntries(gearSlots().map((slot) => [slot, null])) as Gear;
}

/** The pieces of the gear of a new character: every slot of the data holding no piece (D-469). */
export function newGearPieces(): GearPieces {
  return Object.fromEntries(
    gearSlots().map((slot) => [slot, null]),
  ) as GearPieces;
}

/** A copy of a piece, sharing nothing with it. */
export function copyPiece(piece: Piece): Piece {
  const copy = { ...piece, numbers: { ...piece.numbers } };
  if (piece.enchantment) copy.enchantment = { ...piece.enchantment };
  return copy;
}

/** A copy of the pieces of a gear, slot by slot, sharing nothing with them. */
export function copyGearPieces(pieces: GearPieces): GearPieces {
  return Object.fromEntries(
    Object.entries(pieces).map(([slot, piece]) => [
      slot,
      piece && copyPiece(piece),
    ]),
  ) as GearPieces;
}

/**
 * Whether `item` fits `slot`: the slot is one of the data and the place the item's row names is the
 * slot's place (D-456). An item whose row names no place fits no slot.
 */
export function fitsSlot(item: ItemId, slot: GearSlot): boolean {
  return (
    Object.hasOwn(GEAR_SLOTS, slot) && ITEMS[item].fits === GEAR_SLOTS[slot]
  );
}
