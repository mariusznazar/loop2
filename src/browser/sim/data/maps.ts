import type { ArchetypeId } from "./archetypes.js";
import type {
  LandscapeKind,
  LandscapeLayout,
  SceneTime,
  SceneWeather,
} from "./landscape-words.js";
import type { ResourceId } from "./resources.js";
import type { CreatureId } from "./creatures.js";
import type { ItemId, MadeHereKind } from "./items.js";
import type { SkillId } from "./skills.js";

/**
 * The regions of the maps, in the order the catalog shows them. A map names its region in its data,
 * so a typo is a type error and a region the list lacks cannot be named.
 */
export const REGIONS = ["Las", "Zbocze", "Pustkowie"] as const;

export type RegionName = (typeof REGIONS)[number];

/**
 * The picture of each region, a file of `assets/sprites/` (D-271): it stands on the strip of the region
 * and at the top of the page of each of its maps, and the view reads it from here.
 */
export const REGION_PICTURES = {
  Las: "region-las.png",
  Zbocze: "region-zbocze.png",
  Pustkowie: "region-pustkowie.png",
} as const satisfies Record<RegionName, string>;

export type MapResourceDef = {
  id: ResourceId;
  /** Chance that a tile holds the resource. */
  density: number;
  /** Stock of a tile that holds the resource. */
  stock: number;
  /** Game minutes to renew one piece on a tile; left out, the resource does not renew. */
  renewMinutes?: number;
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
 * What a map run must meet to solve the map: every requirement the object holds. Each is named by
 * its kind, in the order the condition is written: the streak, the beaten attacks, the pieces in the
 * backpack, the pieces made on the map.
 */
export type SolvingDef = {
  /** Successive game minutes of the streak, a whole number above zero. */
  streak?: number;
  /** Attacks defeated in this map run, a whole number above zero. */
  defeatedAttacks?: number;
  /**
   * Pieces of an item in the backpack, a piece in the gear not counting, in the game minute in which
   * the completion is checked (D-136, D-455): the item, and the number of its pieces, a whole number
   * above zero.
   */
  backpackItem?: { item: ItemId; count: number };
  madeHere?: MadeHereDef;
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
  /** Optional whole-piece budgets at entry and completion, including zero. */
  carryIn?: number;
  carryOut?: number;
  width: number;
  height: number;
  /** A fixed entrance, or null to draw one tile from the whole map. */
  entrance: { col: number; row: number } | null;
  /** Degrees Celsius; a body cools the further this lies below its starting temperature. */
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
   * solving condition, so a map that asks for no piece made on it can have it too.
   */
  keepsOut?: readonly [ItemId, ...ItemId[]];
  /**
   * The figure of an archetype to be met on the map (D-541, D-128), on the tile the map run enters on,
   * which the seed may draw. Left out, the map places none.
   */
  figure?: { archetype: ArchetypeId; at: "entrance" };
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
  figure?: never;
};

/** A row of the maps' data: a whole map, or the row of a rung. */
export type MapRow = MapDef | RungRow;

function isRung(row: MapRow): row is RungRow {
  return !("name" in row);
}

/** The values of an object that are not undefined, so that a row's omission never overwrites a number. */
function defined<T extends object>(values: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(values).filter(([, value]) => value !== undefined),
  ) as Partial<T>;
}

/** The opener's entries in their order, each with the numbers its row's entry of the same identifier gives. */
function matchedById<T extends { id: string }>(
  openers: readonly T[],
  rows: readonly (Partial<T> & Pick<T, "id">)[],
  kind: string,
  rung: string,
): T[] {
  const ids = new Set(openers.map((entry) => entry.id));
  const seen = new Set<string>();
  for (const { id } of rows) {
    if (!ids.has(id))
      throw new Error(
        `${rung} gives the ${kind} ${id}, which its opener lacks`,
      );
    if (seen.has(id)) throw new Error(`${rung} gives the ${kind} ${id} twice`);
    seen.add(id);
  }
  return openers.map((entry) => ({
    ...entry,
    ...defined(rows.find(({ id }) => id === entry.id) ?? {}),
  }));
}

