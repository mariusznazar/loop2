import type {
  MadeHereCount,
  MadeHereDef,
  SolvingDef,
  RungSolvingDef,
  MapDef,
  RungRow,
  MapRow,
} from "./map-defs.js";
import { ITEMS, type ItemId } from "./items.js";
import { FURNACE_ROWS } from "./map-rows-furnace.js";
import { ORE_ROWS } from "./map-rows-ore.js";
import { ORDER_ROWS } from "./map-rows-orders.js";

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

/** Refuses a rung's row whose pieces of one item, `asked`, are of another item than its opener's. */
function sameItem(
  asked: ItemId | undefined,
  openers: ItemId | undefined,
  where: string,
  rung: string,
): void {
  if (asked !== undefined && asked !== openers)
    throw new Error(
      `${rung} asks for pieces of ${asked} ${where}, not of its opener's item`,
    );
}

/**
 * The solving condition of the opener with the numbers its row gives, of kinds the opener has; the
 * pieces in the backpack and those extracted on the map of the opener's item alone, and the pieces made
 * on the map of the opener's items alone, since a rung changes their counts and not the items.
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
  sameItem(
    row.backpackItem?.item,
    opener.backpackItem?.item,
    "in the backpack",
    rung,
  );
  sameItem(
    row.extractedHere?.item,
    opener.extractedHere?.item,
    "extracted on the map",
    rung,
  );
  const { madeHere, ...numbers } = row;
  const solving: SolvingDef = { ...opener, ...defined(numbers) };
  if (opener.madeHere !== undefined && madeHere !== undefined)
    solving.madeHere = madeHereOf(opener.madeHere, madeHere.items, rung);
  return solving;
}

/**
 * The whole map of a rung from its row and the map that opens it (D-464): the layout, time, weather
 * and numbers the row gives, the resources, the attackers and the solving condition matched to the
 * opener's by identifier and by kind, the sentences the row writes, the given name, and everything
 * else the opener's but its figure. A row that would add a resource, an attacker, a kind of solving
 * condition, an item made there or a material extracted there that the opener does not ask for is
 * refused.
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
 * Refuses a map whose solving condition holds both made and extracted pieces, or asks for extracted
 * pieces of an item that no extraction takes (D-136).
 */
function checkAsked(id: string, { solving }: MapDef): void {
  const { madeHere, extractedHere } = solving;
  if (extractedHere === undefined) return;
  if (madeHere !== undefined)
    throw new Error(`the map ${id} asks for both made and extracted pieces`);
  if (ITEMS[extractedHere.item].extraction === undefined)
    throw new Error(
      `the map ${id} asks to extract ${extractedHere.item}, which no extraction takes`,
    );
}

