// The progression measurement of the balance instrument: whether each map of the game can be solved
// with what the maps before it gave, and no earning loop (D-438). The maps before a map are those that
// stand before it in the order of the maps measured, the order of the rows of the game maps' data
// unless the caller gives another, whether they open it or not. For each map the measurement builds the
// state the map is measured from through the game's own functions, and measures every reference program
// from it on the seeds of the measurement, the map counting by its best program, which is the program
// that solves the largest share of the seeds among those written for that map or for a map before it in
// the order of the rows of the game maps' data, as the reference programs file names beside each program
// (D-438); a program written for a later map is measured and printed there too, and counts for nothing
// on it. The thing program of a wall's comparison stands in its row whatever map it is written for. The
// state is the practice that the first solvings of all
// the maps before it pay, each by the best program of that map (the median of its solved map runs),
// summed and added to the practice the caller gives the character before them, none by default; the
// ranks of the branches that open the measured program's actions and of the passive branches it names,
// bought from that practice as far as it reaches; and the stock of the program's take list with
// one piece of each item of the gear it names, brought out by manual runs of the solved maps before
// it (`balance/stock.mjs`, D-477). A craftsman's thing the list names is gathered as its raw
// ingredients and then made from the stock, on the maps after the meeting map; on that map and before
// it, it is neither gathered for nor made, and its slot and its entry of „Zabierz” stay empty
// (`balance/craftwork.mjs`, D-438). The gear the program names is then put on from that stock, and its
// trip plan takes from what stays (`balance/character.mjs`, D-438). A thing made so for which the
// program names an enchantment is enchanted with one fang of the stock, which the stock gathers beside
// the ingredients (D-794). The stocks of all the programs of
// a map are brought out together, each the one its list would get alone. The runs of a stock wear the
// gear the caller gives and buy the ranks of the program of their map.
// The character that brings out the stock and the one measured buy ranks from the same practice, so
// its points are spent twice. Each map run of the measurement itself is stepped by the engine, so
// it ends as it ends in the game (invariant instrument-game-agreement). The result is data, and its
// table names no program by more than a label (D-428); the file is written by `balance/cli.mjs`
// alone. A map that another map opens is also measured with the character built for that opener,
// the practice and the stock of the maps before the opener, so that the map and its opener are
// compared with one character on both (D-448); the measurement of the map from the maps before it
// stays as it is. Of that second measurement only the best of the programs that count on the map is
// read, so only those programs are measured in it, and none of them past the seed at which it can no
// longer have the best share (`balance/best-share.mjs`). A map fails, beside the two checks of D-438 and
// D-448, where its best program has a rule whose action a branch opens that the character built for
// the map did not buy (D-488). Where the caller names the program that holds the thing a wall asks for, each
// requested map is also compared with and without it (D-468): two rows of the map's own check, the
// best other program and the named one, so both are measured with the map's own character and the
// stock of its candidates. The caller may name further programs that hold the thing too: they are
// left out of the row without it alone, and stay in the measurement of each map. Where the caller
// gives tuning seeds, the requested maps and the maps that open them are measured on those seeds, each
// with the character that the maps before it, measured on the measurement's seeds, give.

import { SKILLS } from "../dist/browser/sim/data/skills.js";
import { MAPS } from "../dist/browser/sim/data/maps.js";
import { itemName } from "../dist/browser/sim/character.js";
import { branchRank } from "../dist/browser/sim/skills.js";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_MAPS,
} from "../tests/sim/reference-programs.mjs";
import { bestShareOf } from "./best-share.mjs";
import {
  checkNeeds,
  gearOnMap,
  namedList,
  needsOf,
  neededBranches,
  rawNamedList,
  skillsFor,
  thingsAmong,
  wornFromStock,
} from "./character.mjs";
import {
  LOOP_COLUMN_COUNT,
  lineOf,
  plain,
  renderTable,
  share,
} from "./check-map.mjs";
import { programLabels } from "./describe.mjs";
import { quantile, runSeeds, seedRange, summarize } from "./engine.mjs";
import { MAX_STOCK_RUNS, stockFor, stocksFor } from "./stock.mjs";

/** The seeds each program is measured on, which the table's figures stand on. */
export const PROGRESSION_SEEDS = seedRange(1, 500);
/** The seeds of the measurement a map's best program solves, at the fewest, for the map to count as solvable (D-438). */
export const SOLVABLE_SEEDS = 1;

export { neededBranches, skillsFor };
export { MAX_STOCK_RUNS, stockFor, stocksFor };

/** The practice a first solving pays: the median of each skill over the solved results, the skills with none left out. */
function medianPractice(solved) {
  const median = {};
  for (const id of Object.keys(SKILLS)) {
    const sorted = solved
      .map((result) => result.practice[id] ?? 0)
      .sort((a, b) => a - b);
    const value = Math.round(quantile(sorted, 0.5) ?? 0);
    if (value > 0) median[id] = value;
  }
  return median;
}

