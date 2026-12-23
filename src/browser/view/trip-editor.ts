/**
 * The pure rules of the trip plan's two lists, which the trip plan in React (`trip-plan.tsx`) reads,
 * the rule of a position's count among them, which it gives the shared number field.
 */
import type { GoneEntry, TripEntry } from "../sim/types.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { isGonePart, workingEntries } from "../sim/gone-parts.js";
import type { NumberReading } from "./controls/react-number-field.js";
import type { SelectOption } from "./controls/react-select-list.js";
import { goneWords } from "../sim/gone-parts.js";

/** A position of a trip list: an item with its count, or a gone thing with the count it asked for (D-547). */
export type TripPosition = TripEntry | GoneEntry;

/**
 * The key of a row: its item, or for a gone thing its place in the list, since the gone things of a
 * list are told apart by their place, not by their name (D-547).
 */
export function rowKey(position: TripPosition, index: number): string {
  return isGonePart(position) ? `gone/${index}` : position.item;
}

/**
 * A safe integer from 1 up (D-181); below that bound no gameplay maximum: reality clips the
 * requested count at the map's boundaries.
 */
export function tripCount(text: string): number | null {
  const count = Number(text);
  return text.trim() !== "" && Number.isSafeInteger(count) && count >= 1
    ? count
    : null;
}

/**
 * The number field's rule for a position's count (D-181): a count of `tripCount` is committed every
 * time it is typed, also when it equals the count held, so the screen can clear its message; text that
 * is no such count is rejected.
 */
export function readTripCount(text: string): NumberReading | null {
  const count = tripCount(text);
  return count === null ? null : { value: count, commit: true };
}

/** Items already on this list are offered solely in their own row. */
export function tripChoices(
  items: readonly ItemId[],
  list: readonly TripPosition[],
  own?: ItemId,
): ItemId[] {
  const held = workingEntries(list);
  return items.filter(
    (item) => item === own || !held.some((entry) => entry.item === item),
  );
}

const itemOption = (item: ItemId): SelectOption => [item, ITEMS[item].name];

/**
 * The options of a position's select list (D-547): a gone thing shows its marked text as the present
 * value, under the row's key, and then the items the list does not hold; an item shows the items the
 * list offers, its own included, as `tripChoices` gives them.
 */
export function positionChoices(
  items: readonly ItemId[],
  list: readonly TripPosition[],
  position: TripPosition,
  row: string,
): SelectOption[] {
  if (isGonePart(position))
    return [
      [row, goneWords(position.gone)],
      ...tripChoices(items, list).map(itemOption),
    ];
  return tripChoices(items, list, position.item).map(itemOption);
}
