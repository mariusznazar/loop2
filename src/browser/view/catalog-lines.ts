// The lines of the catalog of the screen Mapy, as pure functions: the regions with their counters, the
// rows of the maps with their facts, the search and the two lists „Co daje” and „Postęp” (D-325, D-331,
// D-149, D-327). Importing the module touches no DOM, and it names no map, resource or creature:
// every identifier comes from the data it reads.
import { CREATURES } from "../sim/data/creatures.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import {
  REGIONS,
  type MapDef,
  type MapResourceDef,
  type RegionName,
} from "../sim/data/map-defs.js";
import { ITEMS } from "../sim/data/items.js";
import { RESOURCES, type ResourceId } from "../sim/data/resources.js";
import { fedGroupOf } from "../sim/fed.js";
import {
  expectedTiles,
  minutesWithoutFire,
  usualStep,
} from "../sim/map-card.js";
import { capitalized } from "./capitalized.js";
import { countedName } from "./counted-name.js";
import {
  recordCreatureOf,
  recordLine,
  sendMaps,
  streakText,
} from "./map-lines.js";
import { neverSolves, solvedByOther, type Viewer } from "./viewer-lines.js";
import { foldName, nameHolds } from "./name-search.js";

/** The two lists of the catalog (D-325). */
export type CatalogView = "coDaje" | "postep";

/**
 * A fact of a row: its text, and whether it is a warning (the role `warning`). The other facts stand in
 * the facts' own role; `role` is set to "text" where a fact stands in the role `text` (the record, D-440).
 */
export type CatalogFact = { text: string; warning: boolean; role?: "text" };

/** A row of a map: its state, its name, its facts in the old game's order, and its attackers' icons. */
export type CatalogMapRow = {
  id: MapId;
  name: string;
  solved: boolean;
  /**
   * Set where a character is picked and the map is solved but not by it, with whether „da wprawę” stands
   * beside the name (D-1014).
   */
  byOther?: { practice: boolean };
  /** Icon names of the creatures that attack on the map, in the data's order; empty where none does. */
  icons: string[];
  facts: CatalogFact[];
};

/**
 * A row of „Co daje”: the row of the map, whose facts are the ones of the row of that map in „Postęp”, and
 * the numbers of the resource of its group — the tiles that hold it, its stock, and its renewal (D-325).
 */
export type CatalogResourceRow = CatalogMapRow & {
  /** „≈ 8 z 25 · po 15”, without the renewal, which stands apart. */
  spread: string;
  renewal: CatalogFact;
};

/**
 * A region of „Postęp”: the region, its header, the counter that ends the header, its open maps, and one
 * empty place without a name per map not yet opened; a region with no open map has no rows and its empty
 * places alone.
 */
export type PostepRegion = {
  region: RegionName;
  header: string;
  count: string;
  rows: CatalogMapRow[];
  empty: number;
};

/** A group of „Co daje”: one resource, with the open maps that give it, solved ones first. */
export type ResourceGroup = {
  resource: ResourceId;
  name: string;
  icon: string;
  count: string;
  rows: CatalogResourceRow[];
};

export type CatalogInput = {
  solvedMaps: readonly MapId[];
  /** The text typed in the search, as the player typed it. */
  query: string;
  view: CatalogView;
  /** The character picked over the maps, or null or left out for the whole team (D-1013). */
  viewer?: Viewer | null;
  /**
   * The record of D-440 the browser remembers for a map, or null where none stands; asked only for a map
   * whose data name a creature for the record, and each time the lines are made.
   */
  recordOf: (mapId: MapId) => number | null;
};

/** The lines of the catalog for one list; `none` is the sentence where nothing fits the search. */
export type CatalogLines =
  | {
      view: "coDaje";
      counter: string;
      groups: ResourceGroup[];
      none: string | null;
    }
  | {
      view: "postep";
      counter: string;
      regions: PostepRegion[];
      none: string | null;
    };

