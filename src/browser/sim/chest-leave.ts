// The player's act „Zostaw co najmniej” (D-1008): how many pieces of a kind the camp leaves in the
// team's chest. The number binds the camp alone, so map runs and earning loops do not read it.
// The function returns a new state and changes nothing passed to it.
import { BALANCE } from "./data/balance.js";
import { ITEMS, type ItemId } from "./data/items.js";
import type { GameResult } from "./game.js";
import type { GameState } from "./types.js";

/**
 * Sets `count` as what the camp leaves of `item`, one number for the kind, kept piece by piece or not;
 * 0 takes its entry away. The very state for a count that is no whole number from 0 to the chest's
 * capacity, for an item the data do not hold and for the number that stands.
 */
export function setLeaveAtLeast(
  state: GameState,
  item: ItemId,
  count: number,
): GameResult {
  if (
    !Object.hasOwn(ITEMS, item) ||
    !Number.isInteger(count) ||
    count < 0 ||
    count > BALANCE.chestCapacity ||
    (state.camp.leaveAtLeast[item] ?? 0) === count
  )
    return { state, events: [] };
  const leaveAtLeast = { ...state.camp.leaveAtLeast, [item]: count };
  if (count === 0) delete leaveAtLeast[item];
  return {
    state: { ...state, camp: { ...state.camp, leaveAtLeast } },
    events: [],
  };
}
