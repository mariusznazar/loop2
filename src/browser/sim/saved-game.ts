import { isCombatVerb, movesCharacter } from "./action-kinds.js";
import { ACTIONS } from "./data/actions.js";
import { ARCHETYPES, type ArchetypeId } from "./data/archetypes.js";
import { BALANCE } from "./data/balance.js";
import { CONDITIONS } from "./data/conditions.js";
import { type CreatureDef, CREATURES } from "./data/creatures.js";
import { ENCHANTMENTS } from "./data/enchanting.js";
import { ITEMS, type PieceNumberName, type ItemId } from "./data/items.js";
import { MAPS, type MapId } from "./data/maps.js";
import { type MapDef } from "./data/map-defs.js";
import { RESOURCES, type ResourceId } from "./data/resources.js";
import {
  BRANCHES,
  SKILLS,
  type BranchId,
  type SkillId,
} from "./data/skills.js";
import { fitsSlot, gearSlots } from "./character.js";
import { GEAR_SLOTS, type GearSlot } from "./data/gear.js";
import { HINTS } from "./data/hints.js";
import {
  hasExactKeys,
  isPlainObject,
  listWithoutHoles,
  ownData,
} from "./document-checks.js";
import { FAULT_WAIT_MS } from "./fault-marks.js";
import { characterName } from "./game.js";
import { hexDistance, offsetToAxial, sameHex } from "./hex.js";
import { CAMP, journeyStanding, journeyTile } from "./journey-tiles.js";
import {
  isRevealed,
  readJourneyWorld,
  saveJourneyWorld,
  type JourneyWorld,
  type SavedJourneyWorld,
} from "./journey-world.js";
import {
  allowedResources,
  checkAction,
  checkStoredFunctionContent,
  checkStoredLoopProgram,
  checkStoredProgram,
  ProgramCheckError,
} from "./program-check.js";
import {
  COMPOSED_NUMBER_BOUND,
  expandedProgram,
  innerRuleOf,
} from "./program-functions.js";
import { rulesOfRound } from "./combat-rules.js";
import { actionsOfEffect } from "./skills.js";
import {
  pieceNumberNames,
  takesEnchantment,
  wearLimit,
  type Enchantment,
  type Piece,
} from "./pieces.js";
import { keptPieceByPiece } from "./piece-keeping.js";
import { mapRunEnded } from "./run-end.js";
import { MINUTE_KINDS } from "./run-record.js";
import { DISCOVERABLE_ITEMS, newUnderstanding } from "./understanding.js";
import { countedWeaponItems } from "./wear.js";
import type {
  Action,
  Activity,
  ActiveCombat,
  ArchetypeFigure,
  AwayReportLine,
  Backpack,
  Body,
  BurningItem,
  Camp,
  CampCharacter,
  Campfire,
  CampReportLine,
  CampStop,
  Character,
  CharacterId,
  CharacterSkills,
  Chest,
  CombatCharacterAction,
  CombatCreatureAction,
  CombatCreatureEffects,
  CombatDefence,
  CombatExchange,
  CombatOutcome,
  CombatReaction,
  CombatResult,
  CombatStrength,
  Completion,
  CompletionSettlement,
  CurrentActivity,
  Death,
  DeathCause,
  DeathSettlement,
  EarningLoop,
  FunctionId,
  Furnace,
  GameJourney,
  GameMapRun,
  GameState,
  Gear,
  GearPieces,
  Hex,
  JourneyPace,
  KnowledgeSeen,
  LastCombat,
  LoopStage,
  LoopStop,
  LoopWait,
  LoopWaited,
  MapRun,
  MinutesByAction,
  OutingRun,
  Pace,
  Practice,
  Program,
  ProgramCopy,
  ProgramFunction,
  ProgramId,
  ProgramKind,
  RuleFaultReason,
  RuleFaults,
  RuleId,
  RunBody,
  RunCharacter,
  RunRecord,
  SavedProgram,
  Team,
  Tile,
  TripEntry,
  Understanding,
  WarmMeal,
  WeaponPower,
  Wear,
  WorkingDish,
  Wrap,
} from "./types.js";
import type { Traits } from "./data/traits.js";

/**
 * The version of the shape of the saved game state. Raise it with every change of the shape: of
 * `GameState` or a type it reaches, of the items of the data, which `Backpack` enumerates, of the
 * slots of the gear of the data, which `Gear` enumerates, and of the ordinary actions of the data,
 * whose kinds are the keys of `minutesByAction` in the record of a manual map run: a new action or a
 * removed one changes those keys. It rises too where the keys stay and an old document still describes
 * a game the rules no longer make: a skill's tree enters the Understanding only with a pair discovered
 * in a minute (D-195), so an old game in which „Wytwórz” is already discovered would never get the
 * tree of „Opatrywanie małych ran”.
 */
export const SAVED_GAME_VERSION = 56;

/** The game state as JSON holds it: the world of a journey in its saved form (D-1168), the rest as it is. */
export type SavedGameState = Omit<GameState, "journey"> & {
  journey?: Omit<GameJourney, "world"> & { world: SavedJourneyWorld };
};

/** The document the game saves: the version of its shape beside the game state. */
export type SavedGame = { version: number; game: SavedGameState };

/**
 * Why a saved game state does not load: another version of the shape, a character of an archetype
 * the data lacks, or a document otherwise badly formed, or whose game cannot go on (D-213).
 */
export type SavedGameRefusal = "version" | "archetype" | "shape";

/** The game state a saved document gives, or the reason it gives none. */
export type LoadedGame =
  { ok: true; state: GameState } | { ok: false; reason: SavedGameRefusal };

/** The saved document of a game state: the current version and a copy of the state, shared nowhere. */
export function savedGame(state: GameState): SavedGame {
  const { journey, ...rest } = state;
  const game: SavedGameState = {
    ...rest,
    ...(journey && {
      journey: { ...journey, world: saveJourneyWorld(journey.world) },
    }),
  };
  // With the world in its saved form the game state is plain JSON data, so its JSON text copies all of it.
  return {
    version: SAVED_GAME_VERSION,
    game: JSON.parse(JSON.stringify(game)) as SavedGameState,
  };
}

/** What stops the reading of a document it does not admit; every other error is a fault of the code. */
class Refused extends Error {}

/** Stops the reading of a document it does not admit; the load catches it and refuses. */
function refuse(): never {
  throw new Refused("saved game: not admitted");
}

/**
 * Runs one of this file's checks for a reader of its own: what the check gives, or nothing where it
 * refuses. Every other error is a fault of the code and passes through (D-213).
 */
export function orNothing<T>(check: () => T): T | undefined {
  try {
    return check();
  } catch (error) {
    if (error instanceof Refused) return undefined;
    throw error;
  }
}

/** An object made by an object literal or JSON.parse: neither a list nor of another prototype. */
function plainObject(value: unknown): object {
  if (!isPlainObject(value)) refuse();
  return value;
}

/** The value of an own data key; an inherited key, an accessor or no key is not admitted. */
function own(object: object, key: string): unknown {
  const read = ownData(object, key);
  if (!read) refuse();
  return read.value;
}

/** The values of a plain object whose own keys are exactly `keys`, `__proto__` included. */
function fields<K extends string>(
  value: unknown,
  keys: readonly K[],
): Record<K, unknown> {
  const object = plainObject(value);
  if (!hasExactKeys(object, keys)) refuse();
  const read = {} as Record<K, unknown>;
  for (const key of keys) read[key] = own(object, key);
  return read;
}

/** The items of a list with no hole and no key besides its indexes and its length. */
function list(value: unknown): unknown[] {
  const items = listWithoutHoles(value);
  if (!items) refuse();
  return items;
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
export function finite(value: unknown, min = -Infinity): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < min)
    refuse();
  return value;
}

/** A safe integer, such as a coordinate, from `min` up. */
export function integer(value: unknown, min = -Infinity): number {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < min)
    refuse();
  return value;
}

/** A count or a game minute: a safe integer from 0 up. */
export function count(value: unknown): number {
  return integer(value, 0);
}

/** The scaled real time not yet a game minute, in milliseconds: from 0 and below 1000. */
function carriedMs(value: unknown): number {
  const ms = finite(value, 0);
  if (ms >= 1000) refuse();
  return ms;
}

/** An identity: a safe integer from 1 up. */
export function identity(value: unknown): number {
  return integer(value, 1);
}

