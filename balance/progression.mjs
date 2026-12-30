// The progression measurement of the balance instrument: whether each map of the game can be solved with
// what the maps before it gave, and no earning loop (D-438). The maps before a map are those that stand
// before it in the order of the maps measured, the order of the rows of the game maps' data unless the
// caller gives another, whether they open it or not. For each map the measurement builds the state the map
// is measured from through the game's own functions, and measures reference programs from it on the seeds
// of the measurement, the map counting by its best program, which is the program that solves the largest
// share of the seeds among those written for that map or for a map before it in the order of the rows of
// the game maps' data, as the reference programs file names beside each program (D-438). A map is measured
// with a character of the archetype its data name, the mage where they name none, and its conditions are
// checked with that one; beside it another archetype measures it where `balance/counted-programs.mjs` says
// so. Each of them has a best program of its own, among the programs written for its archetype, a practice
// of its own, only from the maps before that were measured with that archetype, and a stock of its own: a
// candidate or a supplier measured with the archetype too runs with it, any other with the archetype it is
// measured with, each with the practice and the best program of its own archetype, and a map the mage does
// not measure gives the mage the materials taken by extraction alone, brought out apart from the rest of
// a list, as they are for a program whose map lays none of the ore it takes
// (`balance/extraction-stock.mjs`, D-438, D-448, D-956, D-982). The full measurement counts every program
// of the archetype on every map to the last seed; a program written for a later map is measured and
// printed there too, and counts for nothing on it. The quick one plays on a map only the programs that
// count there, stops one once it can no longer match the best share (`balance/best-share.mjs`), prints the
// best one's row alone, and takes its results through the lines of `balance/lines.mjs`, where equal starts
// are counted once and a saved result may stand in for a count (D-981); the best program of a map, its
// figures and every condition are the same in both (D-980). The thing program of a wall's comparison
// stands in its row whatever map it is written for, and is counted on every seed. The state is the
// practice that the first solvings of all the maps before it pay a character of the archetype, each by the
// best program of that map (the median of its solved map runs), summed and added to the practice the
// caller gives the character before them, none by default; the ranks of the branches that open the
// measured program's actions and of the passive branches it names, bought from that practice as far as it
// reaches; and the stock of the program's take list with one piece of each item of the gear it names,
// brought out by manual runs of the solved maps before it (`balance/stock.mjs`, D-477). A craftsman's
// thing the list names is gathered as its raw ingredients and then made from the stock; for the mage on
// the maps after the meeting map alone: on that map and before it, it is neither gathered for nor made,
// and its slot and its entry of „Zabierz” stay empty (`balance/craftwork.mjs`, D-438, D-982). A thing
// made at a place of work is, for either archetype, neither gathered for nor made on the first map with
// that place and on the maps before it, and a line under the first table says so (D-1001). A dish the list
// names is gathered as what a portion of it is cooked of and then made from the stock too, on the maps
// that stand after the one where the cook is met (D-1292). A craftsman
// enters a map with one stone for its flint where no map before it lays stone (D-438). The gear the
// program names is then put on from that stock, and its trip plan takes from what stays
// (`balance/character.mjs`, D-438). A thing made so for which the program names an enchantment is
// enchanted with one fang of the stock, which the stock gathers beside the ingredients (D-794). The stocks
// of all the programs of a map are brought out together, each the one its list would get alone. The runs
// of a stock wear the gear the caller gives and buy the ranks of the program of their map. The character
// that brings out the stock and the one measured buy ranks from the same practice, so its points are spent
// twice. Each map run of the measurement itself is stepped by the engine, so it ends as it ends in the
// game (invariant instrument-game-agreement). The result is data, and its table names no program by more
// than a label (D-428); the file is written by `balance/cli.mjs` alone. A map that another map opens is
// also measured with the character built for that opener, of the archetype the map's own data name, with
// the practice and the stock of the maps before the opener, so that the map and its opener are compared
// with one character on both (D-448); the measurement of the map from the maps before it stays as it is.
// Of that second measurement only the best of the programs that count on the map is read, so only those
// programs are measured in it, and none of them past the seed at which it can no longer have the best
// share (`balance/best-share.mjs`). A map fails, beside the two checks of D-438 and D-448, where its best
// program has a rule whose action a branch opens that the character built for the map did not buy (D-488).
// Where the caller names the program that holds the thing a wall asks for, each requested map is also
// compared with and without it (D-468): two rows of the map's own check, the best other program and the
// named one, so both are measured with the map's own character and the stock of its candidates. The caller
// may name further programs that hold the thing too: they are left out of the row without it alone, and
// stay in the measurement of each map. Where the caller gives tuning seeds, the requested maps and the
// maps that open them are measured on those seeds, each with the character that the maps before it,
// measured on the measurement's seeds, give. On a map whose data say that things of ore do not count there
// every such thing leaves the programs and the stock, whoever measures it, and in the comparison of a map
// with its opener it leaves both where either of them says so (`balance/ore-things.mjs`, D-438, D-982).

