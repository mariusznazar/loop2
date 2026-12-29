import { ENCHANTMENTS, type EnchantmentKind } from "./data/enchanting.js";
import {
  ITEMS,
  type ItemId,
  type NumberRule,
  type PieceKind,
  type PieceNumberName,
} from "./data/items.js";
import { copyPiece } from "./character.js";
import { nextRandom } from "./random.js";
import {
  bindingBlowsOf,
  pieceNumberBonusOf,
  skillProgress,
  skillsGrowing,
} from "./skills.js";
import type {
  Backpack,
  CharacterSkills,
  RunCharacter,
  TripEntry,
} from "./types.js";
import type { GearSlot } from "./data/gear.js";

/**
 * The numbers of a piece by their names, each one a number its kind's row gives the kind (D-471). A
 * piece holds the names of its kind (`pieceNumberNames`) and no other, so each name is optional in
 * the type, and a reader states by `!` that the kind of its piece names the number it reads. The
 * shortening is the one number a kind of its group may lack: a tool whose data give none holds none.
 */
export type PieceNumbers = Partial<Record<PieceNumberName, number>>;

/**
 * The power a mage has put into a piece (D-791) and its number, which the enchanter's branches gave at
 * that moment (D-470).
 */
export type Enchantment = { kind: EnchantmentKind; value: number };

/**
 * One piece of a kind kept piece by piece (D-469): the kind, the numbers of its own, and its wear,
 * the blows, the minutes or the uses it has already borne, which counts at the piece (D-471).
 * `enchantment` is absent from a piece with none. `madeHere` stands only on a piece of a map run that
 * „Wytwórz” finished in that map run, on a map that asks for its item (D-136).
 */
export type Piece = {
  kind: PieceKind;
  numbers: PieceNumbers;
  wear: number;
  enchantment?: Enchantment;
  madeHere?: true;
};

/** A copy of `piece` without the mark of a piece made here (D-136); the piece given is not changed. */
export function withoutMadeMark(piece: Piece): Piece {
  const unmarked = { ...piece };
  delete unmarked.madeHere;
  return unmarked;
}

/**
 * The properties of a row that give a kind kept piece by piece its numbers, of which its row holds
 * one: the names of those numbers in the order they are drawn, and the one among them that the wear
 * of a piece of the kind reaches when the piece breaks. One step of the generator draws each number
 * that is not fixed, so the count of steps a piece takes does not depend on its maker. The order is a
 * contract: it fixes which step gives which number, and so the pieces of a seed.
 */
const NUMBERED = {
  weapon: { names: ["damage", "blows"], limit: "blows" },
  clothing: { names: ["insulation", "minutes"], limit: "minutes" },
  shield: { names: ["reduction", "blows"], limit: "blows" },
  armour: { names: ["reduction", "insulation", "blows"], limit: "blows" },
  tool: { names: ["shortening", "uses"], limit: "uses" },
  lamp: { names: ["minutes"], limit: "minutes" },
} as const satisfies Record<
  string,
  { names: readonly PieceNumberName[]; limit: PieceNumberName }
>;

const NUMBERED_PROPERTIES = Object.keys(NUMBERED) as (keyof typeof NUMBERED)[];

/** Whether an item is kept piece by piece: its row carries the mark (D-469), read from nothing else. */
export function keptPieceByPiece(item: ItemId): item is PieceKind {
  return ITEMS[item].keeping === "piece-by-piece";
}

/** Whether the power goes into a piece of the item: a weapon or a piece of clothing, as its data say. */
export function takesEnchantment(
  item: ItemId,
  power: EnchantmentKind,
): boolean {
  return (
    keptPieceByPiece(item) &&
    ITEMS[item][ENCHANTMENTS[power].into] !== undefined
  );
}

/** Whether the draws and marks of fixed of a row name the numbers given: each of them and no other. */
function drawsExactly(
  drawn: Partial<Record<PieceNumberName, NumberRule>>,
  names: readonly PieceNumberName[],
): boolean {
  return (
    Object.keys(drawn).length === names.length &&
    names.every((name) => drawn[name] !== undefined)
  );
}

