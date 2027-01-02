import type { CreatureId } from "./creatures.js";
import type { LandscapeKind } from "./landscape-words.js";
import type { MapAttackerDef, MapDef, RegionName } from "./map-defs.js";
import type { MapId } from "./maps.js";
import type { ResourceId } from "./resources.js";
import type { SkillId } from "./skills.js";

/** A bound of a number of a land: its easier end, then its harder end; equal where the number is one. */
export type Bound = readonly [easy: number, hard: number];

export type LandResourceDef = {
  id: ResourceId;
  /** Chance that a tile holds the resource. */
  chance: Bound;
  /** Stock of a tile that holds the resource. */
  stock: Bound;
  /** Game minutes to renew one piece on a tile. */
  renewMinutes: Bound;
};

/**
 * An opponent of a land on a journey (D-1161): the numbers of an attacker of a map, which here are
 * those before the distance from the camp adds to them (D-1162), and the distance from the camp, in
 * tiles, from which it attacks. No game map is bound by them.
 */
export type LandAttackerDef = MapAttackerDef & {
  id: CreatureId;
  fromTile: number;
};

export type LandDef = {
  /** The name the player reads. */
  name: string;
  /** The maps of the land: those of this kind of place, or those of this region (`landOfMap`). */
  maps: { kind: LandscapeKind } | { region: RegionName };
  /** The map whose layout, time of day and weather the scene of a journey shows the land in (D-622). */
  shownAs: MapId;
  /** Degrees Celsius. */
  temperature: Bound;
  /** What the land gives, in the words of the page of a journey. */
  gives: string;
  /** Order is part of the draw: reordering changes every world of every seed. */
  resources: readonly LandResourceDef[];
  /** The character skills the land suppresses, as a map's data list them (D-120). */
  suppresses: readonly SkillId[];
  /** Who attacks in the land on a journey; the order is part of the draw. */
  attackers: readonly LandAttackerDef[];
};

/** The quiet of every opponent of a journey before the distance from the camp shortens it. */
const JOURNEY_QUIET_MINUTES = 120;

/**
 * The lands of a journey. The bounds are the spread of the numbers of the game maps of each land, so
 * a map and a journey of one land agree (D-1161).
 */
export const LANDS = {
  forest: {
    name: "Las",
    maps: { region: "Las" },
    shownAs: "forest",
    temperature: [0, -9],
    gives: "patyki i jedzenie",
    resources: [
      { id: "stick", chance: [1, 0.5], stock: [12, 8], renewMinutes: [30, 40] },
      { id: "berry", chance: [1, 0.4], stock: [8, 6], renewMinutes: [40, 50] },
      { id: "moss", chance: [0.4, 0.3], stock: [6, 6], renewMinutes: [60, 60] },
      {
        id: "fiber",
        chance: [0.4, 0.3],
        stock: [6, 6],
        renewMinutes: [60, 60],
      },
      {
        id: "mushroom",
        chance: [0.4, 0.4],
        stock: [6, 6],
        renewMinutes: [60, 60],
      },
      { id: "herb", chance: [0.4, 0.4], stock: [6, 6], renewMinutes: [60, 60] },
    ],
    suppresses: [],
    attackers: [
      {
        id: "fox",
        fromTile: 0,
        chancePerMinute: 0.01,
        cooldownMinutes: JOURNEY_QUIET_MINUTES,
      },
      {
        id: "wolf",
        fromTile: 10,
        chancePerMinute: 0.01,
        cooldownMinutes: JOURNEY_QUIET_MINUTES,
      },
      {
        id: "bear",
        fromTile: 25,
        chancePerMinute: 0.005,
        cooldownMinutes: JOURNEY_QUIET_MINUTES,
      },
    ],
  },
  wasteland: {
    name: "Pustkowie",
    maps: { region: "Pustkowie" },
    shownAs: "wasteland",
    temperature: [-13, -22],
    gives: "prawie nic",
    resources: [
      {
        id: "berry",
        chance: [0.3, 0.3],
        stock: [6, 6],
        renewMinutes: [60, 60],
      },
    ],
    suppresses: [],
    attackers: [
      {
        id: "wolf",
        fromTile: 0,
        chancePerMinute: 0.01,
        cooldownMinutes: JOURNEY_QUIET_MINUTES,
      },
      {
        id: "bear",
        fromTile: 20,
        chancePerMinute: 0.005,
        cooldownMinutes: JOURNEY_QUIET_MINUTES,
      },
    ],
  },
  deadZone: {
    name: "Martwa strefa",
    maps: { kind: "deadZone" },
    shownAs: "deadZone",
    temperature: [37, 37],
    gives: "magia nie działa",
    resources: [
      {
        id: "stick",
        chance: [0.7, 0.7],
        stock: [12, 12],
        renewMinutes: [30, 30],
      },
      {
        id: "berry",
        chance: [0.5, 0.5],
        stock: [8, 8],
        renewMinutes: [40, 40],
      },
      { id: "moss", chance: [0.4, 0.4], stock: [6, 6], renewMinutes: [60, 60] },
      {
        id: "fiber",
        chance: [0.4, 0.4],
        stock: [6, 6],
        renewMinutes: [60, 60],
      },
    ],
    suppresses: [
      "flameSpell",
      "wrapSpell",
      "sparkSpell",
      "gustSpell",
      "senseSpell",
      "renewSpell",
      "emberSpell",
      "frostSpell",
      "enchanting",
    ],
    attackers: [
      {
        id: "wolf",
        fromTile: 0,
        chancePerMinute: 0.01,
        cooldownMinutes: JOURNEY_QUIET_MINUTES,
      },
    ],
  },
} as const satisfies Record<string, LandDef>;

