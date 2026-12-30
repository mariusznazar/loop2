// The ore of a stock in the mode `progression` of the balance instrument (D-956): where the character is
// the mage, or the list is that of a program whose map lays none of the ore it asks for, the list is split
// into its extracted part, the materials taken by extraction alone, and the rest, each is brought out by
// the stock function of its own (`balance/stock.mjs`, D-477), and the two stocks are joined. The maps that
// lay such a material are kept apart from the candidates of the rest, since they give that material alone
// (D-438, D-982), and what else their runs bring is dropped here. Such a map may let nobody chip with an
// empty chest, so each run of it for the ore starts anew with its supplies, the stock its own measurement
// brought out for it, and the runs those took are counted before each run (D-956). The materials are read
// from the marks of the data. Nothing here writes a file, reads the clock or draws a number, and the
// values given are not changed.

import {
  ARCHETYPES,
  CREATED_ARCHETYPE,
} from "../dist/browser/sim/data/archetypes.js";
import { ITEMS } from "../dist/browser/sim/data/items.js";
import { MAPS } from "../dist/browser/sim/data/maps.js";
import { countingOn } from "./counted-programs.mjs";
import {
  MAX_STOCK_RUNS,
  bestAttempt,
  countedHere,
  holdsList,
  stockSteps,
  stocksFor,
} from "./stock.mjs";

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
 * Whether the ore of `list` is brought out apart from the rest (D-956): always for the mage, and for
 * another archetype where the map `writtenFor`, the one the list's program is written for, lays none of
 * the materials taken by extraction that the list asks for, so that they come from home. It is read from
 * the program's map and not from the measured one, so that the comparison of that map with its opener
 * brings them too.
 */
export function bringsOreApart(list, archetype, writtenFor) {
  const materials = extractedOf(list);
  return (
    archetype === CREATED_ARCHETYPE ||
    (materials.length > 0 && !laysAnyOf(writtenFor, materials))
  );
}

/**
 * The supplies the runs of a candidate for the ore start with (D-956): the `list` its own measurement
 * brought out for its best program, which is the fill target of the `feed` that measurement gives it,
 * and the `runs` that took; undefined where that stock was not complete or took no run. `before` holds
 * the summaries of the maps.
 */
function suppliesOf({ mapId, feed }, before) {
  const { stockComplete, manualRuns } = before.find(
    (map) => map.mapId === mapId,
  );
  if (!stockComplete || feed === null) return undefined;
  return { list: feed.target, runs: manualRuns };
}

/**
 * The candidates of the extracted part of the lists `takes`, those whose ore is brought out apart, for a
 * measurement of `mapId` with `archetype` (D-956), for each archetype but the mage: the maps before it
 * measured with that archetype that lay a material of the lists and can be solved, each fed by the
 * supplier of its own measurement where that one is measured with the same archetype alone, and else by
 * none, and each with its `supplies`, as `suppliesOf` gives them. A map that gives nothing to a
 * measurement with `archetype` (`characters.gives`) is neither such a candidate nor its supplier
 * (D-982). The maps before are measured for it only where one of them lays such a material, so that a
 * measurement that needs no ore counts nothing more; and an archetype for which some map has no program
 * that counts among `programIds` gives none, as where the caller names a part of the programs.
 * `characters` is what `charactersOf` gives; `takenBefore` gives a promise of what a measurement takes
 * from the maps before it, and `candidatesOf` the candidates of that.
 */
