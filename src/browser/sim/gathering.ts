// The end of a gathering of a map run (D-66, D-71): one draw of the gathering generator, which
// moves one piece from the character's tile into the backpack on a hit. It returns a new state
// and changes nothing passed to it.
import { backpackRoom } from "./character.js";
import { BALANCE } from "./data/balance.js";
import { PATROL_LIMIT } from "./data/skills.js";
import { groundTile, withPiecesTaken, type GroundTiles } from "./ground.js";
import { piecesFitting } from "./places.js";
import { nextRandom } from "./random.js";
import { skillBonus } from "./skills.js";
import { toolPocket } from "./tools.js";
import { suppressedHere } from "./surroundings.js";
import type { CharacterSkills, Ground, RunBody } from "./types.js";
import type { ItemId } from "./data/items.js";
import type { ResourceId } from "./data/resources.js";
import { wornOnce } from "./wear.js";

/** What the end of a gathering changes. */
export type Gathering = Ground & Pick<RunBody, "character" | "gatherRandom">;

/** What a gathering changes, with the tiles of the ground alone. */
type Gathered = GroundTiles & Pick<RunBody, "character" | "gatherRandom">;

/**
 * What the end of a gathering changes, and the kind of the toporek it broke, or null where none broke
 * (D-145, D-451): the toporek of the pocket the gathering took, worn by one use and out of its pocket
 * at its last use.
 */
export type GatheringEnd = Gathered & { broken: ItemId | null };

/**
 * The end of a gathering of `resource`, step 5 of D-71: one draw from the gathering generator. A
 * hit, with the data's chance, moves one piece from the character's tile into the backpack as the
 * item of that resource — where the tile still holds a piece and the backpack has room, so never
 * more than lies on the tile —; a miss changes neither (D-66). A tile gathered to 0 pieces keeps
 * the key of its resource. The bonuses of the chance and the amount come from `skills`, those the
 * place lets act (D-120).
 *
 * A gathering of sticks by a hatchet (`toolPocket`) wears the piece of the first pocket that holds one,
 * hit or miss, by one use; a piece whose wear reaches its uses leaves its pocket, and `broken` names
 * it. A patrol takes no tool.
 */
export function finishGathering(
  state: Gathering,
  resource: ResourceId,
  patrol: boolean,
  skills: CharacterSkills,
): GatheringEnd {
  const gathered = gatherPieces(state, resource, patrol, skills);
  const pocket = patrol
    ? null
    : toolPocket(state.character, "gather", resource);
  if (pocket === null) return { ...gathered, broken: null };
  const { character } = gathered;
  const piece = state.character.gearPieces[pocket]!;
  const worn = wornOnce(piece);
  if (worn !== null)
    return {
      ...gathered,
      character: {
        ...character,
        gearPieces: { ...character.gearPieces, [pocket]: worn },
      },
      broken: null,
    };
  return {
    ...gathered,
    character: {
      ...character,
      gear: { ...character.gear, [pocket]: null },
      gearPieces: { ...character.gearPieces, [pocket]: null },
    },
    broken: piece.kind,
  };
}

/**
 * How many pieces one gathering takes from its tile at once, before the tile's stock and the room of
 * the backpack cap it: `PATROL_LIMIT` for a patrol, one piece and one more for each gather-amount
 * bonus of `skills` otherwise (D-120).
 */
export function gatheringAmount(
  skills: CharacterSkills,
  patrol: boolean,
): number {
  return patrol ? PATROL_LIMIT : 1 + skillBonus(skills, "gatherAmount");
}

/** The draw of the gathering and the piece it may move into the backpack (`finishGathering`). */
function gatherPieces(
  state: Gathering,
  resource: ResourceId,
  patrol: boolean,
  skills: CharacterSkills,
): Gathered {
  const draw = patrol
    ? { state: state.gatherRandom, value: 0 }
    : nextRandom(state.gatherRandom);
  const { character } = state;
  const here = groundTile(state, character.at);
  const pieces = here?.revealed ? (here.stock[resource] ?? 0) : 0;
  const hit =
    patrol ||
    draw.value < BALANCE.gatherChance + skillBonus(skills, "gatherChance");
  // The item of a resource is the item of the same identifier (items.ts).
  const item: ItemId = resource;
  const fitting = piecesFitting(
    item,
    backpackRoom(character, suppressedHere(state)),
  );
  if (!hit || pieces <= 0 || fitting === 0)
    return { ...state, gatherRandom: draw.state };
  const amount = Math.min(pieces, fitting, gatheringAmount(skills, patrol));
  return {
    ...withPiecesTaken(state, character.at, resource, amount),
    character: {
      ...character,
      backpack: {
        ...character.backpack,
        [item]: character.backpack[item] + amount,
      },
    },
    gatherRandom: draw.state,
  };
}