export type LandId = keyof typeof LANDS;

/**
 * The land a game map belongs to, if any; a land of the map's kind of place goes before one of its region.
 * „Jestem w” reads it for a game map, and the tests hold each map within the bounds of its land
 * (D-1161).
 */
export function landOfMap(
  map: Pick<MapDef, "kind" | "region">,
): LandId | undefined {
  const lands = Object.entries(LANDS) as [LandId, LandDef][];
  const found =
    lands.find(([, { maps }]) => "kind" in maps && maps.kind === map.kind) ??
    lands.find(
      ([, { maps }]) => "region" in maps && maps.region === map.region,
    );
  return found?.[0];
}

/** The temperatures of a land as the player reads them: „−13 do −22 °C”, and one where the bounds are one. */
export function landTemperatures(id: LandId): string {
  const [easy, hard] = LANDS[id].temperature;
  const written = (degrees: number) => String(degrees).replace("-", "−");
  const easier = written(easy);
  return easy === hard ? `${easier} °C` : `${easier} do ${written(hard)} °C`;
}

/** The numbers of the world of a journey, and the map that opens the journeys. */
export const JOURNEY = {
  /** The map whose solving opens the journeys (D-1471). */
  openedBy: "forestDeep",
  /** Game minutes to enter a tile, in every land. */
  stepMinutes: 5,
  /** Game minutes the quiet before an attack is shorter for each tile from the camp. */
  quietShorterPerTile: 4,
  /**
   * The shortest quiet the distance from the camp leads to; a flight by „Podmuch” halves it below this
   * too (D-142).
   */
  shortestQuietMinutes: 5,
  /**
   * Percent of its number on a map that the health, each blow and the counterattack of an opponent grow
   * by for each tile from the camp, with at most one decimal place (D-1162).
   */
  opponentGrowthPercent: 2.3,
  /** Tiles across a patch of a land, between the centres of two patches that touch. */
  patchWidth: 8,
  /**
   * The farthest, in tiles, that the border of a patch strays from a regular hexagon. Patches of one
   * land lie a side of the hexagon apart, `patchWidth / √3`, so it stays below half of that less one
   * tile, 1.8 at a width of 8: from there on two of them can touch (D-1163).
   */
  patchStray: 1.6,
  /** Tiles between the places where the stray of the borders is drawn; between them it runs evenly. */
  strayScale: 4,
  /**
   * Steps from the camp within which the land of the start always lies: below half the width of a patch,
   * so that the camp's patch holds them all. The borders stray from there on, fully from twice as far.
   */
  startRadius: 3,
  /** Distance from the camp at which and beyond which a tile draws the harder half of the bounds. */
  fullHardnessDistance: 40,
  startingLand: "forest",
  /** The two lands of the patches beside the starting one; the seed's turn of the patches says which lies where. */
  otherLands: ["wasteland", "deadZone"],
} as const satisfies {
  openedBy: MapId;
  stepMinutes: number;
  quietShorterPerTile: number;
  shortestQuietMinutes: number;
  opponentGrowthPercent: number;
  patchWidth: number;
  patchStray: number;
  strayScale: number;
  startRadius: number;
  fullHardnessDistance: number;
  startingLand: LandId;
  otherLands: readonly [LandId, LandId];
};

/** The lands of a journey in the order the player reads them, the camp's first. */
export const JOURNEY_LANDS: readonly LandId[] = [
  JOURNEY.startingLand,
  ...JOURNEY.otherLands,
];