/** The practices summed skill by skill. */
function sumPractice(practices) {
  const sum = {};
  for (const practice of practices)
    for (const [id, value] of Object.entries(practice))
      sum[id] = (sum[id] ?? 0) + value;
  return sum;
}

/**
 * Whether the reference program `programId` counts on `mapId` where the best program of the map is
 * chosen: where the map is the one the program is written for or stands after it in the order of the
 * rows of the game maps' data, a map an overlay adds standing after the game's own (D-438).
 */
export function countsOn(programId, mapId) {
  const order = Object.keys(MAPS);
  return (
    order.indexOf(mapId) >= order.indexOf(REFERENCE_PROGRAM_MAPS[programId])
  );
}

/** The programs of `programIds` that count on `mapId`, in their order. */
function countingOn(mapId, programIds) {
  return programIds.filter((programId) => countsOn(programId, mapId));
}

/** The best of the rows: the largest share solved, then the fewer median minutes, then the earlier. */
function bestOf(rows) {
  const minutes = (row) => row.solveMedian ?? Infinity;
  return rows.reduce((best, row) =>
    row.solvedShare > best.solvedShare ||
    (row.solvedShare === best.solvedShare && minutes(row) < minutes(best))
      ? row
      : best,
  );
}

/**
 * Whether the character built from `practiceIn` for the reference program `programId` can use every
 * rule of it: whether it has bought each branch that opens an action of the program's rules, whether
 * or not a rule with that action fires in a map run.
 */
export function usesEveryRule(programId, practiceIn) {
  const program = REFERENCE_PROGRAMS[programId];
  const skills = skillsFor(program, practiceIn, needsOf(programId).branches);
  return neededBranches(program).every(
    (branchId) => branchRank(skills, branchId) > 0,
  );
}

/**
 * One reference program measured on one map from its own ranks and its own stock, with the results of
 * the seeds: each map run starts with the stock's counts and, beside them, its pieces. The stock is
 * `measurement.stock` where it is given, the one `programStock` gives for the same program,
 * candidates, practice and gear, and else that one. `listMapId` names the map whose list that stock was
 * brought out for, where it is not the measured map.
 */
export function measureProgram(measurement) {
  const stock = measurement.stock ?? programStock(measurement);
  const results = runSeeds({
    ...seedRunsOf(measurement, stock),
    seeds: measurement.seeds,
  });
  return programRow(measurement, stock, results);
}

/**
 * The stock of the take list of the program `programId`, with one piece of each item of the gear it
 * names, for the map `listMapId`, from `candidates`, with the character's `practiceIn`.
 */
function programStock({
  mapId,
  listMapId = mapId,
  programId,
  practiceIn,
  candidates,
  gear,
}) {
  return programStocks({
    programIds: [programId],
    mapId: listMapId,
    practiceIn,
    candidates,
    gear,
  })[0];
}

/**
 * What `stocksFor` is given for the stocks of the programs `programIds`, one stock list of each program's
 * take list with one piece of each item of the gear it names, for the map `mapId`, its craftsman's
 * things as their raw ingredients or left out (`rawNamedList`), from `candidates`, with the character's
 * `practiceIn`.
 */
export function programStocksInput({
  programIds,
  mapId,
  practiceIn,
  candidates,
  gear,
}) {
  return {
    takes: programIds.map((programId) => {
      const { gear: named, enchanted } = needsOf(programId);
      const { take } = REFERENCE_PROGRAMS[programId].tripPlan;
      return rawNamedList(take, named, mapId, enchanted);
    }),
    candidates,
    practice: practiceIn,
    gear,
  };
}

/**
 * The stock of each program of `programIds`, in their order, the one `programStock` gives for it, all
 * of them brought out together, so that one line of manual runs of a candidate serves every program.
 */
export function programStocks(measurement) {
  return stocksFor(programStocksInput(measurement));
}

/**
 * What each map run of a program measured on a map starts from, its seed aside: the ranks it buys, the
 * craftsman's things it names made from its stock, the gear it names put on from that stock over the
 * caller's `gear`, the enchantments it names put in, and what of the stock stays. The things are those of the list for `listMapId`, the
 * map the stock was brought out for, the measured map by default.
 */
export function seedRunsOf(
  { mapId, listMapId = mapId, programId, practiceIn, gear },
  stock,
) {
  const program = REFERENCE_PROGRAMS[programId];
  const needs = needsOf(programId);
  return {
    mapId,
    program,
    skills: skillsFor(program, practiceIn, needs.branches),
    ...wornFromStock(
      stock,
      {
        list: namedList(program.tripPlan.take, needs.gear, listMapId),
        gear: gearOnMap(needs.gear, listMapId),
        enchanted: needs.enchanted,
      },
      gear,
    ),
  };
}

