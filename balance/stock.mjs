// The stock of the take lists of the mode `progression` of the balance instrument (D-477): what the chest
// holds of a program's list „Zabierz”, with one piece of each item of the gear the program names, the
// craftsman's things and the dishes as their raw ingredients, after manual runs of solved candidate
// maps, each run made
// by a character of the archetype its candidate or supplier names, the mage where it names none, with that
// one's practice and best program of the map (D-982), through the game's own `send`, `advanceMinutes` and
// `end`, so that the chest takes and keeps by the rules of the game, counted, and beside the counts the
// pieces of the kinds kept piece by piece as those runs made and brought them, their numbers and wear as
// they stand (D-469). Each candidate is first tried alone from an empty chest, and only where no such
// attempt holds the whole list, a candidate whose map lays a missing item, or whose best program makes and
// brings out a missing item that no map lays, is tried fed too, by manual runs of the map that supplied
// its own stock. A run of a fed attempt, and of the second attempt from an empty chest that a candidate
// whose chest came to be full gets, brings out only what the chest lacks, so that what no list asks
// does not fill the chest (D-952). For a list that asks for meat, the runs of the cook on a map whose
// creatures leave its carcass, and that lets the cook dress it, bring that carcass out beside what their
// program names (D-1352). The runs of the first attempt of a candidate do not depend on the take list, save
// for the carcasses of its meat, so one line of them serves every list whose stock is brought out and that
// asks for the same carcasses; the runs that bring out only what the chest lacks are each list's own. Each
// stock is the one its list would get alone. The steps are given as batches of chunks that do not depend on
// one another, so that `balance/threads.mjs` counts them on worker threads by the same functions. Nothing
// here writes a file or reads the clock.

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
import { keptPieceByPiece } from "../dist/browser/sim/piece-keeping.js";
import { placesTaken } from "../dist/browser/sim/places.js";
import { chestRoom, clipTrip } from "../dist/browser/sim/trip.js";
import { skillsFor, withGiven, withThings } from "./character.mjs";
import { rawListOf, winsCarcass } from "./craftwork.mjs";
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
export function holdsList(chest, list) {
  return coveredPieces(chest, list) === total(list);
}

/** The state with `chest` as the counts of its chest, and `chestPieces` as its pieces where given. */
function withChest(state, chest, chestPieces = state.team.chestPieces) {
  const { team } = state;
  return {
    ...state,
    team: { ...team, chest: { ...team.chest, pieces: chest }, chestPieces },
  };
}

/** The state with `count` pieces of `item`, a kind kept piece by piece, out of its chest, the last first. */
function withoutPieces(state, item, count) {
  const { chest } = state.team;
  const chestPieces = [...state.team.chestPieces];
  let out = 0;
  for (let at = chestPieces.length - 1; at >= 0 && out < count; at -= 1) {
    if (chestPieces[at].kind !== item) continue;
    chestPieces.splice(at, 1);
    out += 1;
  }
  const left = (chest.pieces[item] ?? 0) - out;
  return withChest(state, { ...chest.pieces, [item]: left }, chestPieces);
}

/** The pieces the lists ask together, by item. */
function needOf(...lists) {
  const need = {};
  for (const { item, count } of lists.flat())
    need[item] = (need[item] ?? 0) + count;
  return need;
}

/**
 * The state `sent` to a map run with its bring list cut to what the chest, the take list out of it,
 * lacks of `need`, as that of a player who shortened „Wynieś” (D-952): the rest stays on the map.
 */
function bringingLacked(sent, need) {
  const { pieces } = sent.team.chest;
  const lacked = Object.fromEntries(
    Object.entries(need).map(([item, count]) => [
      item,
      count - (pieces[item] ?? 0),
    ]),
  );
  const bringPlan = clipTrip(sent.run.bringPlan, lacked, Infinity);
  return { ...sent, run: { ...sent.run, bringPlan } };
}

