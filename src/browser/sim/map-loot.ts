// What the creatures of a game map leave behind.
import { CREATURES } from "./data/creatures.js";
import type { ItemId } from "./data/items.js";
import { MAPS, type MapId } from "./data/maps.js";

/** Whether a creature of the map leaves `item` behind. */
export function leftOnMap(mapId: MapId, item: ItemId): boolean {
  return (MAPS[mapId].attackers ?? []).some(({ id }) =>
    CREATURES[id].loot.some((piece) => piece.item === item),
  );
}
