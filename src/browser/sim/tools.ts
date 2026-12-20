// The tool a use takes (D-23, D-451, D-469): the first pocket of the belt holding a piece of a tool that
// serves the verb and the target of the use, in the order of the pockets (D-458). It reads the data of
// the items and the gear only: it imports neither the skills nor the pieces, so the skills can read the
// minutes of a tool without a cycle of imports.
import { POCKETS, type GearSlot } from "./data/gear.js";
import { ITEMS, type ItemId } from "./data/items.js";
import type { Action, RunCharacter } from "./types.js";

/** The gear a use reads: what each slot holds, and the pieces of the kinds kept piece by piece. */
export type ToolGear = Pick<RunCharacter, "gear" | "gearPieces">;

/** Whether the item is a tool whose row names the verb and the target of the use (`serves`, D-469). */
function servesUse(
  item: ItemId,
  verb: Action["kind"],
  target: ItemId,
): boolean {
  const row = ITEMS[item];
  return (
    row.tool !== undefined &&
    row.serves?.verb === verb &&
    row.serves.target === target
  );
}

/**
 * The pocket whose piece a use of `verb` on `target` takes its tool from: the first pocket, in the
 * order of the pockets, that holds a piece of a tool serving that verb and target; null where none
 * does, and for a use with no target.
 */
export function toolPocket(
  character: ToolGear,
  verb: Action["kind"],
  target: ItemId | undefined,
): GearSlot | null {
  if (target === undefined) return null;
  for (let index = 1; index <= POCKETS; index += 1) {
    const slot: GearSlot = `pocket${index}`;
    const piece = character.gearPieces[slot];
    if (piece !== null && servesUse(piece.kind, verb, target)) return slot;
  }
  return null;
}

/**
 * The minutes a use of `verb` on `target` takes off from the tool of the gear: the shortening of the
 * piece `toolPocket` picks, and 0 where there is none or no gear is given (D-387).
 */
export function toolShortening(
  character: ToolGear | undefined,
  verb: Action["kind"],
  target: ItemId | undefined,
): number {
  if (character === undefined) return 0;
  const slot = toolPocket(character, verb, target);
  return slot === null ? 0 : character.gearPieces[slot]!.numbers.shortening!;
}
