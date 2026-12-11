import { ACTIONS, type ActionDef } from "./data/actions.js";
import { ARCHETYPES, type ArchetypeId } from "./data/archetypes.js";
import { BALANCE } from "./data/balance.js";
import { CAMPFIRE } from "./data/campfire.js";
import { CONDITIONS } from "./data/conditions.js";
import { CREATURES } from "./data/creatures.js";
import { ITEMS, type PieceNumberName } from "./data/items.js";
import { MAPS, type MapDef } from "./data/maps.js";
import { RESOURCES } from "./data/resources.js";
import {
  BRANCHES,
  SKILLS,
  type BranchId,
  type SkillId,
} from "./data/skills.js";
import {
  backpackCap,
  backpackCount,
  fitsSlot,
  gearSlots,
} from "./character.js";
import { GEAR_SLOTS } from "./data/gear.js";
import { HINTS } from "./data/hints.js";
import { actsFirst, isCombatSpell } from "./combat-spells.js";
import { characterName } from "./game.js";
import { hexDistance, offsetToAxial, sameHex } from "./hex.js";
import { combatDamage, combatItem, healsInCombat } from "./program.js";
import { checkProgram, ProgramCheckError } from "./programs.js";
import { keptPieceByPiece, pieceNumberNames, wearLimit } from "./pieces.js";
import { mapRunEnded } from "./run.js";
import { MINUTE_KINDS } from "./run-record.js";
import {
  branchActionAvailable,
  branchRank,
  skillProgress,
  targetItem,
  tierReached,
} from "./skills.js";
import { wrapMost } from "./spells.js";
import { pieceCount } from "./trip.js";
import {
  newUnderstanding,
  skillsOn,
  suppressedOn,
  suppressedPair,
} from "./understanding.js";
import { blowLimit, countedWeaponItems } from "./wear.js";
import type {
  Action,
  Activity,
  ActiveCombat,
  AwayReportLine,
  Backpack,
  Body,
  BurningItem,
  Campfire,
  CampfireId,
  Character,
  CharacterId,
  CharacterSkills,
  Chest,
  CombatCharacterAction,
  CombatCreatureAction,
  CombatExchange,
  CombatOutcome,
  CombatResult,
  CombatVerbKind,
  Completion,
  CompletionSettlement,
  CurrentActivity,
  Death,
  DeathCause,
  DeathSettlement,
  EarningLoop,
  GameMapRun,
  GameState,
  Gear,
  GearPieces,
  Hex,
  ItemId,
  LastCombat,
  LoopStop,
  MapId,
  MapRun,
  MinutesByAction,
  Pace,
  Piece,
  Practice,
  Program,
  ProgramCopy,
  ProgramId,
  ResourceId,
  RuleId,
  RunCharacter,
  RunRecord,
  SavedProgram,
  Team,
  Tile,
  Traits,
  TripEntry,
  Understanding,
  Wear,
  Wrap,
} from "./types.js";

/**
 * The version of the shape of the saved game state. Raise it with every change of the shape: of
 * `GameState` or a type it reaches, of the items of the data, which `Backpack` enumerates, of the
 * slots of the gear of the data, which `Gear` enumerates, and of the ordinary actions of the data,
 * whose kinds are the keys of `minutesByAction` in the record of a manual map run: a new action or a
 * removed one changes those keys. It rises too where the keys stay and an old document still describes
 * a game the rules no longer make: a skill's tree enters the Understanding only with a pair discovered
 * in a minute (D-195), so a game of version 11 in which „Wytwórz” is already discovered would never
 * get the tree of „Opatrywanie małych ran”. Version 13 holds the stone, the rope and the club, the
 * strike as „Uderz — {rzecz}” with a weapon as its target, the blows lost by each kind of weapon, the
 * mark of a broken weapon in a turn of combat and „Napraw” among the kinds of `minutesByAction` (D-144,
 * D-145, D-443). Version 14 holds the pieces of the kinds kept piece by piece beside the counts of the
 * chest and of the backpack of a map run, beside the gear of a character and of a map run and in the
 * result of a combat, and the generator state of the stream of pieces of a map run, and the blows
 * lost by each kind of weapon counted in pieces alone, a kind kept piece by piece wearing at its pieces
 * (D-469, D-471, D-22). Version 15 holds the Otulina of a map run and of the result of an encounter,
 * the nature energy of that result, the flight by „Podmuch” among the results, the turn of the creature
 * lost to „Zawierucha” among the turns, whether the character acted first in the turns of an encounter,
 * with „Rozbłysk”, and the last turn with no action of the creature that this order gives, and „Otul”,
 * „Wyczuj” and „Odnów” among the kinds of `minutesByAction` (D-58, D-141, D-146, D-140, D-379); a game
 * of version 14 in which the first chill is already past would never get „Otul” and its tree (D-121,
 * D-195). Version 16 holds the three verbs that took a target, „Zjedz”, „Zasil” and „Zapal”, each with
 * its item in every program and every action where it stands (D-443, D-401). Version 17 holds the toporek,
 * the item of the first tool, in the backpacks and the chest and as a piece with its shortening and uses
 * (D-469, D-471, D-206). Version 18 holds the hints of the tutorial: those counted as shown and whether
 * the player has brought the hints back (D-482, D-206). Version 19 holds the ninth slot of the gear,
 * „Plecy”, the item „nosidło ze skóry” among the items of the backpacks and the chest, and „Wyrzuć”
 * among the kinds of `minutesByAction` (D-456, D-479, D-484, D-206). Version 20 holds the maps each
 * character has completed itself and, in a manual map run, whether its character had completed the map
 * when it started (D-489, D-490, D-214, D-206). Version 21 holds the conditions of a program rule and of
 * a rule group as one condition or a list of conditions with one connective, brackets among them, and
 * „Mam co najmniej” among the conditions (D-491, D-376, D-206). Version 22 holds the count of the acts
 * that erase a character's judgings, `judgingResets`: the shape of the character holds it (D-463). It
 * rises too because the tiers and the numbers of the dodge branches change what the rules make, so an
 * old document describes a game the rules no longer make (D-206).
 */
export const SAVED_GAME_VERSION = 22;

/** The document the game saves: the version of its shape beside the game state. */
export type SavedGame = { version: number; game: GameState };

/**
 * Why a saved game state does not load: another version of the shape, a character of an archetype
 * the data lacks, or anything else the game state's types, closed lists and data do not admit.
 */
export type SavedGameRefusal = "version" | "archetype" | "shape";

/** The game state a saved document gives, or the reason it gives none. */
export type LoadedGame =
  { ok: true; state: GameState } | { ok: false; reason: SavedGameRefusal };

/** The saved document of a game state: the current version and a copy of the state, shared nowhere. */
export function savedGame(state: GameState): SavedGame {
  // The game state is plain JSON data, so its JSON text copies all of it.
  return {
    version: SAVED_GAME_VERSION,
    game: JSON.parse(JSON.stringify(state)) as GameState,
  };
}

/** What stops the reading of a document it does not admit; every other error is a fault of the code. */
class Refused extends Error {}

/** Stops the reading of a document it does not admit; the load catches it and refuses. */
function refuse(): never {
  throw new Refused("saved game: not admitted");
}

/** An object made by an object literal or JSON.parse: neither a list nor of another prototype. */
function plainObject(value: unknown): object {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    refuse();
  const prototype: unknown = Object.getPrototypeOf(value);
  if (prototype !== Object.prototype && prototype !== null) refuse();
  return value;
}

/** The value of an own data key; an inherited key, an accessor or no key is not admitted. */
function own(object: object, key: string): unknown {
  const descriptor = Object.getOwnPropertyDescriptor(object, key);
  if (!descriptor || !("value" in descriptor)) refuse();
  return descriptor.value as unknown;
}

/** The values of a plain object whose own keys are exactly `keys`, `__proto__` included. */
function fields<K extends string>(
  value: unknown,
  keys: readonly K[],
): Record<K, unknown> {
  const object = plainObject(value);
  const names = Reflect.ownKeys(object);
  if (names.length !== keys.length || !keys.every((key) => names.includes(key)))
    refuse();
  const read = {} as Record<K, unknown>;
  for (const key of keys) read[key] = own(object, key);
  return read;
}

/** The items of a list with no hole and no key besides its indexes and its length. */
function list(value: unknown): unknown[] {
  if (!Array.isArray(value) || Object.getPrototypeOf(value) !== Array.prototype)
    refuse();
  const items: readonly unknown[] = value;
  if (Reflect.ownKeys(items).length !== items.length + 1) refuse();
  return Array.from({ length: items.length }, (_, index) =>
    own(items, String(index)),
  );
}

/** The own keys of a plain object with their values, each key a text. */
function entries(value: unknown): [string, unknown][] {
  const object = plainObject(value);
  return Reflect.ownKeys(object).map((key) => {
    if (typeof key !== "string") refuse();
    return [key, own(object, key)];
  });
}

