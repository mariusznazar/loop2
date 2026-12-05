// The progression measurement of the balance instrument: whether each map of the game can be solved
// with what the maps before it gave, and no earning loop (D-438). For each map it builds the state the
// map is measured from through the game's own functions, and measures every reference program from it
// on the seeds of the measurement, the map counting by its best program, which is the program that
// solves the largest share of the seeds. The state is the practice that the first solvings of the maps
// before it pay, each by the best program of that map (the median of its solved map runs, summed along
// the chain of maps that open the map), added to the practice the caller gives the character before
// them, none by default; the ranks of the branches the measured program needs, bought from that
// practice with the game's `buyBranch` as far as its points reach; and the stock of the program's take
// list, brought out by manual runs of the solved maps before it, each run with the best program of
// the map it is made on, with the game's `send` and `advanceMinutes`, so that the chest
// takes and keeps by the rules of the game, counted, and beside the counts the pieces of the kinds kept
// piece by piece as those runs made and brought them, their numbers and wear as they stand (D-469).
// Each solved map is first tried alone from an empty chest, and only where no such attempt holds the
// whole list, a map that lays a missing item is tried fed too, by manual runs of the map that supplied
// its own stock (D-477). The character that brings out the stock and the
// one measured buy ranks from the same practice, so its points are spent twice. Each map run of the
// measurement itself is stepped by the engine, so it ends as it ends in the game (invariant
// instrument-game-agreement). The result is data, and its table names no program by more than a
// label (D-428); the file is written by `balance/cli.mjs` alone. A map that another map opens is also
// measured with the character built for that opener, the practice and the stock of the maps before
// the opener, so that the map and its opener are compared with one character on both (D-448); the
// measurement of the map from its own chain of openers stays as it is. Where the caller names the
// program that holds the thing a wall asks for, each requested map is also compared with and without
// it (D-468): two rows with the map's own character, the best other program and the named one, both
// with the stock brought out from the candidates of its chain widened by the solvable maps that some
// map of the chain opens, while the map's own measurement keeps the candidates of its chain. The
// caller may name further programs that hold the thing too: they are left out of the row without it
// alone, and stay in the measurement of each map.

import { BALANCE } from "../dist/browser/sim/data/balance.js";
import { BRANCHES, SKILLS } from "../dist/browser/sim/data/skills.js";
import { MAPS } from "../dist/browser/sim/data/maps.js";
import { copyPiece } from "../dist/browser/sim/character.js";
import {
  advanceMinutes,
  end,
  send,
  setProgram,
} from "../dist/browser/sim/game.js";
import { buyBranch } from "../dist/browser/sim/skills.js";
import { REFERENCE_PROGRAMS } from "../tests/sim/reference-programs.mjs";
import {
  LOOP_COLUMN_COUNT,
  lineOf,
  plain,
  renderTable,
  share,
} from "./check-map.mjs";
import { programLabels } from "./describe.mjs";
import {
  DEFAULT_CAP_MINUTES,
  buildSkills,
  makeState,
  prerequisitesOf,
  quantile,
  runSeeds,
  seedRange,
  summarize,
} from "./engine.mjs";
import { LOOP_START_MS } from "./loop.mjs";

/** The seeds each program is measured on, which the table's figures stand on. */
export const PROGRESSION_SEEDS = seedRange(1, 500);
/** The manual runs of solved maps after which the stock of a take list is given up as not gathered. */
export const MAX_STOCK_RUNS = 100;
/** The seeds of the measurement a map's best program solves, at the fewest, for the map to count as solvable (D-438). */
export const SOLVABLE_SEEDS = 1;

/**
 * The branches a program needs: those whose effect opens an action the program's rules use. A
 * program that uses such an action does nothing with it before the character has bought the branch.
 */
export function neededBranches(program) {
  const used = new Set(
    program.groups.flatMap((group) =>
      group.rules.map((rule) => rule.action.kind),
    ),
  );
  return Object.entries(BRANCHES)
    .filter(
      ([, branch]) =>
        branch.effect.kind === "action" && used.has(branch.effect.action),
    )
    .map(([branchId]) => branchId);
}

