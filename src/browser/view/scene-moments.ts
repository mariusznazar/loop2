/**
 * The moments of the scene of a map run in which time stands still, with their plaques and specks
 * (D-322), and the url of an icon, which the plaques take and the badge over the mage takes too.
 * Pure; nothing runs when the module is imported.
 */
import { ACTIONS } from "../sim/data/actions.js";
import { ARCHETYPES } from "../sim/data/archetypes.js";
import { CAMPFIRE } from "../sim/data/campfire.js";
import { CREATURES as CREATURE_DATA } from "../sim/data/creatures.js";
import { ITEMS } from "../sim/data/items.js";
import { MAPS } from "../sim/data/maps.js";
import { SCENE_MOMENTS } from "../sim/data/scene.js";
import type { SceneSpeck } from "../sim/data/scene.js";
import type { SceneLayout } from "../sim/data/scene-landscape.js";
import type { GameEvent } from "../sim/run.js";
import type { GameMapRun, GameState, Understanding } from "../sim/types.js";
import { mapLandscape } from "./map-landscape.js";
import type { ScenePoint, SceneStanding } from "./scene-sprite.js";

/** An icon of what a discovery revealed on its plaque: where the plaque stands and where it comes out of the landscape. */
export type ScenePlaque = {
  href: string;
  x: number;
  y: number;
  from: ScenePoint;
};

/**
 * The moment in which time stands still that the scene shows (D-322), with the key that tells one
 * moment from the next: a discovery, a death or a completion of the map run. A discovery shows the
 * icons of what it revealed, a death the mage's fall and, after a death of cold, the cold layer over
 * the whole scene, a completion the specks of light rising over the clearing. What each moment looks
 * like when it has played is this same drawing, standing still.
 */
export type SceneMoment =
  | { kind: "discovery"; key: string; plaques: ScenePlaque[] }
  | { kind: "death"; key: string; cold: boolean }
  | { kind: "completion"; key: string; specks: readonly SceneSpeck[] };

/** The url of an icon of the game, as the badge over the mage's head takes it. */
export function iconHref(icon: string): string {
  return `/icons/${icon}.svg`;
}

/**
 * The plaques of what a discovery revealed: the icon of each action, each item, the campfire's
 * included, each creature and each archetype that the data gives one, each icon once however many
 * things share it.
 * What has no icon in the data, a condition or a skill tree, has no plaque; the band over the program
 * names it (D-122). The plaques stand in rows over the clearing, each row centred (D-322), those of
 * the left half of a row coming out of the left one of the two points `from`, the others out of the
 * right one.
 */
function plaquesOf(
  discovery: Understanding,
  from: SceneLayout["plaques"],
): ScenePlaque[] {
  const icons = new Set([
    ...discovery.actions.map((kind) => iconHref(ACTIONS[kind].icon)),
    ...discovery.items.map((id) =>
      iconHref(id === CAMPFIRE.id ? CAMPFIRE.icon : ITEMS[id].icon),
    ),
    ...discovery.creatures.map((id) => iconHref(CREATURE_DATA[id].icon)),
    ...discovery.archetypes.map((id) => iconHref(ARCHETYPES[id].icon)),
  ]);
  const { centreX, y, step, perRow, rowStep } = SCENE_MOMENTS.discovery;
  return [...icons].map((href, index) => {
    const row = Math.floor(index / perRow);
    const inRow = Math.min(perRow, icons.size - row * perRow);
    const x = centreX + (index - row * perRow - (inRow - 1) / 2) * step;
    return {
      href,
      x,
      y: y - row * rowStep,
      from: x < centreX ? from.left : from.right,
    };
  });
}

/**
 * The moment in which time stands still that the scene shows, from how it stands: the plaques of a
 * discovery, the fall of a dead mage with the cold layer after a death of cold, and the specks of
 * light after a completion (D-322). A death and a completion come before a discovery of the same game
 * minute, so such a minute shows the effect of the end alone.
 */
export function momentOf(
  state: GameState,
  run: GameMapRun,
  standing: SceneStanding,
): SceneMoment | null {
  if (standing === "dead" && run.death !== null)
    return {
      kind: "death",
      key: `death:${run.death.minute}`,
      cold: run.death.cause === "cold",
    };
  if (standing === "completed" && run.completion !== null)
    return {
      kind: "completion",
      key: `completion:${run.completion.minute}`,
      specks: SCENE_MOMENTS.specks,
    };
  if (standing === "discovery" && state.discovery !== null)
    return {
      kind: "discovery",
      key: `discovery:${run.minute}`,
      plaques: plaquesOf(
        state.discovery,
        mapLandscape(MAPS[run.mapId]).layout.plaques,
      ),
    };
  return null;
}

/**
 * Whether the events of a simulation call say that the moment of a standing has just begun: the
 * discovery, the death or the completion of that call. A scene drawn again from the same state, after
 * a return to the screen, a reload or a load, has none of them and shows the last image of the moment
 * at once (D-322, D-04).
 */
export function momentBegins(
  standing: SceneStanding,
  events: readonly GameEvent[],
): boolean {
  const kind =
    standing === "discovery"
      ? "discovered"
      : standing === "dead"
        ? "characterDied"
        : standing === "completed"
          ? "mapRunCompleted"
          : null;
  return kind !== null && events.some((event) => event.kind === kind);
}

/** Whether the events of a simulation call carry the end of the map run that the scene shows as an effect, a death or a completion. */
export function endEffectBegins(events: readonly GameEvent[]): boolean {
  return momentBegins("dead", events) || momentBegins("completed", events);
}