/** Refuses a map whose furnace stands on no tile of it (D-993). */
function checkFurnace(id: string, { furnace, width, height }: MapDef): void {
  if (furnace === undefined) return;
  const within = (place: number, size: number) =>
    Number.isInteger(place) && place >= 0 && place < size;
  if (!within(furnace.col, width) || !within(furnace.row, height))
    throw new Error(`the furnace of the map ${id} does not lie on it`);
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
    [...composed].map(([id, { map }]) => {
      checkAsked(id, map);
      checkFurnace(id, map);
      return [id, map];
    }),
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
    ambientTemperature: 0,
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
    ambientTemperature: -1,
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
  // Sticks lie on fewer tiles than on Las, 0.6 of them against 0.7: the frost that fits the place does not
  // by itself make this map harder than Las, which opens it (D-448, D-1029).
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
    ambientTemperature: -6,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.6, stock: 12, renewMinutes: 30 },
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
    // No wall asks for the cook's work yet; one that does is to stand after this map (D-542).
    figure: { archetype: "cook", at: "entrance" },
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
    ambientTemperature: -6,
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
    withoutOreThings: true,
  },
  forestDeep2: {
    opensAfter: "forestDeep",
    layout: "deepForest2",
    time: "morning",
    weather: "fog",
    ambientTemperature: -7,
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
    ambientTemperature: -8,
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
    ambientTemperature: -9,
    attackers: [{ id: "wolf", chancePerMinute: 0.014, cooldownMinutes: 100 }],
    solving: { streak: 720, defeatedAttacks: 5 },
    solvingText:
      "720 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz pięć pokonanych napaści wilka",
    goalText: "Dwanaście godzin bez zmiany programu i pięć pokonanych wilków.",
    completionText: "Las — głębiej IV rozwiązany",
  },
  // The wall of the idea „idź dalej” (question 1.3): the fields of this map do not renew, so a player who
  // stays on one field runs out of its stock and must go on to the next. Its wolves come back after 40
  // game minutes of calm, against 100 on Las — głębiej IV, which opens this map, and come oftener; with its
  // longer streak and more attacks to beat, that makes it harder than Las — głębiej IV (D-448).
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
    ambientTemperature: -7,
    stepMinutes: 5,
    resources: [
      { id: "stick", density: 0.7, stock: 12 },
      { id: "berry", density: 0.5, stock: 8 },
      { id: "moss", density: 0.4, stock: 6 },
      { id: "fiber", density: 0.4, stock: 6 },
    ],
    attackers: [{ id: "wolf", chancePerMinute: 0.018, cooldownMinutes: 40 }],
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
  // harder than Zbocze fell from 168, its margin with this one rung, to 1 run of 500.
  forestClearcut2: {
    opensAfter: "forestClearcut",
    layout: "clearcut2",
    time: "morning",
    weather: "blizzard",
    ambientTemperature: -9,
    attackers: [{ id: "wolf", chancePerMinute: 0.018, cooldownMinutes: 38 }],
    solving: { streak: 840, defeatedAttacks: 7 },
    solvingText:
      "840 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz siedem pokonanych napaści wilka",
    goalText:
      "Czternaście godzin bez zmiany programu i siedem pokonanych wilków.",
    completionText: "Las — wyręb II rozwiązany",
  },
  // Pustkowie asks for Otul: frost, no stick on the map, and a cap on what is carried in. Without Otul
  // the map is passed with wood carried in. The cap of 10 pieces carried in is the predecessor game's;
  // there is no cap carried out. The map lays no stone, which lies on maps of the region Zbocze alone,
  // and its streak, 196 game minutes, is shorter than the predecessor game's 480. Its frost, -21 degrees,
  // is what makes it harder than Las, which opens it: the best program with Otul, played with the
  // character built for Las, solves fewer of its map runs than the best program of Las solves of Las
  // (D-448).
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
    ambientTemperature: -21,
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
    ambientTemperature: -13,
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
  // the character of Zbocze over the third threshold of that spell, on the data of that moment, and the margin
  // by which Zbocze — grań, which stands after this line, measures harder than Zbocze fell to 1 run of
  // 500 in the measurement of a second rung. Its bears come oftener and sooner than the legowisko's, and
  // its streak is longer.
  wastelandDen2: {
    opensAfter: "wastelandDen",
    layout: "den2",
    time: "night",
    weather: "dust",
    ambientTemperature: -15,
    attackers: [{ id: "bear", chancePerMinute: 0.026, cooldownMinutes: 42 }],
    solving: { streak: 250 },
    solvingText:
      "250 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    goalText:
      "Cztery godziny i dziesięć minut bez jednej zmiany programu, na mrozie, z niedźwiedziem w legowisku.",
    completionText: "Pustkowie — legowisko II rozwiązane",
  },
  // The rungs of Pustkowie grow harder by the streak: at -22 degrees, the coldest air of the region
  // (D-1029), „Otul” still warms more than the air cools, so the frost alone takes no map run from the
  // character built for them, while on a longer streak hunger does (D-448). They stand after the line of
  // the legowisko (D-466).
  wasteland2: {
    opensAfter: "wasteland",
    layout: "wasteland2",
    time: "sunset",
    weather: "clear",
    ambientTemperature: -22,
    solving: { streak: 270 },
    solvingText:
      "270 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    goalText:
      "Cztery i pół godziny bez jednej zmiany programu, na mrozie i bez jednego patyka.",
    completionText: "Pustkowie II rozwiązane",
  },
  wasteland3: {
    opensAfter: "wasteland2",
    layout: "wasteland3",
    time: "dawn",
    weather: "dust",
    ambientTemperature: -22,
    solving: { streak: 360 },
    solvingText:
      "360 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    goalText:
      "Sześć godzin bez jednej zmiany programu, na mrozie i bez jednego patyka.",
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
    ambientTemperature: -10,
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
  // The map of clothing (question 1.1): few sticks and a deep frost. At -22 degrees „Otul” alone still
  // warms a bare body more than the air cools it; on the rungs, whose air is colder, it does so only on a
  // body in „kaftan ze skóry”, whose insulation slows the cooling (D-58). It never refuses a character
  // without clothing (D-448), and the frost makes it harder than Zbocze, which opens it (D-448). It holds
  // no stone, so no club can be made here.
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
    ambientTemperature: -22,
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
    ambientTemperature: -28,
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
    ambientTemperature: -31,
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
    ambientTemperature: -11,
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
    ambientTemperature: -13,
    attackers: [{ id: "wolf", chancePerMinute: 0.02, cooldownMinutes: 100 }],
    solving: { streak: 570, backpackItem: { item: "stone", count: 10 } },
    solvingText:
      "570 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 10 kamieni w plecaku w chwili rozwiązania",
    goalText:
      "Dziewięć i pół godziny bez jednej zmiany programu, z dziesięcioma kamieniami w plecaku.",
    completionText: "Zbocze III rozwiązane",
  },
  // The maps that ask for work done on them; Zbocze, where the craftsman is met, opens each (D-542).
  ...ORDER_ROWS,
  // The maps that ask for ore extracted on them.
  ...ORE_ROWS,
  // The maps with a furnace; Zbocze — żleb opens the first of them (D-466).
  ...FURNACE_ROWS,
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
    ambientTemperature: -6,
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
    withoutOreThings: true,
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
    ambientTemperature: -7,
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
    withoutOreThings: true,
  },
  // Dead zone suppresses every spell tree of the mage and „Zaklinanie przedmiotów”, so that no magic in
  // a thing acts there either (D-120): with Płomyk suppressed the mage lights no fire at all, so a mage
  // lives through the map without fire, while a craftsman still lights one with „Skrzesaj”. At 37 °C the body does not cool (D-58). The
  // resources are those of Las; there is no stone and no cap in either direction, as in the predecessor game.
  // It is solved by a streak together with three beaten wolf attacks, not by the attacks alone as in the
  // predecessor game. The streak's length, 540, is a free number picked for this map; it matches Las — jar,
  // which opens it. The wolf keeps the numbers it has in every map (D-144), but its attacks come more
  // often here than on any other map, so that the map is harder than Las — jar (D-448).
  // It also asks for bandages in the backpack at the completion, so that each bandage either heals or counts
  // toward the goal and the player chooses. The things that heal, the bandage and the poultice, and what
  // they are made of, moss and herbs, do not go from the chest into a map run here: a store from the chest
  // would cover both the healing and the goal, and there would be nothing to choose. Bandages and poultices
  // in the pockets of the gear do go in, and count nothing toward the goal (D-455).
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
    solving: {
      streak: 540,
      defeatedAttacks: 3,
      backpackItem: { item: "bandage", count: 6 },
    },
    solvingText:
      "540 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz trzy pokonane napaści wilka i 6 opatrunków w plecaku w chwili rozwiązania",
    goalText:
      "Dziewięć godzin bez zmiany programu, trzy pokonane wilki i sześć opatrunków w plecaku.",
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
      "enchanting",
    ],
    keepsOut: ["bandage", "moss", "poultice", "herb"],
    withoutOreThings: true,
  },
  // The rungs of Martwa strefa keep its suppressed skills and its heat, as every rung keeps what its opener
  // has, and grow harder as it does: the wolves come oftener and sooner, and the streak grows. The number
  // of attacks to beat grows with the streak and moves the share little, since the wolves come often enough
  // that the streak is what a character must live through. Each asks for one bandage more than the map
  // before it, and keeps out of the chest what Martwa strefa keeps out, for the same reason. They stand
  // after Martwa strefa and before the rungs of Las — jar, which opens it (D-466).
  deadZone2: {
    opensAfter: "deadZone",
    layout: "deadZone2",
    time: "sunset",
    weather: "heat",
    attackers: [{ id: "wolf", chancePerMinute: 0.036, cooldownMinutes: 28 }],
    solving: {
      streak: 570,
      defeatedAttacks: 4,
      backpackItem: { item: "bandage", count: 7 },
    },
    solvingText:
      "570 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz cztery pokonane napaści wilka i 7 opatrunków w plecaku w chwili rozwiązania",
    goalText:
      "Dziewięć i pół godziny bez zmiany programu, cztery pokonane wilki i siedem opatrunków w plecaku.",
    completionText: "Martwa strefa II rozwiązana",
  },
  deadZone3: {
    opensAfter: "deadZone2",
    layout: "deadZone3",
    time: "dusk",
    weather: "dust",
    attackers: [{ id: "wolf", chancePerMinute: 0.04, cooldownMinutes: 26 }],
    solving: {
      streak: 600,
      defeatedAttacks: 5,
      backpackItem: { item: "bandage", count: 8 },
    },
    solvingText:
      "600 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz pięć pokonanych napaści wilka i 8 opatrunków w plecaku w chwili rozwiązania",
    goalText:
      "Dziesięć godzin bez zmiany programu, pięć pokonanych wilków i osiem opatrunków w plecaku.",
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
    ambientTemperature: -8,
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
    attackers: [{ id: "wolf", chancePerMinute: 0.024, cooldownMinutes: 60 }],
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
    ambientTemperature: -9,
    attackers: [{ id: "wolf", chancePerMinute: 0.04, cooldownMinutes: 35 }],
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