import { CREATED_ARCHETYPE } from "../dist/browser/sim/data/archetypes.js";
import { SKILLS } from "../dist/browser/sim/data/skills.js";
import { MAPS } from "../dist/browser/sim/data/maps.js";
import { branchRank } from "../dist/browser/sim/skills.js";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_MAPS,
} from "../tests/sim/reference-programs.mjs";
import { bestShareOf, countedWhole } from "./best-share.mjs";
import {
  charactersOf,
  countingOn,
  programsFor,
  programsWithoutThing,
} from "./counted-programs.mjs";
import { givenTo } from "./craftwork.mjs";
import {
  gearOnMap,
  namedList,
  outOfReachThings,
  neededBranches,
  rawNamedList,
  skillsFor,
  standingThings,
  thingsAmong,
  wornFromStock,
} from "./character.mjs";
import { programLabels } from "./describe.mjs";
import {
  bringsOreApart,
  extractionSourcesOf,
  listWithoutExtracted,
  partedStocks,
  partedStocksBy,
} from "./extraction-stock.mjs";
import { LINES } from "./fingerprint.mjs";
import { openLines } from "./lines.mjs";
import { checkNeeds, needsOf } from "./program-needs.mjs";
import {
  charactersLine,
  comparisonText,
  enchantedLine,
  outOfReachLine,
  openerTable,
  rowsTable,
  rulesLine,
  seedsText,
  stockText,
} from "./progression-text.mjs";
import {
  checkCounting,
  checkLadder,
  checkThingProgram,
} from "./progression-refusals.mjs";
import {
  archetypeOf,
  quantile,
  runSeeds,
  seedRange,
  summarizeEnds,
} from "./engine.mjs";
import { isOfOre, leavesOutOre, programWithoutOre } from "./ore-things.mjs";
import { MAX_STOCK_RUNS, stockFor, stocksFor } from "./stock.mjs";

/** The seeds each program is measured on, which the table's figures stand on. */
export const PROGRESSION_SEEDS = seedRange(1, 500);
/** The seeds of the measurement a map's best program solves, at the fewest, for the map to count as solvable (D-438). */
export const SOLVABLE_SEEDS = 1;

/**
 * The ranks of the chunks waiting for a worker, the lower first: the attempts of a stock, which the map
 * runs of its programs wait for; the map runs of a map, which the maps after it wait for; and the map
 * runs of a map measured with the character of the map that opens it, which no other map waits for.
 */
export const RANKS = { stock: 0, map: 1, opener: 2 };

/** The rank of the map runs of a measurement, one with the opener's character being marked `withOpener`. */
export function rankOfRuns({ withOpener }) {
  return withOpener ? RANKS.opener : RANKS.map;
}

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
 * Whether the character of `archetype` built from `practiceIn` for the reference program `programId` can
 * use every rule of it: whether it has bought each branch that opens an action of the program's rules,
 * whether or not a rule with that action fires in a map run.
 */
