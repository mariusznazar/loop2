import type { ArchetypeId } from "./archetypes.js";
import type {
  LandscapeKind,
  LandscapeLayout,
  SceneTime,
  SceneWeather,
} from "./landscape-words.js";
import type { ResourceId } from "./resources.js";
import type { CreatureId } from "./creatures.js";
import type { FedPersonId } from "./fed-people.js";
import type { ItemId, MadeHereKind } from "./items.js";
import type { SkillId } from "./skills.js";

/**
 * The regions of the maps, in the order the catalog shows them. A map names its region in its data,
 * so a typo is a type error and a region the list lacks cannot be named.
 */
export const REGIONS = ["Las", "Zbocze", "Pustkowie", "Martwa strefa"] as const;

export type RegionName = (typeof REGIONS)[number];

/**
 * The picture of each region, a file of `assets/sprites/` (D-271): it stands on the strip of the region
 * and at the top of the page of each of its maps, and the view reads it from here.
 */
export const REGION_PICTURES = {
  Las: "region-las.png",
  Zbocze: "region-zbocze.png",
  Pustkowie: "region-pustkowie.png",
  "Martwa strefa": "region-martwa-strefa.png",
} as const satisfies Record<RegionName, string>;

export type MapResourceDef = {
  id: ResourceId;
  /** Chance that a tile holds the resource. */
  density: number;
  /** Stock of a tile that holds the resource. */
  stock: number;
  /** Game minutes to renew one piece on a tile; left out, the resource does not renew. */
  renewMinutes?: number;
  /** Tiles from the map's furnace nearer than which none of the resource lies (D-24); left out, any tile may. */
  minFurnaceDistance?: number;
  /**
   * The resource may not lie on the tile of those fed (D-1090): what the draw of the layout puts
   * there is lost. Only a map that names those fed may have it; left out, any tile may.
   */
  offFedTile?: true;
};

/** One item an order map asks to be made on the map, and the number of its pieces, a whole number above zero. */
export type MadeHereCount = { item: MadeHereKind; count: number };

/**
 * The pieces a map asks to be made on it (D-136), each item once. An order map that asks for several
 * items has the words of its kit, the name in the bar and the plural genitive for the warning of the
 * card; one that asks for one item has none, since it is named by its item. The order of the items is
 * the order of their bars in „Cel”.
 */
export type MadeHereDef =
  | { items: readonly [MadeHereCount]; kit?: never }
  | {
      items: readonly [MadeHereCount, MadeHereCount, ...MadeHereCount[]];
      kit: { name: string; many: string };
    };

/**
 * The pieces a map asks to be extracted on it (D-136): one material, which the items mark as taken by
 * extraction, and the number of its pieces, a whole number above zero.
 */
export type ExtractedHereDef = { item: ItemId; count: number };

/**
 * What a map run must meet to solve the map: every requirement the object holds. Each is named by
 * its kind, in the order the condition is written: the streak, the count of those fed, the beaten
 * attacks, the pieces in the backpack, the pieces made on the map, the pieces extracted on it. A
 * condition holds made pieces or extracted pieces, never both, which the composing of the maps
 * refuses.
 */
export type SolvingDef = {
  /** Successive game minutes of the streak, a whole number above zero. */
  streak?: number;
  /**
   * Successive game minutes in which none of those fed on the map is hungry, a whole number above
   * zero (D-136); only a map that names those fed may ask it.
   */
  fedStreak?: number;
  /** Attacks defeated in this map run, a whole number above zero. */
  defeatedAttacks?: number;
  /**
   * Pieces of an item in the backpack, a piece in the gear not counting, in the game minute in which
   * the completion is checked (D-136, D-455): the item, and the number of its pieces, a whole number
   * above zero.
   */
  backpackItem?: { item: ItemId; count: number };
  madeHere?: MadeHereDef;
  extractedHere?: ExtractedHereDef;
};

/**
 * What a rung's row gives of its opener's solving condition. Of an order map's pieces it gives counts alone,
 * matched to the opener's items by identifier, so the row has no place for a kit (D-464).
 */
export type RungSolvingDef = Omit<SolvingDef, "madeHere"> & {
  madeHere?: { items: readonly MadeHereCount[]; kit?: never };
};

export type MapAttackerDef = {
  id: CreatureId;
  /** Chance of an attack in each eligible game minute. */
  chancePerMinute: number;
  /** Full protected minutes from run start or the previous encounter's end. */
  cooldownMinutes: number;
};

