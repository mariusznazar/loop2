// The engine of the balance instrument: it runs the game's real simulation outside the browser. It
// imports the built simulation (dist/browser/sim) and copies no number of the game: every value
// comes from the imported functions and data. A map run is stepped with `newMapRun` and
// `stepMinute`, the functions the game itself passes a game minute with, so a seed run here ends as
// it ends in the game (invariant instrument-game-agreement).

import {
  ARCHETYPES,
  CREATED_ARCHETYPE,
} from "../dist/browser/sim/data/archetypes.js";
import {
  backpackCap,
  copyPiece,
  fitsSlot,
} from "../dist/browser/sim/character.js";
import { ACTIONS } from "../dist/browser/sim/data/actions.js";
import { BALANCE } from "../dist/browser/sim/data/balance.js";
import { CAMPFIRE } from "../dist/browser/sim/data/campfire.js";
import { CONDITIONS } from "../dist/browser/sim/data/conditions.js";
import { CREATURES } from "../dist/browser/sim/data/creatures.js";
import { FURNACE } from "../dist/browser/sim/data/furnace.js";
import { GEAR_SLOTS } from "../dist/browser/sim/data/gear.js";
import { ITEMS } from "../dist/browser/sim/data/items.js";
import { MAPS } from "../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../dist/browser/sim/data/skills.js";
import {
  createCharacter,
  newGame,
  programOf,
  setProgram,
} from "../dist/browser/sim/game.js";
import { pieceOfKind } from "../dist/browser/sim/pieces.js";
import { keptPieceByPiece } from "../dist/browser/sim/piece-keeping.js";
import { teamProgram } from "../dist/browser/sim/programs.js";
import { minuteKind } from "../dist/browser/sim/run-record.js";
import { newMapRun, stepMinute } from "../dist/browser/sim/run.js";
import { mapRunEnded } from "../dist/browser/sim/run-end.js";
import { newSkills } from "../dist/browser/sim/skills.js";
import { suppressedOn } from "../dist/browser/sim/surroundings.js";
import { takeTrip, tripLoot } from "../dist/browser/sim/trip.js";

/** A map run still open after this many game minutes ends as a run at the cap. */
export const DEFAULT_CAP_MINUTES = BALANCE.judgingCapMinutes;

/**
 * The moment the instrument gives every game it makes as the moment the game was made: a fixed one,
 * never the clock (invariant balance-instrument-repeatability). No measurement reads it.
 */
export const GAME_MADE_AT_MS = 0;

/**
 * The archetype whose character a map is measured with: the one the map's data name, and
 * `CREATED_ARCHETYPE`, the mage, where they name none or the data have no such map.
 */
export function archetypeOf(mapId) {
  return MAPS[mapId]?.measuredBy ?? CREATED_ARCHETYPE;
}

/** How a map run stands: `solved` after its completion, `death` after its death, else `cap`, still open. */
export function outcomeOf(run) {
  return run.completion ? "solved" : run.death ? "death" : "cap";
}

/** An Understanding that holds everything the data lists, so nothing is discovered in a map run. */
export function fullUnderstanding() {
  return {
    trees: Object.keys(SKILLS),
    actions: Object.keys(ACTIONS),
    conditions: Object.keys(CONDITIONS),
    items: [...Object.keys(ITEMS), CAMPFIRE.id, FURNACE.id],
    creatures: Object.keys(CREATURES),
    archetypes: Object.keys(ARCHETYPES),
  };
}

/**
 * Character skills from a short description: `{ practice: { skillId: n }, ranks: { branchId: n } }`.
 * Every predisposition of `archetype`, the mage where none is given, is present, as in a character
 * of it the game creates, and practice or a rank of another skill is refused. A rank is set as it
 * stands, also one the points of the character would not buy.
 */