/**
 * The row of a kind kept piece by piece: the names of its numbers in their order, the name of its
 * limit, the centres of its numbers, which its row gives, and how it draws each or that it is fixed.
 * The shortening is no number of a tool whose row gives none. A fault for an item that is counted, or
 * whose row gives the numbers of none of `NUMBERED` or of more than one, or whose draws and marks name
 * other numbers than the row gives, or a tool that shortens an action with no verb and target
 * (`serves`). A tool that shortens nothing in the data needs none for its piece (D-469).
 */
function rowOfKind(item: ItemId): {
  kind: PieceKind;
  names: readonly PieceNumberName[];
  limit: PieceNumberName;
  centres: PieceNumbers;
  drawn: Partial<Record<PieceNumberName, NumberRule>>;
} {
  const row = ITEMS[item];
  const given = NUMBERED_PROPERTIES.filter(
    (property) => row[property] !== undefined,
  );
  const drawn = row.drawn ?? {};
  const names = given
    .slice(0, 1)
    .flatMap((property): readonly PieceNumberName[] => NUMBERED[property].names)
    .filter(
      (name) => name !== "shortening" || row.tool?.shortening !== undefined,
    );
  if (
    !keptPieceByPiece(item) ||
    given.length !== 1 ||
    !drawsExactly(drawn, names) ||
    (given[0] === "tool" &&
      (row.tool?.shortening ?? 0) > 0 &&
      row.serves === undefined)
  )
    throw new Error(`pieces: ${item} is not a kind of piece with its draws`);
  return {
    kind: item,
    names,
    limit: NUMBERED[given[0]].limit,
    centres: row[given[0]] as PieceNumbers,
    drawn,
  };
}

/** The names of the numbers a piece of a kind carries, in the order they are drawn (D-471). */
export function pieceNumberNames(item: ItemId): readonly PieceNumberName[] {
  return rowOfKind(item).names;
}

/**
 * The number of a piece that its wear reaches when it breaks (D-145, D-471): the blows of a weapon,
 * of a shield and of armour, the minutes of a piece of clothing and of a lamp, the uses of a tool.
 */
export function wearLimit({
  kind,
  numbers,
}: Pick<Piece, "kind" | "numbers">): number {
  return numbers[rowOfKind(kind).limit]!;
}

/** The numbers of the names given, each the one `numberOf` gives for its name, asked in their order. */
function numbersOf(
  names: readonly PieceNumberName[],
  numberOf: (name: PieceNumberName) => number,
): PieceNumbers {
  return Object.fromEntries(names.map((name) => [name, numberOf(name)]));
}

/**
 * The piece of a kind with the numbers of the kind and no wear: the piece that a kind named alone
 * stands for (the flags of the balance instrument name a piece so).
 */
