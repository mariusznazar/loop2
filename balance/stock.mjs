// The stock of the take lists of the mode `progression` of the balance instrument (D-477): what the chest
// holds of a program's list „Zabierz”, with one piece of each item of the gear the program names, the
// craftsman's things as their raw ingredients, after manual runs of solved candidate maps, each run made
// by a character of the archetype its candidate or supplier names, the mage where it names none, with that
// one's practice and best program of the map (D-982), through the game's own `send`, `advanceMinutes` and
// `end`, so that the chest takes and keeps by the rules of the game, counted, and beside the counts the
// pieces of the kinds kept piece by piece as those runs made and brought them, their numbers and wear as
// they stand (D-469). Each candidate is first tried alone from an empty chest, and only where no such
// attempt holds the whole list, a candidate whose map lays a missing item, or whose best program makes and
// brings out a missing item that no map lays, is tried fed too, by manual runs of the map that supplied
// its own stock. The manual runs of one candidate do not depend on the take list, so the stocks of several
// lists are brought out together: one line of runs of each candidate serves every list, and one fed
// attempt serves every list whose own items of that candidate are alike, up to its closing fill; each
// stock is the one its list would get alone. The steps are given as batches of chunks that do not depend
// on one another, so that `balance/threads.mjs` counts them on worker threads by the same functions.
// Nothing here writes a file or reads the clock.

import { CREATED_ARCHETYPE } from "../dist/browser/sim/data/archetypes.js";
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

/** The state with `chest` as the counts of its chest. */
function withChest(state, chest) {
  const { team } = state;
  return {
    ...state,
    team: { ...team, chest: { ...team.chest, pieces: chest } },
  };
}

/**
 * One manual map run of the solved map of `source`, from start to its end or to the cap, through the
 * game's functions. The character enters with what `source.given` names, the stone of D-438, put into
 * the chest before `ready` makes it ready for the run; what of it the character does not carry in leaves
 * the chest again, so that no stock ever holds a piece that no run brought out.
 */
function manualRun(state, source, characterId, ready = (given) => given) {
  const { mapId, given = [] } = source;
  const held = state.team.chest.pieces;
  const supplied = { ...held };
  for (const { item, count } of given)
    supplied[item] = (supplied[item] ?? 0) + count;
  const start = ready(given.length === 0 ? state : withChest(state, supplied));
  let { state: sent } = send(start, { mapId, characterId }, LOOP_START_MS);
  for (const { item } of given) {
    const { pieces } = sent.team.chest;
    const left = Math.min(pieces[item] ?? 0, held[item] ?? 0);
    sent = withChest(sent, { ...pieces, [item]: left });
  }
  return end(advanceMinutes(sent, DEFAULT_CAP_MINUTES).state).state;
}

/**
 * The state the runs of a stock attempt on a candidate start from: a character of its `archetype` with
 * its program and the ranks that program buys, those of the passive `branches` it names among them, the
 * caller's gear, an empty chest, and solved the maps of `runMaps`, those the attempt makes runs of, each
 * with the maps that open it one after another, so that the game sends to it.
 */