/**
 * The skills of a character with `practice` ({ skillId: n }) who has bought, with the game's
 * `buyBranch`, every rank of each branch `program` needs that the points of the practice reach, and
 * no other.
 */
export function skillsFor(program, practice) {
  let state = makeState({ skills: buildSkills({ practice }) });
  const [character] = state.team.characters;
  for (const branchId of neededBranches(program)) {
    for (;;) {
      const bought = buyBranch(state, character.id, branchId).state;
      if (bought === state) break;
      state = bought;
    }
  }
  return state.team.characters[0].skills;
}

/** The pieces of the take list the chest holds, each item counted up to the count the list gives. */
function coveredPieces(chest, take) {
  return take.reduce(
    (sum, { item, count }) => sum + Math.min(count, chest[item] ?? 0),
    0,
  );
}

/** Whether the chest holds the whole of the list. */
function holdsList(chest, list) {
  return coveredPieces(chest, list) === total(list);
}

/** One manual map run of the solved map, from start to its end or to the cap, through the game's functions. */
function manualRun(state, mapId, characterId) {
  const sent = send(state, { mapId, characterId }, LOOP_START_MS).state;
  return end(advanceMinutes(sent, DEFAULT_CAP_MINUTES).state).state;
}

/**
 * The state the runs of a stock attempt on a candidate start from: its program and the ranks that
 * program buys, an empty chest, and the maps of its chain and its own map solved.
 */
function stockState({ mapId, program }, practice, gear) {
  return makeState({
    program,
    skills: skillsFor(program, practice),
    gear,
    solvedMaps: [...prerequisitesOf(mapId), mapId],
  });
}

/** What a stock attempt on `mapId` gives after its `runs` runs have left `state`. */
function attemptOf(state, take, runs, mapId) {
  const chest = { ...state.team.chest.pieces };
  return {
    runs,
    complete: holdsList(chest, take),
    chest,
    chestPieces: state.team.chestPieces.map(copyPiece),
    mapId,
  };
}

/**
 * Manual runs of one solved map by one program, one after another from an empty chest, until the chest
 * holds the take list or `maxRuns` runs are made. The run of the n-th seed comes from the n-th seed of
 * the measurement; a run pays no practice, since its map is solved, and its death is left unsettled,
 * for it only costs the run.
 */
function stockOnMap({ take, candidate, practice, gear, maxRuns }) {
  let state = stockState(candidate, practice, gear);
  const characterId = state.team.characters[0].id;
  let runs = 0;
  while (!holdsList(state.team.chest.pieces, take)) {
    if (runs >= maxRuns) break;
    runs += 1;
    state = manualRun(
      { ...state, lastSeed: runs },
      candidate.mapId,
      characterId,
    );
  }
  return attemptOf(state, take, runs, candidate.mapId);
}

/** The state with its one character holding the ranks `program` buys from `practice`, and going with that program. */
function withProgram(state, program, practice) {
  const [character] = state.team.characters;
  const skilled = { ...character, skills: skillsFor(program, practice) };
  const team = { ...state.team, characters: [skilled] };
  return setProgram({ ...state, team }, program).state;
}

/**
 * The entries of the take list whose item the map lays, at a density above 0, and `chest` holds fewer
 * of than the entry asks: the own items of a candidate of that map.
 */
function ownItemsOf(mapId, take, chest) {
  return take.filter(
    ({ item, count }) =>
      (chest[item] ?? 0) < count &&
      MAPS[mapId].resources.some(
        ({ id, density }) => id === item && density > 0,
      ),
  );
}

/**
 * The attempt on one candidate fed by manual runs of its supplier, its `feed`, in one state with one
 * chest, empty at the start (D-477). While the chest lacks one of `ownItems`, entries of the take
 * list: a run of the candidate where the chest holds the fill target of the feed, and else a fill, runs
 * of the supplier up to that target. Then the closing fill, runs of the supplier up to the list's count
 * of every other entry. The candidate's runs, each fill and the closing fill are each at most
 * `maxRuns`, and a fill that ends short of its target ends the candidate's runs. Each run has the
 * program and ranks of its map and is seeded by its place among the runs of the attempt. Gives the
 * shape of an attempt on the candidate's map, with the supplier's map as `feederMapId`.
 */