/**
 * One manual map run of the solved map of `source`, from start to its end or to the cap, through the
 * game's functions. The character enters with what `source.given` names, the stone of D-438 or the
 * lantern of the cook (D-1098), put into the chest before `ready` makes it ready for the run. So that no
 * stock ever holds a piece that no run brought out, what of the stone the character does not carry in
 * leaves the chest again, and the lantern, which comes back from the run, leaves it at its end. Where
 * `need` is given, the run brings out only what the chest lacks of it.
 */
function manualRun(
  state,
  source,
  characterId,
  { ready = (given) => given, need } = {},
) {
  const { mapId, given = [] } = source;
  const held = state.team.chest.pieces;
  const supplied = withGiven(
    { chest: held, chestPieces: state.team.chestPieces },
    given,
  );
  const start = ready(
    given.length === 0
      ? state
      : withChest(state, supplied.chest, supplied.chestPieces),
  );
  let { state: sent } = send(start, { mapId, characterId }, LOOP_START_MS);
  for (const { item } of given.filter((each) => !keptPieceByPiece(each.item))) {
    const { pieces } = sent.team.chest;
    const left = Math.min(pieces[item] ?? 0, held[item] ?? 0);
    sent = withChest(sent, { ...pieces, [item]: left });
  }
  if (need !== undefined) sent = bringingLacked(sent, need);
  return given
    .filter(({ item }) => keptPieceByPiece(item))
    .reduce(
      (ended, { item, count }) => withoutPieces(ended, item, count),
      end(advanceMinutes(sent, DEFAULT_CAP_MINUTES).state).state,
    );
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
 * the list or where `maxRuns` runs are made. The run of the n-th seed comes from the n-th seed of the
 * measurement; a run pays no practice, since its map is solved, and its death is left unsettled, for it
 * only costs the run. The runs bring out what the program names, and then one line of them serves every
 * list, or, with `lackedOnly`, only what the chest lacks of the list and of the list „Zabierz” of the
 * program, and then each list has its own line (D-952).
 */
export function stockAttempts({ takes, lackedOnly = false, ...options }) {
  if (!lackedOnly) return lineOfRuns(takes, options);
  const { take: taken } = options.candidate.program.tripPlan;
  return takes.map(
    (take) => lineOfRuns([take], options, needOf(take, taken))[0],
  );
}

/**
 * The attempts of one line of runs on the map of `candidate`, one for each of `takes`, each taken where
 * it ends, the runs stopping once every one has; `need` is what `manualRun` takes.
 */
function lineOfRuns(takes, { candidate, practice, gear, maxRuns }, need) {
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
    state = manualRun({ ...state, lastSeed: runs }, candidate, characterId, {
      need,
    });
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
 * The candidate or the supplier `source` with the carcasses that `list` counts its meat as, those its
 * runs can win, on the list „Wynieś” of its program, each up to the count of `list`, the entries of one
 * carcass added together, since a trip list names an item once (D-1352, D-952); `source` itself where
 * there are none, so that the runs of a list with no meat stay the same.
 */
function bringingCarcasses(source, list) {
  const won = Object.entries(
    needOf(
      list.filter(
        ({ item, forMeat }) =>
          forMeat && winsCarcass(item, source.mapId, archetypeOfSource(source)),
      ),
    ),
  ).map(([item, count]) => ({ item, count }));
  if (won.length === 0) return source;
  const { program } = source;
  const bring = program.tripPlan.bring.map((entry) => ({
    ...entry,
    count: Math.max(
      entry.count,
      won.find(({ item }) => item === entry.item)?.count ?? 0,
    ),
  }));
  const added = won.filter(
    ({ item }) => !bring.some((entry) => entry.item === item),
  );
  const tripPlan = { ...program.tripPlan, bring: [...bring, ...added] };
  return { ...source, program: { ...program, tripPlan } };
}

/**
 * `candidate` as it is tried for the take list `take`: its runs, and those of its supplier, bring out the
 * carcasses of the meat of that list, and the supplier's those of its fill target too, which holds
 * carcasses for meat where the program of the candidate takes meat or a dish of it (D-1352).
 */
function triedFor(candidate, take) {
  const tried = bringingCarcasses(candidate, take);
  const { feed } = tried;
  if (!feed) return tried;
  const filled = rawListOf(candidate.program.tripPlan.take).flatMap((entry) => {
    const target = feed.target.find(({ item }) => item === entry.item);
    return target?.count > 0 ? [{ ...entry, count: target.count }] : [];
  });
  const asked = [...take, ...filled];
  const fed = bringingCarcasses(feed, asked);
  return fed === feed ? tried : { ...tried, feed: fed };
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
    return { state };
  const supplier = stockState(feed, feed.practice ?? practice, gear, runMaps);
  return { state, waiting: supplier.team.characters[0] };
}

/**
 * The runs of a fed attempt on `candidate` (D-477) from `start`, a state and the character that waits,
 * if any: `runOf` makes one run of a source, the candidate or its supplier, by the character of its
 * archetype with the program and ranks of its map, the candidate with the craftsman's things and the
 * dishes its program names made from the chest (D-477, D-1292), seeded by its place among the runs of
 * the attempt, and bringing out only what the chest lacks of `need`; `fill` makes runs of the supplier
 * until the chest holds a list or `maxRuns` of them are made, and says whether it holds the list;
 * `holds` says whether the chest holds a list; `made` gives the state the runs have left and their
 * number.
 */
function fedRuns({ candidate, practice, maxRuns, need }, start) {
  let { state, waiting } = start;
  let runs = 0;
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
    state = manualRun({ ...state, lastSeed: runs }, source, characterId, {
      ready: ready(source),
      need,
    });
  };
  const holds = (list) => holdsList(state.team.chest.pieces, list);
  const fill = (list) => {
    for (let made = 0; made < maxRuns && !holds(list); made += 1)
      runOf(candidate.feed);
    return holds(list);
  };
  return { runOf, holds, fill, made: () => ({ state, runs }) };
}

/**
 * The fed attempt of one take list on `candidate` (D-477, D-952), as `fedAttempts` gives it. Every run brings
 * out only what the chest lacks of the list, the fill target and the list „Zabierz” of the supplier's
 * program together, counted at each run anew, so that no run uses up what the chest keeps of the list.
 */
function fedAttempt(
  { take, ownItems },
  { candidate, practice, gear, maxRuns },
) {
  const { feed } = candidate;
  const need = needOf(take, feed.target, feed.program.tripPlan.take);
  const fed = fedRuns(
    { candidate, practice, maxRuns, need },
    fedStart({ candidate, practice, gear }),
  );
  let candidateRuns = 0;
  while (candidateRuns < maxRuns && !fed.holds(ownItems)) {
    if (fed.holds(feed.target)) {
      fed.runOf(candidate);
      candidateRuns += 1;
    } else if (!fed.fill(feed.target)) break;
  }
  // What the supplier's map lays comes back also where it is an own item of the candidate, for the
  // closing runs eat of it (D-952).
  fed.fill(
    take.filter(
      (entry) => !ownItems.includes(entry) || lays(feed.mapId, entry.item),
    ),
  );
  const { state, runs } = fed.made();
  return {
    ...attemptOf(state, take, runs, candidate.mapId),
    feederMapId: feed.mapId,
  };
}

/**
 * The attempts on one candidate fed by manual runs of its supplier, its `feed`, one for each of `entries`,
 * a take list with its `ownItems`, its entries of the candidate's own items, those of every entry alike in
 * item and count; each attempt in one state with one chest, empty at the start (D-477). While the chest
 * lacks one of the own items: a run of the candidate where the chest holds the fill target of the feed,
 * and else a fill, runs of the supplier up to that target. Then the closing fill, runs of the supplier up
 * to the list's count of every entry other than the own items and of every own item that the supplier's
 * map lays. The candidate's runs, each fill and the closing fill are each at most `maxRuns`, and a fill
 * that ends short of its target ends the candidate's runs. Each run has the program and ranks of its map
 * and is seeded by its place among the runs of the attempt. A run of the candidate goes with its
 * `standing` things, the craftsman's things and the dishes its program names that are made for its map,
 * made from the chest
 * (`withThings`). Gives the attempts in the order of `entries`, each of the shape of an attempt on the
 * candidate's map, with the supplier's map as `feederMapId`.
 */
export function fedAttempts({ entries, ...options }) {
  return entries.map((entry) => fedAttempt(entry, options));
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
export function bestAttempt(attempts, take) {
  return attempts.reduce((best, attempt) =>
    betterStock(attempt, best, take) ? attempt : best,
  );
}

/**
 * The stock of a take list that needs no run, or null where the list needs the runs of the candidates:
 * an empty list is complete with no run; one that takes more places than the chest has, or that no candidate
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
  if (placesTaken(needOf(take)) > BALANCE.chestCapacity) return none;
  if (candidates.length === 0) return none;
  return null;
}

/**
 * The fed attempts the lists of `open` need, by their `nearest` attempts from an empty chest (D-477):
 * for each list that no such attempt completes, each candidate that has a feed and an own item the
 * nearest attempt lacks, as `ownItemsOf` gives it. Gives `{ candidate, at, entry }` for each, in the
 * order of the candidates within a list, `candidate` as `triedFor` gives it, `at` the list's place in
 * `open` and `entry` its `{ take, ownItems }`.
 */
function fedTries(open, nearest, candidates) {
  return open.flatMap((take, at) => {
    if (nearest[at].complete) return [];
    return candidates.flatMap((each) => {
      const candidate = triedFor(each, take);
      const ownItems = ownItemsOf(candidate, take, nearest[at].chest);
      if (!candidate.feed || ownItems.length === 0) return [];
      return [{ candidate, at, entry: { take, ownItems } }];
    });
  });
}

/**
 * The first attempts from an empty chest of every candidate on the lists of `open`, for each candidate
 * its attempts in the order of the lists: the lists that change nothing in what its runs bring out share
 * one chunk, and so do those that ask its runs for the same carcasses (D-1352).
 */
function* firstAttempts(open, candidates, chunkOf) {
  const groups = candidates.flatMap((candidate, order) => {
    const tried = open.map((take) => triedFor(candidate, take));
    const alike = Map.groupBy(open.keys(), (at) =>
      JSON.stringify(tried[at].program.tripPlan.bring),
    );
    return [...alike.values()].map((places) => ({
      order,
      places,
      chunk: chunkOf(
        tried[places[0]],
        places.map((at) => open[at]),
      ),
    }));
  });
  const counted = yield groups.map(({ chunk }) => chunk);
  const attempts = candidates.map(() => []);
  groups.forEach(({ order, places }, index) =>
    places.forEach((at, place) => {
      attempts[order][at] = counted[index][place];
    }),
  );
  return attempts;
}

/**
 * The steps of the attempts from an empty chest for the lists of `open`, returning the best of them for
 * each list: the first attempt of each candidate and then, for a list that none of those holds whole, a
 * second one on each candidate whose chest came to be full, its runs bringing out only what the chest
 * lacks (D-952). `chunkOf` gives the chunk of the attempts of a candidate on the lists given to it.
 */
function* emptyChestSteps(open, candidates, chunkOf) {
  const first = yield* firstAttempts(open, candidates, chunkOf);
  const firstBest = open.map((take, at) =>
    bestAttempt(
      first.map((attempts) => attempts[at]),
      take,
    ),
  );
  const again = candidates.flatMap((candidate, order) =>
    open.flatMap((_, at) =>
      !firstBest[at].complete &&
      chestRoom({ pieces: first[order][at].chest }) === 0
        ? [{ candidate, at }]
        : [],
    ),
  );
  const second =
    again.length === 0
      ? []
      : yield again.map(({ candidate, at }) =>
          chunkOf(triedFor(candidate, open[at]), [open[at]], {
            lackedOnly: true,
          }),
        );
  return open.map((take, at) =>
    bestAttempt(
      [
        firstBest[at],
        ...again.flatMap((each, index) =>
          each.at === at ? [second[index][0]] : [],
        ),
      ],
      take,
    ),
  );
}

/** The chunks of the stock, by name: the functions `stockSteps` asks to be counted. */
export const STOCK_CHUNKS = { stockAttempts, fedAttempts };

/**
 * The steps of the stocks of the take lists `takes`, as `stocksFor` gives them: a generator that yields
 * each batch of chunks that do not depend on one another, `[{ name, args }]` with a name of
 * `STOCK_CHUNKS`, takes back their results in the same order, and returns the stocks in the order of
 * `takes`. First the attempts from an empty chest of each candidate on every list that needs runs, the
 * second ones among them, then the fed attempts.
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
  const chunkOf = (candidate, lists, more) => {
    const { mapId, program, branches, archetype, given } = candidate;
    return {
      name: "stockAttempts",
      args: {
        ...sharedOf(candidate),
        ...more,
        takes: lists,
        candidate: { mapId, program, branches, archetype, given },
      },
    };
  };
  const nearest = yield* emptyChestSteps(open, candidates, chunkOf);
  const tries = fedTries(open, nearest, candidates);
  const fed =
    tries.length === 0
      ? []
      : yield tries.map(({ candidate, entry }) => ({
          name: "fedAttempts",
          args: { ...sharedOf(candidate), candidate, entries: [entry] },
        }));
  const settled = open.map((take, at) =>
    bestAttempt(
      [
        nearest[at],
        ...tries.flatMap((each, index) =>
          each.at === at ? [fed[index][0]] : [],
        ),
      ],
      take,
    ),
  );
  return stocks.map((stock) => stock ?? settled.shift());
}

/** What the generator `steps` returns, as `stockSteps` gives one, each chunk counted in the calling thread. */
export function countedHere(steps) {
  let step = steps.next();
  while (!step.done)
    step = steps.next(
      step.value.map(({ name, args }) => STOCK_CHUNKS[name](args)),
    );
  return step.value;
}

/**
 * The stocks the take lists `takes` are brought out with by manual runs of the solved maps among
 * `candidates` (`{ mapId, program, branches, archetype, practice, given, gear, enchanted, standing, feed
 * }`, each map solved, each program its best, `branches` the passive branches, `gear` the gear and
 * `enchanted` the enchantments it names, `standing` the craftsman's things and the dishes made for its
 * map,
 * `archetype` and `practice` those of the character that runs it, the mage and the `practice` of the
 * options where it names none, and `given` what that character enters the map with beside the chest), one
 * stock for each list in their order, each the one `stockFor` gives for it alone, counted in the calling
 * thread.
 */
export function stocksFor(options) {
  return countedHere(stockSteps(options));
}

/**
 * The stock a take list is brought out with by manual runs of the solved maps among `candidates` (as
 * `stocksFor` takes them): the attempt on one map from an empty chest that holds the whole list in the
 * fewest runs, the earliest of equals. Where no first attempt holds it, a candidate whose chest came to
 * be full has a second one, which brings out only what the chest lacks. Only where none of those holds
 * it, each candidate that has a feed (`{ mapId, program, branches, archetype, practice, given, target }`:
 * its supplier's map, best program and character, as of a candidate, and the list a fill brings the
 * chest to) and that has an own item, as `ownItemsOf` gives it, that the nearest of those attempts
 * lacks, is tried fed too, and the stock is the attempt that comes best of all, those from an empty
 * chest standing first (D-477, D-952). Gives `{ runs, complete, chest, chestPieces, mapId }`, and
 * `feederMapId` where the stock came from a fed attempt; the chest's counts and, beside them, the pieces
 * of the kinds kept piece by piece as those runs made and brought them out, their numbers and wear as
 * they stand. A list that is empty needs no run; one that takes more places than the chest has, or that no map
 * gives, is not complete.
 */
export function stockFor({ take, ...options }) {
  return stocksFor({ ...options, takes: [take] })[0];
}