/** The map data the lines read: the game's data, or, in a test, other numbers for the same maps. */
export type CatalogData = Readonly<Record<string, MapDef>>;

type Forms = { one: string; few: string; many: string };

const SOLVED_FORMS: Forms = {
  one: "rozwiązana",
  few: "rozwiązane",
  many: "rozwiązanych",
};
const RESOURCE_FORMS: Forms = { one: "zasób", few: "zasoby", many: "zasobów" };
const MAP_FORMS: Forms = { one: "mapa", few: "mapy", many: "map" };
/** „poznanych” after „z”, which takes the genitive: „z 1 poznanej”, „z 2 poznanych”. */
const KNOWN_AFTER_Z_FORMS: Forms = {
  one: "poznanej",
  few: "poznanych",
  many: "poznanych",
};

/** Everything one drawing of the catalog reads: the data, the open and solved maps, the search. */
type Context = {
  maps: CatalogData;
  /** Every map of the data, in the data's order. */
  all: MapId[];
  /** The step most maps of the data give (D-333). */
  usual: number;
  open: ReadonlySet<MapId>;
  solved: ReadonlySet<MapId>;
  /** The search as trimmed and lowercased; empty finds all. */
  query: string;
  /** The search as trimmed, for the sentence where nothing fits. */
  typed: string;
  recordOf: (mapId: MapId) => number | null;
  viewer: Viewer | null;
};

/** A map's holding of one resource: the map, and its entry for the resource in the data. */
type Holding = { id: MapId; def: MapResourceDef };

const ALL_RESOURCES = Object.keys(RESOURCES) as ResourceId[];

/** A count with its noun in the form Polish gives it, as „1 mapa”, „2 mapy”, „5 map”. */
function countText(count: number, forms: Forms): string {
  return `${count} ${countedName(count, forms)}`;
}

/**
 * The facts of a row in the old game's order (D-325): the demand — the streak,
 * „{n} min najedzeni wędrowcy” or „{n} min najedzone rysie” for those fed (D-133), the attacks to
 * beat, the pieces to hold in the backpack, „{n} × {Przedmiot}” with the item's name from its data,
 * and the pieces to make on the map, „{n} × {Przedmiot} do zrobienia” or the kit's name for several items, the pieces to extract there,
 * „{n} × {Przedmiot} do wydobycia” — what the map takes, the terrain, and last the record of D-440 in the role
 * `text` where one stands. The mark „⊘” stands on the first of what the map takes only; the step is named only
 * where it differs from the usual one (D-333).
 */
function rowFacts(
  map: MapDef,
  usual: number,
  record: number | null,
): CatalogFact[] {
  const facts: CatalogFact[] = [];
  const {
    streak,
    fedStreak,
    defeatedAttacks,
    backpackItem,
    madeHere,
    extractedHere,
  } = map.solving;
  if (streak !== undefined)
    facts.push({ text: streakText(streak), warning: false });
  if (fedStreak !== undefined) {
    const { wellFed, name } = fedGroupOf(map)!;
    facts.push({
      text: `${fedStreak} min ${wellFed} ${name}`,
      warning: false,
    });
  }
  if (defeatedAttacks !== undefined)
    facts.push({ text: `${defeatedAttacks} do pokonania`, warning: false });
  if (backpackItem !== undefined)
    facts.push({
      text: `${backpackItem.count} × ${capitalized(ITEMS[backpackItem.item].name)}`,
      warning: false,
    });
  if (madeHere !== undefined) {
    const { kit, items } = madeHere;
    const [{ item, count }] = items;
    const asked = kit?.name ?? `${count} × ${capitalized(ITEMS[item].name)}`;
    facts.push({ text: `${asked} do zrobienia`, warning: false });
  }
  if (extractedHere !== undefined) {
    const { item, count } = extractedHere;
    const asked = `${count} × ${capitalized(ITEMS[item].name)}`;
    facts.push({ text: `${asked} do wydobycia`, warning: false });
  }
  const taken = [
    ...(map.carryIn === undefined ? [] : [`wnosisz ${map.carryIn}`]),
    ...(map.carryOut === undefined ? [] : [`wynosisz ${map.carryOut}`]),
  ];
  taken.forEach((text, index) =>
    facts.push({ text: index === 0 ? `⊘ ${text}` : text, warning: true }),
  );
  const minutes = minutesWithoutFire(map);
  if (minutes !== null)
    facts.push({ text: `bez ognia ${minutes} min`, warning: false });
  if (map.stepMinutes !== usual)
    facts.push({ text: `krok ${map.stepMinutes} min`, warning: false });
  const line = recordLine(map, record);
  if (line !== null) facts.push({ text: line, warning: false, role: "text" });
  return facts;
}

