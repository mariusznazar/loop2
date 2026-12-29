/**
 * Why a cooking cannot start, and what a cooking takes (D-1020, D-1019). A cooking starts only where a
 * campfire burns on the character's tile in that game minute, so the fire is asked first, and only then
 * the pieces of the dish. Pure: nothing here draws or changes the run.
 */
import { holds, lacking } from "./character.js";
import { campfireHere } from "./branch-actions.js";
import { ACTIONS, type ActionDef } from "./data/actions.js";
import { ITEMS, type ItemId } from "./data/items.js";
import type { Action, MapRun } from "./types.js";

/** The part of a map run a cooking reads: its campfires and its character. */
type CookingState = Pick<MapRun, "campfires" | "character">;

/** The actions that cook a dish: „Ugotuj” and „Ugotuj garnek”. */
export type CookingAction = Extract<Action, { kind: "cookDish" | "cookPot" }>;

/**
 * The pieces a cooking of `dish` takes: the dish's row names the pieces of one portion, and the portions
 * of the action multiply them, so the pot takes three times the price of the bare cooking (D-1019).
 */
export function cookingPieces(
  kind: CookingAction["kind"],
  dish: ItemId,
): { item: ItemId; count: number } {
  const row = ITEMS[dish].dish!;
  const { portions } = (ACTIONS[kind] as ActionDef).cooks!;
  return { item: row.of.item, count: row.of.count * portions };
}

/**
 * Why a cooking cannot start now, null where it can. The fire comes first, as the reason "tu nie płonie
 * ognisko", and a stick or a torch is no campfire; then the pieces of the dish that the backpack lacks,
 * since a reason about the state of things stands before one about the backpack (D-380).
 */
export function cookingRefusal(
  run: CookingState,
  action: CookingAction,
): string | null {
  if ((campfireHere(run)?.minutesLeft ?? 0) <= 0)
    return "tu nie płonie ognisko";
  const need = cookingPieces(action.kind, action.item);
  return holds(run.character.backpack, need)
    ? null
    : lacking(run.character.backpack, need);
}