/** What the opener, an order map, asks, with the counts its row gives; the items, their order and the kit are the opener's. */
function madeHereOf(
  opener: MadeHereDef,
  rows: readonly MadeHereCount[],
  rung: string,
): MadeHereDef {
  const byId = ({ item, count }: MadeHereCount) => ({ id: item, count });
  const items = matchedById(
    opener.items.map(byId),
    rows.map(byId),
    "item",
    rung,
  ).map(({ id, count }) => ({ item: id, count }));
  // Matching keeps the opener's entries one for one, so the number of items still fits the kit.
  return { ...opener, items } as unknown as MadeHereDef;
}

/**
 * The solving condition of the opener with the numbers its row gives, of kinds the opener has; the
 * pieces in the backpack of the opener's item alone and the pieces made on the map of the opener's
 * items alone, since a rung changes their counts and not the items.
 */
function solvingOf(
  opener: SolvingDef,
  row: RungSolvingDef,
  rung: string,
): SolvingDef {
  for (const kind of Object.keys(row))
    if (!Object.hasOwn(opener, kind))
      throw new Error(
        `${rung} gives the kind of solving condition ${kind}, which its opener lacks`,
      );
  const asked = row.backpackItem?.item;
  if (asked !== undefined && asked !== opener.backpackItem?.item)
    throw new Error(
      `${rung} asks for pieces of ${asked} in the backpack, not of its opener's item`,
    );
  const { madeHere, ...numbers } = row;
  const solving: SolvingDef = { ...opener, ...defined(numbers) };
  if (opener.madeHere !== undefined && madeHere !== undefined)
    solving.madeHere = madeHereOf(opener.madeHere, madeHere.items, rung);
  return solving;
}

/**
 * The whole map of a rung from its row and the map that opens it (D-464): the layout, time, weather
 * and numbers the row gives,
 * the resources, the attackers and the solving condition matched to the opener's by identifier and by
 * kind, the sentences the row writes, the given name, and everything else the opener's but its figure.
 * A row that would add a resource, an attacker, a kind of solving condition or an item made there that the
 * opener does not ask for is refused.
 */
export function composeRung(
  opener: MapDef,
  row: RungRow,
  name: string,
): MapDef {
  const rung: MapDef = {
    ...opener,
    ...defined({
      layout: row.layout,
      time: row.time,
      weather: row.weather,
      carryIn: row.carryIn,
      carryOut: row.carryOut,
      width: row.width,
      height: row.height,
      entrance: row.entrance,
      ambientTemperature: row.ambientTemperature,
      stepMinutes: row.stepMinutes,
    }),
    name,
    resources: matchedById(
      opener.resources,
      row.resources ?? [],
      "resource",
      name,
    ),
    ...(row.attackers === undefined && opener.attackers === undefined
      ? {}
      : {
          attackers: matchedById(
            opener.attackers ?? [],
            row.attackers ?? [],
            "attacker",
            name,
          ),
        }),
    solving: solvingOf(opener.solving, row.solving ?? {}, name),
    solvingText: row.solvingText,
    goalText: row.goalText,
    completionText: row.completionText,
    opensAfter: row.opensAfter,
  };
  delete rung.figure;
  return rung;
}

const NUMERALS: readonly (readonly [number, string])[] = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

function romanNumeral(place: number): string {
  let rest = place;
  let numeral = "";
  for (const [value, letters] of NUMERALS)
    while (rest >= value) {
      numeral += letters;
      rest -= value;
    }
  return numeral;
}

/**
 * The maps of the data from their rows, in the rows' order (D-466). A row that is a whole map stands
 * as it is; a rung's row is composed with the map that opens it, which must stand before it in the
 * rows, and is named after the first map of its line of rungs that is no rung with the Roman numeral
 * of its place in the line, the first rung taking II (D-465).
 */
export function composeMaps<T extends Record<string, MapRow>>(
  rows: T,
): { [Id in keyof T]: MapDef } {
  const composed = new Map<
    string,
    { map: MapDef; head: string; place: number }
  >();
  for (const [id, row] of Object.entries(rows)) {
    if (!isRung(row)) {
      composed.set(id, { map: row, head: row.name, place: 1 });
      continue;
    }
    const opener = composed.get(row.opensAfter);
    if (opener === undefined)
      throw new Error(
        `the rung ${id} names ${row.opensAfter} as its opener, which does not stand before it in the data`,
      );
    const place = opener.place + 1;
    const name = `${opener.head} ${romanNumeral(place)}`;
    composed.set(id, {
      map: composeRung(opener.map, row, name),
      head: opener.head,
      place,
    });
  }
  return Object.fromEntries(
    [...composed].map(([id, { map }]) => [id, map]),
  ) as { [Id in keyof T]: MapDef };
}