export type MapDef = {
  name: string;
  /** The region whose group the map stands in, in the catalog of maps. */
  region: RegionName;
  /** The kind of place (D-314), whose landscape the scene shows. */
  kind: LandscapeKind;
  /** Where the things of that landscape stand on this map. */
  layout: LandscapeLayout;
  /** The time of day and the weather of the map's light (D-620). */
  time: SceneTime;
  weather: SceneWeather;
  /** Optional budgets of places at entry and completion, including zero. */
  carryIn?: number;
  carryOut?: number;
  width: number;
  height: number;
  /** A fixed entrance, or null to draw one tile from the whole map. */
  entrance: { col: number; row: number } | null;
  /** The tile of the one furnace of the map (D-993); left out, the map has none. */
  furnace?: { col: number; row: number };
  /**
   * Those the character feeds on the map and the one tile they stand on (D-1090), in the order their
   * sentences and their state keep; left out, the map has none.
   */
  fed?: {
    at: { col: number; row: number };
    people: readonly [FedPersonId, ...FedPersonId[]];
  };
  /**
   * The dish whose recipe the completion of the map by hand gives (D-1006), an item that nothing else
   * reveals; left out, the map gives none.
   */
  teaches?: ItemId;
  /** Degrees Celsius; a body cools the faster, the further this lies below `coolsBelow` (D-58). */
  ambientTemperature: number;
  /** Game minutes to enter a tile. */
  stepMinutes: number;
  /** Order is part of the layout contract: reordering changes every seed's layout. */
  resources: MapResourceDef[];
  /** Creatures that may attack during a run of this map. */
  attackers?: MapAttackerDef[];
  /** The solving condition of the map. */
  solving: SolvingDef;
  /** The condition as a sentence without the map's name; the page of the map shows it in „Cel” (D-133). */
  solvingText: string;
  /**
   * The one short sentence of what the map demands, written by hand as the predecessor game writes it, with
   * the hours and the attacks to beat of the map's solving condition; the card shows it under its heading
   * (D-327).
   */
  goalText: string;
  /** The whole text „Teraz” shows after a completion, agreeing with the name. */
  completionText: string;
  /** The map that must be solved before this one can be sent to. */
  opensAfter?: string;
  /** The creature whose health the record of the damage shows for the map; left out, the map shows no such record. */
  recordCreature?: CreatureId;
  /**
   * The character skills the map suppresses: the character does not use their actions or branches on this map,
   * even if it has them, as if they were not among the predispositions of its archetype. Left out, the map suppresses none.
   */
  suppresses?: readonly SkillId[];
  /**
   * The items that do not go from the chest into a map run on the map (D-187), each once, in the order
   * the sentence that names them lists them; left out, every item goes in. It says nothing of the
   * solving condition, so a map that asks for no piece made on it can have it too. A row whose map has
   * the mark `foodFromChest` names here only what is no food; the composed map lists the food too.
   */
  keepsOut?: readonly [ItemId, ...ItemId[]];
  /**
   * Which food goes from the chest into a map run on the map: `none` on one that asks for the feeding
   * of others, `dishesOnly` on such a map that lets the dishes in (D-1092) and on one that requires a
   * dish (D-1290); left out, all food does. With the mark, no carcass and no meat goes in either.
   */
  foodFromChest?: "none" | "dishesOnly";
  /**
   * The figure of an archetype to be met on the map (D-541, D-128), on the tile the map run enters on,
   * which the seed may draw. Left out, the map places none.
   */
  figure?: { archetype: ArchetypeId; at: "entrance" };
  /**
   * The archetype whose character the balance instrument measures the map with; the mage where left
   * out. It stands apart from the solving condition, and the game reads it nowhere (D-136).
   */
  measuredBy?: ArchetypeId;
  /**
   * Things made of a material taken by extraction, and the material itself, do not count where the
   * balance instrument measures the map (D-438). The game reads it nowhere, so a player may use them
   * there. A map either has the mark or leaves it out, and has no way to deny it.
   */
  withoutOreThings?: true;
};

/** What a rung's row gives of a resource of its opener: the identifier and only the numbers that differ. */
export type RungResourceRow = Partial<Omit<MapResourceDef, "id">> &
  Pick<MapResourceDef, "id">;

/** What a rung's row gives of an attacker of its opener: the identifier and only the numbers that differ. */
export type RungAttackerRow = Partial<Omit<MapAttackerDef, "id">> &
  Pick<MapAttackerDef, "id">;

/**
 * The row of a rung (D-464): a map that differs from the map that opens it by its numbers and the
 * look of its scene alone. The row names the map that opens it and gives its layout, time, weather
 * and only the numbers that differ; the rest of the map, its kind of place included, is the
 * opener's, save the figure of an archetype: it stands where the player is to meet the archetype
 * (D-542), and a rung stands after the wall. No row names the rung (D-465), its region, or the
 * creature of its record: they follow from the opener, and the creatures themselves are never
 * changed.
 */
export type RungRow = {
  /** The map that opens the rung, which stands before the row in the data. */
  opensAfter: string;
  /** Required, so that no rung takes its look from its opener unnoticed (D-464). */
  layout: LandscapeLayout;
  time: SceneTime;
  weather: SceneWeather;
  carryIn?: number;
  carryOut?: number;
  width?: number;
  height?: number;
  entrance?: MapDef["entrance"];
  ambientTemperature?: number;
  stepMinutes?: number;
  /** Matched to the opener's resources by identifier; a resource the row leaves out stays as it is. */
  resources?: RungResourceRow[];
  /** Matched to the opener's attackers by identifier; an attacker the row leaves out stays as it is. */
  attackers?: RungAttackerRow[];
  /** Only the kinds of solving condition the opener has; a kind the row leaves out stays as it is. */
  solving?: RungSolvingDef;
  solvingText: string;
  goalText: string;
  completionText: string;
  name?: never;
  kind?: never;
  region?: never;
  recordCreature?: never;
  suppresses?: never;
  keepsOut?: never;
  foodFromChest?: never;
  figure?: never;
  furnace?: never;
  fed?: never;
  teaches?: never;
  measuredBy?: never;
  withoutOreThings?: never;
};

/** A row of the maps' data: a whole map, or the row of a rung. */
export type MapRow = MapDef | RungRow;