function text(value: unknown): string {
  if (typeof value !== "string") refuse();
  return value;
}

function flag(value: unknown): boolean {
  if (typeof value !== "boolean") refuse();
  return value;
}

/** A finite number, from `min` up. */
function finite(value: unknown, min = -Infinity): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < min)
    refuse();
  return value;
}

/** A safe integer, such as a coordinate, from `min` up. */
function integer(value: unknown, min = -Infinity): number {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < min)
    refuse();
  return value;
}

/** A count or a game minute: a safe integer from 0 up. */
function count(value: unknown): number {
  return integer(value, 0);
}

/** An identity: a safe integer from 1 up. */
function identity(value: unknown): number {
  return integer(value, 1);
}

/** The state of a generator or a seed: an unsigned 32-bit integer. */
function uint32(value: unknown): number {
  const number = count(value);
  if (number > 0xffffffff) refuse();
  return number;
}

/** An identity written as an object's key, in its one canonical form. */
function identityKey(key: string): number {
  const number = Number(key);
  if (String(number) !== key) refuse();
  return identity(number);
}

/** A key of a closed list of the data or of a type: an own key of `closed`. */
function oneOf<K extends string>(
  value: unknown,
  closed: Readonly<Record<K, unknown>>,
): K {
  if (typeof value !== "string" || !Object.hasOwn(closed, value)) refuse();
  return value as K;
}

/** A list of keys of `closed`, each once. */
function uniqueOf<K extends string>(
  value: unknown,
  closed: Readonly<Record<K, unknown>>,
): K[] {
  const keys = list(value).map((item) => oneOf(item, closed));
  if (new Set(keys).size !== keys.length) refuse();
  return keys;
}

/** A name as the game gives one: no white space around it, not empty. */
function givenName(value: unknown): string {
  const named = text(value);
  if (characterName(named) !== named) refuse();
  return named;
}

/** The value has exactly the keys and the values of `canonical`, at every depth. */
function matches(value: unknown, canonical: unknown): void {
  if (typeof canonical !== "object" || canonical === null) {
    if (value !== canonical) refuse();
  } else if (Array.isArray(canonical)) {
    const items = list(value);
    if (items.length !== canonical.length) refuse();
    items.forEach((item, index) => matches(item, canonical[index]));
  } else {
    const keys = Object.keys(canonical);
    const read = fields(value, keys);
    const expected = canonical as Record<string, unknown>;
    for (const key of keys) matches(read[key], expected[key]);
  }
}

/**
 * A program the existing program check admits as it stands: its closed lists, its numbers on their
 * steps, its identities and its trip counts, safe integers from 1 up (D-181), with no key besides
 * those the check builds.
 */
function program(value: unknown): Program {
  try {
    const checked = checkProgram(value, null);
    matches(value, checked);
    return checked;
  } catch (error) {
    if (error instanceof ProgramCheckError) refuse();
    throw error;
  }
}

/** An action of the closed list, read by the program check as an action of a program rule. */
function action(value: unknown): Action {
  const always = { kind: "always" };
  const [group] = program({
    groups: [
      {
        id: 1,
        name: "",
        condition: always,
        rules: [{ id: 1, condition: always, action: value }],
      },
    ],
    nextGroupId: 2,
    nextRuleId: 2,
    tripPlan: { take: [], bring: [] },
  }).groups;
  return group.rules[0].action;
}

/** A trip list: items of the data, each at most once, each count a safe integer from 1 up (D-181). */
function tripList(value: unknown): TripEntry[] {
  const seen = new Set<ItemId>();
  return list(value).map((entry): TripEntry => {
    const read = fields(entry, ["item", "count"]);
    const item = oneOf(read.item, ITEMS);
    if (seen.has(item)) refuse();
    seen.add(item);
    return { item, count: identity(read.count) };
  });
}

const PACES: readonly number[] = BALANCE.paces;

const DEATH_CAUSES: Record<DeathCause, true> = {
  cold: true,
  hunger: true,
  combat: true,
};

const COMBAT_OUTCOMES: Record<CombatOutcome, true> = {
  creatureDefeated: true,
  characterDied: true,
  creatureDeparted: true,
  characterFled: true,
};

/** The actions only a fight carries out (D-140): no game minute outside one counts to any of them. */
const COMBAT_VERBS: Record<CombatVerbKind, true> = {
  strike: true,
  kick: true,
  dodge: true,
  pressure: true,
  spark: true,
  gust: true,
  gale: true,
};

function isCombatVerb(
  value: Action,
): value is Extract<Action, { kind: CombatVerbKind }> {
  return Object.hasOwn(COMBAT_VERBS, value.kind);
}

/** An action of a turn of the character: an action of combat, or „Załóż”, which takes a turn there. */
function isTurnAction(value: Action): value is CombatCharacterAction["action"] {
  return isCombatVerb(value) || value.kind === "equip";
}

/** The actions that move the character to a neighbouring tile, so their activity holds its target. */
const MOVES: Partial<Record<Action["kind"], true>> = {
  wander: true,
  walkTo: true,
  walkToCampfire: true,
};

/** What the Understanding records as items: the items of the data and the campfire. */
const DISCOVERABLE_ITEMS: Record<ItemId | CampfireId, unknown> = {
  ...ITEMS,
  [CAMPFIRE.id]: CAMPFIRE,
};

const ITEM_IDS = Object.keys(ITEMS) as ItemId[];

function understanding(value: unknown): Understanding {
  const read = fields(value, [
    "trees",
    "actions",
    "conditions",
    "items",
    "creatures",
  ]);
  return {
    trees: uniqueOf(read.trees, SKILLS),
    actions: uniqueOf(read.actions, ACTIONS),
    conditions: uniqueOf(read.conditions, CONDITIONS),
    items: uniqueOf(read.items, DISCOVERABLE_ITEMS),
    creatures: uniqueOf(read.creatures, CREATURES),
  };
}

function traits(value: unknown): Traits {
  const read = fields(value, ["carryingCapacity"]);
  return { carryingCapacity: count(read.carryingCapacity) };
}

/** Pieces by resource, a key absent holding none. */
function pieces(value: unknown): Partial<Record<ResourceId, number>> {
  const held: Partial<Record<ResourceId, number>> = {};
  for (const [key, amount] of entries(value))
    held[oneOf(key, RESOURCES)] = count(amount);
  return held;
}

/** The chest: pieces by item, a key absent holding none, all together within its capacity. */
function chest(value: unknown): Chest {
  const read = fields(value, ["pieces"]);
  const held: Partial<Record<ItemId, number>> = {};
  for (const [key, amount] of entries(read.pieces))
    held[oneOf(key, ITEMS)] = count(amount);
  if (pieceCount(held) > BALANCE.chestCapacity) refuse();
  return { pieces: held };
}

/**
 * Practice by character skill, each skill named holding some, as the effects add it (D-193).
 * Practice gathered on the map `mapId` holds none in a skill that map suppresses, which only the
 * actions of that skill give (D-120); without a map, any skill may be named.
 */
function practice(value: unknown, mapId?: MapId): Practice {
  const suppressed = suppressedOn(mapId);
  const held: Practice = {};
  for (const [key, amount] of entries(value)) {
    const skill = oneOf(key, SKILLS);
    if (suppressed.includes(skill)) refuse();
    held[skill] = identity(amount);
  }
  return held;
}

/**
 * A character's skills (D-191): only skills its archetype predisposes it to, each its practice and
 * the ranks bought of branches of its own tree, each rank from 1 up to the branch's prices, bought
 * only in a tree the Understanding holds, no more points spent than the practice's levels gave, and
 * only at the level of its branch's tier, which the practice of the same record reaches (D-494).
 */
function characterSkills(
  value: unknown,
  archetypeId: ArchetypeId,
  trees: readonly SkillId[],
): CharacterSkills {
  const predispositions: readonly SkillId[] =
    ARCHETYPES[archetypeId].predispositions;
  const skills: CharacterSkills = {};
  for (const [key, entry] of entries(value)) {
    const id = oneOf(key, SKILLS);
    if (!predispositions.includes(id)) refuse();
    const read = fields(entry, ["practice", "ranks"]);
    const ranks: Partial<Record<BranchId, number>> = {};
    for (const [branchKey, rank] of entries(read.ranks)) {
      const branch = oneOf(branchKey, BRANCHES);
      const bought = identity(rank);
      if (
        BRANCHES[branch].skill !== id ||
        bought > BRANCHES[branch].costs.length ||
        !trees.includes(id)
      )
        refuse();
      ranks[branch] = bought;
    }
    skills[id] = { practice: count(read.practice), ranks };
  }
  for (const id of Object.keys(skills) as SkillId[])
    if (skillProgress(skills, id).points < 0) refuse();
  for (const id of Object.keys(BRANCHES) as BranchId[])
    if (branchRank(skills, id) > 0 && !tierReached(skills, id)) refuse();
  return skills;
}