export const ROWS = {
  forestEdge: {
    name: "Skraj lasu",
    region: "Las",
    kind: "forestEdge",
    layout: "forestEdge1",
    time: "morning",
    weather: "clear",
    width: 4,
    height: 4,
    entrance: { col: 1, row: 1 },
    ambientTemperature: 25,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 1, stock: 12, renewMinutes: 30 },
      { id: "berry", density: 1, stock: 8, renewMinutes: 40 },
    ],
    solving: { streak: 480 },
    solvingText:
      "480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    goalText: "Osiem godzin bez jednej zmiany programu.",
    completionText: "Skraj lasu rozwiązany",
  },
  forest: {
    name: "Las",
    region: "Las",
    kind: "forest",
    layout: "forest1",
    time: "noon",
    weather: "clear",
    width: 4,
    height: 4,
    entrance: { col: 1, row: 1 },
    ambientTemperature: 25,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.7, stock: 12, renewMinutes: 30 },
      { id: "berry", density: 0.5, stock: 8, renewMinutes: 40 },
      { id: "moss", density: 0.4, stock: 6, renewMinutes: 60 },
      { id: "fiber", density: 0.4, stock: 6, renewMinutes: 60 },
    ],
    solving: { streak: 480 },
    solvingText:
      "480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    goalText: "Osiem godzin bez jednej zmiany programu.",
    completionText: "Las rozwiązany",
    opensAfter: "forestEdge",
  },
  forestDeep: {
    name: "Las — głębiej",
    region: "Las",
    kind: "deepForest",
    layout: "deepForest1",
    time: "afternoon",
    weather: "clear",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: 7,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.7, stock: 12, renewMinutes: 30 },
      { id: "berry", density: 0.5, stock: 8, renewMinutes: 40 },
      { id: "moss", density: 0.4, stock: 6, renewMinutes: 60 },
      { id: "fiber", density: 0.4, stock: 6, renewMinutes: 60 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.01, cooldownMinutes: 180 }],
    solving: { streak: 540, defeatedAttacks: 2 },
    solvingText:
      "540 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz dwie pokonane napaści wilka",
    goalText: "Dziewięć godzin bez zmiany programu i dwa pokonane wilki.",
    completionText: "Las — głębiej rozwiązany",
    opensAfter: "forest",
  },
  forestPack: {
    name: "Las — wataha",
    region: "Las",
    kind: "packGround",
    layout: "packGround1",
    time: "dusk",
    weather: "clear",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: 7,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.7, stock: 12, renewMinutes: 30 },
      { id: "berry", density: 0.5, stock: 8, renewMinutes: 40 },
      { id: "moss", density: 0.4, stock: 6, renewMinutes: 60 },
      { id: "fiber", density: 0.4, stock: 6, renewMinutes: 60 },
      { id: "mushroom", density: 0.4, stock: 6, renewMinutes: 60 },
      { id: "herb", density: 0.4, stock: 6, renewMinutes: 60 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.015, cooldownMinutes: 90 }],
    solving: { streak: 540, defeatedAttacks: 6 },
    solvingText:
      "540 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz sześć pokonanych napaści wilka",
    goalText: "Dziewięć godzin bez zmiany programu i sześć pokonanych wilków.",
    completionText: "Las — wataha rozwiązany",
    opensAfter: "forestDeep",
  },
  forestDeep2: {
    opensAfter: "forestDeep",
    layout: "deepForest2",
    time: "morning",
    weather: "fog",
    attackers: [{ id: "wolf", chancePerMinute: 0.01, cooldownMinutes: 150 }],
    solving: { streak: 600, defeatedAttacks: 3 },
    solvingText:
      "600 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz trzy pokonane napaści wilka",
    goalText: "Dziesięć godzin bez zmiany programu i trzy pokonane wilki.",
    completionText: "Las — głębiej II rozwiązany",
  },
  forestDeep3: {
    opensAfter: "forestDeep2",
    layout: "deepForest3",
    time: "sunset",
    weather: "lightSnow",
    attackers: [{ id: "wolf", chancePerMinute: 0.012, cooldownMinutes: 120 }],
    solving: { streak: 660, defeatedAttacks: 4 },
    solvingText:
      "660 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz cztery pokonane napaści wilka",
    goalText: "Jedenaście godzin bez zmiany programu i cztery pokonane wilki.",
    completionText: "Las — głębiej III rozwiązany",
  },
  forestDeep4: {
    opensAfter: "forestDeep3",
    layout: "deepForest4",
    time: "dusk",
    weather: "heavySnow",
    attackers: [{ id: "wolf", chancePerMinute: 0.014, cooldownMinutes: 100 }],
    solving: { streak: 720, defeatedAttacks: 5 },
    solvingText:
      "720 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz pięć pokonanych napaści wilka",
    goalText: "Dwanaście godzin bez zmiany programu i pięć pokonanych wilków.",
    completionText: "Las — głębiej IV rozwiązany",
  },
  // The wall of the idea „idź dalej” (question 1.3): the fields of this map do not renew, so a player who
  // stays on one field runs out of its stock and must go on to the next. Its wolves come back after 40
  // game minutes of calm, against 100 on Las — głębiej IV, which opens this map; with its longer streak
  // and more attacks to beat, that makes it harder than Las — głębiej IV (D-448).
  forestClearcut: {
    name: "Las — wyręb",
    region: "Las",
    kind: "clearcut",
    layout: "clearcut1",
    time: "noon",
    weather: "lightSnow",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: 7,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.7, stock: 12 },
      { id: "berry", density: 0.5, stock: 8 },
      { id: "moss", density: 0.4, stock: 6 },
      { id: "fiber", density: 0.4, stock: 6 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.014, cooldownMinutes: 40 }],
    solving: { streak: 780, defeatedAttacks: 6 },
    solvingText:
      "780 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz sześć pokonanych napaści wilka",
    goalText:
      "Trzynaście godzin bez zmiany programu i sześć pokonanych wilków.",
    completionText: "Las — wyręb rozwiązany",
    opensAfter: "forestDeep4",
  },
  // The line of Las — wyręb stops at this one rung: in the measurement of a second rung, on the data of that
  // moment, the second paid the practice of „Otul” that lifted the character of Zbocze over the third
  // threshold of that spell, and the margin by which Zbocze — grań, which stands after this line, measures
  // harder than Zbocze fell from 168, its margin with this one rung, to 1 run of 500. That margin still read
  // „yes”; it was taken as the check overturned, so the line is shortened (D-449, D-485).
  forestClearcut2: {
    opensAfter: "forestClearcut",
    layout: "clearcut2",
    time: "morning",
    weather: "blizzard",
    attackers: [{ id: "wolf", chancePerMinute: 0.014, cooldownMinutes: 38 }],
    solving: { streak: 840, defeatedAttacks: 7 },
    solvingText:
      "840 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz siedem pokonanych napaści wilka",
    goalText:
      "Czternaście godzin bez zmiany programu i siedem pokonanych wilków.",
    completionText: "Las — wyręb II rozwiązany",
  },
  // Pustkowie asks for Otul: frost, no stick on the map, and a cap on what is carried in. Without Otul
  // the map is passed with wood carried in. The cap of 10 pieces carried in is the predecessor game's;
  // there is no cap carried out. The map lays no stone, which lies on Zbocze alone, and its streak, 196
  // game minutes, is shorter than the predecessor game's 480. Its frost, -5 degrees, is what makes it
  // harder than Las, which opens it: the best program with Otul, played with the character built for Las,
  // solves fewer of its map runs than the best program of Las solves of Las (D-448).
  wasteland: {
    name: "Pustkowie",
    region: "Pustkowie",
    kind: "wasteland",
    layout: "wasteland1",
    time: "noon",
    weather: "overcast",
    carryIn: 10,
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -5,
    stepMinutes: 5,
    resources: [{ id: "berry", density: 0.3, stock: 6, renewMinutes: 60 }],
    solving: { streak: 196 },
    solvingText:
      "196 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    goalText:
      "Trzy godziny i szesnaście minut bez jednej zmiany programu, na mrozie i bez jednego patyka.",
    completionText: "Pustkowie rozwiązane",
    opensAfter: "forest",
  },
  // The wall of „Podmuch” (question 1.2): frost and hunger on a map with a bear, solved by time alone, with no
  // attacks beaten in its condition, so a player who flees from the bear and keeps the streak solves it. The
  // bear is the attacker of the wall with more frequent attacks than on Las — matecznik (D-438, Choice 2.2 a);
  // the wall names no record creature, so it shows no record of damage (Choice C22).
  wastelandDen: {
    name: "Pustkowie — legowisko",
    region: "Pustkowie",
    kind: "den",
    layout: "den1",
    time: "afternoon",
    weather: "dust",
    carryIn: 10,
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: 5,
    stepMinutes: 5,
    resources: [{ id: "berry", density: 0.3, stock: 6, renewMinutes: 60 }],
    attackers: [{ id: "bear", chancePerMinute: 0.02, cooldownMinutes: 50 }],
    solving: { streak: 240 },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    goalText:
      "Cztery godziny bez jednej zmiany programu, na mrozie, z niedźwiedziem w legowisku.",
    completionText: "Pustkowie — legowisko rozwiązane",
    opensAfter: "wasteland",
  },
  // The line of the legowisko stops at this one rung: a second would pay the practice of „Otul” that lifts
  // the character of Zbocze over the third threshold of that spell, with the line of Pustkowie as it stands
  // here, and the margin by which Zbocze — grań, which stands after this line, measures harder than Zbocze
  // fell to 1 run of 500 in the measurement of a second rung. That margin still read „yes”; it was taken
  // as the check overturned, so the line is shortened (D-449, D-485). Its bears come oftener and sooner
  // than the legowisko's, and its streak is longer.
  wastelandDen2: {
    opensAfter: "wastelandDen",
    layout: "den2",
    time: "night",
    weather: "dust",
    attackers: [{ id: "bear", chancePerMinute: 0.026, cooldownMinutes: 42 }],
    solving: { streak: 250 },
    solvingText:
      "250 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    goalText:
      "Cztery godziny i dziesięć minut bez jednej zmiany programu, na mrozie, z niedźwiedziem w legowisku.",
    completionText: "Pustkowie — legowisko II rozwiązane",
  },
  // The rungs of Pustkowie grow colder, one degree each: at -8 degrees the best program with „Otul” solves
  // fewer map runs than at -5, and at -9 the best program is the one that carries wood in and lights a
  // fire, which solves fewer than the best does at -8 (D-448). They stand after the line of the legowisko
  // (D-466).
  wasteland2: {
    opensAfter: "wasteland",
    layout: "wasteland2",
    time: "sunset",
    weather: "clear",
    ambientTemperature: -8,
    solving: { streak: 210 },
    solvingText:
      "210 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    goalText:
      "Trzy godziny i trzydzieści minut bez jednej zmiany programu, na mrozie i bez jednego patyka.",
    completionText: "Pustkowie II rozwiązane",
  },
  wasteland3: {
    opensAfter: "wasteland2",
    layout: "wasteland3",
    time: "dawn",
    weather: "dust",
    ambientTemperature: -9,
    solving: { streak: 225 },
    solvingText:
      "225 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    goalText:
      "Trzy godziny i czterdzieści pięć minut bez jednej zmiany programu, na mrozie i bez jednego patyka.",
    completionText: "Pustkowie III rozwiązane",
  },
  slope: {
    name: "Zbocze",
    region: "Zbocze",
    kind: "slope",
    layout: "slope1",
    time: "morning",
    weather: "lightSnow",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: 7,
    stepMinutes: 8,
    resources: [
      { id: "stone", density: 0.3, stock: 15 },
      { id: "stick", density: 0.5, stock: 8, renewMinutes: 40 },
      { id: "berry", density: 0.4, stock: 6, renewMinutes: 50 },
      { id: "mushroom", density: 0.3, stock: 5, renewMinutes: 60 },
      { id: "herb", density: 0.3, stock: 5, renewMinutes: 60 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.004, cooldownMinutes: 240 }],
    solving: { streak: 480, backpackItem: { item: "stone", count: 10 } },
    solvingText:
      "480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 10 kamieni w plecaku w chwili rozwiązania",
    goalText:
      "Osiem godzin bez jednej zmiany programu, z dziesięcioma kamieniami w plecaku.",
    completionText: "Zbocze rozwiązane",
    opensAfter: "forestDeep",
    // Met before Zbocze — grań, which asks for his work (D-542).
    figure: { archetype: "craftsman", at: "entrance" },
  },
  // The wall of clothing (question 1.1): a map with few sticks and a frost so deep that „Otul” alone does
  // not hold a bare body warm, while on a body in „kaftan ze skóry”, whose insulation slows the cooling
  // (D-58), it does. It never refuses a character without clothing (D-448), and the frost makes it
  // harder than Zbocze, which opens it (D-448). It holds no stone, so no club can be made here.
  slopeRidge: {
    name: "Zbocze — grań",
    region: "Zbocze",
    kind: "ridge",
    layout: "ridge1",
    time: "dawn",
    weather: "clear",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: -20,
    stepMinutes: 8,
    resources: [
      { id: "stick", density: 0.2, stock: 4, renewMinutes: 40 },
      { id: "berry", density: 0.3, stock: 6, renewMinutes: 50 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.006, cooldownMinutes: 200 }],
    solving: { streak: 540 },
    solvingText:
      "540 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    goalText:
      "Dziewięć godzin bez jednej zmiany programu, na mrozie i z rzadkimi patykami.",
    completionText: "Zbocze — grań rozwiązane",
    opensAfter: "slope",
  },
  // The rungs of Zbocze — grań grow colder, as the wall does: with no clothing the best program of the
  // line, which lives with „Otul”, solves fewer of their map runs, and the program that wears „kaftan ze
  // skóry” solves fewer of the colder one than of the one before it (D-448). The streak grows with the cold.
  slopeRidge2: {
    opensAfter: "slopeRidge",
    layout: "ridge2",
    time: "noon",
    weather: "blizzard",
    ambientTemperature: -25,
    solving: { streak: 570 },
    solvingText:
      "570 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    goalText:
      "Dziewięć i pół godziny bez jednej zmiany programu, na mrozie i z rzadkimi patykami.",
    completionText: "Zbocze — grań II rozwiązane",
  },
  slopeRidge3: {
    opensAfter: "slopeRidge2",
    layout: "ridge3",
    time: "night",
    weather: "blizzard",
    ambientTemperature: -28,
    solving: { streak: 600 },
    solvingText:
      "600 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    goalText:
      "Dziesięć godzin bez jednej zmiany programu, na mrozie i z rzadkimi patykami.",
    completionText: "Zbocze — grań III rozwiązane",
  },
  // The rungs of Zbocze keep the ten stones in the backpack at the completion: the best program of the
  // line carries exactly ten, and a count above ten would stand unsolved until a program carries more. They
  // grow harder by the cold and by the wolf, which comes oftener and sooner: the cold alone does not move
  // that program, since the character built for the rung before has practice enough to keep warm.
  slope2: {
    opensAfter: "slope",
    layout: "slope2",
    time: "afternoon",
    weather: "overcast",
    ambientTemperature: 0,
    attackers: [{ id: "wolf", chancePerMinute: 0.012, cooldownMinutes: 120 }],
    solving: { streak: 540, backpackItem: { item: "stone", count: 10 } },
    solvingText:
      "540 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 10 kamieni w plecaku w chwili rozwiązania",
    goalText:
      "Dziewięć godzin bez jednej zmiany programu, z dziesięcioma kamieniami w plecaku.",
    completionText: "Zbocze II rozwiązane",
  },
  slope3: {
    opensAfter: "slope2",
    layout: "slope3",
    time: "noon",
    weather: "heavySnow",
    ambientTemperature: -2,
    attackers: [{ id: "wolf", chancePerMinute: 0.02, cooldownMinutes: 100 }],
    solving: { streak: 570, backpackItem: { item: "stone", count: 10 } },
    solvingText:
      "570 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 10 kamieni w plecaku w chwili rozwiązania",
    goalText:
      "Dziewięć i pół godziny bez jednej zmiany programu, z dziesięcioma kamieniami w plecaku.",
    completionText: "Zbocze III rozwiązane",
  },
  forestLair: {
    name: "Las — matecznik",
    region: "Las",
    kind: "lair",
    layout: "lair1",
    time: "dawn",
    weather: "fog",
    carryIn: 0,
    width: 6,
    height: 6,
    entrance: null,
    ambientTemperature: 7,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.5, stock: 12, renewMinutes: 30 },
      { id: "berry", density: 0.4, stock: 8, renewMinutes: 40 },
      { id: "moss", density: 0.3, stock: 6, renewMinutes: 60 },
      { id: "fiber", density: 0.3, stock: 6, renewMinutes: 60 },
    ],
    attackers: [{ id: "bear", chancePerMinute: 0.01, cooldownMinutes: 180 }],
    solving: { streak: 600, defeatedAttacks: 1 },
    solvingText:
      "600 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz jedna pokonana napaść niedźwiedzia",
    goalText:
      "Dziesięć godzin bez zmiany programu i jeden pokonany niedźwiedź.",
    completionText: "Las — matecznik rozwiązany",
    opensAfter: "forestPack",
    recordCreature: "bear",
  },
  forestRavine: {
    name: "Las — jar",
    region: "Las",
    kind: "ravine",
    layout: "ravine1",
    time: "noon",
    weather: "fog",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: 7,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.7, stock: 12, renewMinutes: 30 },
      { id: "berry", density: 0.5, stock: 8, renewMinutes: 40 },
      { id: "moss", density: 0.4, stock: 6, renewMinutes: 60 },
      { id: "fiber", density: 0.4, stock: 6, renewMinutes: 60 },
      { id: "mushroom", density: 0.4, stock: 6, renewMinutes: 60 },
      { id: "herb", density: 0.4, stock: 6, renewMinutes: 60 },
    ],
    attackers: [{ id: "fox", chancePerMinute: 0.015, cooldownMinutes: 90 }],
    solving: { streak: 540, defeatedAttacks: 2 },
    solvingText:
      "540 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz dwie pokonane napaści lisa",
    goalText: "Dziewięć godzin bez zmiany programu i dwa pokonane lisy.",
    completionText: "Las — jar rozwiązany",
    opensAfter: "forestPack",
  },
  // Dead zone suppresses every spell tree of the mage: with Płomyk suppressed the mage lights no fire at
  // all, so a mage lives through the map without fire, while a craftsman still lights one with
  // „Skrzesaj”. At 37 °C the body does not cool (D-58). The
  // resources are those of Las; there is no stone and no cap in either direction, as in the predecessor game.
  // It is solved by a streak together with three beaten wolf attacks, not by the attacks alone as in the
  // predecessor game. The streak's length, 540, is a free number picked for this map; it matches Las — jar,
  // which opens it. The wolf keeps the numbers it has in every map (D-144), but its attacks come more
  // often here than on any other map, so that the map is harder than Las — jar (D-448).
  deadZone: {
    name: "Martwa strefa",
    region: "Pustkowie",
    kind: "deadZone",
    layout: "deadZone1",
    time: "noon",
    weather: "heat",
    width: 5,
    height: 5,
    entrance: null,
    ambientTemperature: 37,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.7, stock: 12, renewMinutes: 30 },
      { id: "berry", density: 0.5, stock: 8, renewMinutes: 40 },
      { id: "moss", density: 0.4, stock: 6, renewMinutes: 60 },
      { id: "fiber", density: 0.4, stock: 6, renewMinutes: 60 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.034, cooldownMinutes: 29 }],
    solving: { streak: 540, defeatedAttacks: 3 },
    solvingText:
      "540 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz trzy pokonane napaści wilka",
    goalText: "Dziewięć godzin bez zmiany programu i trzy pokonane wilki.",
    completionText: "Martwa strefa rozwiązana",
    opensAfter: "forestRavine",
    suppresses: [
      "flameSpell",
      "wrapSpell",
      "sparkSpell",
      "gustSpell",
      "senseSpell",
      "renewSpell",
      "emberSpell",
      "frostSpell",
    ],
  },
  // The rungs of Martwa strefa keep its suppressed spells and its heat, as every rung keeps what its opener
  // has, and grow harder as it does: the wolves come oftener and sooner, and the streak grows. The number
  // of attacks to beat grows with the streak and moves the share little, since the wolves come often enough
  // that the streak is what a character must live through. They stand after Martwa strefa and before the
  // rungs of Las — jar, which opens it (D-466).
  deadZone2: {
    opensAfter: "deadZone",
    layout: "deadZone2",
    time: "sunset",
    weather: "heat",
    attackers: [{ id: "wolf", chancePerMinute: 0.036, cooldownMinutes: 28 }],
    solving: { streak: 570, defeatedAttacks: 4 },
    solvingText:
      "570 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz cztery pokonane napaści wilka",
    goalText:
      "Dziewięć i pół godziny bez zmiany programu i cztery pokonane wilki.",
    completionText: "Martwa strefa II rozwiązana",
  },
  deadZone3: {
    opensAfter: "deadZone2",
    layout: "deadZone3",
    time: "dusk",
    weather: "dust",
    attackers: [{ id: "wolf", chancePerMinute: 0.04, cooldownMinutes: 26 }],
    solving: { streak: 600, defeatedAttacks: 5 },
    solvingText:
      "600 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz pięć pokonanych napaści wilka",
    goalText: "Dziesięć godzin bez zmiany programu i pięć pokonanych wilków.",
    completionText: "Martwa strefa III rozwiązana",
  },
  // The rungs of Las — jar grow harder by the foxes, which come oftener and sooner, and by the streak.
  forestRavine2: {
    opensAfter: "forestRavine",
    layout: "ravine2",
    time: "afternoon",
    weather: "lightSnow",
    attackers: [{ id: "fox", chancePerMinute: 0.02, cooldownMinutes: 70 }],
    solving: { streak: 570, defeatedAttacks: 3 },
    solvingText:
      "570 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz trzy pokonane napaści lisa",
    goalText:
      "Dziewięć i pół godziny bez zmiany programu i trzy pokonane lisy.",
    completionText: "Las — jar II rozwiązany",
  },
  forestRavine3: {
    opensAfter: "forestRavine2",
    layout: "ravine3",
    time: "dusk",
    weather: "fog",
    attackers: [{ id: "fox", chancePerMinute: 0.021, cooldownMinutes: 66 }],
    solving: { streak: 600, defeatedAttacks: 4 },
    solvingText:
      "600 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz cztery pokonane napaści lisa",
    goalText: "Dziesięć godzin bez zmiany programu i cztery pokonane lisy.",
    completionText: "Las — jar III rozwiązany",
  },
  // The rungs of Las — wataha grow harder by the wolves, which come oftener and sooner, by the streak and
  // by the number of attacks to beat. They stand after the line of Las — jar, the last map that Las — wataha
  // opens (D-466), and play no part in the bandages of Las — matecznik, which they stand after.
  forestPack2: {
    opensAfter: "forestPack",
    layout: "packGround2",
    time: "sunset",
    weather: "fog",
    attackers: [{ id: "wolf", chancePerMinute: 0.017, cooldownMinutes: 80 }],
    solving: { streak: 570, defeatedAttacks: 7 },
    solvingText:
      "570 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz siedem pokonanych napaści wilka",
    goalText:
      "Dziewięć i pół godziny bez zmiany programu i siedem pokonanych wilków.",
    completionText: "Las — wataha II rozwiązany",
  },
  forestPack3: {
    opensAfter: "forestPack2",
    layout: "packGround3",
    time: "night",
    weather: "clear",
    attackers: [{ id: "wolf", chancePerMinute: 0.025, cooldownMinutes: 55 }],
    solving: { streak: 630, defeatedAttacks: 10 },
    solvingText:
      "630 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz dziesięć pokonanych napaści wilka",
    goalText:
      "Dziesięć i pół godziny bez zmiany programu i dziesięć pokonanych wilków.",
    completionText: "Las — wataha III rozwiązany",
  },
} as const satisfies Record<string, MapRow>;

/**
 * The maps of the game in the order of the data (D-466): each map that is no rung as a whole row, each
 * rung composed from its row and the map that opens it (D-464), named by the game (D-465).
 */
export const MAPS = composeMaps(ROWS);

export type MapId = keyof typeof MAPS;