function fedAttempt({ take, ownItems, candidate, practice, gear, maxRuns }) {
  const { feed } = candidate;
  let state = stockState(candidate, practice, gear);
  const characterId = state.team.characters[0].id;
  let runs = 0;
  const runOf = ({ mapId, program }) => {
    runs += 1;
    const ready = withProgram(state, program, practice);
    state = manualRun({ ...ready, lastSeed: runs }, mapId, characterId);
  };
  const holds = (list) => holdsList(state.team.chest.pieces, list);
  const fill = (list) => {
    for (let made = 0; made < maxRuns && !holds(list); made += 1) runOf(feed);
    return holds(list);
  };
  let candidateRuns = 0;
  while (candidateRuns < maxRuns && !holds(ownItems)) {
    if (holds(feed.target)) {
      runOf(candidate);
      candidateRuns += 1;
    } else if (!fill(feed.target)) break;
  }
  fill(take.filter((entry) => !ownItems.includes(entry)));
  return {
    ...attemptOf(state, take, runs, candidate.mapId),
    feederMapId: feed.mapId,
  };
}

/** The pieces a take list asks in all. */
function total(take) {
  return take.reduce((sum, { count }) => sum + count, 0);
}

/** Whether the attempt `a` is the better stock: a complete one, then fewer runs, or else more of the list. */
function betterStock(a, b, take) {
  if (a.complete !== b.complete) return a.complete;
  if (a.complete) return a.runs < b.runs;
  return coveredPieces(a.chest, take) > coveredPieces(b.chest, take);
}

/** The best of the attempts by `betterStock`, the earliest of equals. */
function bestAttempt(attempts, take) {
  return attempts.reduce((best, attempt) =>
    betterStock(attempt, best, take) ? attempt : best,
  );
}

/**
 * The stock a take list is brought out with by manual runs of the solved maps among `candidates`
 * (`{ mapId, program, feed }`, each map solved and each program its best), with the character's
 * `practice`: the attempt on one map from an empty chest that holds the whole list in the fewest runs,
 * the earliest of equals. Only where none holds it, each candidate that has a feed
 * (`{ mapId, program, target }`: its supplier's map and best program, and the list a fill brings the
 * chest to) and whose map lays an own item, one the nearest of those attempts lacks, is tried fed too,
 * and the stock is the attempt that comes best of all, those from an empty chest standing first
 * (D-477). Gives `{ runs, complete, chest, chestPieces, mapId }`, and `feederMapId` where the stock
 * came from a fed attempt; the chest's counts and, beside them, the pieces of the kinds kept piece by
 * piece as those runs made and brought them out, their numbers and wear as they stand. A list that is
 * empty needs no run; one that is more than the chest holds, or that no map gives, is not complete.
 */
export function stockFor({
  take,
  candidates,
  practice,
  gear = {},
  maxRuns = MAX_STOCK_RUNS,
}) {
  const none = {
    runs: 0,
    complete: false,
    chest: {},
    chestPieces: [],
    mapId: null,
  };
  if (take.length === 0) return { ...none, complete: true };
  if (total(take) > BALANCE.chestCapacity) return none;
  if (candidates.length === 0) return none;
  const shared = { take, practice, gear, maxRuns };
  const nearest = bestAttempt(
    candidates.map((candidate) => stockOnMap({ ...shared, candidate })),
    take,
  );
  if (nearest.complete) return nearest;
  const attempts = [nearest];
  for (const candidate of candidates) {
    const ownItems = ownItemsOf(candidate.mapId, take, nearest.chest);
    if (candidate.feed && ownItems.length > 0)
      attempts.push(fedAttempt({ ...shared, candidate, ownItems }));
  }
  return bestAttempt(attempts, take);
}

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
 * One reference program measured on one map from its own ranks and its own stock, with the results of
 * the seeds: each map run starts with the stock's counts and, beside them, its pieces. The stock is
 * `measurement.stock` where it is given, the one `programStock` gives for the same program,
 * candidates, practice and gear, and else that one.
 */