/** Counts by rule identity. */
function ruleCounts(value: unknown): Record<RuleId, number> {
  const counts: Record<RuleId, number> = {};
  for (const [key, ruleCount] of entries(value))
    counts[identityKey(key)] = count(ruleCount);
  return counts;
}

function hex(value: unknown): Hex {
  const read = fields(value, ["q", "r"]);
  return { q: integer(read.q), r: integer(read.r) };
}

/**
 * What the game state names a program or a character by, and what it holds of them: the
 * characters of the team, already read, by their numbers, and the skill trees the Understanding
 * holds.
 */
type Records = {
  nextProgramId: ProgramId;
  listed: ReadonlySet<ProgramId>;
  characters: ReadonlyMap<CharacterId, Character>;
  trees: readonly SkillId[];
  /** The maps solved, read before the map run: the mark of a run and its completion rest on them. */
  solved: readonly MapId[];
};

/** A program number the game gave, the number of a deleted program included (D-165). */
function givenProgram(value: unknown, records: Records): ProgramId {
  const id = identity(value);
  if (id >= records.nextProgramId) refuse();
  return id;
}

function listedProgram(value: unknown, records: Records): ProgramId {
  const id = identity(value);
  if (!records.listed.has(id)) refuse();
  return id;
}

/** Programs by the character of the team they stand for. */
function programsByCharacter(
  value: unknown,
  records: Records,
): Partial<Record<CharacterId, ProgramId>> {
  const byCharacter: Partial<Record<CharacterId, ProgramId>> = {};
  for (const [key, id] of entries(value)) {
    const character = identityKey(key);
    if (!records.characters.has(character)) refuse();
    byCharacter[character] = givenProgram(id, records);
  }
  return byCharacter;
}

/** The player's list of programs: never empty, numbers and names each once, letter case aside. */
function programList(value: unknown, nextProgramId: ProgramId): SavedProgram[] {
  const ids = new Set<ProgramId>();
  const names = new Set<string>();
  const programs = list(value).map((item): SavedProgram => {
    const read = fields(item, ["id", "name", "program", "contentRevision"]);
    const id = identity(read.id);
    const named = givenName(read.name);
    const folded = named.toLowerCase();
    if (id >= nextProgramId || ids.has(id) || names.has(folded)) refuse();
    ids.add(id);
    names.add(folded);
    return {
      id,
      name: named,
      program: program(read.program),
      // Compared with nothing at the load: the count only rises from 0 (D-442, D-386).
      contentRevision: count(read.contentRevision),
    };
  });
  if (programs.length === 0) refuse();
  return programs;
}

/**
 * The uses of the team's one resurrection that are spent, at most the data's count, and the moment
 * the next one returns: no moment with none spent, and a moment with some spent. The game writes the
 * count as it stands at the save time (`withSaveTime`), so the check against the data's count refuses
 * a document only for the uses it has spent at its own moment (D-386); the load itself repairs nothing.
 */
function resurrectionUses(
  spentValue: unknown,
  nextValue: unknown,
): Pick<Team, "resurrectionUsesSpent" | "resurrectionNextReturnAtMs"> {
  const spent = count(spentValue);
  if (spent > BALANCE.resurrectionUses) refuse();
  if ((nextValue === null) !== (spent === 0)) refuse();
  return {
    resurrectionUsesSpent: spent,
    // Any safe integer: the moment is real time of a past death, and no clock is read here (D-386).
    resurrectionNextReturnAtMs: nextValue === null ? null : integer(nextValue),
  };
}

/**
 * The team: its characters, numbers each once and below the next one, its chest with the pieces it
 * keeps, within its capacity, and the uses of its one resurrection that are spent, with the moment the
 * next returns. The chest's counts of the kinds kept piece by piece are the pieces it keeps of them.
 * Each character holds its gear and the pieces of it, which agree with the gear's slots, the slots of
 * the data the player changed, each once, which the game reads against the earning loops once it has
 * read them, the count of its judging resets, a safe integer from 0 (D-463), and the blows lost by each
 * kind of weapon counted in pieces, below the limit of blows its data give (D-145). The maps a
 * character completed are maps of the data, each once, which the game reads against its solved maps
 * once it has read them.
 */
function team(
  value: unknown,
  nextCharacterId: CharacterId,
  trees: readonly SkillId[],
): Team {
  const read = fields(value, [
    "characters",
    "chest",
    "chestPieces",
    "resurrectionUsesSpent",
    "resurrectionNextReturnAtMs",
  ]);
  const ids = new Set<CharacterId>();
  const characters = list(read.characters).map((item): Character => {
    const character = fields(item, [
      "id",
      "name",
      "archetypeId",
      "traits",
      "skills",
      "generation",
      "gear",
      "gearPieces",
      "changedSlots",
      "judgingResets",
      "wear",
      "completedMaps",
    ]);
    const id = identity(character.id);
    if (id >= nextCharacterId || ids.has(id)) refuse();
    ids.add(id);
    const archetypeId = oneOf(character.archetypeId, ARCHETYPES);
    const skills = characterSkills(character.skills, archetypeId, trees);
    const held = gear(character.gear);
    const heldPieces = gearPieces(character.gearPieces);
    agreeGearWithPieces(held, heldPieces);
    return {
      id,
      name: givenName(character.name),
      archetypeId,
      traits: traits(character.traits),
      skills,
      generation: identity(character.generation),
      gear: held,
      gearPieces: heldPieces,
      changedSlots: uniqueOf(character.changedSlots, GEAR_SLOTS),
      judgingResets: count(character.judgingResets),
      wear: wear(character.wear),
      completedMaps: uniqueOf(character.completedMaps, MAPS),
    };
  });
  const kept = chest(read.chest);
  const keptPieces = pieceList(read.chestPieces, BALANCE.chestCapacity);
  agreeCountsWithPieces(kept.pieces, keptPieces);
  return {
    characters,
    chest: kept,
    chestPieces: keptPieces,
    ...resurrectionUses(
      read.resurrectionUsesSpent,
      read.resurrectionNextReturnAtMs,
    ),
  };
}

/** The tiles of a map run: row-major, as many as the map's layout has, each at its place. */
function tiles(value: unknown, map: MapDef): Tile[] {
  const items = list(value);
  if (items.length !== map.width * map.height) refuse();
  return items.map((item, index): Tile => {
    const read = fields(item, [
      "col",
      "row",
      "at",
      "revealed",
      "stepMinutes",
      "stock",
    ]);
    const col = index % map.width;
    const row = Math.floor(index / map.width);
    const at = hex(read.at);
    if (
      read.col !== col ||
      read.row !== row ||
      !sameHex(at, offsetToAxial(col, row))
    )
      refuse();
    return {
      col,
      row,
      at,
      revealed: flag(read.revealed),
      stepMinutes: count(read.stepMinutes),
      stock: pieces(read.stock),
    };
  });
}

function backpack(value: unknown): Backpack {
  const read = fields(value, ITEM_IDS);
  return Object.fromEntries(
    ITEM_IDS.map((item) => [item, count(read[item])]),
  ) as Backpack;
}

const SLOTS = gearSlots();

/**
 * A gear (D-456): each slot of the data present and no other, each holding none or one item of the
 * data that fits the slot's place.
 */
function gear(value: unknown): Gear {
  const read = fields(value, SLOTS);
  const held = {} as Gear;
  for (const slot of SLOTS) {
    if (read[slot] === null) {
      held[slot] = null;
      continue;
    }
    const item = oneOf(read[slot], ITEMS);
    if (!fitsSlot(item, slot)) refuse();
    held[slot] = item;
  }
  return held;
}

/**
 * The least and the most of each number of a piece (D-471): the damage of a blow and the reduction of
 * a shield from 0, the blows and the minutes a piece withstands from 1, since a piece breaks at the
 * blow or the minute that reaches them, the insulation of clothing, a whole percent (D-58), from 0 to
 * 100, and the shortening and the uses of a tool from 1, since a tool shortens by a whole minute at
 * least and breaks at the use that reaches its uses (D-469, D-471).
 */
const PIECE_NUMBER_BOUNDS: Record<
  PieceNumberName,
  { least: number; most: number }
> = {
  damage: { least: 0, most: Number.MAX_SAFE_INTEGER },
  blows: { least: 1, most: Number.MAX_SAFE_INTEGER },
  insulation: { least: 0, most: 100 },
  minutes: { least: 1, most: Number.MAX_SAFE_INTEGER },
  reduction: { least: 0, most: Number.MAX_SAFE_INTEGER },
  shortening: { least: 1, most: Number.MAX_SAFE_INTEGER },
  uses: { least: 1, most: Number.MAX_SAFE_INTEGER },
};

/**
 * A piece (D-469, D-471): of a kind the data mark as kept piece by piece, with exactly the numbers its
 * kind names, each a safe integer within the bounds of that number, and its wear, the blows, the
 * minutes or the uses it has borne, from 0 and below the number it breaks at (`wearLimit`).
 */