/**
 * The things the runs of `measurement` start with enchanted, by item with the power of each, or
 * undefined where its program names none or the stock put none in.
 */
function wornEnchanted(measurement, stock) {
  if (Object.keys(needsOf(measurement.programId).enchanted).length === 0)
    return undefined;
  const { gear, gearPieces = {} } = seedRunsOf(measurement, stock);
  const worn = Object.entries(gearPieces)
    .filter(([, piece]) => piece?.enchantment)
    .map(([slot, piece]) => [gear[slot], piece.enchantment.kind]);
  return worn.length === 0 ? undefined : Object.fromEntries(worn);
}

/** The row of one program measured on one map, from its stock and the results of its seeds, with the results. */
export function programRow(measurement, stock, results) {
  const { mapId, programId, labels } = measurement;
  const enchanted = wornEnchanted(measurement, stock);
  const summary = summarize(results);
  const row = {
    mapId,
    mapName: MAPS[mapId].name,
    programId,
    programLabel: labels[programId],
    runs: summary.runs,
    solved: summary.solved,
    solvedShare: summary.solvedShare,
    solveMedian: summary.solveMinute?.median ?? null,
    deaths: summary.deaths,
    capped: summary.capped,
    stock,
    ...(enchanted !== undefined && { enchanted }),
  };
  return { row, results };
}

/** The reference program `programId` as the runs of a stock make it: with the passive branches it names. */
function programOf(programId) {
  return {
    program: REFERENCE_PROGRAMS[programId],
    branches: needsOf(programId).branches,
  };
}

/**
 * The feed of the candidate of `map`, a map's summary (D-477): the map its own measurement took the
 * stock of its best program from, with that map's best program, and as the fill target the take list
 * of its best program, with the craftsman's things of its gear, each thing as its raw ingredients, each
 * count cut to what that stock held.
 * Null where the stock came from no map, as that of a program that takes nothing. `before` holds the summaries of the maps before it, the
 * supplier's among them.
 */
function feedOf(map, before) {
  if (map.stockMapId === null) return null;
  const supplier = before.find(({ mapId }) => mapId === map.stockMapId);
  const { take } = REFERENCE_PROGRAMS[map.bestProgramId].tripPlan;
  const { gear, enchanted } = needsOf(map.bestProgramId);
  return {
    mapId: supplier.mapId,
    ...programOf(supplier.bestProgramId),
    target: rawNamedList(take, thingsAmong(gear), map.mapId, enchanted).map(
      ({ item, count }) => ({
        item,
        count: Math.min(count, map.stockChest[item] ?? 0),
      }),
    ),
  };
}

/** The summaries of `before` of the maps that can be solved, whose best program solves a seed (D-438). */
function solvedOf(before) {
  return before.filter((map) => map.solvable);
}

/**
 * The candidates a map is measured with: each of the maps before it that can be solved (D-438),
 * with its best program, the passive branches, the gear and the enchantments it names and its feed
 * (D-477). `before`
 * holds the summaries of all the maps before it.
 */
function candidatesOf(before) {
  const solved = solvedOf(before);
  return solved.map((map) => ({
    mapId: map.mapId,
    ...programOf(map.bestProgramId),
    gear: needsOf(map.bestProgramId).gear,
    enchanted: needsOf(map.bestProgramId).enchanted,
    feed: feedOf(map, solved),
  }));
}

/**
 * Every program of `programIds` measured on one map from `practiceIn` and `candidates`, each by
 * `runProgram`, which gives what `measureProgram` gives: the rows in the order of `programIds`, and
 * the best of those that count on the map with its results. `stocks` holds the stock of each program,
 * brought out from the same candidates with the same practice.
 */
async function measureFrom({
  mapId,
  practiceIn,
  candidates,
  programIds,
  seeds,
  labels,
  gear,
  runProgram,
  stocks,
}) {
  const measured = await Promise.all(
    programIds.map((programId) =>
      runProgram({
        mapId,
        programId,
        practiceIn,
        candidates,
        seeds,
        labels,
        gear,
        stock: stocks.get(programId),
      }),
    ),
  );
  const rows = measured.map(({ row }) => row);
  const counting = countingOn(mapId, programIds);
  const best = bestOf(rows.filter((row) => counting.includes(row.programId)));
  const bestResults = measured.find(({ row }) => row === best).results;
  return { rows, best, bestResults };
}

/**
 * One map measured from what the maps before it gave: its rows and its summary. `before` holds the
 * summaries of those maps, in their order, and `practice` the practice the character held before them.
 */
