/**
 * The landscape a map is shown in, the kind of place and the layout the data give it (D-314, D-622), and
 * the light it stands in, from the time of day and the weather they name (D-620).
 * Pure; nothing runs when the module is imported.
 */
import type { MapDef } from "../sim/data/map-defs.js";
import { SCENE_KINDS, SCENE_LAYOUTS } from "../sim/data/scene-landscape.js";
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

/** The look of the map in the light of its hour and weather; with no map, that of a clear noon. */
export function mapLook(styles: Styles, map?: SceneHour): SceneLook {
  return readSceneLook(styles, map);
}
