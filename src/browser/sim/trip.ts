import { backpackCap, newBackpack } from "./character.js";
import { BALANCE } from "./data/balance.js";
import type { MapDef } from "./data/map-defs.js";
import { workingEntries } from "./gone-parts.js";
import { movedToBackpack, movedToChest, type Piece } from "./pieces.js";
import { piecesFitting, placesOf, placesTaken } from "./places.js";
import { suppressedHere, type Standing } from "./surroundings.js";
import type {
  Backpack,
  Chest,
  GameMapRun,
  TripEntry,
  TripPlan,
} from "./types.js";
import type { ItemId } from "./data/items.js";

/** Pieces held across item kinds, for what is reported in pieces; absent entries hold none. */
export function pieceCount(pieces: Partial<Record<ItemId, number>>): number {
  return Object.values(pieces).reduce((sum, count) => sum + count, 0);
}

/**
 * The counts less `count` pieces of `item`, the entry left out where none stays. `count` is at most what
 * the counts hold. The counts given are not changed.
 */
export function withoutCounted(
  counts: Partial<Record<ItemId, number>>,
  item: ItemId,
  count: number,
): Partial<Record<ItemId, number>> {
  const left = { ...counts };
  const rest = (left[item] ?? 0) - count;
  if (rest > 0) left[item] = rest;
  else delete left[item];
  return left;
}

/**
 * The free places of the chest: its capacity less the places its things take, and 0 for a chest at or above
 * its capacity, which a lowered capacity or a loaded document leaves and which reads as full (D-386).
 */
export function chestRoom(chest: Chest): number {
  return Math.max(0, BALANCE.chestCapacity - placesTaken(chest.pieces));
}

/**
 * One shared budget of places, spent in list order, including a partial row: each entry takes the whole
 * pieces that still fit, and an entry that does not fit does not stop those after it (D-179). Sources
 * stay untouched.
 */
export function clipTrip(
  plan: readonly TripEntry[],
  source: Partial<Record<ItemId, number>>,
  budget: number,
): TripEntry[] {
  let room = Math.max(0, budget);
  const result: TripEntry[] = [];
  for (const { item, count } of plan) {
    const fitting = piecesFitting(item, room);
    const taken = Math.min(count, source[item] ?? 0, fitting);
    if (taken > 0) {
      result.push({ item, count: taken });
      room -= taken * placesOf(item);
    }
  }
  return result;
}

/**
 * What a run lets in and out of itself: the caps and the list of a map's data, or nothing at all for a
 * journey (`NO_TRIP_LIMITS`), whose trips the backpack and the chest alone cut.
 */
export type TripLimits = Pick<MapDef, "carryIn" | "carryOut" | "keepsOut">;

export const NO_TRIP_LIMITS: TripLimits = {};

/** Whether the map's list of items that do not go in names `item` (D-187). */
const keptOut = (map: TripLimits, item: ItemId): boolean =>
  map.keepsOut?.includes(item) ?? false;

/**
 * Whether a piece of `item` can enter the map with a character: the map lets something in, and not all but it
 * (D-187).
 */
export function letsIn(map: TripLimits, item: ItemId): boolean {
  return map.carryIn !== 0 && !keptOut(map, item);
}

/** The entries of the take list the map lets in: the working ones, without the items of its list (D-187). */
function admittedTake(plan: TripPlan, map: TripLimits): TripEntry[] {
  return workingEntries(plan.take).filter((entry) => !keptOut(map, entry.item));
}

/** The places the things of a list take at most: the backpack's height (D-64), cut by the map's cap where it has one. */
const entryCap = (height: number, map: TripLimits): number =>
  Math.min(height, map.carryIn ?? Infinity);

/**
 * The entries a send takes into a manual map run, the one rule every start uses (D-189, D-214): the
 * take list, without the items the map's list keeps out (D-187), is cut by the chest's stock, by
 * `height`, the height of the character's backpack (D-64), and by the map's entry cap, in list order.
 * A solved map takes the same way (D-189).
 */
export function sendTake(
  plan: TripPlan,
  chest: Chest,
  height: number,
  map: TripLimits,
): TripEntry[] {
  return clipTrip(admittedTake(plan, map), chest.pieces, entryCap(height, map));
}

/**
 * The whole set „Czekaj na komplet” waits for (D-179): the take list cut as `sendTake` cuts it if the
 * chest held everything, so a chest that holds the set sends exactly it in.
 */
