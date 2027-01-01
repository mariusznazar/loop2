/**
 * The rules of the carcass and of „Opraw — {tusza}”: how many carcasses of its loot a character
 * takes (D-480), why the dressing cannot start and why a rule of it never will (D-1315), what it takes
 * and what it leaves (D-1311, D-1313). It asks for no fire and no tool, and the carcass goes only as
 * the dressing ends, with the coming of the meat, so an attack that breaks it off costs nothing. Pure.
 */
import { shortOfOne, using } from "./character.js";
import { ITEMS, type ItemDef, type ItemId } from "./data/items.js";
import type { MapId } from "./data/maps.js";
import { isGonePart } from "./gone-parts.js";
import { leftOnMap } from "./map-loot.js";
import { piecesFitting } from "./places.js";
import { drawnUnder } from "./random.js";
import { skillBonus } from "./skills.js";
import type {
  Backpack,
  CharacterSkills,
  MapRun,
  Program,
  RunCharacter,
  TripEntry,
} from "./types.js";

/** A carcass is what the data give something to dress into. */
function isCarcass(item: ItemId): boolean {
  return "dressing" in ITEMS[item];
}

/** Whether the thing is had from a carcass alone: dressed from one, or made of a thing that is. */
export function fromCarcass(id: ItemId): boolean {
  const dressed = Object.values<ItemDef>(ITEMS).some(
    ({ dressing }) => dressing?.item === id,
  );
  const { recipe, dish }: ItemDef = ITEMS[id];
  const pieces = recipe?.uses ?? dish?.of ?? [];
  return dressed || pieces.some(({ item }) => fromCarcass(item));
}

/**
 * The pieces of a row's entry of a creature's loot that the character is to take: all of them, but of a
 * carcass no more than the list „Wynieś” `bring` asks beyond those the backpack holds, since it takes
 * places that a program which does not ask for it needs for its supplies (D-480).
 */
export function wantedFromLoot(
  { item, count }: TripEntry,
  backpack: Backpack,
  bring: readonly TripEntry[],
): number {
  if (!isCarcass(item)) return count;
  const listed = bring.find((entry) => entry.item === item)?.count ?? 0;
  return Math.max(0, Math.min(count, listed - backpack[item]));
}

/**
 * Whether a rule „Opraw” of `carcass` will not start for want of it: a creature of the map leaves it,
 * but neither list of the program as it stands now brings it and the backpack holds none (D-1315).
 */
export function carcassNotBrought(
  carcass: ItemId,
  {
    program,
    backpack,
    mapId,
  }: { program: Program; backpack: Backpack; mapId: MapId },
): boolean {
  const { take, bring } = program.tripPlan;
  const listed = [...take, ...bring].some(
    (entry) => !isGonePart(entry) && entry.item === carcass,
  );
  return !listed && backpack[carcass] === 0 && leftOnMap(mapId, carcass);
}

/** The pieces a dressing of `carcass` takes; none for the bare verb, which names no carcass. */
export function dressingPieces(
  carcass: ItemId | undefined,
): { item: ItemId; count: number }[] {
  return carcass === undefined ? [] : [{ item: carcass, count: 1 }];
}

/** Why a dressing of `carcass` cannot start now, null where it can. */
export function dressingRefusal(
  character: Pick<RunCharacter, "backpack">,
  carcass: ItemId,
): string | null {
  return shortOfOne(character.backpack, carcass);
}

/** The part of a map run a finished dressing changes: the character and the dressing generator. */
export type DressingLanding = Pick<MapRun, "character" | "dressingRandom">;

/**
 * The character and the dressing generator after a finished dressing of `carcass`: the carcass gone and
 * its meat in the backpack, which fits in the places the carcass leaves (D-1311), and one piece more
 * where the draw of „Dokładne cięcie” falls under its chance. The draw is made once for the dressing,
 * and only where a rank is bought; the piece more with no room is lost, `roomFor` telling the free
 * places with the meat in: those of the backpack, or at the camp those of the chest (D-1312). Null
 * where the carcass is no longer there. Inputs are not changed.
 */
export function dressingLanded<T extends DressingLanding>(
  state: T,
  carcass: ItemId,
  skills: CharacterSkills,
  roomFor: (dressed: RunCharacter) => number,
): T | null {
  const { character } = state;
  const dressing = ITEMS[carcass].dressing;
  if (dressing === undefined || character.backpack[carcass] < 1) return null;
  const { item, count } = dressing;
  const taken = using(character, carcass, 1);
  const withMeat = (held: number): RunCharacter => ({
    ...taken,
    backpack: { ...taken.backpack, [item]: taken.backpack[item] + held },
  });
  const chance = skillBonus(skills, "extraPiece");
  const extra = drawnUnder(chance, state.dressingRandom);
  let made = withMeat(count);
  if (extra.hit && piecesFitting(item, roomFor(made)) >= 1)
    made = withMeat(count + 1);
  return { ...state, character: made, dressingRandom: extra.state };
}