/** The state of a generator or a seed: an unsigned 32-bit integer. */
export function uint32(value: unknown): number {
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

/**
 * The number of a rule: an identity, or the negative number a rule of a function has inside one use of
 * it, composed of two identities each below its bound (`innerRuleId`).
 */
function ruleNumber(value: unknown): RuleId {
  const number = integer(value);
  const composed = innerRuleOf(number);
  if (composed === null) return identity(number);
  for (const part of [composed.user, composed.inner])
    if (part < 1 || part >= COMPOSED_NUMBER_BOUND) refuse();
  return number;
}

/** The number of a rule written as an object's key, in its one canonical form. */
function ruleKey(key: string): RuleId {
  const number = Number(key);
  if (String(number) !== key) refuse();
  return ruleNumber(number);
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
export function givenName(value: unknown): string {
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

/** The resources of the program check without a map run: those of any map. */
const RESOURCES_OF_ANY_MAP = allowedResources(null);

/**
 * What `check`, one of the program check, builds of a value it admits as it stands; `matches` refuses
 * the key the check would drop.
 */
function admitted<T>(value: unknown, check: (value: unknown) => T): T {
  try {
    const checked = check(value);
    matches(value, checked);
    return checked;
  } catch (error) {
    if (error instanceof ProgramCheckError) refuse();
    throw error;
  }
}

/**
 * A program the program check admits as it stands, its conditions read as stored, by type and
 * identifier and not against today's range, step and fitting of the data (D-213), with its trip
 * counts safe integers from 1 up (D-181) and no key besides those the check builds. A well-formed
 * gone part (D-547) is admitted in a program and a function and nowhere else in the document. A camp
 * program holds nothing outside the camp's closed lists and an empty trip plan. A rule may use those of
 * `functions` that are of the program's kind (D-1146).
 */
function program(
  value: unknown,
  kind: ProgramKind,
  functions: readonly ProgramFunction[] | undefined,
): Program {
  return admitted(value, (held) => checkStoredProgram(held, kind, functions));
}

/** An action of the closed list, read by the program check as an action of a program rule. */
function action(value: unknown): Action {
  return admitted(value, (held) => checkAction(held, RESOURCES_OF_ANY_MAP));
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
const JOURNEY_PACES: readonly number[] = BALANCE.journeyPaces;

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

/** An action of a turn of the character: an action of combat, or „Załóż”, which takes a turn there. */
function isTurnAction(value: Action): value is CombatCharacterAction["action"] {
  return isCombatVerb(value) || value.kind === "equip";
}

const WEAPON_POWERS: Record<WeaponPower, true> = {
  flame: true,
  ember: true,
  frost: true,
};

const ITEM_IDS = Object.keys(ITEMS) as ItemId[];

function understanding(value: unknown): Understanding {
  const read = fields(value, [
    "trees",
    "actions",
    "conditions",
    "items",
    "creatures",
    "archetypes",
  ]);
  return {
    trees: uniqueOf(read.trees, SKILLS),
    actions: uniqueOf(read.actions, ACTIONS),
    conditions: uniqueOf(read.conditions, CONDITIONS),
    items: uniqueOf(read.items, DISCOVERABLE_ITEMS),
    creatures: uniqueOf(read.creatures, CREATURES),
    archetypes: uniqueOf(read.archetypes, ARCHETYPES),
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

/**
 * The chest: pieces by item, a key absent holding none. Its capacity is kept by the move that fills
 * it, so a chest above it loads as it stands (D-386).
 */
function chest(value: unknown): Chest {
  const read = fields(value, ["pieces"]);
  return { pieces: byItem(read.pieces, count) };
}

/** Practice by character skill, each skill named holding some, as a key absent holds none (D-193). */
function practice(value: unknown): Practice {
  const held: Practice = {};
  for (const [key, amount] of entries(value))
    held[oneOf(key, SKILLS)] = identity(amount);
  return held;
}

/** The entry of the skill `id`: its practice and the ranks of the branches of its own tree. */
export function skillEntry(
  value: unknown,
  id: SkillId,
): NonNullable<CharacterSkills[SkillId]> {
  const read = fields(value, ["practice", "ranks"]);
  const ranks: Partial<Record<BranchId, number>> = {};
  for (const [key, rank] of entries(read.ranks)) {
    const branch = oneOf(key, BRANCHES);
    if (BRANCHES[branch].skill !== id) refuse();
    ranks[branch] = identity(rank);
  }
  return { practice: count(read.practice), ranks };
}

/**
 * A character's skills (D-191): each with its practice and the ranks of the branches of its own
 * tree, a key that names a branch of another tree being no branch of this one, and a rank only in a
 * tree among `trees`, those the Understanding of the same document holds — an agreement of the
 * document's own fields (D-213). What the data's rules of buying would have allowed — the prices,
 * the levels of practice, the tiers, the archetype — is not compared, since a change of the
 * data would otherwise refuse a save the game itself wrote (D-213).
 */
function characterSkills(
  value: unknown,
  trees: readonly SkillId[],
): CharacterSkills {
  const skills: CharacterSkills = {};
  for (const [key, entry] of entries(value)) {
    const id = oneOf(key, SKILLS);
    const held = skillEntry(entry, id);
    if (Object.keys(held.ranks).length > 0 && !trees.includes(id)) refuse();
    skills[id] = held;
  }
  return skills;
}

/**
 * The archetype of a character: a key of the data that the Understanding of the same document holds,
 * so that the two fields of one document agree (D-213). An archetype the data lack is refused as
 * `archetype` before the team is read, so it never reaches this check.
 */
function archetypeOf(
  value: unknown,
  known: readonly ArchetypeId[],
): ArchetypeId {
  const archetype = oneOf(value, ARCHETYPES);
  if (!known.includes(archetype)) refuse();
  return archetype;
}

/** Counts by the number of a rule. */
function ruleCounts(value: unknown): Record<RuleId, number> {
  const counts: Record<RuleId, number> = {};
  for (const [key, ruleCount] of entries(value))
    counts[ruleKey(key)] = count(ruleCount);
  return counts;
}

/**
 * Refuses counts that do not hold each rule of `counted`, a program without its functions, once and no
 * other.
 */
function agreeCountsWithRules(
  counts: Record<RuleId, number>,
  counted: Program,
): void {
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

const FAULT_REASONS: Record<RuleFaultReason, true> = {
  contradictory: true,
  covered: true,
  notBrought: true,
  threshold: true,
};

/** The map and the character of the run that ended with the faults, or none; a character of the team. */
function outingOf(
  value: unknown,
  characters: ReadonlyMap<CharacterId, Character>,
): RuleFaults["outing"] {
  if (value === null) return null;
  const read = fields(value, ["map", "character"]);
  const character = identity(read.character);
  if (!characters.has(character)) refuse();
  return { map: oneOf(read.map, MAPS), character };
}

/** The reasons of a journey: those of the conditions alone, which follow from the program (D-1475). */
const JOURNEY_FAULT_REASONS: Record<
  Extract<RuleFaultReason, "contradictory" | "covered">,
  true
> = { contradictory: true, covered: true };

/**
 * The entries of the faults of rules: each a rule of `counts`, with a reason of `reasons` and a waited
 * time that is a finite number from 0 to 15 000 ms, and below 15 000 only while the run they count in
 * goes on. Entries never name a rule the counts lack, since the counts belong to the program the faults
 * were read from.
 */
function faultEntries<Reason extends RuleFaultReason>(
  value: unknown,
  counts: Record<RuleId, number> | null,
  reasons: Readonly<Record<Reason, true>>,
  running: boolean,
): RuleFaults["rules"] {
  const rules: RuleFaults["rules"] = {};
  for (const [key, entry] of entries(value)) {
    const rule = ruleKey(key);
    if (counts === null || !Object.hasOwn(counts, rule)) refuse();
    const fault = fields(entry, ["reason", "waitedMs"]);
    const waitedMs = finite(fault.waitedMs, 0);
    if (waitedMs > FAULT_WAIT_MS || (waitedMs < FAULT_WAIT_MS && !running))
      refuse();
    rules[rule] = { reason: oneOf(fault.reason, reasons), waitedMs };
  }
  return rules;
}

/**
 * The faults of rules beside the manual map run (D-206). The outing is set only once a map run has
 * ended with a fault, and while none stands it is null, so the faults and the outing agree as fields of
 * one document (D-213).
 */
function ruleFaults(
  value: unknown,
  counts: Record<RuleId, number> | null,
  run: GameMapRun | null,
  characters: ReadonlyMap<CharacterId, Character>,
): RuleFaults {
  const read = fields(value, ["rules", "outing"]);
  const running = run !== null && !mapRunEnded(run);
  const rules = faultEntries(read.rules, counts, FAULT_REASONS, running);
  const held = Object.keys(rules).length > 0;
  const outing = outingOf(read.outing, characters);
  if (outing !== null) {
    // The outing is of the run that ended with the faults; after „Zakończ” no run stands, and the outing stays.
    if (!held || running) refuse();
    if (
      run !== null &&
      (run.mapId !== outing.map || run.character.id !== outing.character)
    )
      refuse();
  } else if (held && !running) {
    refuse();
  }
  return { rules, outing };
}

/** The faults of rules of a journey, which name no map, so its outing is always null. */
function journeyFaults(
  value: unknown,
  counts: Record<RuleId, number>,
  running: boolean,
): RuleFaults {
  const read = fields(value, ["rules", "outing"]);
  if (read.outing !== null) refuse();
  const reasons = JOURNEY_FAULT_REASONS;
  const rules = faultEntries(read.rules, counts, reasons, running);
  return { rules, outing: null };
}

function hex(value: unknown): Hex {
  const read = fields(value, ["q", "r"]);
  return { q: integer(read.q), r: integer(read.r) };
}

/**
 * What the game state names a program or a character by: the characters of the team, already read,
 * by their numbers, and the skill trees the Understanding holds.
 */
type Records = {
  /** The number of the next function; null in a game that never had one. */
  nextFunctionId: FunctionId | null;
  nextProgramId: ProgramId;
  /** The kind of each program of the list. */
  listed: ReadonlyMap<ProgramId, ProgramKind>;
  characters: ReadonlyMap<CharacterId, Character>;
  trees: readonly SkillId[];
  /** The maps solved, read before the map run: the mark of a run and its completion rest on them. */
  solved: readonly MapId[];
};

/**
 * A program number the game gave, the number of a deleted program included (D-165); one of the list
 * is that of a program of `kind`.
 */
function givenProgram(
  value: unknown,
  records: Records,
  kind: ProgramKind,
): ProgramId {
  const id = identity(value);
  if (id >= records.nextProgramId) refuse();
  if ((records.listed.get(id) ?? kind) !== kind) refuse();
  return id;
}

/** The number of a map program on the list. */
function listedMapProgram(value: unknown, records: Records): ProgramId {
  const id = identity(value);
  if (records.listed.get(id) !== "map") refuse();
  return id;
}

/** Programs of `kind` by the character of the team they stand for. */
function programsByCharacter(
  value: unknown,
  records: Records,
  kind: ProgramKind,
): Partial<Record<CharacterId, ProgramId>> {
  const byCharacter: Partial<Record<CharacterId, ProgramId>> = {};
  for (const [key, id] of entries(value)) {
    const character = identityKey(key);
    if (!records.characters.has(character)) refuse();
    byCharacter[character] = givenProgram(id, records, kind);
  }
  return byCharacter;
}

/** The kinds a program of the list has. */
const PROGRAM_KINDS = { map: true, camp: true } as const satisfies Record<
  ProgramKind,
  true
>;

/** The keys of every function. */
const FUNCTION_ENTRY_KEYS = [
  "id",
  "name",
  "kind",
  "rules",
  "nextRuleId",
] as const;

/** The keys of a function that has had a variable; the two stand together, or neither does. */
const VARIABLE_KEYS = ["variables", "nextVariableId"] as const;

/**
 * Functions, their numbers each once and below `nextFunctionId`, their variables and rules read by the
 * program check, the rules as those of a program of their kind that uses no function (D-1140). Whether
 * two share a name is not compared here, since a copy may hold a name the list has given to another
 * function meanwhile; nor whether the list and a copy agree on the variables of a function.
 */
function functionList(
  value: unknown,
  nextFunctionId: FunctionId,
): ProgramFunction[] {
  const ids = new Set<FunctionId>();
  return list(value).map((item): ProgramFunction => {
    const object = plainObject(item);
    const hadVariable = Object.hasOwn(object, "variables");
    const read = fields(
      object,
      hadVariable
        ? [...FUNCTION_ENTRY_KEYS, ...VARIABLE_KEYS]
        : FUNCTION_ENTRY_KEYS,
    );
    const id = identity(read.id);
    if (id >= nextFunctionId || ids.has(id)) refuse();
    ids.add(id);
    const kind = oneOf(read.kind, PROGRAM_KINDS);
    const { rules, nextRuleId, variables, nextVariableId } = read;
    const content = {
      rules,
      nextRuleId,
      ...(hadVariable && { variables, nextVariableId }),
    };
    return {
      id,
      name: givenName(read.name),
      kind,
      ...admitted(content, (held) => checkStoredFunctionContent(held, kind)),
    };
  });
}

/** The keys of a game that has had a function; the two stand together, or neither does. */
const FUNCTION_KEYS = ["functions", "nextFunctionId"] as const;

/** The player's functions, their names each once, letter case aside, and the number of the next one. */
function playerFunctions(
  read: Record<(typeof FUNCTION_KEYS)[number], unknown>,
): Required<Pick<GameState, (typeof FUNCTION_KEYS)[number]>> {
  const nextFunctionId = identity(read.nextFunctionId);
  const functions = functionList(read.functions, nextFunctionId);
  const names = new Set(functions.map(({ name }) => name.toLowerCase()));
  if (names.size !== functions.length) refuse();
  return { functions, nextFunctionId };
}

/** The player's list of programs: at least one a map program, numbers and names each once, letter case aside. */
function programList(
  value: unknown,
  nextProgramId: ProgramId,
  functions: readonly ProgramFunction[] | undefined,
): SavedProgram[] {
  const ids = new Set<ProgramId>();
  const names = new Set<string>();
  const programs = list(value).map((item): SavedProgram => {
    const read = fields(item, [
      "id",
      "name",
      "kind",
      "program",
      "contentRevision",
    ]);
    const id = identity(read.id);
    const named = givenName(read.name);
    const folded = named.toLowerCase();
    if (id >= nextProgramId || ids.has(id) || names.has(folded)) refuse();
    ids.add(id);
    names.add(folded);
    const kind = oneOf(read.kind, PROGRAM_KINDS);
    return {
      id,
      name: named,
      kind,
      program: program(read.program, kind, functions),
      // Compared with nothing at the load: the count only rises from 0 (D-442, D-386).
      contentRevision: count(read.contentRevision),
    };
  });
  if (!programs.some((saved) => saved.kind === "map")) refuse();
  return programs;
}

/**
 * The uses of the team's one resurrection that are spent, and the moment the next one returns: none
 * with none spent, and one with some spent. Uses spent above the data's count leave none to spend,
 * so they load as they stand (D-386).
 */
function resurrectionUses(
  spentValue: unknown,
  nextValue: unknown,
): Pick<Team, "resurrectionUsesSpent" | "resurrectionNextReturnAtMs"> {
  const spent = count(spentValue);
  if ((nextValue === null) !== (spent === 0)) refuse();
  return {
    resurrectionUsesSpent: spent,
    // Any safe integer: the moment is real time of a past death, and no clock is read here (D-386).
    resurrectionNextReturnAtMs: nextValue === null ? null : integer(nextValue),
  };
}

/** The records of a character (D-1531): „Najdalej z powrotem” is never above „Najdalej”. */
function characterRecords(
  farthestValue: unknown,
  farthestReturnValue: unknown,
): Pick<Character, "farthest" | "farthestReturn"> {
  const farthest = count(farthestValue);
  const farthestReturn = count(farthestReturnValue);
  if (farthestReturn > farthest) refuse();
  return { farthest, farthestReturn };
}

/**
 * The team: its characters, its chest and the uses of its one resurrection that are spent. A
 * character's slots of the data the player changed, and the maps it completed, are read against the
 * earning loops and the solved maps once the game has read those. A character's archetype is one the
 * Understanding of the same document holds (D-213), as its skills' trees are.
 */
function team(
  value: unknown,
  nextCharacterId: CharacterId,
  known: Pick<Understanding, "trees" | "archetypes">,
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
      "farthest",
      "farthestReturn",
    ]);
    const id = identity(character.id);
    if (id >= nextCharacterId || ids.has(id)) refuse();
    ids.add(id);
    const held = gear(character.gear);
    const heldPieces = gearPieces(character.gearPieces);
    agreeGearWithPieces(held, heldPieces);
    return {
      id,
      name: givenName(character.name),
      archetypeId: archetypeOf(character.archetypeId, known.archetypes),
      traits: traits(character.traits),
      skills: characterSkills(character.skills, known.trees),
      generation: identity(character.generation),
      gear: held,
      gearPieces: heldPieces,
      changedSlots: uniqueOf(character.changedSlots, GEAR_SLOTS),
      judgingResets: count(character.judgingResets),
      wear: wear(character.wear),
      completedMaps: uniqueOf(character.completedMaps, MAPS),
      ...characterRecords(character.farthest, character.farthestReturn),
    };
  });
  const kept = chest(read.chest);
  const keptPieces = pieceList(read.chestPieces);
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

/** What the slot of a gear holds: none, or one item that fits the slot's place. */
export function gearSlot(value: unknown, slot: GearSlot): ItemId | null {
  if (value === null) return null;
  const item = oneOf(value, ITEMS);
  if (!fitsSlot(item, slot)) refuse();
  return item;
}

/**
 * A gear (D-456): each slot of the data present and no other, each holding none or one item that
 * fits the slot's place, since the simulation reads the item of a slot as the kind that slot holds —
 * the weapon of the hand, the carrier of the back — and would follow numbers another kind lacks.
 */
function gear(value: unknown): Gear {
  const read = fields(value, SLOTS);
  const held = {} as Gear;
  for (const slot of SLOTS) held[slot] = gearSlot(read[slot], slot);
  return held;
}

/**
 * The least and the most of each number of a piece (D-471). The blows, the minutes and the uses
 * start from 1, since a piece breaks at the blow, the minute or the use that reaches them; the
 * insulation, a whole percent (D-58), goes from 0 to 100; the shortening of a tool starts from 0,
 * since the flint shortens nothing in the data and only a branch raises it (D-469, D-562). A tool
 * whose data give no shortening holds none, which its kind's names leave out.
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
  shortening: { least: 0, most: Number.MAX_SAFE_INTEGER },
  uses: { least: 1, most: Number.MAX_SAFE_INTEGER },
};

/** The keys a piece holds outside a map run: the enchantment (D-791) only where it has one. */
function pieceKeys(
  object: object,
): ("kind" | "numbers" | "wear" | "enchantment")[] {
  const keys = ["kind", "numbers", "wear"] as const;
  return Object.hasOwn(object, "enchantment")
    ? [...keys, "enchantment"]
    : [...keys];
}

/** The enchantment of a piece of the item: a power of the data that goes into it, and its number. */
function enchantment(value: unknown, item: ItemId): Enchantment {
  const read = fields(value, ["kind", "value"]);
  const kind = oneOf(read.kind, ENCHANTMENTS);
  if (!takesEnchantment(item, kind)) refuse();
  return { kind, value: integer(read.value, 1) };
}

/**
 * A piece (D-469, D-471) of a kind the data mark as kept piece by piece, with exactly the numbers
 * its kind names, each within its bounds, its wear, from 0 and below the number it breaks at
 * (`wearLimit`), and the enchantment it may hold (D-791).
 */
export function piece(value: unknown): Piece {
  const object = plainObject(value);
  const read = fields(object, pieceKeys(object));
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
  const held = Object.hasOwn(object, "enchantment")
    ? { enchantment: enchantment(read.enchantment, kind) }
    : {};
  return { kind, numbers, wear, ...held };
}

/**
 * A piece of a map run, which alone may carry the mark of a piece made there (D-136): the key
 * `madeHere` absent or `true`. Elsewhere `piece` refuses the key as a foreign one.
 */
function runPiece(value: unknown): Piece {
  const object = plainObject(value);
  if (!Object.hasOwn(object, "madeHere")) return piece(object);
  const { madeHere, ...rest } = fields(object, [
    ...pieceKeys(object),
    "madeHere",
  ]);
  if (madeHere !== true) refuse();
  return { ...piece(rest), madeHere };
}

/**
 * The pieces of a chest or a backpack, in the order they came into it, however many: the capacity
 * of the chest and the height of the backpack are kept by the moves that fill them (D-386). Whether
 * the counts beside them hold them is not compared here.
 */
function pieceList(value: unknown, readPiece = piece): Piece[] {
  return list(value).map(readPiece);
}

/**
 * The pieces a gear holds (D-469): each slot of the data present and no other, each holding none or
 * a piece of a kind that fits the slot's place.
 */
function gearPieces(value: unknown, readPiece = piece): GearPieces {
  const read = fields(value, SLOTS);
  const held = {} as GearPieces;
  for (const slot of SLOTS) {
    if (read[slot] === null) {
      held[slot] = null;
      continue;
    }
    const kept = readPiece(read[slot]);
    if (!fitsSlot(kept.kind, slot)) refuse();
    held[slot] = kept;
  }
  return held;
}

/**
 * Refuses a holder whose counts and pieces part (D-469): the count of each kind kept piece by piece
 * is the number of its pieces of that kind. The count of a kind counted in pieces has no pieces
 * beside it, and a piece of such a kind is refused where the pieces are read.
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
 * holds a piece of that very kind, and any other slot holds none.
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
 * The blows lost by each kind of weapon counted in pieces (D-145, D-471): every such weapon present
 * and no other item, each a count from 0. A kind kept piece by piece wears at its pieces, so a count
 * of it is a key the document may not hold. A count at the blows of the data or above loads as it
 * stands: the next blow breaks the weapon (D-386).
 */
export function wear(value: unknown): Wear {
  const weapons = countedWeaponItems();
  const read = fields(value, weapons);
  const lost = {} as Wear;
  for (const weapon of weapons) lost[weapon] = count(read[weapon]);
  return lost;
}

const WRAPS: { [K in Wrap["kind"]]: (value: unknown) => Wrap } = {
  timed: (value) => {
    const read = fields(value, ["kind", "minutesLeft"]);
    return { kind: "timed", minutesLeft: identity(read.minutesLeft) };
  },
  lasting: (value) => {
    const read = fields(value, ["kind", "blowsLeft"]);
    return { kind: "lasting", blowsLeft: identity(read.blowsLeft) };
  },
};

/**
 * The Otulina that lasts, or none (D-58): its whole minutes left or its whole blows left, from 1,
 * each form with its own key alone. What „Otul” and its branches give the character is not
 * compared, since a change of the data would otherwise refuse a save the game itself wrote (D-213).
 */
function wrap(value: unknown): Wrap | null {
  if (value === null) return null;
  return WRAPS[oneOf(own(plainObject(value), "kind"), WRAPS)](value);
}

/**
 * The warm meal that lasts, or none (D-58): its whole minutes left, from 1. How long a meal lasts is
 * not compared, since a change of the data would otherwise refuse a save the game itself wrote
 * (D-213, D-386).
 */
function warmMeal(value: unknown): WarmMeal | null {
  if (value === null) return null;
  return {
    minutesLeft: identity(fields(value, ["minutesLeft"]).minutesLeft),
  };
}

/**
 * The dish that works, or none: a thing the data give a `dish` and its whole minutes left, from 1.
 * How long the data let a dish last is not compared (D-213, D-386).
 */
function workingDish(value: unknown): WorkingDish | null {
  if (value === null) return null;
  const read = fields(value, ["item", "minutesLeft"]);
  const item = oneOf(read.item, ITEMS);
  if (!("dish" in ITEMS[item])) refuse();
  return { item, minutesLeft: identity(read.minutesLeft) };
}

/**
 * The embers of a campfire, of a map or of the camp, that has `minutesLeft` of burning: their whole
 * minutes, from 0 and none while it burns, and whether a cooking has used them (D-1024).
 */
function embers(
  read: Record<"emberMinutesLeft" | "embersUsed", unknown>,
  minutesLeft: number,
): Pick<Campfire, "emberMinutesLeft" | "embersUsed"> {
  const emberMinutesLeft = count(read.emberMinutesLeft);
  if (minutesLeft > 0 && emberMinutesLeft > 0) refuse();
  return { emberMinutesLeft, embersUsed: flag(read.embersUsed) };
}

/** Nature energy from 0; above the cap of the data it reads as full (D-386). */
function natureEnergy(value: unknown): number {
  return finite(value, 0);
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
      ruleId: ruleNumber(read.ruleId),
      action: action(read.action),
    };
  },
};

function activity(value: unknown): Activity {
  return ACTIVITIES[oneOf(own(plainObject(value), "kind"), ACTIVITIES)](value);
}

/**
 * Where the run stands: its game minute, the reader of a place of its ground, its character's tile and
 * the minute of its completion.
 */
type Place = {
  minute: number;
  place: (value: unknown) => Hex;
  at: Hex;
  completedAt: number | null;
};

/**
 * The activity going on, started no later than the map run's `minute` and ending after its start.
 * Its action is no action of combat, since the game minutes of an activity count to its kind and the
 * record of the map run has a count for no such kind; „Załóż” is no such action and goes on as any
 * ordinary one does. A move holds the tile it steps to on the map, which the simulation puts its
 * character on, and no other activity holds one; that tile neighbours the character's, or is the
 * character's where the map run completed in the minute the move ended (D-71, D-386) — the step
 * and the character's place agree as fields of one document (D-213). Whether a pick on its map
 * would start the activity is not compared, since a map's suppressed skills come from the data and a
 * change of them would otherwise refuse a save the game wrote (D-120, D-213).
 */
function currentActivity(
  value: unknown,
  { minute, place, at, completedAt }: Place,
): CurrentActivity {
  const read = fields(value, [
    "activity",
    "startMinute",
    "endMinute",
    "stepTo",
  ]);
  const doing = activity(read.activity);
  const startMinute = count(read.startMinute);
  const endMinute = count(read.endMinute);
  if (startMinute > minute || endMinute <= startMinute) refuse();
  const stepTo = read.stepTo === null ? null : place(read.stepTo);
  if (doing.kind === "rule" && isCombatVerb(doing.action)) refuse();
  const moves = doing.kind === "rule" && movesCharacter(doing.action);
  if (moves !== (stepTo !== null)) refuse();
  const arrived = endMinute === completedAt;
  if (stepTo && hexDistance(stepTo, at) !== (arrived ? 0 : 1)) refuse();
  return { activity: doing, startMinute, endMinute, stepTo };
}

/**
 * An attack by its creature and game minutes, none after the run's minute; on a journey also the tiles
 * from the camp where it began, which the fields of a journey's attack hold and those of a map run's
 * do not.
 */
function attack(
  read: Record<CombatKey, unknown> & { tilesToCamp?: unknown },
  minute: number,
) {
  const attackMinute = count(read.attackMinute);
  const resolveMinute = count(read.resolveMinute);
  if (attackMinute > minute || resolveMinute < attackMinute) refuse();
  return {
    creatureId: oneOf(read.creatureId, CREATURES),
    attackMinute,
    resolveMinute,
    ...("tilesToCamp" in read && { tilesToCamp: count(read.tilesToCamp) }),
  } satisfies ActiveCombat;
}

const COMBAT_KEYS = ["creatureId", "attackMinute", "resolveMinute"] as const;

/** The keys of an attack on a journey, whose distance gives the numbers of its creature (D-1162). */
const JOURNEY_COMBAT_KEYS = [...COMBAT_KEYS, "tilesToCamp"] as const;

type CombatKey = (typeof COMBAT_KEYS)[number];

/**
 * The character's defence against a blow. A dodge that did not avoid it dealt nothing, since „Kontra”
 * answers only an avoided blow (D-144).
 */
const DEFENCES: {
  [K in CombatDefence["kind"]]: (value: unknown) => CombatDefence;
} = {
  dodge: (value) => {
    const read = fields(value, [
      "kind",
      "ruleId",
      "avoided",
      "damage",
      "creatureHealth",
    ]);
    const avoided = flag(read.avoided);
    const damage = finite(read.damage, 0);
    if (!avoided && damage !== 0) refuse();
    return {
      kind: "dodge",
      ruleId: ruleNumber(read.ruleId),
      avoided,
      damage,
      creatureHealth: finite(read.creatureHealth, 0),
    };
  },
  noStrength: (value) => {
    fields(value, ["kind"]);
    return { kind: "noStrength" };
  },
};

/** The creature's turn. A blow missed exactly where a dodge avoided it, and then dealt nothing. */
const CREATURE_ACTIONS: {
  [K in CombatCreatureAction["kind"]]: (value: unknown) => CombatCreatureAction;
} = {
  strike: (value) => {
    const read = fields(value, [
      "kind",
      "damage",
      "characterHealth",
      "missed",
      "defence",
    ]);
    const damage = finite(read.damage, 0);
    const missed = flag(read.missed);
    const defence =
      read.defence === null ? null : byKind(read.defence, DEFENCES);
    if (missed !== (defence?.kind === "dodge" && defence.avoided)) refuse();
    if (missed && damage !== 0) refuse();
    return {
      kind: "strike",
      damage,
      characterHealth: finite(read.characterHealth, 0),
      missed,
      defence,
    };
  },
  lost: (value) => {
    fields(value, ["kind"]);
    return { kind: "lost" };
  },
};

const REACTIONS: {
  [K in CombatReaction["kind"]]: (value: unknown) => CombatReaction;
} = {
  dodge: (value) => {
    const read = fields(value, ["kind", "avoided"]);
    return { kind: "dodge", avoided: flag(read.avoided) };
  },
  counterattack: (value) => {
    const read = fields(value, ["kind", "damage", "characterHealth"]);
    return {
      kind: "counterattack",
      damage: finite(read.damage, 0),
      characterHealth: finite(read.characterHealth, 0),
    };
  },
  drained: (value) => {
    fields(value, ["kind"]);
    return { kind: "drained" };
  },
};

/**
 * The actions the creature's reaction may follow (D-1262): those a creature defends against and those of
 * a branch that takes its defence. Read from the data, so an action they gain needs no second list here.
 */
function answeredActions(): readonly string[] {
  return [
    ...Object.values(CREATURES).flatMap(
      ({ defence }: CreatureDef) => defence?.against ?? [],
    ),
    ...actionsOfEffect("drainsDefence"),
  ];
}

/** The part of a combat record read by the reader of its `kind`. */
function byKind<K extends string, T>(
  value: unknown,
  readers: Readonly<Record<K, (value: unknown) => T>>,
): T {
  return readers[oneOf(own(plainObject(value), "kind"), readers)](value);
}

/**
 * Refuses a character's action whose fields disagree with each other (D-213): „Załóż” deals none
 * (D-144), only a strike breaks a weapon (D-145), only a strike or a throw that left the creature alive
 * holds the power of a weapon (D-791, D-774), an action the creature dodged did nothing, and a side that
 * was beaten does nothing more. A counterattack may deal more than the health it found, which it then
 * leaves at 0, so its damage is not held to that health.
 */
function agreeAction(turn: CombatCharacterAction): void {
  const { action: acted, damage, broke, power, missed, reaction } = turn;
  if (acted.kind === "equip" && damage !== 0) refuse();
  if (broke && acted.kind !== "strike") refuse();
  const strikes = acted.kind === "strike" || acted.kind === "throwWeapon";
  if (power && (!strikes || turn.creatureHealth === 0)) refuse();
  if (turn.characterHealth === 0) refuse();
  if (missed !== (reaction?.kind === "dodge" && reaction.avoided)) refuse();
  if (missed && (damage !== 0 || broke || power || turn.creatureHealth === 0))
    refuse();
  if (reaction === null) return;
  if (!answeredActions().includes(acted.kind)) refuse();
  // A dodge comes before the action lands, any other reaction after it.
  if (reaction.kind !== "dodge" && turn.creatureHealth === 0) refuse();
  if (
    reaction.kind === "counterattack" &&
    reaction.characterHealth > turn.characterHealth
  )
    refuse();
}

/**
 * A character's action of a combat record: an action of combat or „Załóż”, the actions a turn of the
 * character holds, with what the creature did at once. What the data say an action deals, uses and
 * needs — the damage of the other actions, a refill, a branch or a map that lets it act — is not
 * compared, since a change of the data would otherwise refuse a save the game itself wrote (D-213).
 */
function characterAction(value: unknown): CombatCharacterAction {
  const object = plainObject(value);
  const powered = Object.hasOwn(object, "power");
  const keys = [
    "ruleId",
    "action",
    "refill",
    "damage",
    "creatureHealth",
    "characterHealth",
    "broke",
    "missed",
    "reaction",
  ] as const;
  const read = fields(object, powered ? [...keys, "power" as const] : keys);
  const acted = action(read.action);
  if (!isTurnAction(acted)) refuse();
  const turn: CombatCharacterAction = {
    ruleId: ruleNumber(read.ruleId),
    action: acted,
    refill: flag(read.refill),
    damage: finite(read.damage, 0),
    creatureHealth: finite(read.creatureHealth, 0),
    characterHealth: finite(read.characterHealth, 0),
    broke: flag(read.broke),
    ...(powered && { power: oneOf(read.power, WEAPON_POWERS) }),
    missed: flag(read.missed),
    reaction: read.reaction === null ? null : byKind(read.reaction, REACTIONS),
  };
  agreeAction(turn);
  return turn;
}

/** What the fire did in a round of a combat record. */
function creatureEffects(value: unknown): CombatCreatureEffects {
  const { burn } = fields(value, ["burn"]);
  const read = fields(burn, ["damage", "creatureHealth", "ends"]);
  return {
    burn: {
      damage: finite(read.damage, 0),
      creatureHealth: finite(read.creatureHealth, 0),
      ends: flag(read.ends),
    },
  };
}

function strength(value: unknown): CombatStrength {
  const read = fields(value, ["character", "creature"]);
  return {
    character: finite(read.character, 0),
    creature: read.creature === null ? null : finite(read.creature, 0),
  };
}

/** The strength of both sides in a round. A creature without a defence has none at any of its moments. */
function strengths(value: unknown): CombatExchange["strengths"] {
  const read = fields(value, [
    "afterCharacter",
    "afterCreature",
    "afterReturn",
  ]);
  const held = {
    afterCharacter: strength(read.afterCharacter),
    afterCreature: strength(read.afterCreature),
    afterReturn: strength(read.afterReturn),
  };
  const none = held.afterCharacter.creature === null;
  if ((held.afterCreature.creature === null) !== none) refuse();
  if ((held.afterReturn.creature === null) !== none) refuse();
  return held;
}

/**
 * A round of a combat record. The creature strikes exactly the blow it announced and loses exactly the
 * turn for which it announced none; it reacts only where it announced that it can defend, which a creature
 * without stamina and one that loses its turn cannot (D-213, D-1262).
 */
function exchange(value: unknown): CombatExchange {
  const object = plainObject(value);
  const affected = Object.hasOwn(object, "creatureEffects");
  const keys = [
    "announced",
    "defends",
    "strengths",
    "creatureAction",
    "characterAction",
  ] as const;
  const read = fields(
    object,
    affected ? [...keys, "creatureEffects" as const] : keys,
  );
  const round: CombatExchange = {
    announced: read.announced === null ? null : count(read.announced),
    defends: flag(read.defends),
    strengths: strengths(read.strengths),
    creatureAction:
      read.creatureAction === null
        ? null
        : byKind(read.creatureAction, CREATURE_ACTIONS),
    characterAction:
      read.characterAction === null
        ? null
        : characterAction(read.characterAction),
    ...(affected && {
      creatureEffects: creatureEffects(read.creatureEffects),
    }),
  };
  const loses = round.announced === null;
  const part = round.creatureAction?.kind;
  if (part !== undefined && (part === "lost") !== loses) refuse();
  if (round.defends && loses) refuse();
  if (round.defends && round.strengths.afterCharacter.creature === null)
    refuse();
  if (round.characterAction?.reaction && !round.defends) refuse();
  return round;
}

/** The character's health after its own turn of the round, where the round holds an action of it. */
function healthAfterAction({
  characterAction: turn,
}: CombatExchange): number | undefined {
  return turn?.reaction?.kind === "counterattack"
    ? turn.reaction.characterHealth
    : turn?.characterHealth;
}

/** How the character's action ended the fight, or undefined where both sides stand after it. */
function endedByAction(round: CombatExchange): CombatOutcome | undefined {
  if (healthAfterAction(round) === 0) return "characterDied";
  return round.characterAction?.creatureHealth === 0
    ? "creatureDefeated"
    : undefined;
}

/** How the creature's turn ended the fight, by the fire, the blow or „Kontra”; undefined where it did not. */
function endedByCreatureTurn({
  creatureAction,
  creatureEffects: effects,
}: CombatExchange): CombatOutcome | undefined {
  if (effects?.burn?.creatureHealth === 0) return "creatureDefeated";
  if (creatureAction?.kind !== "strike") return undefined;
  const { characterHealth, defence } = creatureAction;
  if (characterHealth === 0) return "characterDied";
  return defence?.kind === "dodge" && defence.creatureHealth === 0
    ? "creatureDefeated"
    : undefined;
}

/**
 * Refuses a round that disagrees with the end of the fight (D-140, D-146), `last` where it is the last
 * one. A side that was beaten does nothing more, so the fight ends there. The creature has no part only in
 * the last round: where the character's action beat it, brought a counterattack that beat the character or
 * was a flight, and then no fire started its turn, or where the fire beat it before its blow, which leaves
 * no effect that `ends`.
 */
function agreeEnd(
  round: CombatExchange,
  last: boolean,
  outcome: CombatOutcome,
): void {
  const byAction = endedByAction(round);
  if (!last && (byAction || endedByCreatureTurn(round))) refuse();
  const burn = round.creatureEffects?.burn;
  if (round.creatureAction !== null) {
    if (byAction || burn?.creatureHealth === 0) refuse();
    // With both sides standing after the last round, the limit of turns made the creature leave.
    const end = endedByCreatureTurn(round) ?? "creatureDeparted";
    if (last && outcome !== end) refuse();
    return;
  }
  if (!last) refuse();
  if (burn !== undefined) {
    const beaten = burn.creatureHealth === 0 && !burn.ends;
    if (byAction || !beaten || outcome !== "creatureDefeated") refuse();
    return;
  }
  if (round.characterAction === null) refuse();
  if (outcome !== (byAction ?? "characterFled")) refuse();
}

/**
 * The rounds of an encounter, agreeing with each other and with the record's own `outcome`, reading no game
 * data (D-213). A dodge that avoided a blow left the character the health it had before that blow, which
 * the character's action of the round gives, or else the blow of the round before.
 */
function exchanges(value: unknown, outcome: CombatOutcome): CombatExchange[] {
  const rounds = list(value).map(exchange);
  let health: number | undefined;
  rounds.forEach((round, index) => {
    agreeEnd(round, index === rounds.length - 1, outcome);
    health = healthAfterAction(round) ?? health;
    if (round.creatureAction?.kind !== "strike") return;
    const { missed, characterHealth } = round.creatureAction;
    if (missed && health !== undefined && characterHealth !== health) refuse();
    health = characterHealth;
  });
  return rounds;
}

/**
 * The result of an encounter of a map run: its gear, backpack, practice, energy and Otulina, read as
 * a map run's are, and its rounds. Which turns the creature may lose and which outcomes the map allows
 * are not compared with the skills, the actions' data or the map, since a change of the data would
 * otherwise refuse a save the game itself wrote (D-213).
 */
function combatResult(value: unknown): CombatResult {
  const read = fields(value, [
    "practice",
    "characterHealth",
    "creatureHealth",
    "outcome",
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
  const left = backpack(read.backpack);
  const leftPieces = pieceList(read.backpackPieces, runPiece);
  agreeCountsWithPieces(left, leftPieces);
  const heldPieces = gearPieces(read.gearPieces, runPiece);
  agreeGearWithPieces(held, heldPieces);
  const outcome = oneOf(read.outcome, COMBAT_OUTCOMES);
  return {
    practice: practice(read.practice),
    characterHealth: finite(read.characterHealth, 0),
    creatureHealth: finite(read.creatureHealth, 0),
    outcome,
    exchanges: exchanges(read.exchanges, outcome),
    ruleStarts: ruleCounts(read.ruleStarts),
    gear: held,
    backpack: left,
    backpackPieces: leftPieces,
    gearPieces: heldPieces,
    wear: wear(read.wear),
    natureEnergy: natureEnergy(read.natureEnergy),
    wrap: wrap(read.wrap),
  };
}

function lastCombat(
  value: unknown,
  minute: number,
  keys: readonly (typeof JOURNEY_COMBAT_KEYS)[number][],
): LastCombat {
  const read = fields(value, [...keys, "result" as const]);
  return {
    ...attack(read, minute),
    result: read.result === null ? null : combatResult(read.result),
  };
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

/** The functions of a copy, each of them for maps, in a game that has had a function. */
function copyFunctions(value: unknown, records: Records): ProgramFunction[] {
  if (records.nextFunctionId === null) refuse();
  const functions = functionList(value, records.nextFunctionId);
  if (functions.some(({ kind }) => kind !== "map")) refuse();
  return functions;
}

/** The keys of a copy; one with functions holds its own and those of its base beside them. */
const COPY_KEYS = ["program", "programId", "deletedName", "base"] as const;

/**
 * The copy: its map program on the list, or none with the name the deleted program had (D-168). Its
 * program and its base use the functions it holds for each, which may differ from the player's (D-164).
 */
function copy(value: unknown, records: Records): ProgramCopy {
  const object = plainObject(value);
  const withFunctions = Object.hasOwn(object, "functions");
  const read = fields(
    object,
    withFunctions
      ? [...COPY_KEYS, "functions" as const, "baseFunctions" as const]
      : COPY_KEYS,
  );
  const held = withFunctions
    ? {
        functions: copyFunctions(read.functions, records),
        baseFunctions: copyFunctions(read.baseFunctions, records),
      }
    : {};
  const contents = {
    program: program(read.program, "map", held.functions),
    base: program(read.base, "map", held.baseFunctions),
    ...held,
  };
  if (read.programId === null)
    return {
      ...contents,
      programId: null,
      deletedName: givenName(read.deletedName),
    };
  if (read.deletedName !== null) refuse();
  return {
    ...contents,
    programId: listedMapProgram(read.programId, records),
    deletedName: null,
  };
}

/**
 * What completion put in the chest: none before a completion, and at one the frozen bring plan's
 * entries in its order, each at most the count it plans (D-179, D-189) — two fields of the same map
 * run that agree, reading no game data (D-213). A manual run of a solved map brings its loot out too
 * (D-189).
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
 * The generation a death that took everything gave: from 2 up, as such a death leaves, and at most
 * the character's current one, since later deaths only raise it.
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
    // From one, as the death spent one; above the data's count it leaves none to spend (D-386).
    return { kind: "resurrectionUsed", usesSpent: integer(read.usesSpent, 1) };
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
 * unsettled does not load.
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
 * one that has it either none yet, which the next reading of the clock settles, or one of the
 * closed list.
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

/** The keys of a `RunBody`, which every run has whatever ground it goes over. */
const RUN_BODY_KEYS = [
  "practice",
  "seed",
  "minute",
  "character",
  "madeHereCounts",
  "body",
  "natureEnergy",
  "hasNatureEnergy",
  "figure",
  "wrap",
  "warmMeal",
  "dish",
  "campfires",
  "burningItems",
  "furnace",
  "fed",
  "fedStreak",
  "current",
  "activeCombat",
  "lastCombat",
  "attackRandom",
  "attackCooldownStart",
  "wanderRandom",
  "gatherRandom",
  "pieceRandom",
  "flintRandom",
  "extractionRandom",
  "cookingRandom",
  "dressingRandom",
  "streak",
  "defeatedAttacks",
  "death",
  "completion",
] as const;

/** The keys of a `MapRun`, as of the map run of an earning loop. */
const MAP_RUN_KEYS = ["mapId", "tiles", ...RUN_BODY_KEYS] as const;

/** The keys of the record of a run the player manages, of its copy and of what its end gave and took. */
const MANAGED_KEYS = [
  "longestStreak",
  "longestFedStreak",
  "minutesByAction",
  "enteredWith",
  "copy",
  "bringPlan",
  "deposited",
  "deathSettlement",
] as const;

const GAME_MAP_RUN_KEYS = [
  ...MAP_RUN_KEYS,
  ...MANAGED_KEYS,
  "solvedMapRun",
  "characterCompletedMap",
  "pausedForTutorial",
  "completionSettlement",
] as const;

const JOURNEY_KEYS = [
  ...RUN_BODY_KEYS,
  ...MANAGED_KEYS,
  "world",
  "farthest",
  "practiceFrom",
  "farthestBefore",
  "ruleCounts",
  "ruleFaults",
  "paused",
  "discovery",
  "realMsCarry",
] as const;

/** The figure of an archetype of the data on a tile of the map, or none. */
function archetypeFigure(
  value: unknown,
  onMap: (value: unknown) => Hex,
): ArchetypeFigure | null {
  if (value === null) return null;
  const read = fields(value, ["archetype", "at"]);
  return {
    archetype: oneOf(read.archetype, ARCHETYPES),
    at: onMap(read.at),
  };
}

/**
 * The numbers of pieces of counted items made or extracted in a map run (D-136, D-469): each from 1
 * up to what the backpack of the run holds of that item, since the two are fields of one document
 * that agree (D-213). Whether the map asks for the item is not compared.
 */
function madeHereCounts(
  value: unknown,
  held: Backpack,
): MapRun["madeHereCounts"] {
  const counts: MapRun["madeHereCounts"] = {};
  for (const [key, amount] of entries(value)) {
    const item = oneOf(key, ITEMS);
    const made = identity(amount);
    if (keptPieceByPiece(item) || made > held[item]) refuse();
    counts[item] = made;
  }
  return counts;
}

/**
 * The furnace of a map run: none exactly on a map whose data place none (D-993), else one on the
 * tile the data give it, with embers only while it does not burn. How long the embers last is a
 * number of the data, so no upper bound is compared (D-386).
 */
function furnace(value: unknown, map: MapDef): Furnace | null {
  if (!map.furnace) {
    if (value !== null) refuse();
    return null;
  }
  const read = fields(value, ["at", "minutesLeft", "emberMinutesLeft"]);
  const at = hex(read.at);
  if (!sameHex(at, offsetToAxial(map.furnace.col, map.furnace.row))) refuse();
  const minutesLeft = count(read.minutesLeft);
  const emberMinutesLeft = count(read.emberMinutesLeft);
  if (minutesLeft > 0 && emberMinutesLeft > 0) refuse();
  return { at, minutesLeft, emberMinutesLeft };
}

/**
 * Those fed of a map run: none exactly on a map whose data hold none (D-1090), else one for each of
 * the data in their order, with a satiety from 0 and the dish that works. A satiety above the starting
 * one of the data loads as it stands (D-386).
 */
function fedPeople(value: unknown, map: MapDef): MapRun["fed"] {
  if (!map.fed) {
    if (value !== null) refuse();
    return null;
  }
  const people = list(value);
  if (people.length !== map.fed.people.length) refuse();
  return people.map((person) => {
    const read = fields(person, ["satiety", "dish"]);
    return { satiety: finite(read.satiety, 0), dish: workingDish(read.dish) };
  });
}

/**
 * What a run holds whatever ground it goes over, with what the simulation follows in it: its character in
 * the team, its places read by `place`, which refuses one off the ground, one campfire a tile, an attack
 * going on only with no activity and before an end, and an end in its own game minute. What only a skill
 * its map suppresses gives (D-120) and a backpack above its height (D-64) load as they stand (D-213).
 * The furnace and those fed follow from the data of a map, so the reader of each kind of run reads them.
 */
function runBody(
  read: Record<(typeof RUN_BODY_KEYS)[number], unknown>,
  records: Records,
  place: (value: unknown) => Hex,
  combatKeys: readonly (typeof JOURNEY_COMBAT_KEYS)[number][] = COMBAT_KEYS,
): Omit<RunBody, "furnace" | "fed"> {
  const minute = count(read.minute);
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
  if (!records.characters.has(id)) refuse();
  const carriedCounts = backpack(carried.backpack);
  const carriedPieces = pieceList(carried.backpackPieces, runPiece);
  agreeCountsWithPieces(carriedCounts, carriedPieces);
  const held = gear(carried.gear);
  const heldPieces = gearPieces(carried.gearPieces, runPiece);
  agreeGearWithPieces(held, heldPieces);
  const character: RunCharacter = {
    skills: characterSkills(carried.skills, records.trees),
    id,
    at: place(carried.at),
    traits: traits(carried.traits),
    backpack: carriedCounts,
    backpackPieces: carriedPieces,
    gear: held,
    gearPieces: heldPieces,
    wear: wear(carried.wear),
  };

  const campfires = list(read.campfires).map((item): Campfire => {
    const fire = fields(item, [
      "at",
      "minutesLeft",
      "emberMinutesLeft",
      "embersUsed",
    ]);
    const at = place(fire.at);
    const minutesLeft = count(fire.minutesLeft);
    return { at, minutesLeft, ...embers(fire, minutesLeft) };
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
      at: place(burning.at),
      minutesLeft: identity(burning.minutesLeft),
    };
  });

  const ended: Pick<RunBody, "death" | "completion"> = {
    death: read.death === null ? null : death(read.death, minute),
    completion:
      read.completion === null ? null : completion(read.completion, minute),
  };
  const current =
    read.current === null
      ? null
      : currentActivity(read.current, {
          minute,
          place,
          at: character.at,
          completedAt: ended.completion?.minute ?? null,
        });
  const activeCombat =
    read.activeCombat === null
      ? null
      : attack(fields(read.activeCombat, combatKeys), minute);
  if (ended.death && ended.completion) refuse();
  const goesOn = !ended.death && !ended.completion;
  if (activeCombat ? current !== null || !goesOn : goesOn && current === null)
    refuse();

  const attackCooldownStart = count(read.attackCooldownStart);
  const streak = count(read.streak);
  const fedStreak = count(read.fedStreak);
  if (attackCooldownStart > minute || streak > minute || fedStreak > minute)
    refuse();

  return {
    practice: practice(read.practice),
    seed: uint32(read.seed),
    minute,
    character,
    madeHereCounts: madeHereCounts(read.madeHereCounts, carriedCounts),
    body: body(read.body),
    natureEnergy: natureEnergy(read.natureEnergy),
    hasNatureEnergy: flag(read.hasNatureEnergy),
    figure: archetypeFigure(read.figure, place),
    wrap: wrap(read.wrap),
    warmMeal: warmMeal(read.warmMeal),
    dish: workingDish(read.dish),
    campfires,
    burningItems,
    fedStreak,
    current,
    activeCombat,
    lastCombat:
      read.lastCombat === null
        ? null
        : lastCombat(read.lastCombat, minute, combatKeys),
    attackRandom: uint32(read.attackRandom),
    attackCooldownStart,
    wanderRandom: uint32(read.wanderRandom),
    gatherRandom: uint32(read.gatherRandom),
    pieceRandom: uint32(read.pieceRandom),
    flintRandom: uint32(read.flintRandom),
    extractionRandom: uint32(read.extractionRandom),
    cookingRandom: uint32(read.cookingRandom),
    dressingRandom: uint32(read.dressingRandom),
    streak,
    defeatedAttacks: count(read.defeatedAttacks),
    ...ended,
  };
}

/** A `MapRun`: a run over the tiles of a map, with each of its places on one of them. */
function plainMapRun(
  read: Record<(typeof MAP_RUN_KEYS)[number], unknown>,
  records: Records,
): MapRun {
  const mapId = oneOf(read.mapId, MAPS);
  const layout = tiles(read.tiles, MAPS[mapId]);
  const onMap = (at: unknown): Hex => {
    const place = hex(at);
    if (!layout.some((tile) => sameHex(tile.at, place))) refuse();
    return place;
  };
  return {
    mapId,
    tiles: layout,
    ...runBody(read, records, onMap),
    furnace: furnace(read.furnace, MAPS[mapId]),
    fed: fedPeople(read.fed, MAPS[mapId]),
  };
}

/**
 * Whether the run names a rule of a function in its action under way or its last fight. That the
 * copy still holds the rule is not compared, since both stay as they are when the player deletes the
 * rule, its use or the function there, discards the changes or switches the program (D-386).
 */
function namesInnerRule({
  current,
  lastCombat,
}: Pick<OutingRun, "current" | "lastCombat">): boolean {
  const numbers: RuleId[] = [];
  if (current?.activity.kind === "rule") numbers.push(current.activity.ruleId);
  const fight = lastCombat?.result;
  numbers.push(...(fight?.exchanges ?? []).flatMap(rulesOfRound));
  numbers.push(...Object.keys(fight?.ruleStarts ?? {}).map(Number));
  return numbers.some((id) => innerRuleOf(id) !== null);
}

/**
 * What a manual map run keeps for its end: the longest streak and the longest stretch of those fed,
 * each no lower than the one going on and no higher than the game minute; a count of game minutes for
 * each kind of the closed list, summing to the game minute, since each minute counts once; and the
 * items the character entered with, read as a trip list is. Those fields agree with the map run's own,
 * reading no game data, so a record that disagrees is of a document badly formed (D-213); what the map
 * lets its character do, the order of the data's items and the height of the backpack are not compared,
 * since a change of the data would otherwise refuse a save the game itself wrote.
 */
function record(
  read: Record<
    "longestStreak" | "longestFedStreak" | "minutesByAction" | "enteredWith",
    unknown
  >,
  run: Pick<MapRun, "streak" | "fedStreak" | "minute">,
): RunRecord {
  const longestStreak = count(read.longestStreak);
  if (longestStreak < run.streak || longestStreak > run.minute) refuse();
  const longestFedStreak = count(read.longestFedStreak);
  if (longestFedStreak < run.fedStreak || longestFedStreak > run.minute)
    refuse();
  const counts = fields(read.minutesByAction, MINUTE_KINDS);
  const minutesByAction = {} as MinutesByAction;
  let total = 0;
  for (const kind of MINUTE_KINDS) {
    minutesByAction[kind] = count(counts[kind]);
    total += minutesByAction[kind];
  }
  if (total !== run.minute) refuse();
  return {
    longestStreak,
    longestFedStreak,
    minutesByAction,
    enteredWith: tripList(read.enteredWith),
  };
}

/**
 * What a run the player manages holds beside the run itself: its record, its copy, its bring plan, a
 * deposit only at a completion, and a death settled, so that no load settles one (D-386). In a game that
 * has had no function the run names no rule of one.
 */
function managedRun(
  read: Record<(typeof MANAGED_KEYS)[number], unknown>,
  run: Omit<RunBody, "furnace" | "fed">,
  records: Records,
): RunRecord &
  Pick<GameMapRun, "copy" | "bringPlan" | "deposited" | "deathSettlement"> {
  if (records.nextFunctionId === null && namesInnerRule(run)) refuse();
  const bringPlan = tripList(read.bringPlan);
  return {
    ...record(read, run),
    copy: copy(read.copy, records),
    bringPlan,
    deposited: deposited(read.deposited, bringPlan, run.completion !== null),
    deathSettlement: deathSettlement(
      read.deathSettlement,
      run.death !== null,
      records.characters.get(run.character.id)!.generation,
    ),
  };
}

/**
 * The manual map run. A run that has not completed
 * holds each mark, whether the map was solved and whether its character had completed it, exactly
 * when the solved maps, or the maps its character completed, hold its map, which one manual map run
 * at a time keeps true (D-55); a run that completed has its map among both, whatever its marks. A
 * character completes only a map the game solves, so the character's mark stands only beside the
 * other. The first completion of a map is settled or not yet, and the next reading of the clock settles
 * one that is not (D-386).
 */
function mapRun(value: unknown, records: Records): GameMapRun {
  const read = fields(value, GAME_MAP_RUN_KEYS);
  const run = plainMapRun(read, records);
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
    ...managedRun(read, run, records),
    solvedMapRun,
    characterCompletedMap,
    pausedForTutorial: flag(read.pausedForTutorial),
    completionSettlement: completionSettlement(
      read.completionSettlement,
      run.completion !== null && !solvedMapRun,
    ),
  };
}

/**
 * The world of a journey in its saved form (D-1168): every revealed tile once, the camp's among them, and
 * for a revealed tile that misses pieces one count for each resource the seed puts on it. More pieces
 * missing than the tile was made with is no fault of the build: none lies there then.
 */
function journeyWorld(value: unknown): JourneyWorld {
  const read = fields(value, ["seed", "revealed", "missing"]);
  const seed = uint32(read.seed);
  const revealed = list(read.revealed).map((part) => integer(part));
  if (revealed.length % 2 !== 0) refuse();
  const saved: SavedJourneyWorld = {
    seed,
    revealed,
    missing: list(read.missing).map((tile) => {
      const row = list(tile);
      if (row.length < 2) refuse();
      const at = { q: integer(row[0]), r: integer(row[1]) };
      const counts = row.slice(2).map(count);
      if (
        counts.length !== journeyTile(seed, at).resources.length ||
        counts.every((pieces) => pieces === 0)
      )
        refuse();
      return [at.q, at.r, ...counts];
    }),
  };
  const world = readJourneyWorld(saved);
  // Steps that are safe integers each may still lead to a place that is none.
  for (const { q, r } of world.revealed.values()) {
    integer(q);
    integer(r);
  }
  // The world holds a tile by its place, so a tile given twice stands in it once.
  if (
    world.revealed.size !== revealed.length / 2 ||
    world.missing.size !== saved.missing.length ||
    !isRevealed(world, CAMP) ||
    [...world.missing.values()].some(({ at }) => !isRevealed(world, at))
  )
    refuse();
  return world;
}

/**
 * The two records a journey binds at its start, against those its character holds now: „Najdalej”
 * only rises, so it is below neither that of the start nor the journey's. The threshold of practice
 * is not compared with the present „Najdalej z powrotem”, which a death may set to 0.
 */
function startRecords(
  read: Record<"practiceFrom" | "farthestBefore", unknown>,
  character: Character,
  farthest: number,
): Pick<GameJourney, "practiceFrom" | "farthestBefore"> {
  const practiceFrom = count(read.practiceFrom);
  const farthestBefore = count(read.farthestBefore);
  if (
    practiceFrom > farthestBefore ||
    character.farthest < Math.max(farthestBefore, farthest)
  )
    refuse();
  return { practiceFrom, farthestBefore };
}

/**
 * The journey, whose seed is that of its world and whose character may stand on any tile, an unrevealed
 * one too, as on a map; its farthest tile is no nearer the camp than the one the character stands on,
 * two fields of one document that agree (D-213), as the records of its start and of its character
 * do, and as the distances of its fights (D-1162). It has no furnace and nobody to feed, which the
 * data of a map give. One that goes on comes back paused, and one that ended as it ended (D-212).
 */
function journeyOf(value: unknown, records: Records): GameJourney {
  const read = fields(value, JOURNEY_KEYS);
  const world = journeyWorld(read.world);
  const run = runBody(read, records, hex, JOURNEY_COMBAT_KEYS);
  if (run.seed !== world.seed || read.furnace !== null || read.fed !== null)
    refuse();
  const managed = managedRun(read, run, records);
  const counts = ruleCounts(read.ruleCounts);
  agreeCountsWithRules(
    counts,
    expandedProgram(managed.copy.program, managed.copy.functions),
  );
  const paused = flag(read.paused);
  const farthest = count(read.farthest);
  const { tilesToCamp } = journeyStanding({ world, character: run.character });
  if (farthest < tilesToCamp) refuse();
  // A fight going on is on the tile the character stands on, and its record of the last fight, which has
  // no result yet, names the same one. No fight began beyond the farthest tile.
  const { activeCombat, lastCombat: fought } = run;
  if (activeCombat && activeCombat.tilesToCamp !== tilesToCamp) refuse();
  if (
    activeCombat &&
    fought?.result === null &&
    fought.tilesToCamp !== activeCombat.tilesToCamp
  )
    refuse();
  if (fought && fought.tilesToCamp! > farthest) refuse();
  return {
    world,
    ...run,
    furnace: null,
    fed: null,
    ...managed,
    farthest,
    ...startRecords(read, records.characters.get(run.character.id)!, farthest),
    ruleCounts: counts,
    ruleFaults: journeyFaults(read.ruleFaults, counts, !mapRunEnded(run)),
    paused: mapRunEnded(run) ? paused : true,
    discovery: read.discovery === null ? null : understanding(read.discovery),
    realMsCarry: carriedMs(read.realMsCarry),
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
 * The map run of the earning loop of `characterId`: a `MapRun` of that character that goes on, as the
 * loop's map run does (D-241), and stands on a map it has completed (D-490), since no earning loop's
 * map run adds to those. It names no rule of a function, since the program of a loop uses none.
 */
function loopRun(
  value: unknown,
  characterId: CharacterId,
  records: Records,
): MapRun {
  const run = plainMapRun(fields(value, MAP_RUN_KEYS), records);
  if (
    run.character.id !== characterId ||
    mapRunEnded(run) ||
    namesInnerRule(run) ||
    !records.characters.get(characterId)!.completedMaps.includes(run.mapId)
  )
    refuse();
  return run;
}

/**
 * What an earning loop of `characterId` holds in place of a map run while it waits (D-179): a map
 * that character has completed, as a map run of the loop stands on (D-490), the seed of the next map
 * run and the real moment it waits from, any safe integer, as the save time is.
 */
function loopWait(
  value: unknown,
  characterId: CharacterId,
  records: Records,
): LoopWait {
  const read = fields(value, ["mapId", "seed", "sinceMs"]);
  const mapId = oneOf(read.mapId, MAPS);
  if (!records.characters.get(characterId)!.completedMaps.includes(mapId))
    refuse();
  return { mapId, seed: uint32(read.seed), sinceMs: integer(read.sinceMs) };
}

/** The keys of an earning loop whose map run goes on; one that waits has `waiting` beside them. */
const LOOP_KEYS = [
  "program",
  "run",
  "runNumber",
  "completed",
  "inARow",
  "loopRecord",
  "practice",
] as const;

/**
 * The earning loop of `characterId`: its program by the program check, and its map run going on or,
 * with `run` null, the wait for its whole set, which only a program with that switch has (D-179).
 * Its completed map runs stay below the number of the map run going on or waited for, and its streak
 * and its record below those.
 */
function earningLoop(
  value: unknown,
  characterId: CharacterId,
  records: Records,
): EarningLoop {
  const object = plainObject(value);
  const waits = own(object, "run") === null;
  const read = fields(
    object,
    waits ? [...LOOP_KEYS, "waiting" as const] : LOOP_KEYS,
  );
  const stage: LoopStage = waits
    ? { run: null, waiting: loopWait(read.waiting, characterId, records) }
    : { run: loopRun(read.run, characterId, records) };
  const runNumber = identity(read.runNumber);
  const completed = count(read.completed);
  if (completed >= runNumber) refuse();
  const inARow = count(read.inARow);
  const loopRecord = count(read.loopRecord);
  if (inARow > loopRecord || loopRecord > completed) refuse();
  const content = admitted(read.program, checkStoredLoopProgram);
  if (waits && !content.tripPlan.waitForAll) refuse();
  return {
    program: content,
    ...stage,
    runNumber,
    completed,
    inARow,
    loopRecord,
    practice: practice(read.practice),
  };
}

/**
 * The earning loops by character, none of them one of `away`, those in the manual map run or on the
 * journey.
 */
function earningLoops(
  value: unknown,
  records: Records,
  away: readonly CharacterId[],
): GameState["loops"] {
  const loops: GameState["loops"] = {};
  for (const [key, loop] of entries(value)) {
    const character = characterKey(key, records, away);
    loops[character] = earningLoop(loop, character, records);
  }
  return loops;
}

/**
 * What each stopped earning loop paid, by character; such a character has no earning loop, no manual map
 * run and no journey.
 */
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
 * What a report line says of the waiting of its loop (D-246): minutes waited from 1 up to the line's
 * `minutes`, two fields of one line that agree (D-213), and what was missing as a trip list, or null.
 */
function loopWaited(value: unknown, minutes: number): LoopWaited {
  const read = fields(value, ["minutes", "missing"]);
  const waited = identity(read.minutes);
  if (waited > minutes) refuse();
  return {
    minutes: waited,
    missing: read.missing === null ? null : tripList(read.missing),
  };
}

/** The keys of a report line; one of a loop that waited has `waited` beside them. */
const LINE_KEYS = [
  "characterId",
  "minutes",
  "chest",
  "resurrectionUsed",
  "stop",
] as const;

/**
 * A line of the report: of a character of the team, a line that is open or stopped in a catch-up
 * holding a minute at least, as only a stop in the open game goes without one.
 */
function reportLine(value: unknown, records: Records): AwayReportLine {
  const object = plainObject(value);
  const hasWaited = Object.hasOwn(object, "waited");
  const read = fields(
    object,
    hasWaited ? [...LINE_KEYS, "waited" as const] : LINE_KEYS,
  );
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
    ...(hasWaited && { waited: loopWaited(read.waited, minutes) }),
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

const HUNGER_CAUSES: Record<
  Extract<CampStop, { kind: "hunger" }>["cause"],
  true
> = { noRule: true, noFood: true, other: true };

/** The stop of the kind `kind` that names an item. */
function itemStop(value: unknown, kind: "leave" | "missing"): CampStop {
  return { kind, item: oneOf(fields(value, ["kind", "item"]).item, ITEMS) };
}

const CAMP_STOPS: {
  [K in CampStop["kind"]]: (value: unknown) => CampStop;
} = {
  hunger: (value) => {
    const read = fields(value, ["kind", "cause"]);
    return { kind: "hunger", cause: oneOf(read.cause, HUNGER_CAUSES) };
  },
  fire: (value) => {
    const read = fields(value, ["kind", "noEnergy"]);
    return { kind: "fire", noEnergy: flag(read.noEnergy) };
  },
  energy: (value) => {
    fields(value, ["kind"]);
    return { kind: "energy" };
  },
  leave: (value) => itemStop(value, "leave"),
  full: (value) => {
    fields(value, ["kind"]);
    return { kind: "full" };
  },
  missing: (value) => itemStop(value, "missing"),
};

function campStop(value: unknown): CampStop {
  return CAMP_STOPS[oneOf(own(plainObject(value), "kind"), CAMP_STOPS)](value);
}

/**
 * The action under way at the camp, its minutes left within its own. Whether a camp program may hold
 * it is not compared, since a change of the camp's lists would otherwise refuse a save the game wrote
 * (D-213).
 */
function campAction(value: unknown): CampCharacter["current"] {
  if (value === null) return null;
  const read = fields(value, ["action", "minutes", "minutesLeft"]);
  const doing = action(read.action);
  const minutes = count(read.minutes);
  const minutesLeft = identity(read.minutesLeft);
  if (minutesLeft > minutes) refuse();
  return { action: doing, minutes, minutesLeft };
}

/** An entry of the camp; a satiety or an energy above the cap of the data reads as full (D-386). */
function campCharacter(value: unknown): CampCharacter {
  const read = fields(value, [
    "satiety",
    "natureEnergy",
    "seed",
    "pieceRandom",
    "flintRandom",
    "cookingRandom",
    "dressingRandom",
    "dish",
    "current",
    "stop",
  ]);
  return {
    satiety: finite(read.satiety, 0),
    natureEnergy: natureEnergy(read.natureEnergy),
    seed: uint32(read.seed),
    pieceRandom: uint32(read.pieceRandom),
    flintRandom: uint32(read.flintRandom),
    cookingRandom: uint32(read.cookingRandom),
    dressingRandom: uint32(read.dressingRandom),
    dish: workingDish(read.dish),
    current: campAction(read.current),
    stop: read.stop === null ? null : campStop(read.stop),
  };
}

/** Numbers by item of the data, each read by `amount`. */
function byItem(
  value: unknown,
  amount: (value: unknown) => number,
): Partial<Record<ItemId, number>> {
  const held: Partial<Record<ItemId, number>> = {};
  for (const [key, one] of entries(value))
    held[oneOf(key, ITEMS)] = amount(one);
  return held;
}

/** A line of the camp's report, its work standing no longer than the minutes it holds. */
function campReportLine(value: unknown, records: Records): CampReportLine {
  const read = fields(value, [
    "characterId",
    "minutes",
    "made",
    "practice",
    "stops",
  ]);
  const characterId = identity(read.characterId);
  if (!records.characters.has(characterId)) refuse();
  const minutes = identity(read.minutes);
  let stood = 0;
  const stops = list(read.stops).map((item) => {
    const entry = fields(item, ["stop", "minutes"]);
    const lasted = count(entry.minutes);
    stood += lasted;
    return { stop: campStop(entry.stop), minutes: lasted };
  });
  if (stood > minutes) refuse();
  return {
    characterId,
    minutes,
    made: byItem(read.made, count),
    practice: practice(read.practice),
    stops,
  };
}

/**
 * The camp: entries of characters of the team, and a report of at most one line for each. A number to
 * leave above the chest's capacity loads as it stands, as a chest above it does (D-386).
 */
function camp(value: unknown, records: Records): Camp {
  const read = fields(value, [
    "campfireMinutes",
    "emberMinutesLeft",
    "embersUsed",
    "leaveAtLeast",
    "characters",
    "report",
  ]);
  const characters: Camp["characters"] = {};
  for (const [key, entry] of entries(read.characters))
    characters[characterKey(key, records, [])] = campCharacter(entry);
  const report = list(read.report).map((line) => campReportLine(line, records));
  if (new Set(report.map((line) => line.characterId)).size !== report.length)
    refuse();
  const campfireMinutes = count(read.campfireMinutes);
  return {
    campfireMinutes,
    ...embers(read, campfireMinutes),
    leaveAtLeast: byItem(read.leaveAtLeast, identity),
    characters,
    report,
  };
}

const GAME_KEYS = [
  "programs",
  "nextProgramId",
  "mapPrograms",
  "campPrograms",
  "lastEnteredProgram",
  "understanding",
  "knowledgeSeen",
  "ruleCounts",
  "countsProgram",
  "ruleFaults",
  "team",
  "nextCharacterId",
  "run",
  "lastSeed",
  "paused",
  "solvedMaps",
  "pace",
  "journeyPace",
  "discovery",
  "realMsCarry",
  "loops",
  "stoppedLoops",
  "awayReport",
  "saveTimeMs",
  "madeAtMs",
  "hints",
  "toolsLeftBy",
  "camp",
] as const;

/**
 * The hints of the tutorial of a game (D-482): those counted as shown, each at most once, and
 * whether the player has brought the hints back.
 */
function hints(value: unknown): GameState["hints"] {
  const read = fields(value, ["shown", "restored"]);
  return { shown: uniqueOf(read.shown, HINTS), restored: flag(read.restored) };
}

const KNOWLEDGE_KEYS = [
  "trees",
  "actions",
  "conditions",
  "items",
  "creatures",
] as const;

/**
 * The counts of what the player saw on the screen Wiedza (D-531): exactly the five keys, each a whole
 * number from 0 up to the length of its list in the Understanding of the same document. A count above
 * it is no state the game makes, since a list only grows (D-386).
 */
function knowledgeSeen(value: unknown, known: Understanding): KnowledgeSeen {
  const read = fields(value, KNOWLEDGE_KEYS);
  const seen = {} as KnowledgeSeen;
  for (const key of KNOWLEDGE_KEYS) {
    seen[key] = count(read[key]);
    if (seen[key] > known[key].length) refuse();
  }
  return seen;
}

/**
 * The game state of a document, every key read and checked. The save time is a safe integer of any
 * sign, as the moment the next use returns is: every document is stamped, and a device clock set
 * before 1970 is the player's own, so a save the game wrote is never refused for it. A document
 * whose Understanding lacks the condition „Zawsze” or the action „Eksploruj”, which a new game's
 * holds (D-118), is refused though well formed, since in its game no character would ever explore;
 * so is one whose Understanding holds no archetype, since in its game no character can be created.
 * These are the states the load refuses because the game cannot go on (D-213).
 */
function game(value: unknown): GameState {
  const object = plainObject(value);
  const hadFunction = Object.hasOwn(object, "functions");
  const hasJourney = Object.hasOwn(object, "journey");
  const read = fields(object, [
    ...GAME_KEYS,
    ...(hadFunction ? FUNCTION_KEYS : []),
    ...(hasJourney ? (["journey"] as const) : []),
  ]);
  const known = understanding(read.understanding);
  const atStart = newUnderstanding();
  if (
    !atStart.conditions.every((kind) => known.conditions.includes(kind)) ||
    !atStart.actions.every((kind) => known.actions.includes(kind)) ||
    known.archetypes.length === 0
  )
    refuse();
  const held: Pick<GameState, (typeof FUNCTION_KEYS)[number]> = hadFunction
    ? playerFunctions(read)
    : {};
  const nextProgramId = identity(read.nextProgramId);
  const programs = programList(read.programs, nextProgramId, held.functions);
  const nextCharacterId = identity(read.nextCharacterId);
  const theTeam = team(read.team, nextCharacterId, known);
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
    nextFunctionId: held.nextFunctionId ?? null,
    nextProgramId,
    listed: new Map(programs.map((saved) => [saved.id, saved.kind])),
    characters: new Map(
      theTeam.characters.map((character) => [character.id, character]),
    ),
    trees: known.trees,
  };
  const run = read.run === null ? null : mapRun(read.run, records);
  const journey = hasJourney ? journeyOf(read.journey, records) : undefined;

  const counts = read.ruleCounts === null ? null : ruleCounts(read.ruleCounts);
  const countsProgram =
    read.countsProgram === null
      ? null
      : listedMapProgram(read.countsProgram, records);
  if (run && countsProgram !== null) refuse();
  const written =
    run?.copy.program ??
    programs.find((saved) => saved.id === countsProgram)?.program;
  const counted =
    written &&
    expandedProgram(written, run ? run.copy.functions : held.functions);
  if ((counts === null) !== (counted === undefined)) refuse();
  if (counts && counted) agreeCountsWithRules(counts, counted);

  const discovery =
    read.discovery === null ? null : understanding(read.discovery);
  const paused = flag(read.paused);
  const realMsCarry = carriedMs(read.realMsCarry);
  if (!run && (paused || discovery !== null || realMsCarry !== 0)) refuse();
  // The mark of a pause for the tutorial stands only on a map run in the pause of its first game minute (D-519).
  if (run?.pausedForTutorial && (!paused || run.minute > 0 || mapRunEnded(run)))
    refuse();
  if (!PACES.includes(read.pace as number)) refuse();
  if (!JOURNEY_PACES.includes(read.journeyPace as number)) refuse();

  // A journey that ended keeps its character from the camp too, until „Zakończ” or „Restart”.
  if (journey && run?.character.id === journey.character.id) refuse();
  const away = [run, journey].flatMap((outing) =>
    outing ? [outing.character.id] : [],
  );
  const loops = earningLoops(read.loops, records, away);
  const looping = Object.keys(loops).map(Number);
  // The slots the player changed are marked against an earning loop's map run going on (D-460), so a
  // loop that waits has none.
  if (
    theTeam.characters.some(
      (character) =>
        character.changedSlots.length > 0 && loops[character.id]?.run == null,
    )
  )
    refuse();

  return {
    programs,
    ...held,
    nextProgramId,
    mapPrograms: programsByCharacter(read.mapPrograms, records, "map"),
    campPrograms: programsByCharacter(read.campPrograms, records, "camp"),
    lastEnteredProgram:
      read.lastEnteredProgram === null
        ? null
        : givenProgram(read.lastEnteredProgram, records, "map"),
    understanding: known,
    knowledgeSeen: knowledgeSeen(read.knowledgeSeen, known),
    ruleCounts: counts,
    countsProgram,
    ruleFaults: ruleFaults(read.ruleFaults, counts, run, records.characters),
    team: theTeam,
    nextCharacterId,
    run,
    ...(journey && { journey }),
    lastSeed: uint32(read.lastSeed),
    // A map run that goes on comes back paused, and one that ended as it ended (D-212).
    paused: run !== null && !mapRunEnded(run) ? true : paused,
    solvedMaps,
    pace: read.pace as Pace,
    journeyPace: read.journeyPace as JourneyPace,
    discovery,
    realMsCarry,
    loops,
    stoppedLoops: stoppedLoops(read.stoppedLoops, records, [
      ...away,
      ...looping,
    ]),
    awayReport: awayReport(read.awayReport, records),
    saveTimeMs: integer(read.saveTimeMs),
    // Any safe integer, like the save time: the browser's clock when the game was made, compared with
    // no clock here (D-386).
    madeAtMs: integer(read.madeAtMs),
    hints: hints(read.hints),
    toolsLeftBy: uniqueOf(read.toolsLeftBy, ARCHETYPES),
    camp: camp(read.camp, records),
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
          ? ownData(character, "archetypeId")?.value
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
 * document kept in page memory, or the reason it gives none, checked in this order: a value with no
 * whole `version` is `shape`, another version than the current one is `version`, a readable team
 * naming an archetype the data lacks is `archetype`, and a document otherwise badly formed — its
 * keys, types, ranges, identifiers, references, lists, pieces or the agreement of its own fields,
 * a character's archetype among those its Understanding holds — or whose Understanding lacks
 * „Zawsze” or „Eksploruj”, or holds no archetype, is `shape` (D-213). A well-formed game state
 * that today's rules and data would not make loads as it stands, trimmed and repaired in nothing. A
 * map run or a journey that goes on comes back paused, and one that ended as it ended; no real time
 * enters the load. No value a document can hold makes it throw, while an error of this code is no refusal and
 * leaves as the error it is. It changes nothing passed to it and shares nothing with it.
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