function piece(value: unknown): Piece {
  const read = fields(value, ["kind", "numbers", "wear"]);
  const kind = oneOf(read.kind, ITEMS);
  if (!keptPieceByPiece(kind)) refuse();
  const names = pieceNumberNames(kind);
  const given = fields(read.numbers, names);
  const numbers = {} as Piece["numbers"];
  for (const name of names) {
    const { least, most } = PIECE_NUMBER_BOUNDS[name];
    const number = integer(given[name], least);
    if (number > most) refuse();
    numbers[name] = number;
  }
  const wear = count(read.wear);
  if (wear >= wearLimit({ kind, numbers })) refuse();
  return { kind, numbers, wear };
}

/**
 * The pieces of a chest or a backpack, in the order they came into it: a list of pieces, no more of
 * them than `limit`, the chest's capacity or the backpack's height, as each piece counts as one
 * (D-50, D-64). Whether the counts beside them hold them is not compared here.
 */
function pieceList(value: unknown, limit: number): Piece[] {
  const pieces = list(value).map(piece);
  if (pieces.length > limit) refuse();
  return pieces;
}

/**
 * The pieces a gear holds (D-469): each slot of the data present and no other, each holding none or a
 * piece of a kind that fits the slot's place.
 */
function gearPieces(value: unknown): GearPieces {
  const read = fields(value, SLOTS);
  const held = {} as GearPieces;
  for (const slot of SLOTS) {
    if (read[slot] === null) {
      held[slot] = null;
      continue;
    }
    const kept = piece(read[slot]);
    if (!fitsSlot(kept.kind, slot)) refuse();
    held[slot] = kept;
  }
  return held;
}

/**
 * Refuses a holder whose counts and pieces part (D-469): for each kind kept piece by piece the count
 * the holder keeps of it, a key absent holding none, is the number of its pieces of that kind. The
 * count of a kind counted in pieces has no pieces beside it, and a piece of such a kind is refused
 * where the pieces are read.
 */
function agreeCountsWithPieces(
  counts: Partial<Record<ItemId, number>>,
  held: readonly Piece[],
): void {
  for (const item of ITEM_IDS)
    if (
      keptPieceByPiece(item) &&
      (counts[item] ?? 0) !== held.filter((piece) => piece.kind === item).length
    )
      refuse();
}

/**
 * Refuses a gear whose slots and pieces part (D-469): a slot that names a kind kept piece by piece
 * holds a piece of that very kind, and a slot that names a kind counted in pieces, or none, holds
 * none.
 */
function agreeGearWithPieces(items: Gear, held: GearPieces): void {
  for (const slot of SLOTS) {
    const item = items[slot];
    const kept = held[slot];
    if (item !== null && keptPieceByPiece(item)) {
      if (kept === null || kept.kind !== item) refuse();
    } else if (kept !== null) refuse();
  }
}

/**
 * The blows lost by each kind of weapon counted in pieces (D-145, D-471): every such weapon of the data
 * present and no other item, a weapon kept piece by piece included in the no other, each a safe integer
 * from 0 up to one less than the blows the weapon's data give (`blowLimit`), since the blow that reaches
 * the limit breaks the weapon and sets its count to 0. A kind kept piece by piece wears at its pieces,
 * so a count of it is a key the document may not hold.
 */
function wear(value: unknown): Wear {
  const weapons = countedWeaponItems();
  const read = fields(value, weapons);
  const lost = {} as Wear;
  for (const weapon of weapons) {
    const blows = count(read[weapon]);
    if (blows >= blowLimit(weapon)) refuse();
    lost[weapon] = blows;
  }
  return lost;
}

/** A whole number from 1 up to `most`. */
function upTo(value: unknown, most: number): number {
  const number = identity(value);
  if (number > most) refuse();
  return number;
}

const WRAPS: {
  [K in Wrap["kind"]]: (
    value: unknown,
    most: ReturnType<typeof wrapMost>,
  ) => Wrap;
} = {
  timed: (value, most) => {
    const read = fields(value, ["kind", "minutesLeft"]);
    return { kind: "timed", minutesLeft: upTo(read.minutesLeft, most.minutes) };
  },
  lasting: (value, most) => {
    const read = fields(value, ["kind", "blowsLeft"]);
    return { kind: "lasting", blowsLeft: upTo(read.blowsLeft, most.blows) };
  },
};

/**
 * The Otulina that lasts, or none (D-58): its whole minutes left, from 1 up to those a landing „Otul”
 * gives the map run's character, `skills` being its skills, the minutes of the spell's data and of
 * each rank of „Dłuższa otulina” and „Trwała otulina” it bought; or its whole blows left, from 1 up to those of „Druga
 * skóra”, which a character that did not buy it has none of; each form with its own key alone. A map
 * run keeps the skills of its start (D-200), so every Otulina the game casts in it stands within them.
 * On a map `mapId` that suppresses „Otul” there is none, since only „Otul” gives one (D-120).
 */
function wrap(
  value: unknown,
  skills: CharacterSkills,
  mapId: MapId,
): Wrap | null {
  if (value === null) return null;
  if (suppressedPair(mapId, "wrap")) refuse();
  return WRAPS[oneOf(own(plainObject(value), "kind"), WRAPS)](
    value,
    wrapMost(skills),
  );
}

/** Nature energy from 0 up to the cap of the data (invariant nature-energy-range). */
function natureEnergy(value: unknown): number {
  const energy = finite(value, 0);
  if (energy > BALANCE.natureEnergy.max) refuse();
  return energy;
}

function body(value: unknown): Body {
  const read = fields(value, ["temperature", "satiety", "health"]);
  return {
    temperature: finite(read.temperature),
    satiety: finite(read.satiety, 0),
    health: finite(read.health, 0),
  };
}

const ACTIVITIES: { [K in Activity["kind"]]: (value: unknown) => Activity } = {
  wait: (value) => {
    fields(value, ["kind"]);
    return { kind: "wait" };
  },
  rule: (value) => {
    const read = fields(value, ["kind", "ruleId", "action"]);
    return {
      kind: "rule",
      ruleId: identity(read.ruleId),
      action: action(read.action),
    };
  },
};

function activity(value: unknown): Activity {
  return ACTIVITIES[oneOf(own(plainObject(value), "kind"), ACTIVITIES)](value);
}

/**
 * Where the map run stands: its map, its game minute, its tiles, its character's tile and the minute
 * of its completion, null where it has not completed.
 */
type Place = {
  mapId: MapId;
  minute: number;
  onMap: (value: unknown) => Hex;
  at: Hex;
  completedAt: number | null;
};

/**
 * Whether no pick on the map `mapId` starts the action: one whose pair the map suppresses (D-120),
 * and „Dorzuć” where it suppresses lighting a campfire, since „Dorzuć” starts only over a burning
 * one and its end adds to the campfire there, one that burns no more included (D-69, D-71), so it
 * would light there what nothing else could.
 */
function neverPicked(acted: Action, mapId: MapId): boolean {
  return (
    suppressedPair(mapId, acted.kind, targetItem(acted)) ||
    (acted.kind === "feedCampfire" && suppressedPair(mapId, "lightCampfire"))
  );
}

/**
 * The activity going on: started by the map run's minute, one a pick on its map can start, a move
 * heading for a neighbouring tile. A map run completed in the minute in which its activity ended
 * keeps that activity as it finished, so the character of such a move stands on the tile it headed
 * for (D-71, D-386).
 */
function currentActivity(value: unknown, place: Place): CurrentActivity {
  const read = fields(value, [
    "activity",
    "startMinute",
    "endMinute",
    "stepTo",
  ]);
  const doing = activity(read.activity);
  const startMinute = count(read.startMinute);
  const endMinute = count(read.endMinute);
  if (startMinute > place.minute || endMinute <= startMinute) refuse();
  const stepTo = read.stepTo === null ? null : place.onMap(read.stepTo);
  // The pick starts no action of combat outside a fight, so no game minute counts to one; „Załóż” is
  // no such action and goes on as any ordinary one does.
  if (
    doing.kind === "rule" &&
    (isCombatVerb(doing.action) || neverPicked(doing.action, place.mapId))
  )
    refuse();
  const moves = doing.kind === "rule" && MOVES[doing.action.kind] === true;
  if (moves !== (stepTo !== null)) refuse();
  const arrived = endMinute === place.completedAt;
  if (stepTo && hexDistance(stepTo, place.at) !== (arrived ? 0 : 1)) refuse();
  return { activity: doing, startMinute, endMinute, stepTo };
}

/** An attack by its creature and game minutes, none after the map run's minute. */
function attack(read: Record<keyof ActiveCombat, unknown>, minute: number) {
  const attackMinute = count(read.attackMinute);
  const resolveMinute = count(read.resolveMinute);
  if (attackMinute > minute || resolveMinute < attackMinute) refuse();
  return {
    creatureId: oneOf(read.creatureId, CREATURES),
    attackMinute,
    resolveMinute,
  } satisfies ActiveCombat;
}