export function measureProgram(measurement) {
  const stock = measurement.stock ?? programStock(measurement);
  const results = runSeeds({
    ...seedRunsOf(measurement, stock),
    seeds: measurement.seeds,
  });
  return programRow(measurement, stock, results);
}

/** The stock of the take list of the program `programId`, from `candidates`, with the character's `practiceIn`. */
export function programStock({ programId, practiceIn, candidates, gear }) {
  return stockFor({
    take: REFERENCE_PROGRAMS[programId].tripPlan.take,
    candidates,
    practice: practiceIn,
    gear,
  });
}

/** What each map run of a program measured on a map starts from, its seed aside: the ranks it buys and its stock. */
export function seedRunsOf({ mapId, programId, practiceIn, gear }, stock) {
  const program = REFERENCE_PROGRAMS[programId];
  return {
    mapId,
    program,
    skills: skillsFor(program, practiceIn),
    gear,
    chest: stock.chest,
    chestPieces: stock.chestPieces,
  };
}

/** The row of one program measured on one map, from its stock and the results of its seeds, with the results. */
export function programRow({ mapId, programId, labels }, stock, results) {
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
  };
  return { row, results };
}

/**
 * The feed of the candidate of `map`, a map's summary (D-477): the map its own measurement took the
 * stock of its best program from, with that map's best program, and as the fill target the take list
 * of its best program, each count cut to what that stock held. Null where the stock came from no map,
 * as that of a program that takes nothing. `before` holds the summaries of the maps before it, the
 * supplier's among them.
 */
function feedOf(map, before) {
  if (map.stockMapId === null) return null;
  const supplier = before.find(({ mapId }) => mapId === map.stockMapId);
  const { take } = REFERENCE_PROGRAMS[map.bestProgramId].tripPlan;
  return {
    mapId: supplier.mapId,
    program: REFERENCE_PROGRAMS[supplier.bestProgramId],
    target: take.map(({ item, count }) => ({
      item,
      count: Math.min(count, map.stockChest[item] ?? 0),
    })),
  };
}

/** The candidates a map is measured with: each of the maps before it, with its best program and its feed. `before` holds their summaries. */
function candidatesOf(before) {
  return before.map((map) => ({
    mapId: map.mapId,
    program: REFERENCE_PROGRAMS[map.bestProgramId],
    feed: feedOf(map, before),
  }));
}

/**
 * Every program of `programIds` measured on one map from `practiceIn` and `candidates`, each by
 * `runProgram`, which gives what `measureProgram` gives: the rows in the order of `programIds`, and
 * the best of them with its results. `stocks`, where given, holds the stock of each program, brought
 * out from the same candidates with the same practice.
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
        stock: stocks?.get(programId),
      }),
    ),
  );
  const best = bestOf(measured.map(({ row }) => row));
  const bestResults = measured.find(({ row }) => row === best).results;
  return { rows: measured.map(({ row }) => row), best, bestResults };
}

/**
 * One map measured from what the maps before it gave: its rows and its summary. `before` holds those
 * maps' summaries, the farthest first, and `practice` the practice the character held before them.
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
}) {
  const practiceIn = sumPractice([
    practice,
    ...before.map((map) => map.practicePaid),
  ]);
  const { rows, best, bestResults } = await measureFrom({
    mapId,
    practiceIn,
    candidates: candidatesOf(before),
    programIds,
    seeds,
    labels,
    gear,
    runProgram,
  });
  const summary = {
    mapId,
    mapName: MAPS[mapId].name,
    bestProgramId: best.programId,
    bestLabel: best.programLabel,
    bestShare: best.solvedShare,
    solvable: best.solved >= SOLVABLE_SEEDS,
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
 * `measured` holds the maps measured so far, the opener and the maps before it among them. Each
 * program takes the stock its row of the opener took, which came from the same candidates with the
 * same practice. A map that no map opens gives no comparison, so its fields are null.
 */
