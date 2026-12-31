// What an action makes and how many pieces of it, read from the data: the one answer for the camp's
// refusal of work, the camp's end of an action and everything that names what is being made. Pure.
import { addsBy } from "./action-kinds.js";
import { cooksDish } from "./cooking.js";
import { ACTIONS } from "./data/actions.js";
import { ITEMS, type ItemId } from "./data/items.js";
import type { Action } from "./types.js";

/**
 * The thing an action makes and its number, null for one that makes none: a making and a cooking name
 * their product, a cooking with the portions of its row, and a dressing names its material, the carcass,
 * whose row holds what it gives. The number is what the action gives with no piece added by chance.
 */
export function madeBy(action: Action): { item: ItemId; count: number } | null {
  if (addsBy(action, "dresses")) return ITEMS[action.item].dressing!;
  if (!addsBy(action, "makes")) return null;
  const count = cooksDish(action) ? ACTIONS[action.kind].cooks.portions : 1;
  return { item: action.item, count };
}