export function buildSkills(spec = {}, archetype = CREATED_ARCHETYPE) {
  const skills = newSkills(ARCHETYPES[archetype].predispositions);
  for (const [id, practice] of Object.entries(spec.practice ?? {})) {
    if (!skills[id]) throw new Error(`skills: unknown skill ${id}`);
    skills[id].practice = practice;
  }
  for (const [branchId, rank] of Object.entries(spec.ranks ?? {})) {
    const branch = BRANCHES[branchId];
    if (!branch) throw new Error(`skills: unknown branch ${branchId}`);
    if (!skills[branch.skill])
      throw new Error(
        `skills: the ${archetype} has no skill of the branch ${branchId}`,
      );
    skills[branch.skill].ranks[branchId] = rank;
  }
  return skills;
}

/**
 * The gear of a character from `{ slot: item }` pairs, as the flag `--gear` gives them: each slot
 * must be one of the data's slots and each item one of the data's items that fits that slot. Slots
 * not named stay empty. Throws an error that names what the data lack or what does not fit.
 */
export function buildGear(spec = {}) {
  const gear = {};
  for (const [slot, item] of Object.entries(spec)) {
    if (!Object.hasOwn(GEAR_SLOTS, slot))
      throw new Error(`unknown slot ${slot}`);
    if (!Object.hasOwn(ITEMS, item)) throw new Error(`unknown item ${item}`);
    if (!fitsSlot(item, slot))
      throw new Error(`item ${item} does not fit the slot ${slot}`);
    gear[slot] = item;
  }
  return gear;
}

/** Whether the data has the item and keeps it piece by piece (D-469); an item the data lack is counted by the engine's caller. */
function isKeptPieceByPiece(item) {
  return Object.hasOwn(ITEMS, item) && keptPieceByPiece(item);
}

/**
 * The pieces a chest of counts stands for where it names a kind kept piece by piece by its kind
 * alone (the flags `--chest` and `--gear` and a campaign's gear do): as many pieces as the count,
 * each with the kind's numbers and no wear (D-469). A counted item stands for no piece.
 */
export function piecesOfKinds(counts = {}) {
  return Object.entries(counts).flatMap(([item, count]) =>
    isKeptPieceByPiece(item)
      ? Array.from({ length: count }, () => pieceOfKind(item))
      : [],
  );
}

/**
 * The chest's pieces as a state of the game holds them: the pieces given, copied, or where none are
 * given the pieces the counts stand for. Pieces that part from the counts, in a kind or in how many,
 * are refused, since no state of the game holds such a chest (D-474).
 */
function chestPiecesOf(chest, given) {
  if (given === undefined) return piecesOfKinds(chest);
  const held = {};
  for (const { kind } of given) held[kind] = (held[kind] ?? 0) + 1;
  for (const item of new Set([...Object.keys(chest), ...Object.keys(held)]))
    if (isKeptPieceByPiece(item) && (chest[item] ?? 0) !== (held[item] ?? 0))
      throw new Error(
        `chest: ${chest[item] ?? 0} ${item} counted and ${held[item] ?? 0} pieces held`,
      );
  return given.map(copyPiece);
}

/**
 * The maps that must be solved before the game sends a character to `mapId`, the farthest back
 * first: the map that opens it, the one that opens that one, and so on.
 */
export function prerequisitesOf(mapId) {
  const chain = [];
  let next = MAPS[mapId]?.opensAfter;
  while (next !== undefined && !chain.includes(next)) {
    chain.unshift(next);
    next = MAPS[next]?.opensAfter;
  }
  return chain;
}

/**
 * A game state with one character, a full Understanding and the given program, skills, gear, chest
 * and solved maps: the state every measurement starts from. The skills are those of a new character
 * and the gear is empty where none is given. The character has completed each of the solved maps,
 * as the one character of a game has, so a manual map run of one pays it no practice (D-489) and
 * the game starts its earning loop on one (D-490). A kind kept piece by piece that the gear or the
 * chest names by its kind alone stands as a piece with no wear; `gearPieces` and `chestPieces` give
 * the pieces as a run made them, and the chest's must agree with its counts. The character is of
 * `archetype`, the mage where none is given.
 */
