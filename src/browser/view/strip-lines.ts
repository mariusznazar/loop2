// The strip of each region on the screen Mapy as pure functions: the circles of each region with
// their state, name, icon, condition, centre and whether somebody not met yet is there, the map the
// strip opens at, the counters of the region and of the tabs, for the team or for one character (D-1014). The module names no map, region or creature; the game's data gives them
// (D-18). It draws nothing: the view writes what it gives (D-331, D-149, D-466, D-325).
import { CREATURES } from "../sim/data/creatures.js";
import type { ArchetypeId } from "../sim/data/archetypes.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import { REGIONS, type RegionName } from "../sim/data/map-defs.js";
import { unmetFigure } from "../sim/understanding.js";
import { neverSolves, solvedByOther, type Viewer } from "./viewer-lines.js";

export type StripLayout = "computer" | "phone";

/**
 * The geometry of a strip in px (D-331, D-396): its height, the distance between two circles, and
 * the distance of the first and of the last circle from the ends of the path. The geometry is
 * computed here, in the view's TypeScript, not in the stylesheet.
 */
const GEOMETRY: Record<
  StripLayout,
  { height: number; step: number; end: number }
> = {
  computer: { height: 200, step: 140, end: 80 },
  phone: { height: 180, step: 96, end: 56 },
};

/** The centres of the circles in percent of the strip's height: the first at 36 %, the next at 62 %, in turn. */
const CENTRE_PERCENT = [36, 62] as const;

/** „other” is a solved map the picked character did not complete itself; with none picked no map is one. */
export type CircleState = "solved" | "other" | "waiting" | "padlock";

export type StripCircle = {
  id: MapId;
  /** Solved, solved by somebody else than the picked character, waiting for a completion, or a padlock of a map whose opening map is not solved (D-149). */
  state: CircleState;
  /** The name of the map under a solved or a waiting circle; a padlock has none. */
  name: string | null;
  /** The icon of the first creature that attacks on a waiting map; null where none does, and the circle shows „●”. */
  icon: string | null;
  /** The condition under a padlock: „? · po: {mapa}” where the opening map is open, „?” where it is not. */
  condition: string | null;
  /**
   * Set on an „other” circle alone: whether „da wprawę” stands under the name, the picked character being
   * able to solve the map (D-1014).
   */
  practice?: boolean;
  /** Whether the open map carries a figure the player has not met; a padlock says nothing of it (D-331). */
  somebody: boolean;
  /** The centre of the circle in px from the left end of the strip's path. */
  x: number;
  /** The centre of the circle in px from the top of the strip. */
  y: number;
};

export type RegionStrip = {
  region: RegionName;
  /** The solved maps of the region: the picked character's completed ones, or with none picked the team's. */
  solved: number;
  /** All maps of the region in the data, those not yet opened included. */
  total: number;
  /** The solved part of the region in percent, for its bar; 0 where the region has no map. */
  share: number;
  /** Whether every map of the region stands as a padlock, so that its strip is dimmed (D-149). */
  dimmed: boolean;
  /** The width of the strip's path in px. */
  width: number;
  /** The circles of the region in the order of the maps' data (D-466). */
  circles: StripCircle[];
  /** The map the strip opens at (D-331); null where the region has no map. */
  openAt: MapId | null;
};

export type StripLines = {
  regions: RegionStrip[];
  counters: {
    /** „{n} czeka” while a map waits, null where none does: the counter under the tab Krainy. */
    krainy: string | null;
    /** „{m} z {n}”, the solved maps over all the maps of the data: the counter under the tab Postęp. */
    postep: string;
  };
};

const ALL_MAPS = Object.keys(MAPS) as MapId[];

/** Whether a map stands on the strip as a circle: it has no opening map, or its opening map is solved. */
function isAvailable(id: MapId, solved: ReadonlySet<MapId>): boolean {
  const opener = MAPS[id].opensAfter;
  return opener === undefined || solved.has(opener as MapId);
}

/** The condition under a padlock: it names the opening map only where that map is open (D-149). */
function conditionOf(id: MapId, solved: ReadonlySet<MapId>): string {
  const opener = MAPS[id].opensAfter as MapId;
  return isAvailable(opener, solved) ? `? · po: ${MAPS[opener].name}` : "?";
}

