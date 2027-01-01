/**
 * The landscape a map is shown in, the kind of place and the layout the data give it (D-314, D-622), and
 * the light it stands in, from the time of day and the weather they name (D-620). A journey has no map,
 * so it is shown as a map of the land of the character's tile.
 * Pure; nothing runs when the module is imported.
 */
import type { MapDef } from "../sim/data/map-defs.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import type { ShownRun } from "../sim/types.js";
import { SCENE_KINDS, SCENE_LAYOUTS } from "../sim/data/scene-landscape.js";
import { journeyTile } from "../sim/journey-tiles.js";
import { readSceneLook } from "./scene-look.js";
import type { SceneHour, SceneLook, Styles } from "./scene-look.js";
import type { StageLandscape } from "./stage.js";

/** The tables the landscape of a map is found in. */
export type LandscapeTables = {
  kinds: typeof SCENE_KINDS;
  layouts: typeof SCENE_LAYOUTS;
};

/** The layout the data give the map, and the kind of place of that layout. */
export function mapLandscape(
  map: Pick<MapDef, "layout">,
  tables: LandscapeTables = { kinds: SCENE_KINDS, layouts: SCENE_LAYOUTS },
): StageLandscape {
  const layout = tables.layouts[map.layout];
  return { kind: tables.kinds[layout.kind], layout };
}

/**
 * The map whose landscape, hour and weather the scene shows for the run: a map run's own, and on a
 * journey the first map in the data of the kind of place named as the land of the character's tile.
 */
export function sceneMapOf(run: ShownRun): MapId {
  if (!("world" in run)) return run.mapId;
  const { land } = journeyTile(run.world.seed, run.character.at);
  const first = (Object.keys(MAPS) as MapId[]).find(
    (id) => MAPS[id].kind === land,
  );
  if (first === undefined)
    throw new Error(`no map is of the kind of place of the land ${land}`);
  return first;
}

/** The look of the map in the light of its hour and weather; with no map, that of a clear noon. */
export function mapLook(styles: Styles, map?: SceneHour): SceneLook {
  return readSceneLook(styles, map);
}