async function withOpenerOf({
  mapId,
  measured,
  programIds,
  seeds,
  labels,
  gear,
  runProgram,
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
  const { summary: openerSummary, rows: openerRows } = measured.get(opener);
  const before = prerequisitesOf(opener).map((id) => measured.get(id).summary);
  const { best } = await measureFrom({
    mapId,
    practiceIn: openerSummary.practiceIn,
    candidates: candidatesOf(before),
    programIds,
    seeds,
    labels,
    gear,
    runProgram,
    stocks: new Map(openerRows.map((row) => [row.programId, row.stock])),
  });
  return {
    opener,
    openerName: MAPS[opener].name,
    openerBestShare: openerSummary.bestShare,
    withOpenerShare: best.solvedShare,
    harder: best.solvedShare < openerSummary.bestShare,
  };
}

/**
 * The maps that widen the candidates of `mapId` in the comparison of a wall (D-468), in the order of the
 * game's data: the maps that some map of its chain of openers opens, other than the map itself and the
 * maps of the chain.
 */
function widenedMapsOf(mapId) {
  const chain = prerequisitesOf(mapId);
  return Object.keys(MAPS).filter(
    (id) =>
      id !== mapId &&
      !chain.includes(id) &&
      chain.includes(MAPS[id].opensAfter),
  );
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
 * The comparison of a wall with and without the thing it asks for (D-468): two rows measured with the
 * character the check built for the wall, its practice and the ranks each program buys from it, on the
 * check's seeds, both with the stock `stockFor` brings out from the wall's candidates widened by the
 * maps of `widenedMapsOf`, each measured first with its own chain by `measure` and taken with its best
 * program, a map that is not solvable left out, since the stock is played on solved maps alone. The
 * first row is the best of the programs of `programsWithoutThing`, the second the thing program; the
 * labels of the programs named as holding the thing are given as `holderLabels`. `measure` gives a
 * promise of a map's measurement, and `measured` holds the maps whose measurement has ended.
 */
async function comparisonOf({
  mapId,
  measured,
  measure,
  thingProgramId,
  holderProgramIds,
  programIds,
  seeds,
  labels,
  gear,
  runProgram,
}) {
  await measure(mapId);
  const chain = prerequisitesOf(mapId).map((id) => measured.get(id).summary);
  const widened = (await Promise.all(widenedMapsOf(mapId).map(measure)))
    .map(({ summary }) => summary)
    .filter((summary) => summary.solvable);
  const before = [...chain, ...widened];
  const shared = {
    mapId,
    practiceIn: measured.get(mapId).summary.practiceIn,
    candidates: candidatesOf(before),
    seeds,
    labels,
    gear,
  };
  const [{ best }, { row }] = await Promise.all([
    measureFrom({
      ...shared,
      programIds: programsWithoutThing(
        programIds,
        thingProgramId,
        holderProgramIds,
      ),
      runProgram,
    }),
    runProgram({ ...shared, programId: thingProgramId }),
  ]);
  return {
    mapId,
    mapName: MAPS[mapId].name,
    candidates: before.map((summary) => summary.mapId),
    candidateNames: before.map((summary) => summary.mapName),
    holderLabels: holderProgramIds.map((id) => labels[id]),
    rows: [best, row],
  };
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
 * The progression measurement: for each map of `mapIds` (the game's maps, each with the maps that open
 * it measured first) every reference program of `programIds`, on `seeds`, from the state the maps
 * before it give, the character of each run, stock runs included, starting with the `gear` given and
 * holding the `practice` given ({ skillId: n }) before the maps before it pay theirs, none where it is
 * not given, as a character the game creates holds none. Gives the `rows` of the requested maps, a
 * row per map and program, and the `maps` with their best program, whether it solves one seed or
 * more, the manual runs its stock took, the map that stock came from as `stockMapId` and what its
 * chest held as `stockChest`, the practice the map was measured with and its first solving
 * pays, and its comparison with the map that opens it (D-448): that map's identifier as `opener` and
 * its name as `openerName`, its best share as `openerBestShare`, the best share of the map measured
 * with the opener's character as `withOpenerShare`, and `harder`, whether that share is the smaller,
 * each null where no map opens the map. Where `thingProgramId` names the program that holds the thing
 * the maps of `mapIds` ask for, as walls, it gives too the `comparisons`, one per map of `mapIds`, of
 * `comparisonOf` (D-468): the map's identifier and name, the `candidates` its stock came from, their
 * names as `candidateNames`, the labels of the programs of `holderProgramIds`, none by default, as
 * `holderLabels`, and its two `rows`; with no thing program, no comparison. The programs of
 * `holderProgramIds` hold the thing too: they are left out of the row without it and stay among the
 * programs of every other measurement. The main measurement of each map stays with the candidates of
 * its chain. A map the game's data lacks, and a program that is no reference program, are refused
 * before any measurement, and so is what `checkThingProgram` refuses of the thing program and the
 * programs named with it.
 *
 * Each program of a map is measured by `runProgram`, which gives a promise of what `measureProgram`
 * gives for the same input, by default `measureProgram` itself in the calling thread (D-483). The
 * programs of one map are measured all at once, and so are the maps whose openers are measured, the
 * measurement of a map with its opener's character beside its own; each result keeps its place, so
 * the result is the same however `runProgram` orders the measurements (invariant
 * balance-instrument-threads). Gives a promise of the result.
 */
export async function measureProgression({
  mapIds = Object.keys(MAPS),
  seeds = PROGRESSION_SEEDS,
  programIds = Object.keys(REFERENCE_PROGRAMS),
  gear = {},
  practice = {},
  thingProgramId,
  holderProgramIds = [],
  runProgram = async (args) => measureProgram(args),
} = {}) {
  for (const mapId of mapIds)
    if (!Object.hasOwn(MAPS, mapId))
      throw new Error(`progression: no map ${mapId}`);
  for (const programId of programIds)
    if (!Object.hasOwn(REFERENCE_PROGRAMS, programId))
      throw new Error(`progression: no reference program ${programId}`);
  checkThingProgram(thingProgramId, holderProgramIds, programIds);
  const labels = programLabels(REFERENCE_PROGRAMS);
  const shared = { programIds, seeds, labels, gear, runProgram };
  const measured = new Map();
  const started = new Map();
  const measureOnce = async (mapId) => {
    const before = await Promise.all(prerequisitesOf(mapId).map(measure));
    const [own, comparison] = await Promise.all([
      measureMap({
        ...shared,
        mapId,
        before: before.map(({ summary }) => summary),
        practice,
      }),
      withOpenerOf({ ...shared, mapId, measured }),
    ]);
    const entry = {
      rows: own.rows,
      summary: { ...own.summary, ...comparison },
    };
    measured.set(mapId, entry);
    return entry;
  };
  const measure = (mapId) => {
    if (!started.has(mapId)) started.set(mapId, measureOnce(mapId));
    return started.get(mapId);
  };
  const [wanted, comparisons] = await Promise.all([
    Promise.all(mapIds.map(measure)),
    thingProgramId === undefined
      ? []
      : Promise.all(
          mapIds.map((mapId) =>
            comparisonOf({
              ...shared,
              mapId,
              measured,
              measure,
              thingProgramId,
              holderProgramIds,
            }),
          ),
        ),
  ]);
  return {
    seeds: [...seeds],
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
  const sentence = `Each map of the last table was measured twice with the character its check built, on the same seeds, first with its best program other than ${others} and then with ${thingLabel}, both with the stock their program takes, brought out by manual runs of the maps before it and of the maps they open, each with its best program, a map that cannot be solved left out (${parts.join("; ")}).\n`;
  return `${table}\n${sentence}`;
}

/**
 * The result as text: the table of the map check without its earning loop columns, a row per map and
 * program, and under it one sentence that says what each map was measured with and the number of
 * manual runs its stock took; then a table with a row per map, its opener and whether it is harder
 * (D-448); and, where the result holds comparisons of walls, their table and its sentence (D-468). It
 * names no condition, action, rule, skill, branch or item.
 */
export function renderProgression({ seeds, rows, maps, comparisons = [] }) {
  const basis = { sweep: `seeds ${seedsText(seeds)}`, loop: "" };
  const table = rowsTable(rows, basis);
  const parts = maps.map((map) => `${map.mapName}: ${stockText(map)}`);
  const sentence = `Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes, brought out by manual runs of solved maps (${parts.join("; ")}).\n`;
  const text = `${table}\n${sentence}\n${openerTable(maps, basis)}`;
  return comparisons.length === 0
    ? text
    : `${text}\n${comparisonText(comparisons, basis)}`;
}