async function measureMap({
  mapId,
  before,
  practice,
  programIds,
  seeds,
  labels,
  gear,
  runProgram,
  runStocks,
}) {
  const practiceIn = sumPractice([
    practice,
    ...before.map((map) => map.practicePaid),
  ]);
  const candidates = candidatesOf(before);
  const stocks = await runStocks({
    programIds,
    mapId,
    practiceIn,
    candidates,
    gear,
  });
  const { rows, best, bestResults } = await measureFrom({
    mapId,
    practiceIn,
    candidates,
    programIds,
    seeds,
    labels,
    gear,
    runProgram,
    stocks: new Map(programIds.map((programId, at) => [programId, stocks[at]])),
  });
  const summary = {
    mapId,
    mapName: MAPS[mapId].name,
    bestProgramId: best.programId,
    bestLabel: best.programLabel,
    bestShare: best.solvedShare,
    solvable: best.solved >= SOLVABLE_SEEDS,
    usesEveryRule: usesEveryRule(best.programId, practiceIn),
    manualRuns: best.stock.runs,
    stockComplete: best.stock.complete,
    stockMapId: best.stock.mapId,
    stockChest: best.stock.chest,
    practiceIn,
    practicePaid: medianPractice(
      bestResults.filter((result) => result.outcome === "solved"),
    ),
  };
  return { rows, summary };
}

/**
 * The comparison of a map with the map that opens it (D-448): the opener, its best share, the best
 * share of the map measured with the character built for the opener, and whether the map is harder.
 * `measure` gives a promise of a map's measurement, and `summariesBefore` of the summaries of the maps
 * before a map. Each program takes the stock its row of the opener took, which came from the same
 * candidates with the same practice, and was brought out for the opener's list, so it goes without the
 * craftsman's things where the opener is the meeting map or stands before it. Of these measurements only
 * the best share is read, so a program is counted no further than it can still have it, in steps of some
 * seeds, at most `atOnce` steps at the same time; each is marked `withOpener` for `runProgram`, which may
 * count it after the others, and names as `listMapId` the map the stocks were brought out for. A map that
 * no map opens gives no comparison, so its fields are null.
 */
async function withOpenerOf({
  mapId,
  measure,
  summariesBefore,
  programIds,
  seeds,
  openerSeeds,
  labels,
  gear,
  runProgram,
  atOnce,
}) {
  const opener = MAPS[mapId].opensAfter;
  if (opener === undefined)
    return {
      opener: null,
      openerName: null,
      openerBestShare: null,
      withOpenerShare: null,
      harder: null,
    };
  const [{ summary: openerSummary, rows: openerRows }, before] =
    await Promise.all([measure(opener), summariesBefore(opener)]);
  const stocks = new Map(openerRows.map((row) => [row.programId, row.stock]));
  const character = {
    practiceIn: openerSummary.practiceIn,
    candidates: candidatesOf(before),
    labels,
    gear,
    withOpener: true,
    listMapId: opener,
  };
  const bestOn = (measuredMapId, measuredSeeds) =>
    bestShareOf({
      programIds: countingOn(measuredMapId, programIds),
      seeds: measuredSeeds,
      atOnce,
      countSolved: async (programId, someSeeds) => {
        const { row } = await runProgram({
          ...character,
          mapId: measuredMapId,
          programId,
          seeds: someSeeds,
          stock: stocks.get(programId),
        });
        return row.solved;
      },
    });
  const [withOpenerShare, openerBestShare] = await Promise.all([
    bestOn(mapId, seeds),
    openerSeeds === undefined
      ? openerSummary.bestShare
      : bestOn(opener, openerSeeds),
  ]);
  return {
    opener,
    openerName: MAPS[opener].name,
    openerBestShare,
    withOpenerShare,
    harder: withOpenerShare < openerBestShare,
  };
}

/**
 * The programs of `programIds` that may stand in the row without the thing of a wall's comparison:
 * those other than the thing program and the ones `holderProgramIds` names as holding the thing too.
 */
export function programsWithoutThing(
  programIds,
  thingProgramId,
  holderProgramIds,
) {
  return programIds.filter(
    (id) => id !== thingProgramId && !holderProgramIds.includes(id),
  );
}

/**
 * The comparison of a wall with and without the thing it asks for (D-468): two rows of the wall's own
 * check, `rows`, so both are measured with the character the check built for the wall, on its seeds,
 * with the stock their program takes from the candidates of the check, brought out of the maps of
 * `before`, the summaries of the maps before the wall. The first row is the best of the programs of
 * `programsWithoutThing` that count on the wall, the second the thing program, whatever map it is
 * written for; the labels of the programs named as holding the thing are given as `holderLabels`.
 */