export async function extractionSourcesOf({
  mapId,
  archetype: measuredWith,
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
  const gives = (each) => characters.gives(each.mapId, measuredWith);
  const found = others.map(async (archetype) => {
    const { sources, practices } = characters.takenBefore(mapId, archetype);
    const isOwn = (measurement) => measurement.archetype === archetype;
    const needed = [sources, ...Object.values(practices)].flat();
    if (
      !sources.some(
        (each) =>
          isOwn(each) && gives(each) && laysAnyOf(each.mapId, materials),
      ) ||
      needed.some(
        (each) =>
          countingOn(each.mapId, programIds, each.archetype).length === 0,
      )
    )
      return [];
    const mayFeed = (feed) =>
      feed !== null &&
      isOwn(feed) &&
      gives(feed) &&
      !byMage.includes(feed.mapId);
    const taken = await takenBefore(mapId, archetype);
    return candidatesOf(taken)
      .filter(
        (each) =>
          isOwn(each) && gives(each) && laysAnyOf(each.mapId, materials),
      )
      .map((each) => ({
        ...each,
        feed: mayFeed(each.feed) ? each.feed : null,
        supplies: suppliesOf(each, taken.before),
      }));
  });
  return (await Promise.all(found)).flat();
}

/**
 * The stocks that `input`, what `stocksFor` is given, asks for with the extracted part of each list
 * apart: `rest`, the input of the rest of every list, which is `input` itself where no list has an
 * extracted part to bring apart, so that its runs stay the same, and where no `extractionSources` are
 * given; a list that `apart` marks false stays whole; and `extractions`, the inputs of the extracted parts, each with the `places` in `input.takes`
 * of the lists it serves, those whose materials the same maps of `extractionSources` lay.
 */
function splitStocks(input, extractionSources, apart) {
  const { takes } = input;
  const splits = (at) => apart?.[at] ?? true;
  const places = takes.flatMap((take, at) =>
    splits(at) && extractedOf(take).length > 0 ? [at] : [],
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
    rest: {
      ...input,
      takes: takes.map((take, at) =>
        splits(at) ? listWithoutExtracted(take) : take,
      ),
    },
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

/**
 * What the runs of `candidate` for the ore are given of its supplies: all of the list but the pieces of
 * a material taken by extraction that its program carries in as they are, for those could come back out
 * and stand in the stock as ore the runs brought (D-956).
 */
function givenSupplies({ program, supplies }) {
  const carriedIn = (item) =>
    program.tripPlan.take
      .filter((entry) => entry.item === item)
      .reduce((sum, { count }) => sum + count, 0);
  return supplies.list
    .map(({ item, count }) => ({
      item,
      count: isExtracted(item) ? count - carriedIn(item) : count,
    }))
    .filter(({ count }) => count > 0);
}

/**
 * The chunk of the runs of `candidate` for the ore of `take`, each started with its supplies. It is a
 * fed attempt with nothing to fill, since such an attempt alone makes the craftsman's things and the
 * dishes its program names before each run. No supplier runs in it: the fill target is empty, and the
 * entry asks for no item beside the own ones, so that no closing fill follows. The feed names the
 * candidate's own map and, as the list that is brought out, the ore alone.
 */
function suppliedChunk(
  candidate,
  take,
  { practice, gear = {}, maxRuns = MAX_STOCK_RUNS },
) {
  const { mapId, archetype, program, given = [] } = candidate;
  const bringing = { ...program, tripPlan: { ...program.tripPlan, take } };
  return {
    name: "fedAttempts",
    args: {
      practice: candidate.practice ?? practice,
      gear,
      maxRuns,
      candidate: {
        ...candidate,
        given: [...given, ...givenSupplies(candidate)],
        feed: { mapId, archetype, program: bringing, target: [] },
      },
      entries: [{ take: [], ownItems: take }],
    },
  };
}

/**
 * The stock of `take` that an attempt counted by `suppliedChunk` gives: its `runs` are those for the ore
 * and, before each of them, those the supplies took, which stand apart as `supplyRuns` too (D-956).
 */
function suppliedStock(
  { runs, chest, chestPieces, mapId },
  { supplies },
  take,
) {
  const supplyRuns = runs * supplies.runs;
  return {
    runs: runs + supplyRuns,
    supplyRuns,
    complete: holdsList(chest, take),
    chest,
    chestPieces,
    mapId,
  };
}

/**
 * The steps of the stocks of an extracted part, as `stockSteps` gives those of any list: a candidate with
 * no supplies is run as there, one with supplies by the runs that start with them, and the stock is the
 * best of both, the runs of the supplies counted.
 */
function* extractedSteps({ candidates, ...input }) {
  const { takes } = input;
  const supplied = candidates.filter(({ supplies }) => supplies !== undefined);
  const others = candidates.filter(({ supplies }) => supplies === undefined);
  if (supplied.length === 0) return yield* stockSteps({ candidates, ...input });
  const stocks =
    others.length === 0
      ? null
      : yield* stockSteps({ candidates: others, ...input });
  const attempts = yield supplied.flatMap((candidate) =>
    takes.map((take) => suppliedChunk(candidate, take, input)),
  );
  return takes.map((take, at) =>
    bestAttempt(
      [
        ...(stocks === null ? [] : [stocks[at]]),
        ...supplied.map((candidate, order) =>
          suppliedStock(
            attempts[order * takes.length + at][0],
            candidate,
            take,
          ),
        ),
      ],
      take,
    ),
  );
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
 * where each part came from and, where the ore came with supplies, the `supplyRuns` among the runs.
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
    parts: {
      extracted: {
        ...originOf(extracted),
        ...(extracted.supplyRuns !== undefined && {
          supplyRuns: extracted.supplyRuns,
        }),
      },
      rest: originOf(rest),
    },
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
 * the ore, the extracted part of each list that `apart` does not mark false brought out apart from them
 * (D-956); counted in the calling thread.
 */
export function partedStocks({ extractionSources, apart, ...input }) {
  const parts = splitStocks(input, extractionSources, apart);
  return joinStocks(
    parts,
    stocksFor(parts.rest),
    parts.extractions.map((each) => countedHere(extractedSteps(each.input))),
  );
}

/**
 * What `countedHere` gives for `steps`, each chunk counted by `countChunk`: each batch of chunks that the
 * steps ask for, side by side, its results handed back in their order.
 */
async function stocksBy(steps, countChunk) {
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
  { extractionSources, apart, ...input },
  countChunk,
) {
  const parts = splitStocks(input, extractionSources, apart);
  const [rest, ...extracted] = await Promise.all(
    [
      stockSteps(parts.rest),
      ...parts.extractions.map((each) => extractedSteps(each.input)),
    ].map((steps) => stocksBy(steps, countChunk)),
  );
  return joinStocks(parts, rest, extracted);
}
