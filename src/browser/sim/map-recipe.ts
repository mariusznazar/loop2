// What the completion of a map gives the Understanding: the recipe of the dish its data name (D-1006),
// and „Idź — obóz” with the map that opens the journeys (D-118), each unless the player knows it
// already. Only the minutes of a map run played by hand ask here, so an earning loop and the camp give
// neither.
import { revelationsOf } from "./data/conditions.js";
import type { ItemId } from "./data/items.js";
import type { MapDef } from "./data/map-defs.js";
import { ACTIONS } from "./data/actions.js";
import { WAY_TO_CAMP, withWayToCamp } from "./journey-opening.js";
import type { MapRun, Understanding } from "./types.js";
import { DISCOVERABLE_ITEMS, type Discovered } from "./understanding.js";

/** Whether the item enters the Understanding as the recipe a map gives. */
export function isRecipe(id: Understanding["items"][number]): boolean {
  return revelationsOf(DISCOVERABLE_ITEMS[id].revealedBy).some(
    (revelation) => revelation.kind === "recipeGiven",
  );
}

/**
 * A game minute's discovery with what the completion of the map gives in it, where `run`, the map run
 * after the minute, is completed: `understanding` is the one after what else the minute revealed,
 * `revealed`, null where it revealed nothing. A dish enters alone, with no tree or condition of its
 * own, since the cook and the cooking are met as today, and so does „Idź — obóz”. Null where the
 * completion gives nothing. Inputs are not changed.
 */
export function withRecipe(
  run: Pick<MapRun, "completion"> & Partial<Pick<MapRun, "mapId">>,
  map: Pick<MapDef, "teaches">,
  understanding: Understanding,
  revealed: Understanding | null,
): Pick<Discovered, "understanding" | "revealed"> | null {
  if (!run.completion) return null;
  const dish: ItemId | undefined =
    map.teaches !== undefined && !understanding.items.includes(map.teaches)
      ? map.teaches
      : undefined;
  const withWay = withWayToCamp(understanding, run.mapId ? [run.mapId] : []);
  if (dish === undefined && withWay === understanding) return null;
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
      ...withWay,
      items: dish === undefined ? withWay.items : [...withWay.items, dish],
    },
    revealed: {
      ...found,
      actions:
        withWay === understanding
          ? found.actions
          : (Object.keys(ACTIONS) as Understanding["actions"]).filter(
              (kind) => kind === WAY_TO_CAMP || found.actions.includes(kind),
            ),
      items: (Object.keys(DISCOVERABLE_ITEMS) as Understanding["items"]).filter(
        (item) => item === dish || found.items.includes(item),
      ),
    },
  };
}