export function pieceOfKind(item: ItemId): Piece {
  const { kind, names, centres } = rowOfKind(item);
  return { kind, numbers: numbersOf(names, (name) => centres[name]!), wear: 0 };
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
 * The highest level of a maker whose level moves the interval of a number (D-472): each level above
 * the first, up to this one, moves it by the row's bonus, and a higher level gives points for
 * branches and moves nothing.
 */
const LAST_LEVEL_WITH_BONUS = 4;

/**
 * The new piece of a kind, its numbers drawn from the generator state given, and the state after
 * the draw (D-470, D-472, D-473). A fixed number is the one of the kind, takes no step and gets no
 * addition of the maker. Each other number is a whole number of the interval around the number of
 * the kind that the row's width gives, moved up by the row's bonus for each level of the maker above
 * the first, up to `LAST_LEVEL_WITH_BONUS`; the blows more of the ranks of the maker that raise them
 * (`bindingBlowsOf`) are added at the making of a weapon, and of no other kind (D-562); each number
 * more that the ranks of the maker's branches raise at the making (`pieceNumberBonusOf`) is added to
 * it (D-473). `maker` holds the skills of the maker at the moment of the making, and is `null` for a
 * piece won, which has chance alone: the numbers of a maker at the first level with no rank. The one
 * function serves both (D-476). The skills and the state passed are not changed.
 */
export function drawPiece(
  item: ItemId,
  maker: CharacterSkills | null,
  state: number,
): { piece: Piece; state: number } {
  const { kind, names, centres, drawn } = rowOfKind(item);
  const steps = Math.min(makerLevel(kind, maker), LAST_LEVEL_WITH_BONUS) - 1;
  let current = state;
  const numbers = numbersOf(names, (name) => {
    const rule = drawn[name]!;
    if (rule === "fixed") return centres[name]!;
    const { width, bonus } = rule;
    const step = nextRandom(current);
    current = step.state;
    const low = centres[name]! + steps * bonus - width / 2;
    return low + Math.floor(step.value * (width + 1));
  });
  if (maker !== null) {
    for (const name of names) {
      if (drawn[name] === "fixed") continue;
      const binding =
        name === "blows" && ITEMS[kind].weapon !== undefined
          ? bindingBlowsOf(maker, kind)
          : 0;
      numbers[name] =
        numbers[name]! + pieceNumberBonusOf(maker, kind, name) + binding;
    }
  }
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
 * Whether two pieces, or two empty places, are the same: both none, or the same kind, numbers, wear and
 * enchantment. A piece and none are never the same. The mark `madeHere` is not compared: pieces are compared
 * outside a map run and between the gear a run leaves and the character's, where the mark is no part
 * of what a piece is.
 */
export function samePiece(left: Piece | null, right: Piece | null): boolean {
  if (left === null || right === null) return left === right;
  return (
    left.kind === right.kind &&
    left.wear === right.wear &&
    left.enchantment?.kind === right.enchantment?.kind &&
    left.enchantment?.value === right.enchantment?.value &&
    pieceNumberNames(left.kind).every(
      (name) => left.numbers[name] === right.numbers[name],
    )
  );
}

/**
 * The index in `pieces` of the piece equal to the one the player chose where a screen showed it at
 * `place` (D-461): `place` where an equal piece stands there, since the list may have changed since the
 * screen was drawn, otherwise the first equal piece; -1 where none is equal.
 */
export function placeOfEqualPiece(
  pieces: readonly Piece[],
  piece: Piece,
  place: number,
): number {
  const equals = (listed: Piece | undefined): boolean =>
    listed !== undefined && samePiece(listed, piece);
  return equals(pieces[place]) ? place : pieces.findIndex(equals);
}

/**
 * The first `count` pieces of `kind` in `pieces`, in their order, and all the others in theirs: the
 * one rule that picks pieces for a list of the trip plan (D-474). Fewer come where `pieces` holds
 * fewer. The pieces given are not changed.
 */
function firstOfKind(
  pieces: readonly Piece[],
  kind: PieceKind,
  count: number,
): { taken: Piece[]; left: Piece[] } {
  const taken: Piece[] = [];
  const left: Piece[] = [];
  for (const piece of pieces) {
    if (piece.kind === kind && taken.length < count)
      taken.push(copyPiece(piece));
    else left.push(piece);
  }
  return { taken, left };
}

/**
 * The pieces of the chest after a start takes `taken` of them, and the pieces that go into the
 * backpack (D-179, D-474): for each entry of a kind kept piece by piece, in the order of the entries,
 * the pieces of that kind that came first to the chest, in their order. The entries are those the
 * counts clipped (`sendTake`); an entry of a counted kind moves no piece. The chest's pieces are not
 * changed.
 */
export function movedToBackpack(
  chestPieces: readonly Piece[],
  taken: readonly TripEntry[],
): { chestPieces: Piece[]; backpackPieces: Piece[] } {
  let left = [...chestPieces];
  const backpackPieces: Piece[] = [];
  for (const { item, count } of taken) {
    if (!keptPieceByPiece(item)) continue;
    const split = firstOfKind(left, item, count);
    backpackPieces.push(...split.taken);
    left = split.left;
  }
  return { chestPieces: left, backpackPieces };
}

/**
 * The pieces of the chest after a completion deposits `loot`: the pieces the chest held, then, for
 * each entry of a kind kept piece by piece, in the order of the entries, the pieces of that kind that
 * came first to the backpack, as the last pieces of the chest, in their order; the newer pieces of
 * the backpack are not brought and so are lost with it (D-179, D-183, D-474). Each piece that comes
 * loses the mark of a piece made here, which belongs to its map run alone (D-136). The pieces given
 * are not changed.
 */
export function movedToChest(
  chestPieces: readonly Piece[],
  backpackPieces: readonly Piece[],
  loot: readonly TripEntry[],
): Piece[] {
  const chest = [...chestPieces];
  let left = [...backpackPieces];
  for (const { item, count } of loot) {
    if (!keptPieceByPiece(item)) continue;
    const split = firstOfKind(left, item, count);
    chest.push(...split.taken.map(withoutMadeMark));
    left = split.left;
  }
  return chest;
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
