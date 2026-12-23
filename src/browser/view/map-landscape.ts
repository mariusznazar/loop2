/**
 * The landscape a map is shown in, the kind of place and the layout the data give it (D-314, D-622), and
 * the light it stands in, from the time of day and the weather they name (D-620).
 * Pure; nothing runs when the module is imported.
 */
import type { MapDef } from "../sim/data/maps.js";
import { SCENE_KINDS, SCENE_LAYOUTS } from "../sim/data/scene-landscape.js";
import { readSceneLook } from "./scene-look.js";
import type { SceneHour, SceneLook, Styles } from "./scene-look.js";
import type { StageLandscape } from "./stage.js";

/** The tables the landscape of a map is found in. */
export type LandscapeTables = {
  kinds: typeof SCENE_KINDS;
  layouts: typeof SCENE_LAYOUTS;
};

/**
 * The layout of the forest that stands in for a kind of place not drawn yet. The stand-in goes once
 * the last kind is drawn.
 */
const STAND_IN_UNTIL_THE_LAST_KIND = "forest1";

/** The kind and layout of the map; those of the stand-in where its kind is not drawn yet. */
export function mapLandscape(
  map: Pick<MapDef, "kind" | "layout">,
  tables: LandscapeTables = { kinds: SCENE_KINDS, layouts: SCENE_LAYOUTS },
): StageLandscape {
  const name = tables.kinds[map.kind]
    ? map.layout
    : STAND_IN_UNTIL_THE_LAST_KIND;
  const layout = tables.layouts[name];
  const kind = layout && tables.kinds[layout.kind];
  if (!kind) throw new Error("The data hold no landscape for the scene.");
  return { kind, layout };
}

/** The look of the map in the light of its hour and weather; with no map, that of a clear noon. */
export function mapLook(styles: Styles, map?: SceneHour): SceneLook {
  return readSceneLook(styles, map);
}
