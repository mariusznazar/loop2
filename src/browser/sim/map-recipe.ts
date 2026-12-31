// The recipe a map gives (D-1006): the completion by hand of a map whose data give a dish brings its
// recipe into the Understanding, unless the player knows the dish already. Only the minutes of a map
// run played by hand ask here, so an earning loop and the camp give no recipe.
import { revelationsOf } from "./data/conditions.js";
import type { ItemId } from "./data/items.js";
import type { MapDef } from "./data/map-defs.js";
import type { MapRun, Understanding } from "./types.js";
import { DISCOVERABLE_ITEMS, type Discovered } from "./understanding.js";

/** Whether the item enters the Understanding as the recipe a map gives. */
export function isRecipe(id: Understanding["items"][number]): boolean {
  return revelationsOf(DISCOVERABLE_ITEMS[id].revealedBy).some(
    (revelation) => revelation.kind === "recipeGiven",
  );
}

/**
 * A game minute's discovery with the recipe of the map `map` in it, where `run`, the map run after
 * the minute, is completed: `understanding` is the one after what else the minute revealed,
 * `revealed`, null where it revealed nothing. The dish enters alone, with no tree or condition of its
 * own, since the cook and the cooking are met as today. Null where the minute gives no recipe. Inputs
 * are not changed.
 */
export function withRecipe(
  run: Pick<MapRun, "completion">,
  map: Pick<MapDef, "teaches">,
  understanding: Understanding,
  revealed: Understanding | null,
): Pick<Discovered, "understanding" | "revealed"> | null {
  const dish: ItemId | undefined = map.teaches;
  if (!run.completion || dish === undefined) return null;
  if (understanding.items.includes(dish)) return null;
  const found: Understanding = revealed ?? {
    actions: [],
    conditions: [],
    items: [],
    trees: [],
    creatures: [],
    archetypes: [],
  };
  return {
    understanding: {
      ...understanding,
      items: [...understanding.items, dish],
    },
    revealed: {
      ...found,
      items: (Object.keys(DISCOVERABLE_ITEMS) as Understanding["items"]).filter(
        (item) => item === dish || found.items.includes(item),
      ),
    },
  };
}
