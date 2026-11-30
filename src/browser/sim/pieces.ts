import {
  ITEMS,
  type ItemId,
  type NumberDraw,
  type PieceKind,
  type PieceNumberName,
} from "./data/items.js";
import { nextRandom } from "./random.js";
import { bindingBlowsOf, skillProgress, skillsGrowing } from "./skills.js";
import type {
  Backpack,
  CharacterSkills,
  GearSlot,
  RunCharacter,
} from "./types.js";

/** The numbers of a piece, each one a number its kind's row gives the kind (D-471). */
export type PieceNumbers = Record<PieceNumberName, number>;

/**
 * One piece of a kind kept piece by piece (D-469): the kind, the numbers of its own, and its wear,
 * the blows it has already borne, which counts at the piece (D-471).
 */
export type Piece = {
  kind: PieceKind;
  numbers: PieceNumbers;
  wear: number;
};

/**
 * The numbers of a piece in the order they are drawn: one step of the generator for each, so the
 * count of steps a piece takes does not depend on its maker. The order is a contract: it fixes which
 * step gives which number, and so the pieces of a seed.
 */
const NUMBER_ORDER: readonly PieceNumberName[] = ["damage", "blows"];

/** Whether an item is kept piece by piece: its row carries the mark (D-469), read from nothing else. */
export function keptPieceByPiece(item: ItemId): item is PieceKind {
  return ITEMS[item].keeping === "piece-by-piece";
}

/** The centres of a kind's numbers, which its row gives, and how it draws each; a fault for a kind that has none. */
function rowOfKind(item: ItemId): {
  kind: PieceKind;
  centres: PieceNumbers;
  drawn: Record<PieceNumberName, NumberDraw>;
} {
  const { weapon, drawn } = ITEMS[item];
  if (!keptPieceByPiece(item) || weapon === undefined || drawn === undefined)
    throw new Error(`pieces: ${item} is not a kind of piece with its draws`);
  return { kind: item, centres: weapon, drawn };
}

/**
 * The piece of a kind with the numbers of the kind and no wear: the piece that a kind named alone
 * stands for (the flags of the balance instrument name a piece so).
 */
export function pieceOfKind(item: ItemId): Piece {
  const { kind, centres } = rowOfKind(item);
  return {
    kind,
    numbers: { damage: centres.damage, blows: centres.blows },
    wear: 0,
  };
}

/**
 * The level of the character skill that grows the making of a kind, from the pairs of the data, in
 * the skills of a maker; the first level for a won piece, which has no maker, and for a kind whose
 * making no skill grows.
 */
function makerLevel(kind: PieceKind, maker: CharacterSkills | null): number {
  const skill = skillsGrowing("craft", kind)[0];
  if (maker === null || skill === undefined) return 1;
  return skillProgress(maker, skill).level;
}

/**
 * The new piece of a kind, its numbers drawn from the generator state given, and the state after
 * the draw (D-470, D-472, D-473). Each number is a whole number of the interval around the number of
 * the kind that the row's width gives, moved up by the row's bonus for each level of the maker above
 * the first; the blows more of the ranks of the maker that raise them (`bindingBlowsOf`) are added at
 * the making. `maker` holds the skills of the maker at the moment of the making, and is `null` for a
 * piece won, which has chance alone: the numbers of a maker at the first level with no rank. The one
 * function serves both (D-476). The skills and the state passed are not changed.
 */
export function drawPiece(
  item: ItemId,
  maker: CharacterSkills | null,
  state: number,
): { piece: Piece; state: number } {
  const { kind, centres, drawn } = rowOfKind(item);
  const level = makerLevel(kind, maker);
  const numbers: PieceNumbers = { damage: 0, blows: 0 };
  let current = state;
  for (const name of NUMBER_ORDER) {
    const { width, bonus } = drawn[name];
    const step = nextRandom(current);
    current = step.state;
    const low = centres[name] + (level - 1) * bonus - width / 2;
    numbers[name] = low + Math.floor(step.value * (width + 1));
  }
  numbers.blows += maker === null ? 0 : bindingBlowsOf(maker, kind);
  return {
    piece: { kind, numbers, wear: 0 },
    state: current,
  };
}

/**
 * What a character carries of the kinds kept piece by piece, beside the counts of the same kinds:
 * the pieces of its backpack in the order they came into it, and the piece each slot of its gear
 * holds. For a kind kept piece by piece the count of `backpack` and the slot of `gear` say how many
 * and which, the pieces say which ones, and the two never part: the moves below take both together.
 */
export type Carried = Pick<
  RunCharacter,
  "backpack" | "backpackPieces" | "gear" | "gearPieces"
>;

/**
 * The backpack with one piece of `item` made by `maker` put in as the last of its pieces (D-474), and
 * the generator state after the draw; the count of the item rises by one, as a counted item's does,
 * and the state is the one given for an item that is counted, which draws nothing. `maker` holds the
 * skills the map run started with, so a rank bought during the map run changes no number (D-200,
 * D-473). The backpack and the pieces passed are not changed.
 */
export function madeInBackpack(
  backpack: Backpack,
  backpackPieces: readonly Piece[],
  item: ItemId,
  maker: CharacterSkills,
  state: number,
): { backpack: Backpack; backpackPieces: Piece[]; state: number } {
  const counted = { ...backpack, [item]: backpack[item] + 1 };
  if (!keptPieceByPiece(item))
    return { backpack: counted, backpackPieces: [...backpackPieces], state };
  const drawn = drawPiece(item, maker, state);
  return {
    backpack: counted,
    backpackPieces: [...backpackPieces, drawn.piece],
    state: drawn.state,
  };
}

/**
 * The carried things after one piece of `item` went from the backpack into `slot`, and the piece the
 * slot held, if any, into the backpack (D-458, D-457): the counts of both move, and so do the
 * pieces of the kinds kept piece by piece — the piece taken is the first of its kind in the backpack
 * and the piece put back is the last one (D-474). A kind kept piece by piece that the counts say is
 * there and the pieces do not hold is a fault of the caller. Inputs are not changed.
 */
export function putOn(carried: Carried, slot: GearSlot, item: ItemId): Carried {
  const held = carried.gear[slot];
  const backpack = { ...carried.backpack };
  backpack[item] -= 1;
  let backpackPieces = [...carried.backpackPieces];
  let put: Piece | null = null;
  if (keptPieceByPiece(item)) {
    const at = backpackPieces.findIndex((piece) => piece.kind === item);
    if (at < 0)
      throw new Error(`pieces: the backpack holds no piece of ${item}`);
    put = backpackPieces[at];
    backpackPieces = backpackPieces.filter((_, index) => index !== at);
  }
  if (held !== null) {
    backpack[held] += 1;
    if (keptPieceByPiece(held)) {
      const taken = carried.gearPieces[slot];
      if (taken === null)
        throw new Error(`pieces: ${slot} holds no piece of ${held}`);
      backpackPieces.push(taken);
    }
  }
  return {
    gear: { ...carried.gear, [slot]: item },
    gearPieces: { ...carried.gearPieces, [slot]: put },
    backpack,
    backpackPieces,
  };
}