export function tripKomplet(
  plan: TripPlan,
  height: number,
  map: TripLimits,
): TripEntry[] {
  const admitted = admittedTake(plan, map);
  const everything = Object.fromEntries(
    admitted.map((entry) => [entry.item, Infinity]),
  );
  return clipTrip(admitted, everything, entryCap(height, map));
}

/**
 * What the chest is short of the whole set, position by position in the order of the list, the pieces
 * of a thing in two positions counted once. Every piece of the chest counts, whatever its wear and
 * those the camp leaves (D-179). Nothing is missing where the set is ready, and nothing ever for a plan
 * without „Czekaj na komplet”.
 */
export function tripMissing(
  plan: TripPlan,
  chest: Chest,
  height: number,
  map: TripLimits,
): TripEntry[] {
  if (!plan.waitForAll) return [];
  const left = { ...chest.pieces };
  const missing: TripEntry[] = [];
  for (const { item, count } of tripKomplet(plan, height, map)) {
    const found = Math.min(count, left[item] ?? 0);
    left[item] = (left[item] ?? 0) - found;
    if (count > found) missing.push({ item, count: count - found });
  }
  return missing;
}

/**
 * Equipment leaves the chest before the first action is chosen: the counts, and for each kind kept
 * piece by piece the pieces that came first to the chest, which go into the backpack in their order
 * (D-179, D-474). `chestPieces` are the pieces the chest holds beside its counts, none where none
 * are given.
 */
export function takeTrip(
  plan: TripPlan,
  chest: Chest,
  height: number,
  map: TripLimits,
  chestPieces: readonly Piece[] = [],
): {
  chest: Chest;
  backpack: Backpack;
  chestPieces: Piece[];
  backpackPieces: Piece[];
} {
  const taken = sendTake(plan, chest, height, map);
  const pieces = { ...chest.pieces };
  const backpack = newBackpack();
  for (const { item, count } of taken) {
    pieces[item] = (pieces[item] ?? 0) - count;
    backpack[item] = count;
  }
  return {
    chest: { pieces },
    backpack,
    ...movedToBackpack(chestPieces, taken),
  };
}

/**
 * The chest after a completion deposits `loot`, the entries `tripLoot` clipped: the counts rise, and the
 * pieces of the kinds kept piece by piece that came first to the backpack go to the end of the chest
 * (D-179, D-183, D-474). The chest and the pieces given are not changed.
 */
export function depositTrip(
  chest: Chest,
  chestPieces: readonly Piece[],
  backpackPieces: readonly Piece[],
  loot: readonly TripEntry[],
): { chest: Chest; chestPieces: Piece[] } {
  const pieces = { ...chest.pieces };
  for (const { item, count } of loot)
    pieces[item] = (pieces[item] ?? 0) + count;
  return {
    chest: { pieces },
    chestPieces: movedToChest(chestPieces, backpackPieces, loot),
  };
}

/**
 * The same clipped snapshot drives both the live preview and the eventual deposit, for every run:
 * a manual run of a solved map brings its loot out as any other run does (D-189), so the list reads
 * neither of the run's marks, `solvedMapRun` and `characterCompletedMap`.
 */
export function tripLoot(
  run: Standing & Pick<GameMapRun, "bringPlan" | "character">,
  chest: Chest,
  map: TripLimits,
): TripEntry[] {
  return clipTrip(
    run.bringPlan,
    run.character.backpack,
    Math.min(
      backpackCap(run.character, suppressedHere(run)),
      map.carryOut ?? Infinity,
      chestRoom(chest),
    ),
  );
}

/**
 * A map-specific warning ignores stock: the map, rather than the backpack, cuts this plan. A gone
 * position asks for nothing (D-547), and neither does an item the map's list keeps out (D-187).
 */
export function tripEntryCut(
  plan: TripPlan,
  height: number,
  map: TripLimits,
): boolean {
  return (
    map.carryIn !== undefined &&
    map.carryIn <
      Math.min(
        height,
        admittedTake(plan, map).reduce(
          (sum, { item, count }) => sum + count * placesOf(item),
          0,
        ),
      )
  );
}

/** Whether a working entry of the take list names an item of the map's list, whatever the chest holds. */
export function tripKeepsOut(plan: TripPlan, map: TripLimits): boolean {
  return admittedTake(plan, map).length < workingEntries(plan.take).length;
}
