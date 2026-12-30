// What is made here: the items a map asks to be made or extracted on it (D-136), the pieces and the
// numbers that count as made or extracted in a map run, what making and losing pieces do to them, and
// what is left when the count ends.
import type { ItemId } from "./data/items.js";
import type { MapDef } from "./data/map-defs.js";
import { withoutMadeMark, type Piece } from "./pieces.js";
import { keptPieceByPiece } from "./piece-keeping.js";
import type { GearPieces, MapRun, RunCharacter } from "./types.js";

/** The items `map` asks to be made or extracted on it; none for a map that asks for neither. */
export function askedItems(map: MapDef): readonly ItemId[] {
  const { madeHere, extractedHere } = map.solving;
  if (extractedHere !== undefined) return [extractedHere.item];
  return madeHere?.items.map(({ item }) => item) ?? [];
}

/**
 * How many pieces of `item` count as made here now: for a kind kept piece by piece the marked ones
 * in the backpack and the gear, for a counted item the number the map run keeps (D-469).
 */
export function countMadeHere(
  character: Pick<RunCharacter, "backpackPieces" | "gearPieces">,
  counts: MapRun["madeHereCounts"],
  item: ItemId,
): number {
  if (!keptPieceByPiece(item)) return counts[item] ?? 0;
  const carried: (Piece | null)[] = [
    ...character.backpackPieces,
    ...Object.values(character.gearPieces),
  ];
  return carried.filter((piece) => piece?.kind === item && piece.madeHere)
    .length;
}

/**
 * The run with nothing counted as made here, and no minute of those fed counted (D-131): the pieces
 * of its backpack and gear stay and lose their mark, and its counts are empty and at 0. The run given
 * is not changed.
 */
export function nothingCounted<Run extends MapRun>(run: Run): Run {
  const { character } = run;
  return {
    ...run,
    character: {
      ...character,
      backpackPieces: character.backpackPieces.map(withoutMadeMark),
      gearPieces: Object.fromEntries(
        Object.entries(character.gearPieces).map(([slot, piece]) => [
          slot,
          piece && withoutMadeMark(piece),
        ]),
      ) as GearPieces,
    },
    madeHereCounts: {},
    fedStreak: 0,
  };
}

/**
 * The counts after pieces went from the backpack, so that the pieces that do not count go first
 * (D-484): each number the smaller of itself and the pieces of its item left there, an item at 0
 * leaving the record. It runs when the pieces go and not when the count is read, or pieces received
 * later would count in place of the ones used up. A counted item that combat can take needs the same
 * rule at the combat's result before an order may ask for it. Inputs are not changed.
 */
export function countsAfterPiecesWent(
  counts: MapRun["madeHereCounts"],
  backpack: RunCharacter["backpack"],
): MapRun["madeHereCounts"] {
  return Object.fromEntries(
    (Object.keys(counts) as ItemId[]).flatMap((item) => {
      const left = Math.min(counts[item]!, backpack[item]);
      return left > 0 ? [[item, left]] : [];
    }),
  );
}

/**
 * The pieces of the backpack and the counts after „Wytwórz” put one `item` there, its piece the last
 * of `backpackPieces`: where `asked` holds the item, that piece gets the mark or the number of the
 * counted item rises by one; otherwise both stay as given. Inputs are not changed.
 */
export function madeOnOrder(
  backpackPieces: Piece[],
  counts: MapRun["madeHereCounts"],
  item: ItemId,
  asked: readonly ItemId[],
): Pick<RunCharacter, "backpackPieces"> & Pick<MapRun, "madeHereCounts"> {
  if (!asked.includes(item)) return { backpackPieces, madeHereCounts: counts };
  if (!keptPieceByPiece(item))
    return {
      backpackPieces,
      madeHereCounts: { ...counts, [item]: (counts[item] ?? 0) + 1 },
    };
  return {
    backpackPieces: backpackPieces.map((piece, index) =>
      index === backpackPieces.length - 1
        ? { ...piece, madeHere: true }
        : piece,
    ),
    madeHereCounts: counts,
  };
}
