// The ore of the mage's stock in the mode `progression` of the balance instrument (D-956): the list a
// stock is brought out for is split into its extracted part, the materials taken by extraction alone,
// and the rest, each is brought out by the stock function of its own (`balance/stock.mjs`, D-477), and the
// two stocks are joined. The maps that lay such a material are measured with another archetype than the
// mage and give the mage that material alone (D-438, D-982), so they are kept apart from the candidates
// of the rest, and what else their runs bring is dropped here. The materials are read from the marks of
// the data. Nothing here writes a file, reads the clock or draws a number, and the values given are not
// changed.

import {
  ARCHETYPES,
  CREATED_ARCHETYPE,
} from "../dist/browser/sim/data/archetypes.js";
import { ITEMS } from "../dist/browser/sim/data/items.js";
import { MAPS } from "../dist/browser/sim/data/maps.js";
import { countingOn } from "./counted-programs.mjs";
import { stockSteps, stocksFor } from "./stock.mjs";

/** Whether `item` is a material taken by extraction alone (D-953). */
function isExtracted(item) {
  return ITEMS[item].extraction !== undefined;
}

/** The entries of `list`, each naming its `item`, that are no material taken by extraction. */
export function listWithoutExtracted(list) {
  return list.filter(({ item }) => !isExtracted(item));
}

/** The entries of `list` that are a material taken by extraction. */
function extractedOf(list) {
  return list.filter(({ item }) => isExtracted(item));
}

/** Whether the map `mapId` lays an item of `list` at a density above 0. */
function laysAnyOf(mapId, list) {
  return MAPS[mapId].resources.some(
    ({ id, density }) => density > 0 && list.some(({ item }) => item === id),
  );
}

/**
 * The candidates of the extracted part of the lists `takes` for the measurement of `mapId` with the mage
 * (D-956), for each other archetype: the maps before it measured with that archetype that lay a material
 * of the lists and can be solved, each fed by the supplier of its own measurement where that one is
 * measured with the same archetype alone, and else by none. The maps before are measured for it only
 * where one of them lays such a material, so that a measurement that needs no ore counts nothing more;
 * and an archetype for which some map has no program that counts among `programIds` gives
 * none, as where the caller names a part of the programs. `characters` is what `charactersOf` gives;
 * `takenBefore` gives a promise of what a measurement takes from the maps before it, and `candidatesOf`
 * the candidates of that.
 */
export async function extractionSourcesOf({
  mapId,
  takes,
  programIds,
  characters,
  takenBefore,
  candidatesOf,
}) {
  const materials = extractedOf(takes.flat());
  const others = Object.keys(ARCHETYPES).filter(
    (archetype) => archetype !== CREATED_ARCHETYPE,
  );
  const byMage = characters
    .takenBefore(mapId, CREATED_ARCHETYPE)
    .sources.map((each) => each.mapId);
  const found = others.map(async (archetype) => {
    const { sources, practices } = characters.takenBefore(mapId, archetype);
    const isOwn = (measurement) => measurement.archetype === archetype;
    const needed = [sources, ...Object.values(practices)].flat();
    if (
      !sources.some(
        (each) => isOwn(each) && laysAnyOf(each.mapId, materials),
      ) ||
      needed.some(
        (each) =>
          countingOn(each.mapId, programIds, each.archetype).length === 0,
      )
    )
      return [];
    const mayFeed = (feed) =>
      feed !== null && isOwn(feed) && !byMage.includes(feed.mapId);
    return candidatesOf(await takenBefore(mapId, archetype))
      .filter((each) => isOwn(each) && laysAnyOf(each.mapId, materials))
      .map((each) => ({
        ...each,
        feed: mayFeed(each.feed) ? each.feed : null,
      }));
  });
  return (await Promise.all(found)).flat();
}

/**
 * The stocks that `input`, what `stocksFor` is given, asks for with the extracted part of each list
 * apart: `rest`, the input of the rest of every list, which is `input` itself where no list has an
 * extracted part, so that its runs stay the same, and where no `extractionSources` are given, as for the
 * craftsman; and `extractions`, the inputs of the extracted parts, each with the `places` in `input.takes`
 * of the lists it serves, those whose materials the same maps of `extractionSources` lay.
 */
