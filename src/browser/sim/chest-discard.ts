// The player's two acts that throw things out of the team's chest (D-983, D-984): a number of pieces of
// a counted item, and one piece of a kind kept piece by piece. What is thrown out is lost and gives
// nothing in exchange; what the characters have on is not touched (D-985).
// Each function returns a new state and changes nothing passed to it.
import type { ItemId } from "./data/items.js";
import type { GameResult } from "./game.js";
import type { PieceChoice } from "./gear.js";
import { placeOfEqualPiece } from "./pieces.js";
import { keptPieceByPiece } from "./piece-keeping.js";
import { withoutCounted } from "./trip.js";
import type { GameState, Team } from "./types.js";

/** The result of a throwing out that left the chest of `state` as `chest` gives it. */
function withChest(
  state: GameState,
  chest: Partial<Pick<Team, "chest" | "chestPieces">>,
): GameResult {
  return { state: { ...state, team: { ...state.team, ...chest } }, events: [] };
}

/**
 * Throws `count` pieces of the counted item `item` out of the chest, or all the chest holds of it where
 * that is fewer. The very state for an item kept piece by piece, for a count that is no whole number of
 * at least 1 and where the chest holds none.
 */
export function discardCounted(
  state: GameState,
  item: ItemId,
  count: number,
): GameResult {
  const held = state.team.chest.pieces[item] ?? 0;
  if (
    keptPieceByPiece(item) ||
    !Number.isInteger(count) ||
    count < 1 ||
    held < 1
  )
    return { state, events: [] };
  return withChest(state, {
    chest: {
      pieces: withoutCounted(
        state.team.chest.pieces,
        item,
        Math.min(count, held),
      ),
    },
  });
}

/**
 * Throws out of the chest the piece the player saw, found as a pick of the gear finds it (D-461): the
 * equal piece at the place shown, otherwise the first equal piece. The very state where no piece of the
 * chest equals it.
 */
export function discardPiece(
  state: GameState,
  { piece, place }: PieceChoice,
): GameResult {
  const at = placeOfEqualPiece(state.team.chestPieces, piece, place);
  if (at < 0) return { state, events: [] };
  return withChest(state, {
    chest: {
      pieces: withoutCounted(state.team.chest.pieces, piece.kind, 1),
    },
    chestPieces: state.team.chestPieces.filter((_, index) => index !== at),
  });
}