function stockState({ program, branches, archetype }, practice, gear, runMaps) {
  const solved = runMaps.flatMap((mapId) => [...prerequisitesOf(mapId), mapId]);
  return makeState({
    program,
    skills: skillsFor(program, practice, branches, archetype),
    gear,
    solvedMaps: [...new Set(solved)],
    archetype,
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
 */
export function stockAttempts({ takes, candidate, practice, gear, maxRuns }) {
  let state = stockState(candidate, practice, gear, [candidate.mapId]);
  const characterId = state.team.characters[0].id;
  const attempts = takes.map(() => null);
  let runs = 0;
  for (;;) {
    takes.forEach((take, index) => {
      if (attempts[index] === null && holdsList(state.team.chest.pieces, take))
        attempts[index] = attemptOf(state, take, runs, candidate.mapId);
    });
    if (runs >= maxRuns || attempts.every((attempt) => attempt !== null)) break;
    runs += 1;
    state = manualRun({ ...state, lastSeed: runs }, candidate, characterId);
  }
  return attempts.map(
    (attempt, index) =>
      attempt ?? attemptOf(state, takes[index], runs, candidate.mapId),
  );
}

/**
 * The state with its one character holding the ranks `program` buys from `practice`, those of the
 * passive `branches` it names among them, and going with that program.
 */
function withProgram(state, { program, branches, archetype }, practice) {
  const [character] = state.team.characters;
  const skills = skillsFor(program, practice, branches, archetype);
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

/** The archetype of the character that makes the runs of a candidate or a supplier. */
function archetypeOfSource({ archetype = CREATED_ARCHETYPE }) {
  return archetype;
}

/**
 * What the runs of a fed attempt on `candidate` start from: the `state` with the character of the
 * candidate, and `waiting`, the character of its supplier where that one is of another archetype
 * (D-982), so that each run is made by its own character, in its own gear, over the one chest.
 */
function fedStart({ candidate, practice, gear }) {
  const { feed } = candidate;
  const runMaps = [candidate.mapId, feed.mapId];
  const state = stockState(candidate, practice, gear, runMaps);
  if (archetypeOfSource(feed) === archetypeOfSource(candidate))
    return { state, runs: 0 };
  const supplier = stockState(feed, feed.practice ?? practice, gear, runMaps);
  return { state, waiting: supplier.team.characters[0], runs: 0 };
}

/**
 * The runs of a fed attempt on `candidate` (D-477) from `start`, a state, the character that waits, if
 * any, and the runs made before it: `runOf` makes one run of a source, the candidate or its supplier, by
 * the character of its archetype with the program and ranks of its map, the candidate with the craftsman's
 * things its program names made from the chest (D-477), seeded by its place among the runs of the attempt;
 * `fill` makes runs of the supplier until the chest holds a list or `maxRuns` of them are made, and says
 * whether it holds the list; `holds` says whether the chest holds a list; `now` gives what another such
 * line of runs starts from.
 */
function fedRuns({ candidate, practice, maxRuns }, start) {
  let { state, waiting, runs } = start;
  const characterId = state.team.characters[0].id;
  const takeTurns = (source) => {
    const [character] = state.team.characters;
    if (character.archetypeId === archetypeOfSource(source)) return;
    state = { ...state, team: { ...state.team, characters: [waiting] } };
    waiting = character;
  };
  const ready = (source) => (given) =>
    withProgram(
      source === candidate ? withThings(given, candidate) : given,
      source,
      source.practice ?? practice,
    );
  const runOf = (source) => {
    runs += 1;
    takeTurns(source);
    state = manualRun(
      { ...state, lastSeed: runs },
      source,
      characterId,
      ready(source),
    );
  };
  const holds = (list) => holdsList(state.team.chest.pieces, list);
  const fill = (list) => {
    for (let made = 0; made < maxRuns && !holds(list); made += 1)
      runOf(candidate.feed);
    return holds(list);
  };
  return { runOf, holds, fill, now: () => ({ state, waiting, runs }) };
}

/**
 * The attempts on one candidate fed by manual runs of its supplier, its `feed`, each in one state with one
 * chest, empty at the start (D-477), one for each of `entries`, a take list with its `ownItems`, its
 * entries of the candidate's own items, those of every entry alike in item and count. While the chest
 * lacks one of the own items: a run of the candidate where the chest holds the fill target of the feed,
 * and else a fill, runs of the supplier up to that target. Then, for each take list, the closing fill from
 * where those runs left the chest, runs of the supplier up to the list's count of every entry other than
 * its own items. The runs before the closing fill do not depend on the list, so they are made once for
 * every entry. The candidate's runs, each fill and the closing fill are each at most `maxRuns`, and a fill
 * that ends short of its target ends the candidate's runs. Each run has the program and ranks of its map
 * and is seeded by its place among the runs of the attempt. A run of the candidate goes with its
 * `standing` things, the craftsman's things its program names that stand on its map, made from the chest
 * (`withThings`). Gives the attempts in the order of `entries`, each of the shape of an attempt on the
 * candidate's map, with the supplier's map as `feederMapId`.
 */
export function fedAttempts({ entries, candidate, practice, gear, maxRuns }) {
  const { feed } = candidate;
  const options = { candidate, practice, maxRuns };
  const fed = fedRuns(options, fedStart({ candidate, practice, gear }));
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
 * Each chunk holds the practice of its candidate, so that equal runs are one start whoever is measured.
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
  const sharedOf = ({ practice: held = practice }) => ({
    practice: held,
    gear,
    maxRuns,
  });
  const byCandidate = yield candidates.map((candidate) => {
    const { mapId, program, branches, archetype, given } = candidate;
    return {
      name: "stockAttempts",
      args: {
        ...sharedOf(candidate),
        takes: open,
        candidate: { mapId, program, branches, archetype, given },
      },
    };
  });
  const nearest = open.map((take, at) =>
    bestAttempt(
      byCandidate.map((attempts) => attempts[at]),
      take,
    ),
  );
  const groups = fedGroups(open, nearest, candidates);
  const fed =
    groups.length === 0
      ? []
      : yield groups.map(({ candidate, members }) => ({
          name: "fedAttempts",
          args: { ...sharedOf(candidate), candidate, entries: members },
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
 * `candidates` (`{ mapId, program, branches, archetype, practice, given, gear, enchanted, standing, feed
 * }`, each map solved, each program its best, `branches` the passive branches, `gear` the gear and
 * `enchanted` the enchantments it names, `standing` the craftsman's things that stand on its map,
 * `archetype` and `practice` those of the character that runs it, the mage and the `practice` of the
 * options where it names none, and `given` what that character enters the map with beside the chest), one
 * stock for each list in their order, each the one `stockFor` gives for it alone, counted in the calling
 * thread.
 */
export function stocksFor(options) {
  const steps = stockSteps(options);
  let step = steps.next();
  while (!step.done)
    step = steps.next(
      step.value.map(({ name, args }) => STOCK_CHUNKS[name](args)),
    );
  return step.value;
}

/**
 * The stock a take list is brought out with by manual runs of the solved maps among `candidates` (as
 * `stocksFor` takes them): the attempt on one map from an empty chest that holds the whole list in the
 * fewest runs, the earliest of equals. Only where none holds it, each candidate that has a feed (`{ mapId,
 * program, branches, archetype, practice, given, target }`: its supplier's map, best program and
 * character, as of a candidate, and the list a fill brings the chest to) and that has an own item, as
 * `ownItemsOf` gives it, that the nearest of those attempts lacks, is tried fed too, and the stock is the
 * attempt that comes best of all, those from an empty chest standing first (D-477). Gives `{ runs,
 * complete, chest, chestPieces, mapId }`, and `feederMapId` where the stock came from a fed attempt; the
 * chest's counts and, beside them, the pieces of the kinds kept piece by piece as those runs made and
 * brought them out, their numbers and wear as they stand. A list that is empty needs no run; one that is
 * more than the chest holds, or that no map gives, is not complete.
 */
export function stockFor({ take, ...options }) {
  return stocksFor({ ...options, takes: [take] })[0];
}