function comparisonOf({
  mapId,
  rows,
  before,
  thingProgramId,
  holderProgramIds,
  programIds,
  labels,
}) {
  const others = countingOn(
    mapId,
    programsWithoutThing(programIds, thingProgramId, holderProgramIds),
  );
  const candidates = solvedOf(before);
  return {
    mapId,
    mapName: MAPS[mapId].name,
    candidates: candidates.map((summary) => summary.mapId),
    candidateNames: candidates.map((summary) => summary.mapName),
    holderLabels: holderProgramIds.map((id) => labels[id]),
    rows: [
      bestOf(rows.filter((row) => others.includes(row.programId))),
      rows.find((row) => row.programId === thingProgramId),
    ],
  };
}

/**
 * Refuses an order of the maps, `ladder`, that names a map the game's data lacks, that leaves out a map
 * of `mapIds`, the maps to be measured, or that does not place the map that opens one of them before it,
 * since that map is compared with the character built for its opener (D-448).
 */
function checkLadder(ladder, mapIds) {
  for (const mapId of ladder)
    if (!Object.hasOwn(MAPS, mapId))
      throw new Error(`progression: no map ${mapId}`);
  for (const mapId of mapIds) {
    if (!ladder.includes(mapId))
      throw new Error(
        `progression: the order of the maps does not name ${mapId}`,
      );
    const opener = MAPS[mapId].opensAfter;
    if (opener !== undefined && !mapsBefore(ladder, mapId).includes(opener))
      throw new Error(
        `progression: the order of the maps does not place ${opener}, which opens ${mapId}, before ${mapId}`,
      );
  }
}

/** The maps that stand before `mapId` in `ladder`, an order of maps that names it, in that order. */
function mapsBefore(ladder, mapId) {
  return ladder.slice(0, ladder.indexOf(mapId));
}

/** Refuses a program, named as `role`, that is no reference program or is not among `programIds`. */
function checkNamedProgram(programId, role, programIds) {
  if (!Object.hasOwn(REFERENCE_PROGRAMS, programId))
    throw new Error(`progression: no reference program ${programId}`);
  if (!programIds.includes(programId))
    throw new Error(
      `progression: ${role} ${programId} is not among the programs measured`,
    );
}

/**
 * Refuses a thing program that is no reference program or is not among `programIds`; programs named as
 * holding the thing without a thing program; one of them that is no reference program, is not among
 * `programIds` or is the thing program; and a thing program with them that leaves no program of
 * `programIds` for the row without the thing.
 */
function checkThingProgram(thingProgramId, holderProgramIds, programIds) {
  if (thingProgramId === undefined) {
    if (holderProgramIds.length > 0)
      throw new Error(
        "progression: programs are named as holding the thing without a thing program",
      );
    return;
  }
  checkNamedProgram(thingProgramId, "the thing program", programIds);
  for (const holder of holderProgramIds) {
    checkNamedProgram(holder, "the holder of the thing", programIds);
    if (holder === thingProgramId)
      throw new Error(
        `progression: ${holder} is the thing program, so it is not named as holding the thing too`,
      );
  }
  const rest = programsWithoutThing(
    programIds,
    thingProgramId,
    holderProgramIds,
  );
  if (rest.length === 0) {
    const named =
      holderProgramIds.length === 0 ? "" : " and those named as holding it";
    throw new Error(
      `progression: no program besides the thing program ${thingProgramId}${named} to compare it with`,
    );
  }
}

/**
 * The first map that a measurement could choose no best program on, or null: a map measured — one of
 * `mapIds` or a map before one of them in `ladder` — on which no program of `programIds` counts, with
 * `wall` false; and, where `others` is given, the programs left for a wall's row without the thing, a
 * map of `mapIds` on which none of them counts, with `wall` true (D-438, D-468).
 */
export function uncountedMap({ mapIds, ladder, programIds, others }) {
  const last = Math.max(...mapIds.map((mapId) => ladder.indexOf(mapId)));
  for (const mapId of ladder.slice(0, last + 1))
    if (countingOn(mapId, programIds).length === 0)
      return { mapId, wall: false };
  for (const mapId of others === undefined ? [] : mapIds)
    if (countingOn(mapId, others).length === 0) return { mapId, wall: true };
  return null;
}

/**
 * Refuses a program of `programIds` written for no map of the game's data, and what `uncountedMap`
 * finds: a map measured on which no program measured counts, and a wall on which no program besides
 * the thing program and the programs named as holding the thing too counts.
 */