export function makeState({
  program,
  skills,
  gear = {},
  gearPieces = {},
  chest = {},
  chestPieces,
  solvedMaps = [],
  archetype,
} = {}) {
  let state = {
    ...newGame(GAME_MADE_AT_MS),
    understanding: fullUnderstanding(),
  };
  state = createCharacter(state, "Mag", archetype).state;
  const [created] = state.team.characters;
  state = {
    ...state,
    team: {
      ...state.team,
      characters: [
        {
          ...created,
          completedMaps: [...solvedMaps],
          skills: skills ?? created.skills,
          gear: { ...created.gear, ...gear },
          gearPieces: {
            ...created.gearPieces,
            ...Object.fromEntries(
              Object.entries(gear).map(([slot, item]) => [
                slot,
                isKeptPieceByPiece(item)
                  ? copyPiece(gearPieces[slot] ?? pieceOfKind(item))
                  : null,
              ]),
            ),
          },
        },
      ],
      chest: { pieces: { ...chest } },
      chestPieces: chestPiecesOf(chest, chestPieces),
    },
    solvedMaps: [...solvedMaps],
  };
  return program ? setProgram(state, program).state : state;
}

/**
 * The map run's start, made as the game makes it: the layout of the seed, the equipment the take
 * list draws from the chest up to the height of the character's backpack (D-64), the character's
 * gear with its pieces and counts of blows, and the program reduced to the repertoire on the map,
 * less the skills the map suppresses (D-120). The engine and the trace both start a map run through
 * it.
 */
export function startOf(state, mapId, seed, skills) {
  const map = MAPS[mapId];
  if (!map) throw new Error(`run: no map ${mapId}`);
  const [character] = state.team.characters;
  const suppressed = suppressedOn(mapId);
  const program = teamProgram(state).program;
  const equipment = takeTrip(
    program.tripPlan,
    state.team.chest,
    backpackCap({ ...character, skills }, suppressed),
    map,
    state.team.chestPieces,
  );
  const reduced = programOf(state, program, character.id, skills, suppressed);
  const { run, events } = newMapRun(
    map,
    seed,
    reduced,
    { mapId, characterId: character.id },
    {
      traits: { ...character.traits },
      skills,
      backpack: equipment.backpack,
      gear: character.gear,
      wear: character.wear,
      backpackPieces: equipment.backpackPieces,
      gearPieces: character.gearPieces,
      hasNatureEnergy: ARCHETYPES[character.archetypeId].hasNatureEnergy,
    },
  );
  return { map, program, equipment, reduced, run, events };
}

/** What a map run shows beside its end, gathered minute by minute while it is stepped. */
function newObservation(run) {
  return {
    minutesBy: {},
    gatherMinutes: {},
    attackMinutes: [],
    longestStreak: 0,
    firstFire: null,
    firstStreakLoss: null,
    healthAtFirstFire: null,
    minHealth: run.body.health,
    combatDamage: 0,
  };
}

/** Counts the game minute that starts at `before` as the kind of what the character is doing. */
function countMinute(observation, before) {
  const kind = minuteKind(before);
  observation.minutesBy[kind] = (observation.minutesBy[kind] ?? 0) + 1;
  if (kind === "gather" || kind === "patrol") {
    const { resource } = before.current.activity.action;
    observation.gatherMinutes[resource] =
      (observation.gatherMinutes[resource] ?? 0) + 1;
  }
}

/** Takes what the game minute from `before` to `after` showed of the body, the streak, fire and fights. */
function observeMinute(observation, before, after) {
  observation.minHealth = Math.min(observation.minHealth, after.body.health);
  if (before.activeCombat && !after.activeCombat && after.lastCombat?.result)
    observation.combatDamage +=
      before.body.health - after.lastCombat.result.characterHealth;
  observation.longestStreak = Math.max(observation.longestStreak, after.streak);
  if (
    observation.firstStreakLoss === null &&
    before.streak > 0 &&
    after.streak === 0
  )
    observation.firstStreakLoss = after.minute;
  if (
    observation.firstFire === null &&
    (after.campfires.some((campfire) => campfire.minutesLeft > 0) ||
      after.furnace?.minutesLeft > 0)
  ) {
    observation.firstFire = after.minute;
    observation.healthAtFirstFire = after.body.health;
  }
  const attack = after.activeCombat?.attackMinute;
  if (attack !== undefined && attack !== before.activeCombat?.attackMinute)
    observation.attackMinutes.push(attack);
}