const COMBAT_KEYS = ["creatureId", "attackMinute", "resolveMinute"] as const;

const CREATURE_ACTIONS: {
  [K in CombatCreatureAction["kind"]]: (value: unknown) => CombatCreatureAction;
} = {
  strike: (value) => {
    const read = fields(value, ["kind", "damage", "characterHealth"]);
    return {
      kind: "strike",
      damage: finite(read.damage, 0),
      characterHealth: finite(read.characterHealth, 0),
    };
  },
  dodge: (value) => {
    fields(value, ["kind"]);
    return { kind: "dodge" };
  },
  lost: (value) => {
    fields(value, ["kind"]);
    return { kind: "lost" };
  },
};

/** Whether an action is a spell of combat whose data give it no damage: „Podmuch” and „Zawierucha” (D-144). */
function spellWithoutDamage(acted: Action): boolean {
  return isCombatSpell(acted.kind) && combatDamage(acted, null) === null;
}

/** Whether an action of combat takes the creature's next turns, by its data: „Zawierucha” (D-140). */
function takesTurns(acted: Action): boolean {
  const effect = (ACTIONS[acted.kind] as ActionDef).combat;
  return effect !== undefined && "losesTurns" in effect;
}

/**
 * A character's action of a combat record: an action of combat or „Załóż”, with the mark of a refill,
 * which only an action that uses an item makes (D-457), the strike and „Ucisk”, the damage of an
 * action that deals none: „Załóż”, „Ucisk” and the spells of combat whose data give no damage,
 * „Podmuch” and „Zawierucha” (D-144), deal 0, and the mark of a broken weapon, which only a strike
 * makes (D-145). An action a branch opens was carried out by a character that bought the branch,
 * `skills` being the skills of the map run's character, and no action whose pair the map `mapId` of
 * the map run suppresses was carried out there (D-120). A turn of „Odskocz” deals damage above 0 only
 * where the map run's character bought a rank of „Kontra” (D-144); the amount is not compared with the ranks.
 */
function characterAction(
  value: unknown,
  skills: CharacterSkills,
  mapId: MapId,
): CombatCharacterAction {
  const read = fields(value, [
    "ruleId",
    "action",
    "refill",
    "damage",
    "creatureHealth",
    "characterHealth",
    "broke",
  ]);
  const acted = action(read.action);
  if (
    !isTurnAction(acted) ||
    !branchActionAvailable(skills, acted.kind) ||
    suppressedPair(mapId, acted.kind, targetItem(acted))
  )
    refuse();
  const refill = flag(read.refill);
  if (refill && combatItem(acted) === null) refuse();
  const damage = finite(read.damage, 0);
  if (
    (acted.kind === "equip" ||
      healsInCombat(acted.kind) ||
      spellWithoutDamage(acted)) &&
    damage !== 0
  )
    refuse();
  if (
    acted.kind === "dodge" &&
    damage > 0 &&
    branchRank(skills, "counter") === 0
  )
    refuse();
  const broke = flag(read.broke);
  if (broke && acted.kind !== "strike") refuse();
  return {
    ruleId: identity(read.ruleId),
    action: acted,
    refill,
    damage,
    creatureHealth: finite(read.creatureHealth, 0),
    characterHealth: finite(read.characterHealth, 0),
    broke,
  };
}

/** A turn of a combat record: the creature's part, or none, and the character's action, or none. */
function exchange(
  value: unknown,
  skills: CharacterSkills,
  mapId: MapId,
): CombatExchange {
  const read = fields(value, ["creatureAction", "characterAction"]);
  const creature = read.creatureAction;
  return {
    creatureAction:
      creature === null
        ? null
        : CREATURE_ACTIONS[
            oneOf(own(plainObject(creature), "kind"), CREATURE_ACTIONS)
          ](creature),
    characterAction:
      read.characterAction === null
        ? null
        : characterAction(read.characterAction, skills, mapId),
  };
}

/**
 * Whether the character acted first in every turn of an encounter: a truth value, true only for a
 * character that bought „Rozbłysk”, `skills` being the skills of the map run's character as its map
 * lets them act (D-140, D-120).
 */
function characterFirst(value: unknown, skills: CharacterSkills): boolean {
  const first = flag(value);
  if (first && !actsFirst(skills)) refuse();
  return first;
}

/**
 * The turns of an encounter: a turn holds no action of the creature only where the character acted
 * first and its own action ended the encounter before the creature's response, beating the creature
 * or fleeing by „Podmuch” (D-140, D-146), so only as the last turn, of a result `creatureDefeated` or
 * `characterFled`, and with an action of the character; and a turn the creature lost stands only in an
 * encounter in which the character cast „Zawierucha”, which takes the creature's next turns (D-140).
 */
function exchanges(
  value: unknown,
  skills: CharacterSkills,
  mapId: MapId,
  first: boolean,
  outcome: CombatOutcome,
): CombatExchange[] {
  const turns = list(value).map((item) => exchange(item, skills, mapId));
  const endedByCharacter =
    first && (outcome === "creatureDefeated" || outcome === "characterFled");
  turns.forEach((turn, index) => {
    if (
      turn.creatureAction === null &&
      (!endedByCharacter ||
        index !== turns.length - 1 ||
        turn.characterAction === null)
    )
      refuse();
  });
  if (
    turns.some((turn) => turn.creatureAction?.kind === "lost") &&
    !turns.some(
      (turn) =>
        turn.characterAction !== null &&
        takesTurns(turn.characterAction.action),
    )
  )
    refuse();
  return turns;
}

/** The kinds of the actions of combat whose data end an encounter in flight: „Podmuch” (D-146). */
const FLIGHTS = (Object.keys(ACTIONS) as Action["kind"][]).filter((kind) => {
  const effect = (ACTIONS[kind] as ActionDef).combat;
  return effect !== undefined && "endsInFlight" in effect;
});

/**
 * The outcome of an encounter on the map `mapId`: one of the closed list, and no flight where the map
 * suppresses every action that ends an encounter in flight (D-146, D-120).
 */
function combatOutcome(value: unknown, mapId: MapId): CombatOutcome {
  const outcome = oneOf(value, COMBAT_OUTCOMES);
  if (
    outcome === "characterFled" &&
    FLIGHTS.every((kind) => suppressedPair(mapId, kind))
  )
    refuse();
  return outcome;
}

/**
 * The result of an encounter of a map run on the map `mapId`, with the gear, the backpack, their
 * pieces, the blows lost, the nature energy and the Otulina its turns left: a gear and its pieces as
 * any gear is read, a backpack and its pieces each within the height of the backpack of the character
 * with the `traits` of the map run's character and the gear the result holds (D-64), and agreeing with
 * its counts, blows below the limits of the data, the practice, the energy and the Otulina as a map
 * run's are read, turns of actions that character may carry out there, by its `skills`, the order of
 * the turns, the character first only with „Rozbłysk” (D-140), and nothing that only a skill the map
 * suppresses gives (D-120).
 */
function combatResult(
  value: unknown,
  mapId: MapId,
  traits: Traits,
  skills: CharacterSkills,
): CombatResult {
  const read = fields(value, [
    "practice",
    "characterHealth",
    "creatureHealth",
    "outcome",
    "characterFirst",
    "exchanges",
    "ruleStarts",
    "gear",
    "backpack",
    "backpackPieces",
    "gearPieces",
    "wear",
    "natureEnergy",
    "wrap",
  ]);
  const held = gear(read.gear);
  const height = backpackCap({ traits, gear: held });
  const left = backpack(read.backpack);
  if (backpackCount(left) > height) refuse();
  const leftPieces = pieceList(read.backpackPieces, height);
  agreeCountsWithPieces(left, leftPieces);
  const heldPieces = gearPieces(read.gearPieces);
  agreeGearWithPieces(held, heldPieces);
  const outcome = combatOutcome(read.outcome, mapId);
  const first = characterFirst(read.characterFirst, skillsOn(skills, mapId));
  return {
    practice: practice(read.practice, mapId),
    characterHealth: finite(read.characterHealth, 0),
    creatureHealth: finite(read.creatureHealth, 0),
    outcome,
    characterFirst: first,
    exchanges: exchanges(read.exchanges, skills, mapId, first, outcome),
    ruleStarts: ruleCounts(read.ruleStarts),
    gear: held,
    backpack: left,
    backpackPieces: leftPieces,
    gearPieces: heldPieces,
    wear: wear(read.wear),
    natureEnergy: natureEnergy(read.natureEnergy),
    wrap: wrap(read.wrap, skills, mapId),
  };
}

function lastCombat(
  value: unknown,
  mapId: MapId,
  minute: number,
  traits: Traits,
  skills: CharacterSkills,
): LastCombat {
  const read = fields(value, [...COMBAT_KEYS, "result"]);
  return {
    ...attack(read, minute),
    result:
      read.result === null
        ? null
        : combatResult(read.result, mapId, traits, skills),
  };
}

