// How a lantern burns down (D-1012): in the backpack of a map run with the time of the map, whoever
// carries it, and at the camp by a set part for each lighting with it.
import { ITEMS } from "./data/items.js";
import type { Piece } from "./pieces.js";
import type { RunCharacter } from "./types.js";
import { wornBy } from "./wear.js";

/** Whether the piece is one that burns down by the minute: its row carries the mark of a lamp. */
const burns = ({ kind }: Piece): boolean => ITEMS[kind].lamp !== undefined;

type Carrier = Pick<RunCharacter, "backpack" | "backpackPieces">;

/**
 * The character after the pieces of its backpack that `burning` picks have burnt `minutes` each: one
 * that reaches its minutes leaves the backpack and is counted in `wentOut`.
 */
function burned<C extends Carrier>(
  character: C,
  minutes: number,
  burning: (piece: Piece, at: number) => boolean,
): { character: C; wentOut: number } {
  const backpack = { ...character.backpack };
  let wentOut = 0;
  const backpackPieces = character.backpackPieces.flatMap((piece, at) => {
    if (!burning(piece, at)) return [piece];
    const left = wornBy(piece, minutes);
    if (left !== null) return [left];
    backpack[piece.kind] -= 1;
    wentOut += 1;
    return [];
  });
  return {
    character: {
      ...character,
      backpack: wentOut === 0 ? character.backpack : backpack,
      backpackPieces,
    },
    wentOut,
  };
}

/**
 * The character after one game minute of the lanterns of its backpack, with the count of those that
 * went out. With no lantern there the character given comes back itself, with its very backpack. The
 * character passed is not changed.
 */
export function burnedLanterns<C extends Carrier>(
  character: C,
): { character: C; wentOut: number } {
  if (!character.backpackPieces.some(burns)) return { character, wentOut: 0 };
  return burned(character, 1, burns);
}

/**
 * The character after the lantern that came to its backpack first (D-474) burnt `minutes`, or all it
 * had left where that is less. The character passed is not changed.
 */
export function burnedFirstLantern<C extends Carrier>(
  character: C,
  minutes: number,
): C {
  const first = character.backpackPieces.findIndex(burns);
  return burned(character, minutes, (_, at) => at === first).character;
}