function circleOf(
  id: MapId,
  index: number,
  solved: ReadonlySet<MapId>,
  geometry: { height: number; step: number; end: number },
  known: readonly ArchetypeId[],
  viewer: Viewer | null,
): StripCircle {
  const map = MAPS[id];
  const state: CircleState = solved.has(id)
    ? solvedByOther(viewer, true, id)
      ? "other"
      : "solved"
    : isAvailable(id, solved)
      ? "waiting"
      : "padlock";
  const attacker = map.attackers?.[0];
  return {
    id,
    state,
    name: state === "padlock" ? null : map.name,
    icon:
      state === "waiting" && attacker !== undefined
        ? CREATURES[attacker.id].icon
        : null,
    condition: state === "padlock" ? conditionOf(id, solved) : null,
    ...(state === "other" && viewer !== null
      ? { practice: !neverSolves(viewer, id) }
      : {}),
    somebody: state !== "padlock" && unmetFigure(map, known) !== null,
    x: geometry.end + index * geometry.step,
    y: (geometry.height * CENTRE_PERCENT[index % 2]) / 100,
  };
}

/**
 * The map a strip opens at (D-331, D-1014). With a character picked, the first open map it has not completed and
 * can solve; where none stands, and with none picked, the first that waits, else the last solved, else
 * the first.
 */
function openingOf(
  circles: readonly StripCircle[],
  viewer: Viewer | null,
): MapId | null {
  if (viewer !== null) {
    const next = circles.find(
      (circle) =>
        (circle.state === "waiting" || circle.state === "other") &&
        !neverSolves(viewer, circle.id),
    );
    if (next !== undefined) return next.id;
  }
  const waiting = circles.find((circle) => circle.state === "waiting");
  if (waiting !== undefined) return waiting.id;
  const solved = circles.filter(
    (circle) => circle.state === "solved" || circle.state === "other",
  );
  const last = solved.at(-1) ?? circles.at(0);
  return last === undefined ? null : last.id;
}

function stripOf(
  region: RegionName,
  solved: ReadonlySet<MapId>,
  layout: StripLayout,
  known: readonly ArchetypeId[],
  viewer: Viewer | null,
): RegionStrip {
  const geometry = GEOMETRY[layout];
  const ids = ALL_MAPS.filter((id) => MAPS[id].region === region);
  const circles = ids.map((id, index) =>
    circleOf(id, index, solved, geometry, known, viewer),
  );
  const count = ids.filter(
    (id) => solved.has(id) && !solvedByOther(viewer, true, id),
  ).length;
  const total = ids.length;
  return {
    region,
    solved: count,
    total,
    share: total === 0 ? 0 : (100 * count) / total,
    dimmed: total > 0 && circles.every((circle) => circle.state === "padlock"),
    width: total === 0 ? 0 : 2 * geometry.end + (total - 1) * geometry.step,
    circles,
    openAt: openingOf(circles, viewer),
  };
}

/**
 * The strip of each region of the game, in the order of the regions, with the counters of the tabs,
 * for the maps solved so far, the layout of the screen, the archetypes the player knows and the character
 * picked over the maps, or null for the whole team. The counters of the tabs are the team's always (D-325).
 * Pure.
 */
export function stripLines(
  solvedMaps: readonly MapId[],
  layout: StripLayout,
  known: readonly ArchetypeId[],
  viewer: Viewer | null = null,
): StripLines {
  const solved = new Set(solvedMaps);
  const regions = REGIONS.map((region) =>
    stripOf(region, solved, layout, known, viewer),
  );
  const waiting = regions.reduce(
    (sum, strip) =>
      sum + strip.circles.filter((circle) => circle.state === "waiting").length,
    0,
  );
  const solvedTotal = ALL_MAPS.filter((id) => solved.has(id)).length;
  return {
    regions,
    counters: {
      krainy: waiting === 0 ? null : `${waiting} czeka`,
      postep: `${solvedTotal} z ${ALL_MAPS.length}`,
    },
  };
}

/**
 * The circles whose centre stands beyond the right edge of a strip scrolled to `scrolledTo` px, in a
 * width of `width` px; padlocks count too, as the mockup counts them (D-331). Pure.
 */
export function countBeyondRightEdge(
  circles: readonly Pick<StripCircle, "x">[],
  scrolledTo: number,
  width: number,
): number {
  return circles.filter((circle) => circle.x > scrolledTo + width).length;
}

/**
 * For each edge of a strip scrolled to `scrolledTo` px, in a width of `width` px, the nearest circle
 * with somebody whose centre stands beyond it, or null; a centre is beyond an edge as the counter of
 * the right edge takes it (D-331). The circles stand in the order of their centres. Pure.
 */
export function somebodyBeyond<
  Circle extends Pick<StripCircle, "x" | "somebody">,
>(
  circles: readonly Circle[],
  scrolledTo: number,
  width: number,
): { left: Circle | null; right: Circle | null } {
  const somebody = circles.filter((circle) => circle.somebody);
  return {
    left: somebody.filter((circle) => circle.x < scrolledTo).at(-1) ?? null,
    right: somebody.find((circle) => circle.x > scrolledTo + width) ?? null,
  };
}
