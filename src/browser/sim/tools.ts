// The tool a use takes (D-23, D-451, D-469): the first pocket of the belt holding a piece of a tool that
// serves the verb and the target of the use, in the order of the pockets (D-458), or, for a tool the
// data take from the backpack, its piece that came first to the backpack. It reads the data of the
// items and the gear only: it imports neither the skills nor the pieces, so the skills can read the
// minutes of a tool without a cycle of imports.
import { POCKETS, type GearSlot } from "./data/gear.js";
import { ITEMS, type ItemDef, type ItemId } from "./data/items.js";
import type { Action, RunCharacter } from "./types.js";

/** The gear a use reads: what each slot holds, and the pieces of the kinds kept piece by piece. */
export type ToolGear = Pick<
  RunCharacter,
  "gear" | "gearPieces" | "backpackPieces"
>;

/** Where the piece of a tool serving a use lies: in the pockets or in the backpack. */
type Place = NonNullable<ItemDef["serves"]>["from"];

/** Whether the item is a tool taken from `place` whose row serves the verb and the target of the use. */
function servesUse(
  item: ItemId,
  place: Place,
  verb: Action["kind"],
  target: ItemId | undefined,
): boolean {
  const row: ItemDef = ITEMS[item];
  const serves = row.serves;
  if (row.tool === undefined || serves === undefined || serves.from !== place)
    return false;
  const verbs = typeof serves.verb === "string" ? [serves.verb] : serves.verb;
  return (
    verbs.includes(verb) &&
    (serves.target === undefined || serves.target === target)
  );
}

/**
 * The pocket whose piece a use of `verb` on `target` takes its tool from: the first pocket, in the
 * order of the pockets, that holds a piece of a tool of the pockets serving that verb and target; null
 * where none does.
 */
export function toolPocket(
  character: Pick<ToolGear, "gearPieces">,
  verb: Action["kind"],
  target: ItemId | undefined,
): GearSlot | null {
  for (let index = 1; index <= POCKETS; index += 1) {
    const slot: GearSlot = `pocket${index}`;
    const piece = character.gearPieces[slot];
    if (piece !== null && servesUse(piece.kind, undefined, verb, target))
      return slot;
  }
  return null;
}

/** The kind of tool a use of `verb` takes from the backpack; null for an action that takes none. */
export function backpackToolKind(
  verb: Action["kind"],
  target?: ItemId,
): ItemId | null {
  const kinds = Object.keys(ITEMS) as ItemId[];
  return (
    kinds.find((item) => servesUse(item, "backpack", verb, target)) ?? null
  );
}

/**
 * The place, in the pieces of the backpack, of the tool a use of `verb` on `target` takes from it: the
 * one that came first to the backpack (D-23); null where the backpack holds none.
 */
export function backpackTool(
  character: Pick<ToolGear, "backpackPieces">,
  verb: Action["kind"],
  target: ItemId | undefined,
): number | null {
  const at = character.backpackPieces.findIndex((piece) =>
    servesUse(piece.kind, "backpack", verb, target),
  );
  return at < 0 ? null : at;
}

/**
 * The minutes a use of `verb` on `target` takes off from the tool it takes: the shortening of the
 * piece `toolPocket` or `backpackTool` picks, and 0 where there is none, where the piece holds no
 * shortening (D-469) or no gear is given (D-387).
 */
export function toolShortening(
  character: ToolGear | undefined,
  verb: Action["kind"],
  target: ItemId | undefined,
): number {
  if (character === undefined) return 0;
  const slot = toolPocket(character, verb, target);
  const at = slot === null ? backpackTool(character, verb, target) : null;
  const piece =
    slot !== null
      ? character.gearPieces[slot]
      : at !== null
        ? character.backpackPieces[at]
        : null;
  return piece?.numbers.shortening ?? 0;
}
