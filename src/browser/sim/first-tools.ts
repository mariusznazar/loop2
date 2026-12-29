// The first tool an archetype leaves in the chest as the player meets it (D-541): a piece of the kind
// its data name, drawn as a found one, where the chest has room for it.
import {
  ARCHETYPES,
  type ArchetypeDef,
  type ArchetypeId,
} from "./data/archetypes.js";
import { drawPiece } from "./pieces.js";
import { chestRoom } from "./trip.js";
import type { GameState } from "./types.js";

/**
 * The state after the archetypes of `met`, whom the player has just met, left their first tools, and
 * the generator after the draws. A tool the chest has no room for is left nowhere and does not come
 * later, and its archetype is not recorded. The inputs are not changed.
 */
export function withFirstTools(
  state: GameState,
  met: readonly ArchetypeId[],
  pieceRandom: number,
): { state: GameState; pieceRandom: number } {
  let current = state;
  let random = pieceRandom;
  for (const archetype of met) {
    const tool = (ARCHETYPES[archetype] as ArchetypeDef).firstTool;
    const { chest, chestPieces } = current.team;
    if (tool === undefined || chestRoom(chest) < 1) continue;
    const drawn = drawPiece(tool, null, random);
    random = drawn.state;
    current = {
      ...current,
      team: {
        ...current.team,
        chest: {
          pieces: { ...chest.pieces, [tool]: (chest.pieces[tool] ?? 0) + 1 },
        },
        chestPieces: [...chestPieces, drawn.piece],
      },
      toolsLeftBy: [...current.toolsLeftBy, archetype],
    };
  }
  return { state: current, pieceRandom: random };
}