function checkCounting({
  mapIds,
  ladder,
  programIds,
  thingProgramId,
  holderProgramIds,
}) {
  for (const programId of programIds) {
    const mapId = REFERENCE_PROGRAM_MAPS[programId];
    if (!Object.hasOwn(MAPS, mapId ?? ""))
      throw new Error(
        `progression: ${programId} is written for no map of the data: ${mapId}`,
      );
  }
  const others =
    thingProgramId === undefined
      ? undefined
      : programsWithoutThing(programIds, thingProgramId, holderProgramIds);
  const uncounted = uncountedMap({ mapIds, ladder, programIds, others });
  if (uncounted?.wall)
    throw new Error(
      `progression: no program besides the thing program ${thingProgramId} and its holders counts on ${uncounted.mapId}`,
    );
  if (uncounted)
    throw new Error(
      `progression: no program measured counts on ${uncounted.mapId}, each being written for a map after it`,
    );
}

/**
 * The progression measurement: for each map of `mapIds` (the game's maps) every reference program of
 * `programIds`, on `seeds`, from the state the maps before it give, those that stand before it in
 * `ladder`, an order of maps, by default the order of the rows of the game maps' data (D-438); every
 * map before a map is measured first. The character of each run, stock runs included, starts with the
 * `gear` given, over which the character of a measured run puts on the gear its program names from its
 * stock, and holds the `practice` given ({ skillId: n }) before the maps before it pay theirs,
 * none where it is not given, as a character the game creates holds none. Gives the `rows` of the
 * requested maps, a row per map and program, and the `maps` with their best program, whether it solves
 * one seed or more, whether the character built for the map can use every rule of that program as
 * `usesEveryRule` (D-488), the manual runs its stock took, the map that stock came from as `stockMapId` and
 * what its chest held as `stockChest`, the practice the map was measured with and its first solving
 * pays, and its comparison with the map that opens it (D-448): that map's identifier as `opener` and
 * its name as `openerName`, its best share as `openerBestShare`, the best share of the map measured
 * with the opener's character as `withOpenerShare`, and `harder`, whether that share is the smaller,
 * each null where no map opens the map. Where `thingProgramId` names the program that holds the thing
 * the maps of `mapIds` ask for, as walls, it gives too the `comparisons`, one per map of `mapIds`, of
 * `comparisonOf` (D-468): the map's identifier and name, the `candidates` its stock came from, their
 * names as `candidateNames`, the labels of the programs of `holderProgramIds`, none by default, as
 * `holderLabels`, and its two `rows`; with no thing program, no comparison. The programs of
 * `holderProgramIds` hold the thing too: they are left out of the row without it and stay among the
 * programs of every measurement. A map of `mapIds` that the game's data lacks, and a program that is no
 * reference program, are refused before any measurement, and so is what `checkLadder` refuses of the
 * order of the maps, what `checkThingProgram` refuses of the thing program and the programs named
 * with it, what `checkNeeds` refuses of what the reference programs name, and what `checkCounting`
 * refuses of the maps the programs measured are written for. Where `tuningSeeds` is given, each map of
 * `mapIds` and the map that opens it are measured on those seeds, each with the character the maps
 * before it give, those maps measured on `seeds`, and the result gives the tuning seeds as its `seeds`
 * and `seeds` as `mapsBeforeSeeds`.
 *
 * Each program of a map is measured by `runProgram`, which gives a promise of what `measureProgram`
 * gives for the same input, by default `measureProgram` itself in the calling thread (D-483), and the
 * stocks of the programs of a map by `runStocks`, which gives a promise of what `programStocks` gives,
 * by default `programStocks` itself in the calling thread. The programs of one map are measured all at
 * once, and a map is measured once every map before it is; the measurement of a map with its opener's
 * character, marked `withOpener`, runs beside the maps measured after the opener, in at most `atOnce`
 * parts at the same time, one by default. Each result keeps its place, so the result is the same however
 * `runProgram` and `runStocks` order the measurements and whatever `atOnce` is (invariant
 * balance-instrument-threads). Gives a promise of the result.
 */
