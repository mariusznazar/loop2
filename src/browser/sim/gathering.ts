// The end of a gathering of a map run (D-66, D-71): one draw of the gathering generator, which
// moves one piece from the character's tile into the backpack on a hit. It returns a new state
// and changes nothing passed to it.
import { backpackCap, backpackCount } from "./character.js";
import { BALANCE } from "./data/balance.js";
import { PATROL_LIMIT } from "./data/skills.js";
import { tileAt } from "./hex.js";
import { nextRandom } from "./random.js";
import { skillBonus } from "./skills.js";
import type { CharacterSkills, ItemId, MapRun, ResourceId } from "./types.js";

/** What the end of a gathering changes. */
export type Gathering = Pick<MapRun, "tiles" | "character" | "gatherRandom">;

/**
 * The end of a gathering of `resource`, step 5 of D-71: one draw from the gathering generator. A
 * hit, with the data's chance, moves one piece from the character's tile into the backpack as the
 * item of that resource — where the tile still holds a piece and the backpack has room, so never
 * more than lies on the tile —; a miss changes neither (D-66). A tile gathered to 0 pieces keeps
 * the key of its resource. The bonuses of the chance and the amount come from `skills`, those the map
 * lets act (D-120).
 */
export function finishGathering(
  state: Gathering,
  resource: ResourceId,
  patrol: boolean,
  skills: CharacterSkills,
): Gathering {
  const draw = patrol
    ? { state: state.gatherRandom, value: 0 }
    : nextRandom(state.gatherRandom);
  const { character } = state;
  const here = tileAt(state.tiles, character.at);
  const pieces = here?.revealed ? (here.stock[resource] ?? 0) : 0;
  const hit =
    patrol ||
    draw.value < BALANCE.gatherChance + skillBonus(skills, "gatherChance");
  if (
    !hit ||
    pieces <= 0 ||
    backpackCount(character.backpack) >= backpackCap(character)
  )
    return { ...state, gatherRandom: draw.state };
  // The item of a resource is the item of the same identifier (items.ts).
  const item: ItemId = resource;
  const amount = Math.min(
    pieces,
    backpackCap(character) - backpackCount(character.backpack),
    patrol ? PATROL_LIMIT : 1 + skillBonus(skills, "gatherAmount"),
  );
  return {
    tiles: state.tiles.map((tile) =>
      tile === here
        ? { ...tile, stock: { ...tile.stock, [resource]: pieces - amount } }
        : tile,
    ),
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