/**
 * Refuses the fires that only a skill the map `mapId` suppresses gives (D-120): a campfire that burns
 * where it suppresses lighting a campfire, which an unlit one may stand there without, and a burning
 * item where it suppresses lighting an item.
 */
function agreeFiresWithMap(
  mapId: MapId,
  campfires: readonly Campfire[],
  burningItems: readonly BurningItem[],
): void {
  if (
    suppressedPair(mapId, "lightCampfire") &&
    campfires.some((fire) => fire.minutesLeft > 0)
  )
    refuse();
  if (suppressedPair(mapId, "lightItem") && burningItems.length > 0) refuse();
}

/** The end of a map run, in its game minute: no game minute passes after it. */
function death(value: unknown, minute: number): Death {
  const read = fields(value, ["minute", "cause"]);
  if (read.minute !== minute) refuse();
  return { minute, cause: oneOf(read.cause, DEATH_CAUSES) };
}

function completion(value: unknown, minute: number): Completion {
  const read = fields(value, ["minute"]);
  if (read.minute !== minute) refuse();
  return { minute };
}

/** The copy: its program on the list, or none with the name the deleted program had (D-168). */
function copy(value: unknown, records: Records): ProgramCopy {
  const read = fields(value, ["program", "programId", "deletedName", "base"]);
  const content = program(read.program);
  const base = program(read.base);
  if (read.programId === null)
    return {
      program: content,
      programId: null,
      deletedName: givenName(read.deletedName),
      base,
    };
  if (read.deletedName !== null) refuse();
  return {
    program: content,
    programId: listedProgram(read.programId, records),
    deletedName: null,
    base,
  };
}

/**
 * What completion put in the chest: none before a completion, and at one the frozen bring plan's
 * entries in its order, each at most the count it plans (D-179, D-189). A manual run of a solved map
 * completes by the same rule: it brings its loot out as every other map run does (D-189).
 */
function deposited(
  value: unknown,
  bringPlan: readonly TripEntry[],
  completed: boolean,
): TripEntry[] | null {
  if (value === null) {
    if (completed) refuse();
    return null;
  }
  if (!completed) refuse();
  const put = tripList(value);
  let from = 0;
  for (const entry of put) {
    const at = bringPlan.findIndex(
      (planned, index) => index >= from && planned.item === entry.item,
    );
    if (at < 0 || entry.count > bringPlan[at].count) refuse();
    from = at + 1;
  }
  return put;
}

/**
 * The generation a death that took everything gave: a number from 2 up, as such a death leaves, and
 * later deaths only raise it, so at most the character's current one.
 */
function lostGeneration(value: unknown, currentGeneration: number): number {
  const generation = integer(value, 2);
  if (generation > currentGeneration) refuse();
  return generation;
}

const SETTLEMENTS: {
  [K in DeathSettlement["kind"]]: (
    value: unknown,
    currentGeneration: number,
  ) => DeathSettlement;
} = {
  resurrectionUsed: (value) => {
    const read = fields(value, ["kind", "usesSpent"]);
    // From one, as the death spent one, up to the data's count: a count lowered later refuses only a
    // save with more spent than the new count, the settlement of a death with fewer spent loading as
    // it stands.
    const usesSpent = integer(read.usesSpent, 1);
    if (usesSpent > BALANCE.resurrectionUses) refuse();
    return { kind: "resurrectionUsed", usesSpent };
  },
  progressLost: (value, currentGeneration) => {
    const read = fields(value, ["kind", "generation"]);
    return {
      kind: "progressLost",
      generation: lostGeneration(read.generation, currentGeneration),
    };
  },
  noPractice: (value) => {
    fields(value, ["kind"]);
    return { kind: "noPractice" };
  },
};

/**
 * How a death was settled: none without a death, and at a death one of the closed list, so a death
 * unsettled does not load; a number of a death that took everything up to the current generation of
 * the map run's character.
 */
function deathSettlement(
  value: unknown,
  died: boolean,
  currentGeneration: number,
): DeathSettlement | null {
  if (value === null) {
    if (died) refuse();
    return null;
  }
  if (!died) refuse();
  return SETTLEMENTS[oneOf(own(plainObject(value), "kind"), SETTLEMENTS)](
    value,
    currentGeneration,
  );
}

const COMPLETION_SETTLEMENTS: {
  [K in CompletionSettlement["kind"]]: CompletionSettlement;
} = {
  resurrectionRenewed: { kind: "resurrectionRenewed" },
  resurrectionReady: { kind: "resurrectionReady" },
};

/**
 * How the first completion of a map was settled: none on a run that has no such completion, and on
 * one that has it either none yet, which the next reading of the clock settles, or one of the closed
 * list.
 */
function completionSettlement(
  value: unknown,
  firstSolving: boolean,
): CompletionSettlement | null {
  if (value === null) return null;
  if (!firstSolving) refuse();
  const read = fields(value, ["kind"]);
  return {
    ...COMPLETION_SETTLEMENTS[oneOf(read.kind, COMPLETION_SETTLEMENTS)],
  };
}

/** The keys of a `MapRun`, exactly those of the map run of an earning loop. */
const MAP_RUN_KEYS = [
  "practice",
  "mapId",
  "seed",
  "minute",
  "tiles",
  "character",
  "body",
  "natureEnergy",
  "wrap",
  "campfires",
  "burningItems",
  "current",
  "activeCombat",
  "lastCombat",
  "attackRandom",
  "attackCooldownStart",
  "wanderRandom",
  "gatherRandom",
  "pieceRandom",
  "streak",
  "defeatedAttacks",
  "death",
  "completion",
] as const;

/** The keys of a `GameMapRun`: those of a `MapRun`, its record and the record of its copy. */
const GAME_MAP_RUN_KEYS = [
  ...MAP_RUN_KEYS,
  "longestStreak",
  "minutesByAction",
  "enteredWith",
  "copy",
  "bringPlan",
  "deposited",
  "solvedMapRun",
  "characterCompletedMap",
  "deathSettlement",
  "completionSettlement",
] as const;

/**
 * A `MapRun`, with what the simulation follows in it: its character in the team, with skills its
 * archetype allows and a backpack that holds, all its items together, no more than its height (D-64),
 * every place on its tiles, one campfire a tile, an attack going on only with no activity and before
 * an end, an activity going on until it ends, and an end in its own game minute.
 * It holds nothing that only the actions or the branches of a skill its map suppresses give there
 * (D-120), while its character keeps the skills of its start, those suppressed included.
 */
function plainMapRun(
  read: Record<(typeof MAP_RUN_KEYS)[number], unknown>,
  records: Records,
): MapRun {
  const mapId = oneOf(read.mapId, MAPS);
  const minute = count(read.minute);
  const layout = tiles(read.tiles, MAPS[mapId]);
  const onMap = (at: unknown): Hex => {
    const place = hex(at);
    if (!layout.some((tile) => sameHex(tile.at, place))) refuse();
    return place;
  };

  const carried = fields(read.character, [
    "skills",
    "id",
    "at",
    "traits",
    "backpack",
    "backpackPieces",
    "gear",
    "gearPieces",
    "wear",
  ]);
  const id = identity(carried.id);
  const owner = records.characters.get(id);
  if (owner === undefined) refuse();
  const skills = characterSkills(
    carried.skills,
    owner.archetypeId,
    records.trees,
  );
  const carrying = traits(carried.traits);
  const carriedCounts = backpack(carried.backpack);
  const held = gear(carried.gear);
  const height = backpackCap({ traits: carrying, gear: held });
  if (backpackCount(carriedCounts) > height) refuse();
  const carriedPieces = pieceList(carried.backpackPieces, height);
  agreeCountsWithPieces(carriedCounts, carriedPieces);
  const heldPieces = gearPieces(carried.gearPieces);
  agreeGearWithPieces(held, heldPieces);
  const character: RunCharacter = {
    skills,
    id,
    at: onMap(carried.at),
    traits: carrying,
    backpack: carriedCounts,
    backpackPieces: carriedPieces,
    gear: held,
    gearPieces: heldPieces,
    wear: wear(carried.wear),
  };

  const campfires = list(read.campfires).map((item): Campfire => {
    const fire = fields(item, ["at", "minutesLeft"]);
    return { at: onMap(fire.at), minutesLeft: count(fire.minutesLeft) };
  });
  if (
    campfires.some((fire, index) =>
      campfires.slice(0, index).some((other) => sameHex(other.at, fire.at)),
    )
  )
    refuse();
  const burningItems = list(read.burningItems).map((item): BurningItem => {
    const burning = fields(item, ["item", "at", "minutesLeft"]);
    return {
      item: oneOf(burning.item, ITEMS),
      at: onMap(burning.at),
      minutesLeft: identity(burning.minutesLeft),
    };
  });

  agreeFiresWithMap(mapId, campfires, burningItems);

  const ended: Pick<MapRun, "death" | "completion"> = {
    death: read.death === null ? null : death(read.death, minute),
    completion:
      read.completion === null ? null : completion(read.completion, minute),
  };
  const place: Place = {
    mapId,
    minute,
    onMap,
    at: character.at,
    completedAt: ended.completion?.minute ?? null,
  };
  const current =
    read.current === null ? null : currentActivity(read.current, place);
  const activeCombat =
    read.activeCombat === null
      ? null
      : attack(fields(read.activeCombat, COMBAT_KEYS), minute);
  if (ended.death && ended.completion) refuse();
  const goesOn = !ended.death && !ended.completion;
  if (activeCombat ? current !== null || !goesOn : goesOn && current === null)
    refuse();

  const attackCooldownStart = count(read.attackCooldownStart);
  const streak = count(read.streak);
  if (attackCooldownStart > minute || streak > minute) refuse();

  return {
    practice: practice(read.practice, mapId),
    mapId,
    seed: uint32(read.seed),
    minute,
    tiles: layout,
    character,
    body: body(read.body),
    natureEnergy: natureEnergy(read.natureEnergy),
    wrap: wrap(read.wrap, skills, mapId),
    campfires,
    burningItems,
    current,
    activeCombat,
    lastCombat:
      read.lastCombat === null
        ? null
        : lastCombat(
            read.lastCombat,
            mapId,
            minute,
            character.traits,
            character.skills,
          ),
    attackRandom: uint32(read.attackRandom),
    attackCooldownStart,
    wanderRandom: uint32(read.wanderRandom),
    gatherRandom: uint32(read.gatherRandom),
    pieceRandom: uint32(read.pieceRandom),
    streak,
    defeatedAttacks: count(read.defeatedAttacks),
    ...ended,
  };
}

