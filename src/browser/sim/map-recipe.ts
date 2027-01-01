// What the completion of a map gives the Understanding: the recipe of the dish its data name (D-1006),
// and what the journeys teach with the map that opens them (D-118), each unless the player knows it
// already. Only the minutes of a map run played by hand ask here, so an earning loop and the camp give
// neither.
import { CONDITIONS, revelationsOf } from "./data/conditions.js";
import type { ItemId } from "./data/items.js";
import type { MapDef } from "./data/map-defs.js";
import { ACTIONS } from "./data/actions.js";
import {
  JOURNEY_LESSONS,
  withJourneyLessons,
  type JourneyLessons,
} from "./journey-opening.js";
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
 * own, since the cook and the cooking are met as today; what the journeys teach is `lessons`. Null
 * where the completion gives nothing. Inputs are not changed.
 */
export function withRecipe(
  run: Pick<MapRun, "completion"> & Partial<Pick<MapRun, "mapId">>,
  map: Pick<MapDef, "teaches">,
  understanding: Understanding,
  revealed: Understanding | null,
  lessons: Readonly<JourneyLessons> = JOURNEY_LESSONS,
): Pick<Discovered, "understanding" | "revealed"> | null {
  if (!run.completion) return null;
  const dish: ItemId | undefined =
    map.teaches !== undefined && !understanding.items.includes(map.teaches)
      ? map.teaches
      : undefined;
  const taught = withJourneyLessons(
    understanding,
    run.mapId ? [run.mapId] : [],
    lessons,
  );
  if (dish === undefined && taught === understanding) return null;
  const found: Understanding = revealed ?? {
    actions: [],
    conditions: [],
    items: [],
    trees: [],
    creatures: [],
    archetypes: [],
  };
  // What the journeys taught in this minute joins what else it revealed, in the order of the data.
  const joined = <Kind extends string>(
    data: Record<Kind, unknown>,
    held: readonly Kind[],
    after: readonly Kind[],
    already: readonly Kind[],
  ): Kind[] =>
    (Object.keys(data) as Kind[]).filter(
      (kind) =>
        already.includes(kind) ||
        (after.includes(kind) && !held.includes(kind)),
    );
  return {
    understanding: {
      ...taught,
      items: dish === undefined ? taught.items : [...taught.items, dish],
    },
    revealed: {
      ...found,
      actions: joined(
        ACTIONS,
        understanding.actions,
        taught.actions,
        found.actions,
      ),
      conditions: joined(
        CONDITIONS,
        understanding.conditions,
        taught.conditions,
        found.conditions,
      ),
      items: (Object.keys(DISCOVERABLE_ITEMS) as Understanding["items"]).filter(
        (item) => item === dish || found.items.includes(item),
      ),
    },
  };
}