/** The pieces a solved map run brings out of its backpack, as the game deposits them in the chest. */
function lootOf(run, equipment, program, map) {
  const loot = tripLoot(
    {
      bringPlan: program.tripPlan.bring,
      character: run.character,
    },
    equipment.chest,
    map,
  );
  return Object.fromEntries(loot.map(({ item, count }) => [item, count]));
}

/**
 * One map run of the explicit `seed`, to its end or to `capMinutes`, of a character of `archetype`,
 * the map's own (`archetypeOf`) where none is given, with a new one's skills where none are given, started with the equipment
 * `chest` gives by the program's take list as a send to a map not yet solved takes it, and with the
 * `gear` given (empty where none is). The maps that open `mapId` count as solved. The Understanding is full, so nothing
 * is discovered and no game minute pauses. Gives how the map run ended, `solved`, `death` with its
 * cause, or `cap`, and what it showed on the way.
 */
export function runOnce(options) {
  const {
    mapId,
    program,
    seed,
    archetype = archetypeOf(mapId),
    skills = buildSkills({}, archetype),
    gear = {},
    gearPieces,
    chest = {},
    chestPieces,
    capMinutes = DEFAULT_CAP_MINUTES,
  } = options;
  const state = makeState({
    program,
    skills,
    gear,
    gearPieces,
    chest,
    chestPieces,
    solvedMaps: prerequisitesOf(mapId),
    archetype,
  });
  const started = startOf(state, mapId, seed, skills);
  const { map, equipment, reduced } = started;
  let run = started.run;
  const observation = newObservation(run);
  while (!mapRunEnded(run) && run.minute < capMinutes) {
    countMinute(observation, run);
    const before = run;
    run = stepMinute(run, map, reduced).run;
    observeMinute(observation, before, run);
  }
  const outcome = outcomeOf(run);
  const entrance = run.tiles.find(
    (tile) =>
      tile.at.q === started.run.character.at.q &&
      tile.at.r === started.run.character.at.r,
  );
  return {
    seed,
    outcome,
    minute: run.minute,
    cause: run.death?.cause ?? null,
    ...observation,
    attacks: observation.attackMinutes.length,
    defeatedAttacks: run.defeatedAttacks,
    health: run.body.health,
    practice: run.practice,
    taken: equipment.backpack,
    takenPieces: equipment.backpackPieces,
    backpack: run.character.backpack,
    backpackPieces: run.character.backpackPieces,
    gear: run.character.gear,
    gearPieces: run.character.gearPieces,
    loot:
      outcome === "solved" ? lootOf(run, equipment, started.program, map) : {},
    entrance: { ...entrance.stock },
    tilesRevealed: run.tiles.filter((tile) => tile.revealed).length,
  };
}

/** The value at fraction `q` of the sorted list, between its neighbours where it falls between them. */
export function quantile(sorted, q) {
  if (sorted.length === 0) return null;
  const position = (sorted.length - 1) * q;
  const low = Math.floor(position);
  const high = Math.ceil(position);
  return sorted[low] + (sorted[high] - sorted[low]) * (position - low);
}

/** The count, the extremes and the tenth, fiftieth and ninetieth percentile of the values, or null for none. */
function distribution(values) {
  const sorted = [...values].sort((a, b) => a - b);
  if (sorted.length === 0) return null;
  return {
    n: sorted.length,
    min: sorted[0],
    p10: Math.round(quantile(sorted, 0.1)),
    median: Math.round(quantile(sorted, 0.5)),
    p90: Math.round(quantile(sorted, 0.9)),
    max: sorted[sorted.length - 1],
  };
}