/**
 * What a manual map run keeps for its end: the longest streak, from the streak going on up to the
 * game minute; a count of game minutes for each kind of the closed list and for no other, summing to
 * the game minute, none counted to an action the run's map suppresses (D-120); and the items the
 * character entered with, read as a trip list is, in the order of the data's items and no more pieces
 * together than the height of the backpack of the run's character (D-64).
 */
function record(
  read: Record<"longestStreak" | "minutesByAction" | "enteredWith", unknown>,
  run: Pick<MapRun, "mapId" | "streak" | "minute" | "character">,
): RunRecord {
  const longestStreak = count(read.longestStreak);
  if (longestStreak < run.streak || longestStreak > run.minute) refuse();
  const counts = fields(read.minutesByAction, MINUTE_KINDS);
  const minutesByAction = {} as MinutesByAction;
  let total = 0;
  for (const kind of MINUTE_KINDS) {
    minutesByAction[kind] = count(counts[kind]);
    if (
      minutesByAction[kind] > 0 &&
      kind !== "wait" &&
      kind !== "combat" &&
      suppressedPair(run.mapId, kind)
    )
      refuse();
    total += minutesByAction[kind];
  }
  if (total !== run.minute) refuse();
  const enteredWith = tripList(read.enteredWith);
  const order = Object.keys(ITEMS);
  const ordered = enteredWith.every(
    (entry, index) =>
      index === 0 ||
      order.indexOf(enteredWith[index - 1].item) < order.indexOf(entry.item),
  );
  const pieces = enteredWith.reduce((sum, entry) => sum + entry.count, 0);
  if (!ordered || pieces > backpackCap(run.character)) refuse();
  return { longestStreak, minutesByAction, enteredWith };
}

/**
 * The manual map run: a `MapRun`, and a deposit only at a completion, out of the frozen bring plan.
 * Its marks say whether the map was solved and whether its character had completed it when the run
 * started: a run that has not completed holds each mark exactly when the solved maps, or the maps its
 * character completed, hold its map, which one manual map run at a time keeps true (D-55); a run that
 * completed has its map among both, whatever its marks. A character completes only a map the game
 * solves, so the character's mark stands only beside the other. A death is
 * settled, so no load settles one; the first completion of a map is settled or not yet, and the next
 * reading of the clock settles one that is not (D-386).
 */
function mapRun(value: unknown, records: Records): GameMapRun {
  const read = fields(value, GAME_MAP_RUN_KEYS);
  const run = plainMapRun(read, records);
  const bringPlan = tripList(read.bringPlan);
  const solvedMapRun = flag(read.solvedMapRun);
  const characterCompletedMap = flag(read.characterCompletedMap);
  if (characterCompletedMap && !solvedMapRun) refuse();
  const owner = records.characters.get(run.character.id)!;
  const mapSolved = records.solved.includes(run.mapId);
  const completedByOwner = owner.completedMaps.includes(run.mapId);
  if (
    run.completion
      ? !mapSolved || !completedByOwner
      : solvedMapRun !== mapSolved || characterCompletedMap !== completedByOwner
  )
    refuse();
  return {
    ...run,
    ...record(read, run),
    copy: copy(read.copy, records),
    bringPlan,
    deposited: deposited(read.deposited, bringPlan, run.completion !== null),
    solvedMapRun,
    characterCompletedMap,
    deathSettlement: deathSettlement(
      read.deathSettlement,
      run.death !== null,
      owner.generation,
    ),
    completionSettlement: completionSettlement(
      read.completionSettlement,
      run.completion !== null && !solvedMapRun,
    ),
  };
}

/**
 * A key of a record by character (D-56): in its canonical form, naming a character of the team that
 * is not among `taken`, the characters the record may not name.
 */
function characterKey(
  key: string,
  records: Records,
  taken: readonly CharacterId[],
): CharacterId {
  const character = identityKey(key);
  if (!records.characters.has(character) || taken.includes(character)) refuse();
  return character;
}

/**
 * The earning loop of `characterId`: its program by the program check, and a `MapRun` that is that
 * character's, goes on (D-241) and stands on a map the character has completed (D-490), since no earning
 * loop's map run adds to those. Completions stand below the number of the map run going on, and the map runs completed
 * in a row with no death between them are whole numbers from 0, not above the loop record, which is not
 * above the completions. All its map runs stand on one map, so the practice it gathered holds none in a
 * skill that map suppresses (D-120).
 */
function earningLoop(
  value: unknown,
  characterId: CharacterId,
  records: Records,
): EarningLoop {
  const read = fields(value, [
    "program",
    "run",
    "runNumber",
    "completed",
    "inARow",
    "loopRecord",
    "practice",
  ]);
  const run = plainMapRun(fields(read.run, MAP_RUN_KEYS), records);
  if (
    run.character.id !== characterId ||
    mapRunEnded(run) ||
    !records.characters.get(characterId)!.completedMaps.includes(run.mapId)
  )
    refuse();
  const runNumber = identity(read.runNumber);
  const completed = count(read.completed);
  if (completed >= runNumber) refuse();
  const inARow = count(read.inARow);
  const loopRecord = count(read.loopRecord);
  if (inARow > loopRecord || loopRecord > completed) refuse();
  return {
    program: program(read.program),
    run,
    runNumber,
    completed,
    inARow,
    loopRecord,
    practice: practice(read.practice, run.mapId),
  };
}

/** The earning loops by character, none of them the character of the manual map run. */
function earningLoops(
  value: unknown,
  records: Records,
  manual: readonly CharacterId[],
): GameState["loops"] {
  const loops: GameState["loops"] = {};
  for (const [key, loop] of entries(value)) {
    const character = characterKey(key, records, manual);
    loops[character] = earningLoop(loop, character, records);
  }
  return loops;
}

/** What each stopped earning loop paid, by character; such a character has no earning loop and no manual map run. */
function stoppedLoops(
  value: unknown,
  records: Records,
  busy: readonly CharacterId[],
): GameState["stoppedLoops"] {
  const stopped: GameState["stoppedLoops"] = {};
  for (const [key, paid] of entries(value))
    stopped[characterKey(key, records, busy)] = practice(paid);
  return stopped;
}

/** A character's change of the chest: items of the data, each a non-zero safe integer. */
function chestChange(value: unknown): AwayReportLine["chest"] {
  const change: AwayReportLine["chest"] = {};
  for (const [key, amount] of entries(value)) {
    const item = oneOf(key, ITEMS);
    const pieces = integer(amount);
    if (pieces === 0) refuse();
    change[item] = pieces;
  }
  return change;
}

function loopStop(value: unknown, currentGeneration: number): LoopStop | null {
  if (value === null) return null;
  const read = fields(value, ["generation", "away"]);
  return {
    generation: lostGeneration(read.generation, currentGeneration),
    away: flag(read.away),
  };
}

/**
 * A line of the report: of a character of the team, a line that is open or stopped in a catch-up
 * holding a minute at least, as only a stop in the open game goes without one.
 */