function splitStocks(input, extractionSources) {
  const { takes } = input;
  const places = takes.flatMap((take, at) =>
    extractedOf(take).length === 0 ? [] : [at],
  );
  if (extractionSources === undefined || places.length === 0)
    return { rest: input, extractions: [] };
  const sourcesAt = (at) =>
    extractionSources.filter(({ mapId }) =>
      laysAnyOf(mapId, extractedOf(takes[at])),
    );
  const alike = Map.groupBy(places, (at) =>
    JSON.stringify(sourcesAt(at).map(({ mapId }) => mapId)),
  );
  return {
    rest: { ...input, takes: takes.map(listWithoutExtracted) },
    extractions: [...alike.values()].map((served) => ({
      places: served,
      input: {
        ...input,
        takes: served.map((at) => extractedOf(takes[at])),
        candidates: sourcesAt(served[0]),
      },
    })),
  };
}

/** The first `count` of the `pieces` of the kind `item`. */
function firstPieces(pieces, { item, count }) {
  return pieces.filter(({ kind }) => kind === item).slice(0, count);
}

/** Where a part of a stock came from: its map and, for a fed attempt, its supplier, with their names, null for none. */
function originOf({ mapId, feederMapId = null }) {
  const nameOf = (id) => (id === null ? null : MAPS[id].name);
  return {
    mapId,
    mapName: nameOf(mapId),
    feederMapId,
    feederName: nameOf(feederMapId),
  };
}

/**
 * One stock of the stock `rest` and the stock `extracted` of the list `take`: of the second the materials
 * of the list alone, up to its counts. The maps the stock names stay those of the rest, and `parts` says
 * where each part came from.
 */
function joinedStock(take, rest, extracted) {
  const chest = { ...rest.chest };
  for (const { item, count } of take) {
    const brought = Math.min(count, extracted.chest[item] ?? 0);
    if (brought > 0) chest[item] = (chest[item] ?? 0) + brought;
  }
  return {
    ...rest,
    runs: rest.runs + extracted.runs,
    complete: rest.complete && extracted.complete,
    chest,
    chestPieces: [
      ...rest.chestPieces,
      ...take.flatMap((entry) => firstPieces(extracted.chestPieces, entry)),
    ],
    parts: { extracted: originOf(extracted), rest: originOf(rest) },
  };
}

/**
 * The stocks of the lists that were split into `extractions`, in the order of the lists, from `rest`, the
 * stocks of the rests, and `extracted`, those of each of the extractions. A list with no extracted part
 * keeps the stock of its rest as it is.
 */
export function joinStocks({ extractions }, rest, extracted) {
  const stocks = [...rest];
  extractions.forEach(({ places, input }, index) => {
    places.forEach((at, served) => {
      stocks[at] = joinedStock(
        input.takes[served],
        rest[at],
        extracted[index][served],
      );
    });
  });
  return stocks;
}

/**
 * The stocks `stocksFor` gives for `input`, and where `extractionSources` are given, the candidates of
 * the ore, the extracted part of each list brought out apart from them (D-956); counted in the calling
 * thread.
 */
export function partedStocks({ extractionSources, ...input }) {
  const parts = splitStocks(input, extractionSources);
  return joinStocks(
    parts,
    stocksFor(parts.rest),
    parts.extractions.map((each) => stocksFor(each.input)),
  );
}

/**
 * What `stocksFor` gives for `input`, each chunk counted by `countChunk`: each batch of chunks that
 * `stockSteps` asks for, side by side, its results handed back in their order.
 */
async function stocksBy(input, countChunk) {
  const steps = stockSteps(input);
  let step = steps.next();
  while (!step.done)
    step = steps.next(
      await Promise.all(
        step.value.map(({ name, args }) => countChunk(name, args)),
      ),
    );
  return step.value;
}

/** What `partedStocks` gives, each chunk counted by `countChunk`, as `stocksBy` takes it, the parts side by side. */
export async function partedStocksBy(
  { extractionSources, ...input },
  countChunk,
) {
  const parts = splitStocks(input, extractionSources);
  const [rest, ...extracted] = await Promise.all(
    [parts.rest, ...parts.extractions.map((each) => each.input)].map((part) =>
      stocksBy(part, countChunk),
    ),
  );
  return joinStocks(parts, rest, extracted);
}