/** The mean per record of each number the records hold under `read`, an absent one counting as 0. */
export function meanOf(records, read) {
  if (records.length === 0) return {};
  const sum = {};
  for (const record of records)
    for (const [key, value] of Object.entries(read(record)))
      sum[key] = (sum[key] ?? 0) + value;
  return Object.fromEntries(
    Object.entries(sum).map(([key, value]) => [
      key,
      Math.round((value / records.length) * 100) / 100,
    ]),
  );
}

/** The mean of `read` over the list, two decimals, or null for an empty list. */
export function meanNumber(list, read) {
  return list.length === 0
    ? null
    : Math.round(
        (list.reduce((sum, item) => sum + read(item), 0) / list.length) * 100,
      ) / 100;
}

/** The deaths of the results by cause, each with its count and the distribution of its minutes. */
function deathsByCause(results) {
  const minutes = {};
  for (const result of results.filter((each) => each.outcome === "death")) {
    minutes[result.cause] ??= [];
    minutes[result.cause].push(result.minute);
  }
  return Object.fromEntries(
    Object.entries(minutes).map(([cause, list]) => [
      cause,
      { n: list.length, minute: distribution(list) },
    ]),
  );
}

/** The share of all game minutes of the results spent on each kind of minute, in percent. */
function timeShare(results) {
  const total = results.reduce((sum, result) => sum + result.minute, 0);
  if (total === 0) return {};
  const mean = meanOf(results, (result) => result.minutesBy);
  return Object.fromEntries(
    Object.entries(mean).map(([kind, minutes]) => [
      kind,
      Math.round(((minutes * results.length) / total) * 1000) / 10,
    ]),
  );
}

/** The share of `runs` map runs that `solved` of them are, in percent with one decimal, or null for no run. */
export function solvedShareOf(solved, runs) {
  return runs === 0 ? null : Math.round((solved / runs) * 1000) / 10;
}

/**
 * How the map runs of a list of results ended: how many solved, in death and at the cap, the share
 * solved in percent, the distribution of the minutes of the solved ones and the deaths by cause. It
 * reads of a result its outcome, its minute and its cause alone.
 */
export function summarizeEnds(results) {
  const solved = results.filter((result) => result.outcome === "solved");
  return {
    runs: results.length,
    solved: solved.length,
    solvedShare: solvedShareOf(solved.length, results.length),
    solveMinute: distribution(solved.map((result) => result.minute)),
    deaths: deathsByCause(results),
    capped: results.filter((result) => result.outcome === "cap").length,
  };
}

/**
 * The summary of a list of `runOnce` results: how they ended (`summarizeEnds`), the minute of the first
 * fire, and what a solved map run gathered, carried and brought out on average.
 */
export function summarize(results) {
  const solved = results.filter((result) => result.outcome === "solved");
  const withFire = results.filter((result) => result.firstFire !== null);
  return {
    ...summarizeEnds(results),
    firstFire: distribution(withFire.map((result) => result.firstFire)),
    noFire: results.length - withFire.length,
    practicePerSolved: meanOf(solved, (result) => result.practice),
    lootPerSolved: meanOf(solved, (result) => result.loot),
    backpackAtSolve: meanOf(solved, (result) => result.backpack),
    timeShare: timeShare(results),
  };
}

/** `runOnce` for each seed of `options.seeds`, the results in the order of the seeds. */
export function runSeeds(options) {
  const { seeds, ...once } = options;
  return seeds.map((seed) => runOnce({ ...once, seed }));
}

/** `runOnce` for each seed of `options.seeds`, with the summary of the results. */
export function sweep(options) {
  const results = runSeeds(options);
  return { summary: summarize(results), results };
}

/** The whole numbers `from` to `to`, both included. */
export function seedRange(from, to) {
  return Array.from({ length: to - from + 1 }, (_, index) => from + index);
}