function mapRow(context: Context, id: MapId): CatalogMapRow {
  const map = context.maps[id];
  // The record is asked for only where the map's data name a creature for it.
  const record = recordCreatureOf(map) === null ? null : context.recordOf(id);
  const solved = context.solved.has(id);
  const { viewer } = context;
  const byOther =
    viewer !== null && solvedByOther(viewer, solved, id)
      ? { byOther: { practice: !neverSolves(viewer, id) } }
      : {};
  return {
    id,
    name: map.name,
    solved,
    ...byOther,
    icons: (map.attackers ?? []).map((attacker) => CREATURES[attacker.id].icon),
    facts: rowFacts(map, context.usual, record),
  };
}

/** Whether the search finds a map: its name or the name of one of its resources holds the text. */
function matches(context: Context, id: MapId): boolean {
  if (context.query === "") return true;
  const map = context.maps[id];
  return (
    nameHolds(map.name, context.query) ||
    map.resources.some((resource) =>
      nameHolds(RESOURCES[resource.id].name, context.query),
    )
  );
}

/**
 * How many of the maps are solved: by the team, or, with a character picked, completed by it (D-325).
 */
function solvedCount(context: Context, ids: readonly MapId[]): number {
  return ids.filter(
    (id) => context.solved.has(id) && !solvedByOther(context.viewer, true, id),
  ).length;
}

/** The words that say whose a counter is, „Kuba: ”; empty for the whole team (D-325). */
function owner(context: Context): string {
  return context.viewer === null ? "" : `${context.viewer.name}: `;
}

/** The counter of a region's header: the solved maps over all its maps in the data, after „·” (D-325). */
function regionCount(context: Context, region: RegionName): string {
  const all = context.all.filter((id) => context.maps[id].region === region);
  return `· ${owner(context)}${solvedCount(context, all)} z ${all.length}`;
}

/**
 * A region of „Postęp” (D-325): the rows of the shown maps of the region in the data's order, solved and
 * unsolved together, and an empty place for each of its maps not yet opened, none while a search is typed.
 */
function postepRegion(
  context: Context,
  region: RegionName,
  shown: readonly MapId[],
): PostepRegion {
  const notOpened = context.all.filter(
    (id) => context.maps[id].region === region && !context.open.has(id),
  ).length;
  const count = regionCount(context, region);
  return {
    region,
    header: `${region} ${count}`,
    count,
    rows: shown
      .filter((id) => context.maps[id].region === region)
      .map((id) => mapRow(context, id)),
    empty: context.query === "" ? notOpened : 0,
  };
}

/** The maps that hold each resource, over the open maps, in the data's order. */
function holdingsByResource(
  context: Context,
  open: readonly MapId[],
): Map<ResourceId, Holding[]> {
  const holdings = new Map<ResourceId, Holding[]>();
  for (const id of open)
    for (const def of context.maps[id].resources)
      holdings.set(def.id, [...(holdings.get(def.id) ?? []), { id, def }]);
  return holdings;
}

function resourceRow(
  context: Context,
  { id, def }: Holding,
): CatalogResourceRow {
  const { holding, tiles } = expectedTiles(context.maps[id], def);
  return {
    ...mapRow(context, id),
    spread: `≈ ${holding} z ${tiles} · po ${def.stock}`,
    renewal:
      def.renewMinutes === undefined
        ? { text: "nie wraca", warning: true }
        : { text: `+1 co ${def.renewMinutes} min`, warning: false },
  };
}