function reportLine(value: unknown, records: Records): AwayReportLine {
  const read = fields(value, [
    "characterId",
    "minutes",
    "chest",
    "resurrectionUsed",
    "stop",
  ]);
  const characterId = identity(read.characterId);
  const character = records.characters.get(characterId);
  if (character === undefined) refuse();
  const minutes = count(read.minutes);
  const stop = loopStop(read.stop, character.generation);
  if (minutes === 0 && (stop === null || stop.away)) refuse();
  return {
    characterId,
    minutes,
    chest: chestChange(read.chest),
    resurrectionUsed: flag(read.resurrectionUsed),
    stop,
  };
}

/** The report: its lines, at most one of them open for a character. */
function awayReport(value: unknown, records: Records): AwayReportLine[] {
  const lines = list(value).map((line) => reportLine(line, records));
  const open = lines
    .filter((line) => line.stop === null)
    .map((line) => line.characterId);
  if (new Set(open).size !== open.length) refuse();
  return lines;
}

const GAME_KEYS = [
  "programs",
  "nextProgramId",
  "pickedPrograms",
  "lastUsedPrograms",
  "lastEnteredProgram",
  "understanding",
  "ruleCounts",
  "countsProgram",
  "team",
  "nextCharacterId",
  "run",
  "lastSeed",
  "paused",
  "solvedMaps",
  "pace",
  "discovery",
  "realMsCarry",
  "loops",
  "stoppedLoops",
  "awayReport",
  "saveTimeMs",
  "madeAtMs",
  "hints",
] as const;

/**
 * The hints of the tutorial of a game (D-482): those counted as shown, identifiers of the data's
 * hints, each at most once, in the order they were counted, and whether the player has brought the
 * hints back.
 */
function hints(value: unknown): GameState["hints"] {
  const read = fields(value, ["shown", "restored"]);
  return { shown: uniqueOf(read.shown, HINTS), restored: flag(read.restored) };
}

/**
 * The game state of a document, every key read and checked. The counts stand beside the rules of
 * the copy during a map run and beside the rules of the program they name after „Zakończ”, and are
 * none otherwise; without a map run nothing is paused, held as a discovery or carried. The save time
 * is a safe integer of any sign, as the moment the next use returns is: every document is stamped, and a device
 * clock set before 1970 is the player's own, so a save the game wrote is never refused for it. The
 * Understanding holds at least what a new game's holds (D-118): a document whose Understanding lacks
 * the condition „Zawsze” or the action „Eksploruj” is of a shape the game does not admit.
 */
function game(value: unknown): GameState {
  const read = fields(value, GAME_KEYS);
  const known = understanding(read.understanding);
  const atStart = newUnderstanding();
  if (
    !atStart.conditions.every((kind) => known.conditions.includes(kind)) ||
    !atStart.actions.every((kind) => known.actions.includes(kind))
  )
    refuse();
  const nextProgramId = identity(read.nextProgramId);
  const programs = programList(read.programs, nextProgramId);
  const nextCharacterId = identity(read.nextCharacterId);
  const theTeam = team(read.team, nextCharacterId, known.trees);
  const solvedMaps = uniqueOf(read.solvedMaps, MAPS);
  // A character completes a map in a map run of this game, which solves it for the game too.
  if (
    theTeam.characters.some((character) =>
      character.completedMaps.some((mapId) => !solvedMaps.includes(mapId)),
    )
  )
    refuse();
  const records: Records = {
    solved: solvedMaps,
    nextProgramId,
    listed: new Set(programs.map((saved) => saved.id)),
    characters: new Map(
      theTeam.characters.map((character) => [character.id, character]),
    ),
    trees: known.trees,
  };
  const run = read.run === null ? null : mapRun(read.run, records);

  const counts = read.ruleCounts === null ? null : ruleCounts(read.ruleCounts);
  const countsProgram =
    read.countsProgram === null
      ? null
      : listedProgram(read.countsProgram, records);
  if (run && countsProgram !== null) refuse();
  const counted =
    run?.copy.program ??
    programs.find((saved) => saved.id === countsProgram)?.program;
  if ((counts === null) !== (counted === undefined)) refuse();
  if (counts && counted) {
    const ruleIds = counted.groups.flatMap((group) =>
      group.rules.map((rule) => String(rule.id)),
    );
    const keys = Object.keys(counts);
    if (
      keys.length !== ruleIds.length ||
      !ruleIds.every((id) => keys.includes(id))
    )
      refuse();
  }

  const discovery =
    read.discovery === null ? null : understanding(read.discovery);
  const paused = flag(read.paused);
  const realMsCarry = finite(read.realMsCarry, 0);
  if (realMsCarry >= 1000) refuse();
  if (!run && (paused || discovery !== null || realMsCarry !== 0)) refuse();
  if (!PACES.includes(read.pace as number)) refuse();

  const manual = run ? [run.character.id] : [];
  const loops = earningLoops(read.loops, records, manual);
  const looping = Object.keys(loops).map(Number);
  // The slots the player changed are marked against an earning loop's map run going on (D-460).
  if (
    theTeam.characters.some(
      (character) =>
        character.changedSlots.length > 0 && !looping.includes(character.id),
    )
  )
    refuse();

  return {
    programs,
    nextProgramId,
    pickedPrograms: programsByCharacter(read.pickedPrograms, records),
    lastUsedPrograms: programsByCharacter(read.lastUsedPrograms, records),
    lastEnteredProgram:
      read.lastEnteredProgram === null
        ? null
        : givenProgram(read.lastEnteredProgram, records),
    understanding: known,
    ruleCounts: counts,
    countsProgram,
    team: theTeam,
    nextCharacterId,
    run,
    lastSeed: uint32(read.lastSeed),
    // A map run that goes on comes back paused, and one that ended as it ended (D-212).
    paused: run !== null && !mapRunEnded(run) ? true : paused,
    solvedMaps,
    pace: read.pace as Pace,
    discovery,
    realMsCarry,
    loops,
    stoppedLoops: stoppedLoops(read.stoppedLoops, records, [
      ...manual,
      ...looping,
    ]),
    awayReport: awayReport(read.awayReport, records),
    saveTimeMs: integer(read.saveTimeMs),
    // Any safe integer, like the save time: the browser's clock when the game was made, compared with
    // no clock here (D-386).
    madeAtMs: integer(read.madeAtMs),
    hints: hints(read.hints),
  };
}

/** The version of a plain object's own `version` that is a safe integer, else null. */
function versionOf(value: unknown): number | null {
  try {
    const version = own(plainObject(value), "version");
    return typeof version === "number" && Number.isSafeInteger(version)
      ? version
      : null;
  } catch (error) {
    if (error instanceof Refused) return null;
    throw error;
  }
}

/** Whether the team's list of characters is readable and names an archetype the data lacks. */
function namesAbsentArchetype(value: unknown): boolean {
  try {
    const saved = plainObject(value);
    const theTeam = own(plainObject(own(saved, "game")), "team");
    return list(own(plainObject(theTeam), "characters")).some((character) => {
      const archetypeId =
        typeof character === "object" && character !== null
          ? (Object.getOwnPropertyDescriptor(character, "archetypeId")
              ?.value as unknown)
          : undefined;
      return (
        typeof archetypeId === "string" &&
        !Object.hasOwn(ARCHETYPES, archetypeId)
      );
    });
  } catch (error) {
    if (error instanceof Refused) return false;
    throw error;
  }
}

/**
 * The keys of a saved document: the version and the game, and, in the `save` the server hands
 * back, the revision it gave the save, a positive safe integer the game state does not hold.
 */
function savedDocument(value: unknown): Record<"version" | "game", unknown> {
  const keys = Reflect.ownKeys(plainObject(value));
  if (!keys.includes("revision")) return fields(value, ["version", "game"]);
  const read = fields(value, ["version", "revision", "game"]);
  identity(read.revision);
  return read;
}

/**
 * The game state of a saved document, the `save` the server hands back with its revision or a
 * document kept in page memory, or the reason it gives none, in this order: no object with a whole `version` is `shape`;
 * another version than the current one is `version`; a readable team naming an archetype the data
 * lacks is `archetype`; anything else the game state's types, closed lists and data do not admit
 * is `shape`. A map run that goes on comes back paused at its game minute, pace and carried real
 * time, and one that ended as it ended; no real time enters the load. No value a document can hold
 * makes it throw; an error of this code is no refusal and leaves it as the error it is (D-213). It
 * changes nothing passed to it and shares nothing with it.
 */
export function loadSavedGame(value: unknown): LoadedGame {
  const version = versionOf(value);
  if (version === null) return { ok: false, reason: "shape" };
  if (version !== SAVED_GAME_VERSION) return { ok: false, reason: "version" };
  if (namesAbsentArchetype(value)) return { ok: false, reason: "archetype" };
  try {
    return { ok: true, state: game(savedDocument(value).game) };
  } catch (error) {
    if (error instanceof Refused) return { ok: false, reason: "shape" };
    throw error;
  }
}
