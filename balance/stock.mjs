// The stock of the take lists of the mode `progression` of the balance instrument (D-477): what the
// chest holds of a program's list „Zabierz”, with one piece of each item of the gear the program names,
// the craftsman's things as their raw ingredients,
// after manual runs of solved candidate maps, each run with the best program of the map it is made on,
// through the game's own `send`, `advanceMinutes` and `end`, so that the chest takes and keeps by the
// rules of the game, counted, and beside the counts the pieces of the kinds kept piece by piece as
// those runs made and brought them, their numbers and wear as they stand (D-469). Each candidate is
// first tried alone from an empty chest, and only where no such attempt holds the whole list, a
// candidate whose map lays a missing item, or whose best program makes and brings out a missing item
// that no map lays, is tried fed too, by manual runs of the map that supplied its own stock. The manual
// runs of one candidate do not depend on the take list, so the stocks of several lists are brought out
// together: one line of runs of each candidate serves every list, and one fed attempt serves every list
// whose own items of that candidate are alike, up to its closing fill; each stock is the one its list
// would get alone. A line of runs is counted in short steps, so that it is given up for a list once it
// needs more runs than an attempt that holds that list (D-982); such a line can no longer win, and one
// that can still draw is counted on, so the stock is the one of uncut lines whatever order the steps
// come in. The steps are given as batches of chunks that do not depend on one another, so that
// `balance/threads.mjs` counts them on worker threads by the same functions. Nothing here writes a file
// or reads the clock.

import { BALANCE } from "../dist/browser/sim/data/balance.js";
import { MAPS } from "../dist/browser/sim/data/maps.js";
import { copyPiece } from "../dist/browser/sim/character.js";
import {
  advanceMinutes,
  end,
  send,
  setProgram,
} from "../dist/browser/sim/game.js";
import { skillsFor, withThings } from "./character.mjs";
import { DEFAULT_CAP_MINUTES, makeState, prerequisitesOf } from "./engine.mjs";
import { LOOP_START_MS } from "./loop.mjs";

/** The manual runs of solved maps after which the stock of a take list is given up as not gathered. */
export const MAX_STOCK_RUNS = 100;
/**
 * The runs of a candidate counted before its lists are looked at again. One run takes milliseconds and
 * handing its state on a fraction of one, so the shortest step costs little and wastes no run.
 */
export const STOCK_STEP_RUNS = 1;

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
 * program buys, those of the passive `branches` it names among them, the caller's gear, an empty
 * chest, and solved the maps of `runMaps`, those the attempt makes runs of, each with the maps that
 * open it one after another, so that the game sends to it.
 */