/**
 * The groups of „Co daje” (D-325): the resource that the fewest open maps give comes first, and
 * within a group the solved maps come first. A group whose resource's name the search holds lists
 * all its maps; otherwise only the maps whose name holds the text.
 */
function resourceGroups(
  context: Context,
  open: readonly MapId[],
): ResourceGroup[] {
  const holdings = holdingsByResource(context, open);
  return ALL_RESOURCES.map((resource) => ({
    resource,
    list: holdings.get(resource) ?? [],
  }))
    .filter((group) => group.list.length > 0)
    .sort((a, b) => a.list.length - b.list.length)
    .map(({ resource, list }): ResourceGroup => {
      const named =
        context.query === "" ||
        nameHolds(RESOURCES[resource].name, context.query);
      const found = named
        ? list
        : list.filter((holding) =>
            nameHolds(context.maps[holding.id].name, context.query),
          );
      const rows = [
        ...found.filter((holding) => context.solved.has(holding.id)),
        ...found.filter((holding) => !context.solved.has(holding.id)),
      ].map((holding) => resourceRow(context, holding));
      return {
        resource,
        name: RESOURCES[resource].name,
        icon: RESOURCES[resource].icon,
        count: countText(list.length, MAP_FORMS),
        rows,
      };
    })
    .filter((group) => group.rows.length > 0);
}

function counterText(
  context: Context,
  open: readonly MapId[],
  view: CatalogView,
): string {
  if (view === "coDaje") {
    const reach = holdingsByResource(context, open).size;
    return `${countText(reach, RESOURCE_FORMS)} w zasięgu`;
  }
  const solved = solvedCount(context, open);
  const count =
    context.viewer === null
      ? countText(solved, SOLVED_FORMS)
      : `${owner(context)}${solved}`;
  return `${count} z ${open.length} ${countedName(open.length, KNOWN_AFTER_Z_FORMS)}`;
}

/** The catalog's lines for one list, of the game's maps and regions (D-325). Pure. */
export function catalogLines(input: CatalogInput): CatalogLines {
  return catalogLinesOf(MAPS, REGIONS, input);
}

/**
 * The catalog's lines for one list of the maps `data` and the regions `regions` (D-325). The maps are
 * open where the simulation admits them (D-149); the search finds the open ones; the regions are those
 * given, in their order. „Postęp” shows each of them that holds a map in the data, a region with no open
 * map included, and while a search is typed only the regions in which it finds a map. It is the lines of
 * the game where it is given the game's data; a test gives it numbers or a region the maps do not have.
 * Pure.
 */
export function catalogLinesOf(
  data: CatalogData,
  regions: readonly RegionName[],
  input: CatalogInput,
): CatalogLines {
  const open = sendMaps(input.solvedMaps);
  const typed = input.query.trim();
  const context: Context = {
    maps: data,
    all: Object.keys(data) as MapId[],
    usual: usualStep(Object.values(data)),
    open: new Set(open),
    solved: new Set(input.solvedMaps),
    query: foldName(typed),
    typed,
    recordOf: input.recordOf,
    viewer: input.viewer ?? null,
  };
  const counter = counterText(context, open, input.view);
  const nothing = `Nic nie pasuje do „${typed}”.`;

  if (input.view === "coDaje") {
    const groups = resourceGroups(context, open);
    return {
      view: "coDaje",
      counter,
      groups,
      none: groups.length === 0 ? nothing : null,
    };
  }
  const shown = open.filter((id) => matches(context, id));
  const out = regions
    .map((region) => postepRegion(context, region, shown))
    .filter((region) => region.rows.length + region.empty > 0);
  return {
    view: "postep",
    counter,
    regions: out,
    none: out.length === 0 ? nothing : null,
  };
}