export function usesEveryRule(programId, practiceIn, archetype) {
  const program = REFERENCE_PROGRAMS[programId];
  const { branches } = needsOf(programId);
  const skills = skillsFor(program, practiceIn, branches, archetype);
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
 * names, for the map `listMapId`, from `candidates` and `extractionSources`, for the character of
 * `archetype` with `practiceIn`.
 */
function programStock({
  mapId,
  listMapId = mapId,
  archetype,
  programId,
  practiceIn,
  candidates,
  extractionSources,
  gear,
}) {
  return programStocks({
    programIds: [programId],
    mapId: listMapId,
    archetype,
    practiceIn,
    candidates,
    extractionSources,
    gear,
  })[0];
}

/**
 * What `partedStocks` is given for the stocks of the programs `programIds`, one stock list of each program's
 * take list with one piece of each item of the gear it names, for the map `mapId`, its craftsman's
 * things and its dishes as their raw ingredients or left out (`rawNamedList`), from `candidates`, for
 * the character of
 * `archetype` with `practiceIn`, which a candidate that names no practice of its own runs with; where
 * `bringsOreApart` says so of a list, as `apart` marks, its ore comes apart, from `extractionSources`,
 * none by default (D-956).
 */
export function programStocksInput({
  programIds,
  mapId,
  archetype = archetypeOf(mapId),
  practiceIn,
  candidates,
  extractionSources = [],
  gear,
}) {
  const takes = programIds.map((programId) => {
    const { gear: named, enchanted } = needsOf(programId);
    const { take } = REFERENCE_PROGRAMS[programId].tripPlan;
    return rawNamedList(take, named, mapId, enchanted, archetype);
  });
  return {
    takes,
    candidates,
    extractionSources,
    apart: takes.map((take, at) =>
      bringsOreApart(take, archetype, REFERENCE_PROGRAM_MAPS[programIds[at]]),
    ),
    practice: practiceIn,
    gear,
  };
}

/**
 * The stock of each program of `programIds`, in their order, the one `programStock` gives for it, all
 * of them brought out together, so that one line of manual runs of a candidate's first attempt serves
 * every program.
 */
export function programStocks(measurement) {
  return partedStocks(programStocksInput(measurement));
}

/**
 * What `programStocks` gives, each chunk counted by `countChunk`, which gives for the name of a chunk
 * and its arguments a promise of its result.
 */
export function programStocksBy(measurement, countChunk) {
  return partedStocksBy(programStocksInput(measurement), countChunk);
}

/**
 * What each map run of a program measured on a map starts from, its seed aside: the `archetype` of the
 * character, the map's own where none is given, the ranks it buys, the
 * craftsman's things and the dishes it names made from its stock, the gear it names put on from that
 * stock over the
 * caller's `gear`, the enchantments it names put in, and what of the stock stays. The things, and the
 * stone the character is given, are those of `listMapId`, the map the character was built and its stock
 * brought out for, the measured map by default: a list asks for no stone that is given, so a character
 * taken to another map without it would lack what its own map saw it with (D-448). `withoutOre` says
 * whether the things of ore leave the program and the stock, by default where the data of the measured
 * map say that they do not count there.
 */
export function seedRunsOf(
  {
    mapId,
    listMapId = mapId,
    archetype = archetypeOf(mapId),
    programId,
    practiceIn,
    gear,
    withoutOre = leavesOutOre(MAPS[mapId]),
  },
  stock,
) {
  const program = REFERENCE_PROGRAMS[programId];
  const needs = needsOf(programId);
  return {
    mapId,
    archetype,
    program,
    skills: skillsFor(program, practiceIn, needs.branches, archetype),
    ...wornFromStock(
      stock,
      {
        list: namedList(
          program.tripPlan.take,
          needs.gear,
          listMapId,
          archetype,
        ),
        gear: gearOnMap(needs.gear, listMapId, archetype),
        enchanted: needs.enchanted,
        mapId: listMapId,
        archetype,
        withoutOre,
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
  const outOfReach = outOfReachThings(
    REFERENCE_PROGRAMS[programId].tripPlan.take,
    needsOf(programId).gear,
    mapId,
  );
  const summary = summarizeEnds(results);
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
    ...(outOfReach.length > 0 && { outOfReach }),
  };
  return { row, results };
}

/**
 * The map of `map`, a map's summary, as the runs of a stock make it: with its best program and the
 * passive branches it names, by a character of the archetype that measured it, with its practice of
 * `practices`, by archetype, and with what it is given for the map (D-438, D-982). Where things of ore do
 * not count on the map its program takes none there either: the chest of a fed attempt may hold some for
 * the map that is measured.
 */
function sourceOf({ mapId, archetype, bestProgramId }, practices) {
  const program = REFERENCE_PROGRAMS[bestProgramId];
  return {
    mapId,
    archetype,
    practice: practices[archetype],
    given: givenTo(mapId, archetype),
    program: leavesOutOre(MAPS[mapId]) ? programWithoutOre(program) : program,
    branches: needsOf(bestProgramId).branches,
  };
}

/**
 * The feed of the candidate of `map`, a map's summary (D-477): the map its own measurement took the stock
 * of its best program from, with that map's best program, and as the fill target the take list of its best
 * program, with the craftsman's things of its gear, each thing and each dish as its raw ingredients,
 * each count cut to
 * what that stock held; where the ore of that list was brought out apart (`bringsOreApart`), without the
 * materials taken by extraction, which came from other maps than its supplier, so that no fill could
 * reach them (D-956). Null where the stock came from
 * no map, as that of a program that takes nothing, and where the character of the measured map's
 * archetype, who would run the supplier in place of the one that did, cannot solve it (D-982). `solved`
 * holds the summaries of the maps that can be solved among those the measured map takes from.
 */
function feedOf(map, solved, practices) {
  const supplier = solved.find(({ mapId }) => mapId === map.stockMapId);
  if (supplier === undefined) return null;
  const { take } = REFERENCE_PROGRAMS[map.bestProgramId].tripPlan;
  const { gear, enchanted } = needsOf(map.bestProgramId);
  const list = rawNamedList(
    take,
    thingsAmong(gear),
    map.mapId,
    enchanted,
    map.archetype,
  );
  const writtenFor = REFERENCE_PROGRAM_MAPS[map.bestProgramId];
  const filled = bringsOreApart(list, map.archetype, writtenFor)
    ? listWithoutExtracted(list)
    : list;
  return {
    ...sourceOf(supplier, practices),
    target: filled.map(({ item, count }) => ({
      item,
      count: Math.min(count, map.stockChest[item] ?? 0),
    })),
  };
}

/** The summaries of `before` of the maps that can be solved, whose best program solves a seed (D-438). */
function solvedOf(before) {
  return before.filter((map) => map.solvable);
}

/**
 * The candidates a map is measured with: each of the maps it takes from that can be solved (D-438),
 * with the character that runs it, its best program, the passive branches, the gear and the
 * enchantments it names, the craftsman's things and the dishes made for its map for that character, and
 * its feed
 * (D-477, D-982). `before` holds the summaries of the maps it takes from, and `practices` the practice
 * of each archetype among them.
 */
function candidatesOf({ before, practices }) {
  const solved = solvedOf(before);
  return solved.map((map) => {
    const { gear, enchanted } = needsOf(map.bestProgramId);
    const candidate = { ...sourceOf(map, practices), gear, enchanted };
    return {
      ...candidate,
      standing: standingThings(candidate),
      feed: feedOf(map, solved, practices),
    };
  });
}

/**
 * The counting of the full measurement: every program of `programIds` written for the archetype that
 * measures a map, on every map, to the last seed, by `runProgram` and `runStocks`. It offers what
 * `quickCounting` does, so a map and its comparisons are derived the same way in both: `stocked`, the
 * programs whose stocks a map brings out; `stocks`, those stocks; `measured`, the programs of a map
 * counted on every seed, each as `measureProgram` gives it; `shown`, the rows of them the first table
 * shows; `runsOf`, the runs of one program for the contest with the opener's character; and `done`, called
 * once the asker has all it asked for.
 */
function fullCounting({ programIds, runProgram, runStocks }) {
  return {
    stocked: ({ archetype }) => programsFor(archetype, programIds),
    stocks: runStocks,
    measured: ({ archetype, measurementOf }) =>
      Promise.all(
        programsFor(archetype, programIds).map((programId) =>
          runProgram(measurementOf(programId)),
        ),
      ),
    shown: (rows) => rows,
    runsOf: (measurement) => ({
      held: () => [],
      countSolved: async (seeds) =>
        (await runProgram({ ...measurement, seeds })).row.solved,
    }),
    done: async () => {},
  };
}

/**
 * The counting of the quick measurement for one asker, a map or a comparison with the opener (D-980): it
 * counts through `lines`, and `done` hands over the records of the lines this asker used. `playing` is
 * what `quickPlaying` gives. Which programs `measured` gives beside the best ones depends on the order
 * of the answers, so the best row alone is shown.
 */
function quickCounting({ lines, playing, atOnce }) {
  const used = new Set();
  const lineOf = (name, args) => {
    const line = lines.of(name, args);
    used.add(line);
    return line;
  };
  const isSolved = ({ outcome }) => outcome === "solved";
  const runsOf = (measurement) => {
    const line = lineOf("runSeeds", seedRunsOf(measurement, measurement.stock));
    const rank = rankOfRuns(measurement);
    return {
      held: (seeds) =>
        line.held(seeds).map((result) => result && isSolved(result)),
      countSolved: async (seeds) =>
        (await line.results(seeds, { rank })).filter(isSolved).length,
      results: (seeds) => line.held(seeds),
    };
  };
  return {
    stocked: playing.stocked,
    stocks: (measurement) =>
      programStocksBy(measurement, (name, args) =>
        lineOf(name, args).results(args[LINES[name].spared], {
          rank: RANKS.stock,
        }),
      ),
    async measured({ measurementOf, seeds, ...asked }) {
      const contest = playing.contestOn(asked);
      const runs = new Map(
        contest.programIds.map((programId) => [
          programId,
          runsOf(measurementOf(programId)),
        ]),
      );
      const whole = await countedWhole({
        ...contest,
        seeds,
        atOnce,
        heldBy: (programId) => runs.get(programId).held(seeds),
        countSolved: (programId, part) => runs.get(programId).countSolved(part),
      });
      return whole.map((programId) => {
        const measurement = measurementOf(programId);
        const results = runs.get(programId).results(seeds);
        return programRow(measurement, measurement.stock, results);
      });
    },
    shown: (rows, best) => [best],
    runsOf,
    done: () => Promise.all([...used].map((line) => line.save())),
  };
}

/**
 * The name of the best program of a map with a character of `archetype` among the hints of what to play
 * first: the map, with the archetype beside it where that is not the one its data name.
 */
function hintKey(mapId, archetype) {
  return archetype === archetypeOf(mapId) ? mapId : `${mapId} ${archetype}`;
}

/**
 * Who plays on the maps of a quick measurement (D-980), of the programs written for the archetype that
 * measures the map. `stocked` gives the programs a map brings stocks out for, all together: those that
 * play on it, and those that count on a requested map it opens that the same archetype measures, whose
 * comparison with it takes the stocks of its list (D-448). `contestOn` gives the contest of a map: its
 * programs in the order of `programIds`; its groups, each with a best program of its own, the programs
 * that count on the map and, on a `wall`, those left for its row without the thing and the thing program
 * alone; and the program to play first, a guess that costs time alone where it is wrong: the best one of
 * the map last time, given in `lastBest` by `hintKey`, else the first written for the map, else the best
 * of the map that opens it, else the first that counts.
 */
function quickPlaying({
  mapIds,
  programIds,
  thingProgramId,
  holderProgramIds,
  lastBest = {},
}) {
  const groupsOn = ({ mapId, archetype, wall }) => {
    const counting = countingOn(mapId, programIds, archetype);
    if (!wall) return [counting];
    const others = programsWithoutThing(
      programIds,
      thingProgramId,
      holderProgramIds,
    );
    return [counting, countingOn(mapId, others, archetype), [thingProgramId]];
  };
  const among = (groups) =>
    programIds.filter((id) => groups.some((group) => group.includes(id)));
  const firstOn = ({ mapId, archetype, before }, counting) => {
    const written = counting.find((id) => REFERENCE_PROGRAM_MAPS[id] === mapId);
    const opener = before.find((map) => map.mapId === MAPS[mapId].opensAfter);
    const last = lastBest[hintKey(mapId, archetype)];
    return [last, written, opener?.bestProgramId, counting[0]].find((id) =>
      counting.includes(id),
    );
  };
  return {
    stocked: (asked) =>
      among([
        ...groupsOn(asked),
        ...mapIds
          .filter(
            (each) =>
              MAPS[each].opensAfter === asked.mapId &&
              archetypeOf(each) === asked.archetype,
          )
          .map((each) => countingOn(each, programIds, asked.archetype)),
      ]),
    contestOn(asked) {
      const groups = groupsOn(asked);
      return {
        programIds: among(groups),
        groups,
        first: firstOn(asked, groups[0]),
      };
    },
  };
}

/**
 * How a measurement counts: a function that opens the counting of one asker, `quickCounting` through
 * `lines` where they are given, and else `fullCounting`.
 */
function countingBy({ lines, atOnce, ...options }) {
  if (lines === undefined) return () => fullCounting(options);
  const playing = quickPlaying(options);
  return () => quickCounting({ lines, playing, atOnce });
}

/**
 * One map measured with a character of `archetype` from what the maps before it gave: `rows`, those the
 * first table shows, `measured`, those of the programs counted on every seed, the best ones among them,
 * the `stocks` by program, and its `summary`. `before` holds the summaries of the maps it takes from, in
 * their order, and `practices` the practice they paid by archetype; `wall` says whether the map is also
 * compared with and without a thing; `characters` and `takenBefore` are what `extractionSourcesOf` takes.
 */
async function measureMap({
  mapId,
  archetype,
  before,
  practices,
  wall,
  programIds,
  seeds,
  labels,
  gear,
  openCounting,
  characters,
  takenBefore,
}) {
  const counting = openCounting();
  const practiceIn = practices[archetype];
  const candidates = candidatesOf({ before, practices });
  const stocked = counting.stocked({ mapId, archetype, wall });
  const character = { mapId, archetype, practiceIn, candidates, gear };
  const { takes, apart } = programStocksInput({
    ...character,
    programIds: stocked,
  });
  character.extractionSources = await extractionSourcesOf({
    mapId,
    archetype,
    takes: takes.filter((_, at) => apart[at]),
    programIds,
    characters,
    takenBefore,
    candidatesOf,
  });
  const broughtOut = await counting.stocks({
    ...character,
    programIds: stocked,
  });
  const stocks = new Map(stocked.map((id, at) => [id, broughtOut[at]]));
  const results = await counting.measured({
    mapId,
    archetype,
    before,
    wall,
    seeds,
    measurementOf: (programId) => ({
      ...character,
      programId,
      seeds,
      labels,
      stock: stocks.get(programId),
    }),
  });
  await counting.done();
  const measured = results.map(({ row }) => row);
  const playing = countingOn(mapId, programIds, archetype);
  const best = bestOf(
    measured.filter(({ programId }) => playing.includes(programId)),
  );
  const { results: bestResults } = results.find(({ row }) => row === best);
  const summary = {
    mapId,
    archetype,
    mapName: MAPS[mapId].name,
    bestProgramId: best.programId,
    bestLabel: best.programLabel,
    bestShare: best.solvedShare,
    solvable: best.solved >= SOLVABLE_SEEDS,
    usesEveryRule: usesEveryRule(best.programId, practiceIn, archetype),
    manualRuns: best.stock.runs,
    stockComplete: best.stock.complete,
    stockMapId: best.stock.mapId,
    stockChest: best.stock.chest,
    ...(best.stock.parts && { stockParts: best.stock.parts }),
    practiceIn,
    practicePaid: medianPractice(
      bestResults.filter((result) => result.outcome === "solved"),
    ),
  };
  return { rows: counting.shown(measured, best), measured, stocks, summary };
}

/** Whether the reference program `programId` names a thing of ore, in its gear or on its list „Zabierz”. */
function namesOre(programId) {
  const { take } = REFERENCE_PROGRAMS[programId].tripPlan;
  const items = [...needsOf(programId).gear, ...take.map(({ item }) => item)];
  return items.some(isOfOre);
}

/**
 * The comparison of a map with the map that opens it (D-448): the opener, its best share, the best share
 * of the map measured with the character built for the opener, and whether the map is harder. The
 * character is of the archetype the map's own data name, on the opener too. `measure` gives a promise of a
 * map's measurement with an archetype, and `takenBefore` of what that takes from the maps before it. Each
 * program takes the stock the opener brought out for it, which came from the same candidates with the same
 * practice, and was brought out for the opener's list, so the mage goes without the craftsman's things
 * where the opener is the meeting map or stands before it. Of these measurements only the best share is
 * read, so a program is counted no further than it can still have it, in steps of some seeds, at most
 * `atOnce` steps at the same time; each is marked `withOpener`, so that it may be counted after the
 * others, and names as `listMapId` the map the stocks were brought out for. Where the data of either map
 * say that things of ore do not count there, both are played without them from the same stocks; where the
 * map alone says so, the opener's own measurement may hold them, so the opener is then played again, if a
 * program that counts there names one (D-982). A map that no map opens gives no comparison, so its fields
 * are null.
 */
async function withOpenerOf({
  mapId,
  measure,
  takenBefore,
  programIds,
  seeds,
  openerSeeds,
  labels,
  gear,
  openCounting,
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
  const archetype = archetypeOf(mapId);
  const [{ summary: openerSummary, stocks }, taken] = await Promise.all([
    measure(opener, archetype),
    takenBefore(opener, archetype),
  ]);
  const counting = openCounting();
  const openerLeavesOutOre = leavesOutOre(MAPS[opener]);
  const withoutOre = openerLeavesOutOre || leavesOutOre(MAPS[mapId]);
  const openerPlayedWithOre =
    withoutOre &&
    !openerLeavesOutOre &&
    countingOn(opener, programIds, archetype).some(namesOre);
  const character = {
    archetype,
    withoutOre,
    practiceIn: openerSummary.practiceIn,
    candidates: candidatesOf(taken),
    labels,
    gear,
    withOpener: true,
    listMapId: opener,
  };
  const bestOn = (measuredMapId, measuredSeeds) => {
    const playing = countingOn(measuredMapId, programIds, archetype);
    const runs = new Map(
      playing.map((programId) => [
        programId,
        counting.runsOf({
          ...character,
          mapId: measuredMapId,
          programId,
          stock: stocks.get(programId),
        }),
      ]),
    );
    return bestShareOf({
      programIds: playing,
      seeds: measuredSeeds,
      atOnce,
      heldBy: (programId) => runs.get(programId).held(measuredSeeds),
      countSolved: (programId, part) => runs.get(programId).countSolved(part),
    });
  };
  const [withOpenerShare, openerBestShare] = await Promise.all([
    bestOn(mapId, seeds),
    openerSeeds === undefined && !openerPlayedWithOre
      ? openerSummary.bestShare
      : bestOn(opener, openerSeeds ?? seeds),
  ]);
  await counting.done();
  return {
    opener,
    openerName: MAPS[opener].name,
    openerBestShare,
    withOpenerShare,
    harder: withOpenerShare < openerBestShare,
  };
}

/**
 * The comparison of a wall with and without the thing it asks for (D-468): two rows of the wall's own
 * check, among `measured`, so both are measured with the character the check built for the wall, on its
 * seeds, with the stock their program takes from the candidates of the check, brought out of the maps of
 * `before`, the summaries of the maps the wall takes from. The first row is the best of the programs of
 * `programsWithoutThing` that count on the wall, the second the thing program, whatever map it is written
 * for; the labels of the programs named as holding the thing are given as `holderLabels`.
 */
function comparisonOf({
  mapId,
  measured,
  before,
  thingProgramId,
  holderProgramIds,
  programIds,
  labels,
}) {
  const others = countingOn(
    mapId,
    programsWithoutThing(programIds, thingProgramId, holderProgramIds),
    archetypeOf(mapId),
  );
  const candidates = solvedOf(before);
  return {
    mapId,
    mapName: MAPS[mapId].name,
    candidates: candidates.map((summary) => summary.mapId),
    candidateNames: candidates.map((summary) => summary.mapName),
    holderLabels: holderProgramIds.map((id) => labels[id]),
    rows: [
      bestOf(measured.filter((row) => others.includes(row.programId))),
      measured.find((row) => row.programId === thingProgramId),
    ],
  };
}

/** The best program of each measurement of `measuredMaps`, by `hintKey`, the last of one made twice. */
function bestProgramsOf(measuredMaps) {
  return Object.fromEntries(
    measuredMaps.map(({ summary: { mapId, archetype, bestProgramId } }) => [
      hintKey(mapId, archetype),
      bestProgramId,
    ]),
  );
}

/**
 * The maps of `wanted` that an archetype other than the mage measured, as `charactersLine` names them:
 * one its data name, and one that measured the map `beside` it.
 */
function measuredByOthers(wanted) {
  return wanted
    .flatMap(({ summary, beside }) => [
      { ...summary, beside: false },
      ...beside.map((each) => ({ ...each.summary, beside: true })),
    ])
    .filter(({ archetype }) => archetype !== CREATED_ARCHETYPE)
    .map(({ mapId, mapName, archetype, bestShare, beside }) => ({
      mapId,
      mapName,
      archetype,
      bestShare,
      beside,
    }));
}

/**
 * The progression measurement: each map of `mapIds` (the game's maps) with the reference programs of
 * `programIds`, on `seeds`, from the state the maps before it give, those that stand before it in
 * `ladder`, an order of maps, by default the order of the rows of the game maps' data (D-438); every map a
 * map takes from is measured first. A map is measured with the archetype its data name, and beside it with
 * another one as `charactersOf` gives it. The character of each run, stock runs included, starts with the
 * `gear` given, over which the character of a measured run puts on the gear its program names from its
 * stock, and holds the `practice` given ({ skillId: n }) before the maps before it pay theirs, none where
 * it is not given, as a character the game creates holds none. Gives the `rows` of the requested maps, a
 * row per map and program in the full measurement and the row of each map's best program alone in the
 * quick one, and the `maps` with their best program, whether it solves one seed or more, whether the
 * character built for the map can use every rule of that program as `usesEveryRule` (D-488), the manual
 * runs its stock took, the map that stock came from as `stockMapId` and what its chest held as
 * `stockChest`, where its ore was brought out apart the maps of both parts as `stockParts`, with the
 * runs that went into the supplies of the runs for the ore (D-956), the
 * practice the map was measured with and its first solving pays, and its comparison with the map that
 * opens it (D-448): that map's identifier as `opener` and its name as `openerName`, its best share as
 * `openerBestShare`, the best share of the map measured with the opener's character as
 * `withOpenerShare`, and `harder`, whether that share is the smaller, each null where no map opens the
 * map. Where `thingProgramId` names the program that holds the thing the maps of `mapIds` ask for, as
 * walls, it gives too the `comparisons`, one per map of `mapIds`, of `comparisonOf` (D-468): the map's
 * identifier and name, the `candidates` its stock came from, their names as `candidateNames`, the labels
 * of the programs of `holderProgramIds`, none by default, as `holderLabels`, and its two `rows`; with no
 * thing program, no comparison. As `others` it gives the maps of `mapIds` that another archetype than the
 * mage measured, each with its `archetype`, its best share and `beside`, whether the archetype measured it
 * beside the one of its data. The programs of `holderProgramIds` hold the thing too: they are left out of
 * the row without it and stay among the programs of every measurement. A map of `mapIds` that the game's
 * data lacks, and a program that is no reference program, are refused before any measurement, and so is
 * what `checkLadder` refuses of the order of the maps, what `checkThingProgram` refuses of the thing
 * program and the programs named with it, what `checkNeeds` refuses of what the reference programs name,
 * and what `checkCounting` refuses of the maps the programs measured are written for. Where `tuningSeeds`
 * is given, each map of `mapIds` and the map that opens it are measured on those seeds, each with the
 * character the maps before it give, those maps measured on `seeds`, and the result gives the tuning seeds
 * as its `seeds` and `seeds` as `mapsBeforeSeeds`.
 *
 * Without `quick` the measurement is the full one, which counts every program on every map to the last
 * seed; with it, the quick one, whose best program of each map, its row, `maps` and `comparisons` are
 * those of the full one (D-980). `quick` holds `count`, as `withThreads` gives it, and `keyOf`, as
 * `takeFingerprint` gives it, taken after the overlays are laid; and, each only where the caller has it,
 * `read` and `write` as `openLines` takes them, `write` being given a record once the map or the
 * comparison that asked for its line is done, and again when a later one added to it, so that writes of
 * one file may overlap where `write` is asynchronous; and `lastBest`, the best program of each map last
 * time, by `hintKey`. The result holds besides `bestPrograms`, the best program of each map measured, so
 * named, to be the next `lastBest`, and `numbers`, what was taken, counted and unsaved as `openLines`
 * gives it, the one part of the result that depends on the order of the answers.
 *
 * Each program of a map in the full measurement is measured by `runProgram`, which gives a promise of what
 * `measureProgram` gives for the same input, by default `measureProgram` itself in the calling thread
 * (D-483), and the stocks of the programs of a map by `runStocks`, which gives a promise of what
 * `programStocks` gives, by default `programStocks` itself in the calling thread. The full measurement
 * measures the programs of one map all at once, the quick one in at most `atOnce` parts at the same time,
 * one by default, and a map is measured once every map before it is; the measurement of a map with its
 * opener's character, marked `withOpener`, runs beside the maps measured after the opener, in at most
 * `atOnce` parts at the same time in both. Each result keeps its place, so the result is the same however
 * `runProgram`, `runStocks` and `count` order the measurements and whatever `atOnce` is (invariant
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
  quick,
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
  const lines = quick && openLines(quick);
  const openCounting = countingBy({
    lines,
    lastBest: quick?.lastBest,
    mapIds,
    programIds,
    thingProgramId,
    holderProgramIds,
    runProgram,
    runStocks,
    atOnce,
  });
  const shared = { programIds, seeds, labels, gear, openCounting };
  const isWall = (mapId) =>
    thingProgramId !== undefined && mapIds.includes(mapId);
  const characters = charactersOf({ ladder, programIds });
  const measuredOn = async (mapId, archetype, onSeeds) =>
    measureMap({
      ...shared,
      ...(await takenBefore(mapId, archetype)),
      characters,
      takenBefore,
      seeds: onSeeds,
      mapId,
      archetype,
      wall:
        archetype === archetypeOf(mapId) &&
        onSeeds === (tuningSeeds ?? seeds) &&
        isWall(mapId),
    });
  const started = new Map();
  const measure = (mapId, archetype) => {
    const key = hintKey(mapId, archetype);
    if (!started.has(key))
      started.set(key, measuredOn(mapId, archetype, seeds));
    return started.get(key);
  };
  const summariesOf = async (measurements) => {
    const measured = await Promise.all(
      measurements.map((each) => measure(each.mapId, each.archetype)),
    );
    return measured.map(({ summary }) => summary);
  };
  const takenBefore = async (mapId, archetype) => {
    const { sources, practices } = characters.takenBefore(mapId, archetype);
    const paidTo = async (measurements) => {
      const paid = await summariesOf(measurements);
      return sumPractice([practice, ...paid.map((map) => map.practicePaid)]);
    };
    const held = Object.entries(practices).map(async ([each, measurements]) => [
      each,
      await paidTo(measurements),
    ]);
    return {
      before: await summariesOf(sources),
      practices: Object.fromEntries(await Promise.all(held)),
    };
  };
  const shown = (mapId, archetype) =>
    tuningSeeds === undefined
      ? measure(mapId, archetype)
      : measuredOn(mapId, archetype, tuningSeeds);
  const wanted = await Promise.all(
    mapIds.map(async (mapId) => {
      const archetype = archetypeOf(mapId);
      const [own, beside, comparison, { before }] = await Promise.all([
        shown(mapId, archetype),
        Promise.all(characters.beside(mapId).map((each) => shown(mapId, each))),
        withOpenerOf({
          ...shared,
          atOnce,
          seeds: tuningSeeds ?? seeds,
          openerSeeds: tuningSeeds,
          mapId,
          measure,
          takenBefore,
        }),
        takenBefore(mapId, archetype),
      ]);
      const summary = { ...own.summary, ...comparison };
      return { ...own, summary, beside, before };
    }),
  );
  const comparisons =
    thingProgramId === undefined
      ? []
      : wanted.map(({ measured, summary, before }) =>
          comparisonOf({
            mapId: summary.mapId,
            measured,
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
    others: measuredByOthers(wanted),
    ...(quick && {
      bestPrograms: bestProgramsOf([
        ...wanted,
        ...wanted.flatMap(({ beside }) => beside),
        ...(await Promise.all(started.values())),
      ]),
      numbers: lines.numbers(),
    }),
  };
}

/**
 * The result as text: the table of the map check without its earning loop columns, with the `rows` of
 * the result, and under it one sentence that says what each map was measured with and the number of
 * manual runs its stock took, and the seeds of the maps before it where they are others than the
 * table's; where a row wore an enchanted thing, the line of `enchantedLine`; where a row's program
 * names a thing that cannot be made for its map, the line of `outOfReachLine` (D-1001); where another
 * archetype than the mage measured a map, the line of `charactersLine`; then a table with a row per map, its opener and whether it is harder (D-448); under it the
 * one line of the check that each map's best program can use every rule (D-488); and, where the result
 * holds comparisons of walls, their table and its sentence (D-468). Beyond the lines of
 * `enchantedLine` and `outOfReachLine` it names no item, and it names no condition, action, skill or
 * branch, and no rule of a program.
 */
export function renderProgression({
  seeds,
  mapsBeforeSeeds,
  rows,
  maps,
  comparisons = [],
  others = [],
}) {
  const basis = { sweep: `seeds ${seedsText(seeds)}`, loop: "" };
  const table = rowsTable(rows, basis);
  const parts = maps.map((map) => `${map.mapName}: ${stockText(map)}`);
  const before =
    mapsBeforeSeeds === undefined
      ? ""
      : `, measured on seeds ${seedsText(mapsBeforeSeeds)}`;
  const sentence = `Each map was measured with the practice and ranks from the first solvings of the maps before it that were measured with a character of the same archetype${before}, each by that map's best program for that archetype, the best of the programs written for that archetype and for that map or a map before it in the order of the game maps' data, and with the stock its program takes and the gear it names, put on from that stock, both brought out by manual runs of solved maps, a craftsman's thing or a dish as its ingredients, from which it is made (${parts.join("; ")}).\n`;
  const text = `${table}\n${sentence}${enchantedLine(rows, comparisons)}${outOfReachLine(rows, comparisons)}${charactersLine(others)}\n${openerTable(maps, basis)}\n${rulesLine(maps)}`;
  return comparisons.length === 0
    ? text
    : `${text}\n${comparisonText(comparisons, basis)}`;
}