function stockState({ program, branches }, practice, gear, runMaps) {
  const solved = runMaps.flatMap((mapId) => [...prerequisitesOf(mapId), mapId]);
  return makeState({
    program,
    skills: skillsFor(program, practice, branches),
    gear,
    solvedMaps: [...new Set(solved)],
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
 * Manual runs of one solved map by the best program of `candidate`, one after another from an empty
 * chest, for each take list of `takes`: the attempt on that map, which ends where the chest first holds
 * the list or where `maxRuns` runs are made. The runs do not depend on the list, so one line of runs
 * serves every list, each list's attempt taken where it ends, and the runs stop once every list's
 * attempt has ended. The run of the n-th seed comes from the n-th seed of the measurement; a run pays
 * no practice, since its map is solved, and its death is left unsettled, for it only costs the run.
 *
 * At most `stepRuns` runs are made, all of them by default, from where `from`, given back by the step
 * before, left the line. Gives the `attempts`, null for a list whose attempt has not ended, and `from`,
 * the state reached and the runs made, for the next step.
 */
export function stockAttempts({
  takes,
  candidate,
  practice,
  gear,
  maxRuns,
  from = null,
  stepRuns = maxRuns,
}) {
  let { state, runs } = from ?? {
    state: stockState(candidate, practice, gear, [candidate.mapId]),
    runs: 0,
  };
  const characterId = state.team.characters[0].id;
  const attempts = takes.map(() => null);
  const last = Math.min(maxRuns, runs + stepRuns);
  for (;;) {
    takes.forEach((take, index) => {
      if (attempts[index] === null && holdsList(state.team.chest.pieces, take))
        attempts[index] = attemptOf(state, take, runs, candidate.mapId);
    });
    if (runs >= last || attempts.every((attempt) => attempt !== null)) break;
    runs += 1;
    state = manualRun(
      { ...state, lastSeed: runs },
      candidate.mapId,
      characterId,
    );
  }
  const ended = (take) =>
    runs < maxRuns ? null : attemptOf(state, take, runs, candidate.mapId);
  return {
    attempts: attempts.map((attempt, index) => attempt ?? ended(takes[index])),
    from: { state, runs },
  };
}

/**
 * The fewest runs of an attempt that holds each take list, among the attempts of one choice of stocks
 * that were `learn`ed. `of` a list for which none was learned is infinite, so nothing is cut there.
 * `answers` says whether what is known of a list on a candidate suffices: an attempt always does, and
 * `{ notWithin }`, the runs made without the chest holding the list, only where some attempt holds the
 * list in no more runs than those, so that the candidate needs at least one run more.
 */
export function stockLimits() {
  const fewest = new Map();
  const of = (take) => fewest.get(JSON.stringify(take)) ?? Infinity;
  return {
    of,
    learn(take, { complete, runs }) {
      if (complete) fewest.set(JSON.stringify(take), Math.min(of(take), runs));
    },
    answers: (take, { notWithin }) =>
      notWithin === undefined || of(take) <= notWithin,
  };
}

/**
 * The line of runs of one candidate for the lists of `takes`, in steps: `next` gives the arguments of the
 * next chunk `stockAttempts`, or null where every list has its answer, and `enter` takes its result back.
 * The `answers` are for each list its attempt or `{ notWithin }` where `limits` rules the candidate out,
 * which is asked before each step. The line teaches its attempts to `limits`, which the other lines of
 * the choice share, and calls `settle` with each list and its answer as soon as there is one.
 */
function stockWalk({ takes, ...start }, limits, settle = () => {}) {
  const answers = takes.map(() => null);
  let from = null;
  const openLists = () =>
    takes.flatMap((_, at) => (answers[at] === null ? [at] : []));
  const answer = (at, given) => {
    answers[at] = given;
    limits.learn(takes[at], given);
    settle(takes[at], given);
  };
  return {
    answers,
    next() {
      if (from !== null)
        for (const at of openLists()) {
          const cut = { notWithin: from.runs };
          if (limits.answers(takes[at], cut)) answer(at, cut);
        }
      const open = openLists().map((at) => takes[at]);
      if (open.length === 0) return null;
      return { ...start, takes: open, from, stepRuns: STOCK_STEP_RUNS };
    },
    enter(step) {
      from = step.from;
      openLists().forEach((at, index) => {
        const attempt = step.attempts[index];
        if (attempt !== null) answer(at, attempt);
      });
    },
  };
}

/** The answers of `stockWalk`, each of its chunks counted by `count`, which gives a promise of the result. */
export async function walkedBy(args, limits, { count, settle }) {
  const walk = stockWalk(args, limits, settle);
  for (let chunk = walk.next(); chunk !== null; chunk = walk.next())
    walk.enter(await count(chunk));
  return walk.answers;
}

/** The answers of `stockWalk` for each chunk of `batch`, counted here, a step of each line in turn. */
function walkedInTurn(batch) {
  const walks = batch.map(({ args, limits }) => stockWalk(args, limits));
  let open = walks;
  while (open.length > 0)
    open = open.filter((walk) => {
      const chunk = walk.next();
      if (chunk !== null) walk.enter(stockAttempts(chunk));
      return chunk !== null;
    });
  return walks.map(({ answers }) => answers);
}

/**
 * The state with its one character holding the ranks `program` buys from `practice`, those of the
 * passive `branches` it names among them, and going with that program.
 */
function withProgram(state, { program, branches }, practice) {
  const [character] = state.team.characters;
  const skills = skillsFor(program, practice, branches);
  const skilled = { ...character, skills };
  const team = { ...state.team, characters: [skilled] };
  return setProgram({ ...state, team }, program).state;
}

/** Whether the map `mapId` lays `item`, at a density above 0. */
function lays(mapId, item) {
  return MAPS[mapId].resources.some(
    ({ id, density }) => id === item && density > 0,
  );
}

/**
 * The entries of the take list that `chest` holds fewer of than the entry asks and whose item is an own
 * item of `candidate` (D-477): one its map lays, at a density above 0, or one that no map of the game's
 * data lays and that the list „Wynieś” of its best program names, which its runs make.
 */
function ownItemsOf({ mapId, program }, take, chest) {
  const madeHere = (item) =>
    program.tripPlan.bring.some((entry) => entry.item === item) &&
    !Object.keys(MAPS).some((each) => lays(each, item));
  return take.filter(
    ({ item, count }) =>
      (chest[item] ?? 0) < count && (lays(mapId, item) || madeHere(item)),
  );
}

/**
 * The runs of a fed attempt on `candidate` (D-477) from `start`, a state and the runs made before it:
 * `runOf` makes one run of a source, the candidate or its supplier, with the program and ranks of its
 * map, the candidate with the craftsman's things its program names made from the chest (D-477),
 * seeded by its place among the runs of the attempt; `fill` makes runs of the supplier until the
 * chest holds a list or `maxRuns` of them are made, and says whether it holds the list; `holds` says
 * whether the chest holds a list; `now` gives the state and the runs made.
 */
function fedRuns({ candidate, practice, maxRuns }, start) {
  let { state, runs } = start;
  const characterId = state.team.characters[0].id;
  const runOf = (source) => {
    runs += 1;
    const equipped =
      source === candidate ? withThings(state, candidate) : state;
    const ready = withProgram(equipped, source, practice);
    state = manualRun({ ...ready, lastSeed: runs }, source.mapId, characterId);
  };
  const holds = (list) => holdsList(state.team.chest.pieces, list);
  const fill = (list) => {
    for (let made = 0; made < maxRuns && !holds(list); made += 1)
      runOf(candidate.feed);
    return holds(list);
  };
  return { runOf, holds, fill, now: () => ({ state, runs }) };
}

/**
 * The attempts on one candidate fed by manual runs of its supplier, its `feed`, each in one state with
 * one chest, empty at the start (D-477), one for each of `entries`, a take list with its `ownItems`, its
 * entries of the candidate's own items, those of every entry alike in item and count. While the chest
 * lacks one of the own items: a run of the candidate where the chest holds the fill target of the feed,
 * and else a fill, runs of the supplier up to that target. Then, for each take list, the closing fill
 * from where those runs left the chest, runs of the supplier up to the list's count of every entry
 * other than its own items. The runs before the closing fill do not depend on the list, so they are
 * made once for every entry. The candidate's runs, each fill and the closing fill are each at most
 * `maxRuns`, and a fill that ends short of its target ends the candidate's runs. Each run has the
 * program and ranks of its map and is seeded by its place among the runs of the attempt. A run of the
 * candidate goes with its `standing` things, the craftsman's things its program names that stand on its
 * map, made from the chest (`withThings`). Gives the
 * attempts in the order of `entries`, each of the shape of an attempt on the candidate's map, with the
 * supplier's map as `feederMapId`.
 */
export function fedAttempts({ entries, candidate, practice, gear, maxRuns }) {
  const { feed } = candidate;
  const options = { candidate, practice, maxRuns };
  const runMaps = [candidate.mapId, feed.mapId];
  const fed = fedRuns(options, {
    state: stockState(candidate, practice, gear, runMaps),
    runs: 0,
  });
  const [{ ownItems }] = entries;
  let candidateRuns = 0;
  while (candidateRuns < maxRuns && !fed.holds(ownItems)) {
    if (fed.holds(feed.target)) {
      fed.runOf(candidate);
      candidateRuns += 1;
    } else if (!fed.fill(feed.target)) break;
  }
  const before = fed.now();
  return entries.map(({ take, ownItems: own }) => {
    const closing = fedRuns(options, before);
    closing.fill(take.filter((entry) => !own.includes(entry)));
    const { state, runs } = closing.now();
    return {
      ...attemptOf(state, take, runs, candidate.mapId),
      feederMapId: feed.mapId,
    };
  });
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
 * The stock of a take list that needs no run, or null where the list needs the runs of the candidates:
 * an empty list is complete with no run; one that is more than the chest holds, or that no candidate
 * can give, is not complete.
 */
function stockWithoutRuns(take, candidates) {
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
  return null;
}

/**
 * The fed attempts the lists of `open` need, by their `nearest` attempts from an empty chest (D-477):
 * for each list that no such attempt completes, each candidate that has a feed and an own item the
 * nearest attempt lacks, as `ownItemsOf` gives it. Gives them in groups, one for each candidate and
 * each set of own items alike in item and count, whose runs before the closing fill are the same:
 * `{ candidate, order, members }`, `order` the candidate's place among `candidates` and each member
 * `{ at, take, ownItems }`, `at` the list's place in `open`.
 */
function fedGroups(open, nearest, candidates) {
  const groups = new Map();
  open.forEach((take, at) => {
    if (nearest[at].complete) return;
    candidates.forEach((candidate, order) => {
      const ownItems = ownItemsOf(candidate, take, nearest[at].chest);
      if (!candidate.feed || ownItems.length === 0) return;
      const key = JSON.stringify([
        order,
        ownItems.map(({ item, count }) => [item, count]),
      ]);
      if (!groups.has(key)) groups.set(key, { candidate, order, members: [] });
      groups.get(key).members.push({ at, take, ownItems });
    });
  });
  return [...groups.values()];
}

/** The chunks of the stock, by name: the functions `stockSteps` asks to be counted. */
export const STOCK_CHUNKS = { stockAttempts, fedAttempts };

/**
 * The steps of the stocks of the take lists `takes`, as `stocksFor` gives them: a generator that yields
 * each batch of chunks that do not depend on one another, `[{ name, args }]` with a name of
 * `STOCK_CHUNKS`, takes back their results in the same order, and returns the stocks in the order of
 * `takes`. First the attempts of each candidate on every list that needs runs, then the fed attempts.
 * The first batch holds with each candidate the `limits` its candidates share, and takes back what
 * `walkedBy` gives for each. A list keeps every attempt where no candidate completes it, so the nearest
 * attempt and the fed ones are chosen from uncut lines.
 */
export function* stockSteps({
  takes,
  candidates,
  practice,
  gear = {},
  maxRuns = MAX_STOCK_RUNS,
}) {
  const stocks = takes.map((take) => stockWithoutRuns(take, candidates));
  const open = takes.filter((_, index) => stocks[index] === null);
  if (open.length === 0) return stocks;
  const shared = { practice, gear, maxRuns };
  const limits = stockLimits();
  const byCandidate = yield candidates.map(({ mapId, program, branches }) => ({
    name: "stockAttempts",
    args: { ...shared, takes: open, candidate: { mapId, program, branches } },
    limits,
  }));
  const nearest = open.map((take, at) =>
    bestAttempt(
      byCandidate
        .map((answers) => answers[at])
        .filter(({ notWithin }) => notWithin === undefined),
      take,
    ),
  );
  const groups = fedGroups(open, nearest, candidates);
  const fed =
    groups.length === 0
      ? []
      : yield groups.map(({ candidate, members }) => ({
          name: "fedAttempts",
          args: { ...shared, candidate, entries: members },
        }));
  const fedOf = open.map(() => []);
  groups.forEach(({ order, members }, group) =>
    members.forEach(({ at }, member) =>
      fedOf[at].push({ order, attempt: fed[group][member] }),
    ),
  );
  const settled = open.map((take, at) =>
    bestAttempt(
      [
        nearest[at],
        ...fedOf[at]
          .sort((a, b) => a.order - b.order)
          .map(({ attempt }) => attempt),
      ],
      take,
    ),
  );
  return stocks.map((stock) => stock ?? settled.shift());
}

/**
 * The stocks the take lists `takes` are brought out with by manual runs of the solved maps among
 * `candidates` (`{ mapId, program, branches, gear, enchanted, standing, feed }`, each map solved, each
 * program its best, `branches` the passive branches, `gear` the gear and `enchanted` the enchantments it
 * names, `standing` the craftsman's things that stand on its map), with the character's `practice`, one
 * stock for each list in their order, each the one `stockFor` gives for it alone, counted in the calling thread.
 */
export function stocksFor(options) {
  const steps = stockSteps(options);
  let step = steps.next();
  while (!step.done) {
    const batch = step.value;
    step = steps.next(
      batch[0].limits === undefined
        ? batch.map(({ name, args }) => STOCK_CHUNKS[name](args))
        : walkedInTurn(batch),
    );
  }
  return step.value;
}

/**
 * What `stocksFor` gives, each batch of `stockSteps` counted by `countBatch`, which gives a promise of
 * its results in their order.
 */
export async function stocksBy(options, countBatch) {
  const steps = stockSteps(options);
  let step = steps.next();
  while (!step.done) step = steps.next(await countBatch(step.value));
  return step.value;
}

/**
 * The stock a take list is brought out with by manual runs of the solved maps among `candidates`
 * (`{ mapId, program, branches, gear, enchanted, standing, feed }`, each map solved, each program its
 * best, `branches` the passive branches, `gear` the gear and `enchanted` the enchantments it names,
 * `standing` the craftsman's things that stand on its map), with the character's `practice`: the
 * attempt on one
 * map from an empty chest that holds the whole list in the fewest runs, the earliest of equals. Only
 * where none holds
 * it, each candidate that has a feed (`{ mapId, program, branches, target }`: its supplier's map, best
 * program and the passive branches it names, and the list a fill brings the chest to) and that has an
 * own item, as `ownItemsOf` gives it, that the nearest of those attempts lacks, is tried fed too,
 * and the stock is the attempt that comes best of all, those from an empty chest standing first
 * (D-477). Gives `{ runs, complete, chest, chestPieces, mapId }`, and `feederMapId` where the stock
 * came from a fed attempt; the chest's counts and, beside them, the pieces of the kinds kept piece by
 * piece as those runs made and brought them out, their numbers and wear as they stand. A list that is
 * empty needs no run; one that is more than the chest holds, or that no map gives, is not complete.
 */
export function stockFor({ take, ...options }) {
  return stocksFor({ ...options, takes: [take] })[0];
}