export async function measureProgression({
  mapIds = Object.keys(MAPS),
  ladder = Object.keys(MAPS),
  seeds = PROGRESSION_SEEDS,
  programIds = Object.keys(REFERENCE_PROGRAMS),
  gear = {},
  practice = {},
  thingProgramId,
  holderProgramIds = [],
  runProgram = async (args) => measureProgram(args),
  runStocks = async (args) => programStocks(args),
  atOnce = 1,
  tuningSeeds,
} = {}) {
  for (const mapId of mapIds)
    if (!Object.hasOwn(MAPS, mapId))
      throw new Error(`progression: no map ${mapId}`);
  checkLadder(ladder, mapIds);
  for (const programId of programIds)
    if (!Object.hasOwn(REFERENCE_PROGRAMS, programId))
      throw new Error(`progression: no reference program ${programId}`);
  checkThingProgram(thingProgramId, holderProgramIds, programIds);
  checkNeeds();
  checkCounting({
    mapIds,
    ladder,
    programIds,
    thingProgramId,
    holderProgramIds,
  });
  const labels = programLabels(REFERENCE_PROGRAMS);
  const shared = { programIds, seeds, labels, gear, runProgram };
  const started = new Map();
  const measure = (mapId) => {
    if (!started.has(mapId))
      started.set(
        mapId,
        summariesBefore(mapId).then((before) =>
          measureMap({ ...shared, mapId, before, practice, runStocks }),
        ),
      );
    return started.get(mapId);
  };
  const summariesBefore = async (mapId) => {
    const before = await Promise.all(mapsBefore(ladder, mapId).map(measure));
    return before.map(({ summary }) => summary);
  };
  const shown = (mapId) =>
    tuningSeeds === undefined
      ? measure(mapId)
      : summariesBefore(mapId).then((before) =>
          measureMap({
            ...shared,
            seeds: tuningSeeds,
            mapId,
            before,
            practice,
            runStocks,
          }),
        );
  const wanted = await Promise.all(
    mapIds.map(async (mapId) => {
      const [{ rows, summary }, comparison, before] = await Promise.all([
        shown(mapId),
        withOpenerOf({
          ...shared,
          atOnce,
          seeds: tuningSeeds ?? seeds,
          openerSeeds: tuningSeeds,
          mapId,
          measure,
          summariesBefore,
        }),
        summariesBefore(mapId),
      ]);
      return { rows, summary: { ...summary, ...comparison }, before };
    }),
  );
  const comparisons =
    thingProgramId === undefined
      ? []
      : wanted.map(({ rows, summary, before }) =>
          comparisonOf({
            mapId: summary.mapId,
            rows,
            before,
            thingProgramId,
            holderProgramIds,
            programIds,
            labels,
          }),
        );
  return {
    seeds: [...(tuningSeeds ?? seeds)],
    ...(tuningSeeds !== undefined && { mapsBeforeSeeds: [...seeds] }),
    rows: wanted.flatMap(({ rows }) => rows),
    maps: wanted.map(({ summary }) => summary),
    comparisons,
  };
}

/** The seeds as the table's header names them: a range where they run on, else the list. */
function seedsText(seeds) {
  const runsOn = seeds.every(
    (seed, index) => index === 0 || seed === seeds[index - 1] + 1,
  );
  return runsOn && seeds.length > 1
    ? `${seeds[0]}-${seeds.at(-1)}`
    : seeds.join(",");
}

/** The map check's Markdown table with its last columns, those of the earning loop, cut off. */
function withoutLoopColumns(markdown) {
  return markdown
    .split("\n")
    .map((line) =>
      line.startsWith("| ")
        ? `| ${line.slice(2, -2).split(" | ").slice(0, -LOOP_COLUMN_COUNT).join(" | ")} |`
        : line,
    )
    .join("\n");
}

/** What a map's stock took, in words that name no item; `where` says, where given, on which maps the runs were made. */
function stockText(map, where = "") {
  const count =
    map.manualRuns === 0
      ? "no manual run"
      : `${map.manualRuns} manual run${map.manualRuns === 1 ? "" : "s"}`;
  const runs = `${count}${where}`;
  return map.stockComplete ? runs : `${runs}, the stock not gathered in full`;
}

/**
 * What the stock of a row of a wall's comparison took; where it came from a fed attempt, with the
 * names of the attempt's map and of its supplier, both among the candidates of the comparison.
 */
function rowStockText({ stock }, { candidates, candidateNames }) {
  const nameOf = (mapId) => candidateNames[candidates.indexOf(mapId)];
  const where =
    stock.feederMapId === undefined
      ? ""
      : ` on ${nameOf(stock.mapId)} fed by manual runs of ${nameOf(stock.feederMapId)}`;
  return stockText(
    { manualRuns: stock.runs, stockComplete: stock.complete },
    where,
  );
}

/** A yes or no as the table shows it, or a dash where the answer does not apply. */
function yesOrNo(value) {
  if (value === null) return "—";
  return value ? "yes" : "no";
}

/**
 * The table of the maps' comparison with their openers: a row per requested map, its best share, whether
 * it can be solved, its opener, the opener's best share, the map's best share with the opener's
 * character, and whether it is harder than its opener. A map that no map opens has dashes in the four
 * cells of the opener.
 */
function openerTable(maps, basis) {
  const header = [
    "Map",
    `Best share (${basis.sweep})`,
    "Can be solved",
    "Opener",
    "Opener's best share",
    "Best share with the opener's character",
    "Harder than the opener",
  ];
  const lines = [
    header,
    header.map(() => "---"),
    ...maps.map((map) => [
      map.mapName,
      share(map.bestShare),
      yesOrNo(map.solvable),
      plain(map.openerName),
      share(map.openerBestShare),
      share(map.withOpenerShare),
      yesOrNo(map.harder),
    ]),
  ];
  return `${lines.map(lineOf).join("\n")}\n`;
}

