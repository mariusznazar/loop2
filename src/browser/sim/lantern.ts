// The lantern in the backpack of a map run burns with the time of the map, whoever carries it (D-1012).
import { ITEMS } from "./data/items.js";
import type { Piece } from "./pieces.js";
import type { RunCharacter } from "./types.js";
import { wornOnce } from "./wear.js";

/** Whether the piece is one that burns down by the minute: its row carries the mark of a lamp. */
const burns = ({ kind }: Piece): boolean => ITEMS[kind].lamp !== undefined;

/**
 * The character after one game minute of the lanterns of its backpack: each is one minute more
 * burnt, and one that reaches its minutes leaves the backpack and is counted in `wentOut`. With no
 * lantern there the character given comes back itself, with its very backpack. The character passed
 * is not changed.
 */
export function burnedLanterns<
  C extends Pick<RunCharacter, "backpack" | "backpackPieces">,
>(character: C): { character: C; wentOut: number } {
  if (!character.backpackPieces.some(burns)) return { character, wentOut: 0 };
  const backpack = { ...character.backpack };
  let wentOut = 0;
  const backpackPieces = character.backpackPieces.flatMap((piece) => {
    if (!burns(piece)) return [piece];
    const left = wornOnce(piece);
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