/**
 * The one line of the check that each map's best program can use every rule with the character built
 * for the map (D-488): how many maps of the second table were checked and how many failed, and the
 * names of those that failed. It names no branch and no skill.
 */
function rulesLine(maps) {
  const failed = maps.filter((map) => !map.usesEveryRule);
  const checked = `${maps.length} map${maps.length === 1 ? "" : "s"} checked`;
  const verdict =
    failed.length === 0
      ? "none failed"
      : `${failed.length} failed: ${failed.map((map) => map.mapName).join(", ")}`;
  return `Every rule of the best program usable by the character built for its map: ${checked}, ${verdict}.\n`;
}

/**
 * The one line that names, for each row whose runs wore an enchanted thing, the map, the label of the
 * program, the thing and its power; empty where no row has one (D-794).
 */
function enchantedLine(rows) {
  const parts = rows
    .filter((row) => row.enchanted !== undefined)
    .map((row) => {
      const things = Object.entries(row.enchanted)
        .map(([item, power]) => `${itemName(item)} (${power})`)
        .join(", ");
      return `${row.mapName}, ${row.programLabel}: ${things}`;
    });
  return parts.length === 0 ? "" : `\nWorn enchanted: ${parts.join("; ")}.\n`;
}

/** The rows as the map check's table without its earning loop columns. */
function rowsTable(rows, basis) {
  return withoutLoopColumns(
    renderTable(
      rows.map((row) => ({
        ...row,
        takenPerMapRun: null,
        putPerMapRun: null,
        deathShare: null,
      })),
      basis,
    ),
  );
}

/**
 * The table of the comparisons of walls (D-468), two rows per wall, the best program other than the
 * thing program and the ones named as holding the thing too, and then the thing program, each by its
 * label alone, and one sentence under it that says which programs the first row is the best of, what
 * both rows were measured with, the maps their stock came from and the manual runs it took.
 */
function comparisonText(comparisons, basis) {
  const table = rowsTable(
    comparisons.flatMap(({ rows }) => rows),
    basis,
  );
  const thingLabel = comparisons[0].rows[1].programLabel;
  const { holderLabels } = comparisons[0];
  const others =
    holderLabels.length === 0
      ? thingLabel
      : `${thingLabel} and the programs named with it (${holderLabels.join(", ")})`;
  const parts = comparisons.map((comparison) => {
    const { mapName, candidateNames, rows } = comparison;
    const from = candidateNames.join(", ") || "no map";
    const runs = rows
      .map((row) => `${row.programLabel} ${rowStockText(row, comparison)}`)
      .join(", ");
    return `${mapName}, the stock from ${from}: ${runs}`;
  });
  const sentence = `Each map of the last table was measured twice with the character its check built, on the same seeds, first with its best program other than ${others} and then with ${thingLabel}, both with the stock their program takes, brought out by manual runs of the maps before it, each with its best program, a map that cannot be solved left out (${parts.join("; ")}).\n`;
  return `${table}\n${sentence}`;
}

/**
 * The result as text: the table of the map check without its earning loop columns, a row per map and
 * program, and under it one sentence that says what each map was measured with and the number of
 * manual runs its stock took, and the seeds of the maps before it where they are others than the
 * table's; where a row wore an enchanted thing, the line of `enchantedLine`, the one place that names
 * an item; then a table with a row per map, its opener and whether it is harder (D-448); under it the
 * one line of the check that each map's best program can use every rule (D-488); and, where the result
 * holds comparisons of walls, their table and its sentence (D-468). Beyond the line of `enchantedLine`
 * it names no item, and it names no condition, action, skill or branch, and no rule of a program.
 */
export function renderProgression({
  seeds,
  mapsBeforeSeeds,
  rows,
  maps,
  comparisons = [],
}) {
  const basis = { sweep: `seeds ${seedsText(seeds)}`, loop: "" };
  const table = rowsTable(rows, basis);
  const parts = maps.map((map) => `${map.mapName}: ${stockText(map)}`);
  const before =
    mapsBeforeSeeds === undefined
      ? ""
      : `, measured on seeds ${seedsText(mapsBeforeSeeds)}`;
  const sentence = `Each map was measured with the practice and ranks from the first solvings of the maps before it${before}, each by that map's best program, the best of the programs written for that map or for a map before it in the order of the game maps' data, and with the stock its program takes and the gear it names, put on from that stock, both brought out by manual runs of solved maps, a craftsman's thing as its ingredients, from which it is made (${parts.join("; ")}).\n`;
  const text = `${table}\n${sentence}${enchantedLine(rows)}\n${openerTable(maps, basis)}\n${rulesLine(maps)}`;
  return comparisons.length === 0
    ? text
    : `${text}\n${comparisonText(comparisons, basis)}`;
}
