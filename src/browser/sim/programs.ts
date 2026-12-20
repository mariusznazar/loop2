import { itemTargets, type ItemAction } from "./action-targets.js";
import { ITEMS } from "./data/items.js";
import { MAPS, type MapDef } from "./data/maps.js";
import { CONNECTIVES, type ConnectiveId } from "./data/conditions.js";
import type { GameResult } from "./game.js";
import { conditionNumber, fittedPlaces, onStep } from "./program.js";
import type { GearPlace } from "./data/gear.js";
import { mapRunEnded, type GameEvent } from "./run.js";
import type {
  Action,
  CharacterId,
  Condition,
  ConditionList,
  GameMapRun,
  GameState,
  ItemId,
  JoinedCondition,
  MapRun,
  Program,
  ProgramId,
  ProgramNameCheck,
  ProgramRule,
  ResourceId,
  SavedProgram,
  TripEntry,
} from "./types.js";

/**
 * The program check's refusal of a value outside the closed lists, told apart from a fault of the
 * code: the load of a saved game state turns this one error into its own refusal.
 */
export class ProgramCheckError extends Error {}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** A value in a refusal's message; an object may refuse to become text, so it stays a word. */
function shown(value: unknown): string {
  return isObject(value) ? "an object" : String(value);
}

/** The resources a program may name: the run's map's, or without a run those of any map. */
export function allowedResources(run: MapRun | null): ReadonlySet<string> {
  const maps: MapDef[] = run ? [MAPS[run.mapId]] : Object.values(MAPS);
  return new Set(
    maps.flatMap((map) => map.resources.map((resource) => resource.id)),
  );
}

function checkResource(
  value: unknown,
  allowed: ReadonlySet<string>,
): ResourceId {
  if (typeof value !== "string" || !allowed.has(value)) {
    throw new ProgramCheckError(
      `program: resource ${shown(value)} is not a resource of the map`,
    );
  }
  return value as ResourceId;
}

/** An item of the data, bound to no map. */
function checkItem(value: unknown): ItemId {
  if (typeof value !== "string" || !Object.hasOwn(ITEMS, value)) {
    throw new ProgramCheckError(
      `program: item ${shown(value)} is not an item of the data`,
    );
  }
  return value as ItemId;
}

/**
 * An item that a verb takes as its target: one of the verb's targets the data give at this call
 * (D-443), so an item of the data that the verb does not take, and a value that is no item, are
 * refused.
 */
function checkTarget(kind: ItemAction["kind"], value: unknown): ItemId {
  if (
    typeof value !== "string" ||
    !itemTargets(kind).some((target) => target === value)
  ) {
    throw new ProgramCheckError(
      `program: item ${shown(value)} is not a target of the action kind ${kind}`,
    );
  }
  return value as ItemId;
}

/**
 * A place of the gear that the condition „Puste — {miejsce}” names: one some item of the data fits at
 * this call (D-459). A place is named by its kind only, so a pocket's number or position is refused.
 */
function checkPlace(value: unknown): GearPlace {
  if (
    typeof value !== "string" ||
    !fittedPlaces().some((place) => place === value)
  ) {
    throw new ProgramCheckError(
      `program: place ${shown(value)} is not a place some item of the data fits`,
    );
  }
  return value as GearPlace;
}

/**
 * How far a number may lie from its step's grid and still be taken, as a part of the step: binary
 * rounding, never a number the player could type.
 */
const STEP_TOLERANCE = 1e-9;

/**
 * The number of a condition of `kind`: a finite number from the kind's minimum to its maximum, on
 * its step counted from the minimum, held as the decimal of that step.
 */
function checkNumber(kind: Condition["kind"], value: unknown): number {
  const number = conditionNumber(kind);
  if (!number)
    throw new ProgramCheckError(
      `program: condition kind ${kind} takes no number`,
    );
  const { min, max, step } = number;
  if (
    typeof value !== "number" ||
    !Number.isFinite(value) ||
    value < min ||
    value > max
  ) {
    throw new ProgramCheckError(
      `program: ${shown(value)} is not a number from ${min} to ${max}`,
    );
  }
  const held = onStep(value, number);
  if (Math.abs(value - held) > step * STEP_TOLERANCE) {
    throw new ProgramCheckError(
      `program: ${shown(value)} does not lie on the step ${step} from ${min}`,
    );
  }
  return held;
}

/**
 * How a condition's resource, number and place are read: by the editor against the resources
 * allowed and today's range, step and fitted places of the data; the load of a saved game reads
 * them by their identifier and type alone (D-213).
 */
export type ConditionReading = {
  resources: ReadonlySet<string>;
  number: (kind: Condition["kind"], value: unknown) => number;
  place: (value: unknown) => GearPlace;
};

/** The editor's reading of a condition, over the resources `allowed`. */
function editorReading(allowed: ReadonlySet<string>): ConditionReading {
  return { resources: allowed, number: checkNumber, place: checkPlace };
}

function checkCondition(value: unknown, reading: ConditionReading): Condition {
  if (!isObject(value))
    throw new ProgramCheckError("program: a rule has no condition");
  switch (value.kind) {
    case "always":
      return { kind: "always" };
    case "hereBelow": {
      const number = reading.number("hereBelow", value.value);
      return {
        kind: "hereBelow",
        resource: checkResource(value.resource, reading.resources),
        value: number,
      };
    }
    case "itemBelow": {
      const number = reading.number("itemBelow", value.value);
      return { kind: "itemBelow", item: checkItem(value.item), value: number };
    }
    case "itemAtLeast": {
      const number = reading.number("itemAtLeast", value.value);
      return {
        kind: "itemAtLeast",
        item: checkItem(value.item),
        value: number,
      };
    }
    // The body's conditions, nature energy's and those on the campfire name nothing: the
    // simulation reads the character's body and energy, and the campfire on its tile or the
    // nearest one.
    case "temperatureBelow":
    case "satietyBelow":
    case "natureEnergyBelow":
    case "campfireLeftBelow":
    case "healthBelow":
    case "opponentHealthBelow":
      return {
        kind: value.kind,
        value: reading.number(value.kind, value.value),
      };
    case "awayFromCampfire":
      return { kind: "awayFromCampfire" };
    case "emptyPlace":
      return { kind: "emptyPlace", place: reading.place(value.place) };
    default:
      throw new ProgramCheckError(
        `program: condition kind ${shown(value.kind)} is not on the closed list`,
      );
  }
}

/**
 * The most lists of a condition that may stand one within another, the list at the top counting as
 * the first (D-491).
 */
export const CONDITION_DEPTH_BOUND = 100;

/**
 * A condition of the closed list or a list of conditions, `depth` being how deep a list stands there.
 * A value with no `kind` is read as a list.
 */
function checkPart(
  value: unknown,
  reading: ConditionReading,
  depth: number,
): JoinedCondition {
  return isObject(value) && !("kind" in value)
    ? checkConditionList(value, reading, depth)
    : checkCondition(value, reading);
}

/**
 * A copy of a list of conditions standing `depth` deep, built from its two fields. The depth is
 * checked before the parts are read, so no value takes the check deeper than the bound.
 */
function checkConditionList(
  value: Record<string, unknown>,
  reading: ConditionReading,
  depth: number,
): ConditionList {
  if (depth > CONDITION_DEPTH_BOUND)
    throw new ProgramCheckError(
      `program: lists of conditions stand more than ${CONDITION_DEPTH_BOUND} deep`,
    );
  const { connective, parts } = value;
  if (typeof connective !== "string" || !Object.hasOwn(CONNECTIVES, connective))
    throw new ProgramCheckError(
      `program: connective ${shown(connective)} is not a connective of the data`,
    );
  if (!Array.isArray(parts) || parts.length === 0)
    throw new ProgramCheckError("program: a list of conditions has no part");
  return {
    connective: connective as ConnectiveId,
    // `Array.from` visits a hole too, which `map` would pass over and keep.
    parts: Array.from(parts, (part: unknown) =>
      checkPart(part, reading, depth + 1),
    ),
  };
}

/** `checkJoinedCondition` by `reading`. */
function checkTopCondition(
  value: unknown,
  reading: ConditionReading,
): JoinedCondition {
  const condition = checkPart(value, reading, 1);
  if (
    "parts" in condition &&
    condition.parts.length === 1 &&
    "kind" in condition.parts[0]
  )
    throw new ProgramCheckError(
      "program: one condition stands by itself, not in a list",
    );
  return condition;
}

/**
 * A copy of the condition of a program rule or rule group, of one condition of the closed list or
 * of several (D-491); throws `ProgramCheckError` on any other value. It brings nothing to another
 * form: a list at the top of one condition of the closed list is refused, and every other list
 * stays as it stands.
 */
export function checkJoinedCondition(
  value: unknown,
  run: MapRun | null,
): JoinedCondition {
  return checkTopCondition(value, editorReading(allowedResources(run)));
}

export function checkAction(
  value: unknown,
  allowed: ReadonlySet<string>,
): Action {
  if (!isObject(value))
    throw new ProgramCheckError("program: a rule has no action");
  switch (value.kind) {
    case "explore":
      return { kind: "explore" };
    case "wander":
      return { kind: "wander" };
    case "walkTo":
      return {
        kind: "walkTo",
        resource: checkResource(value.resource, allowed),
      };
    // „Wyczuj” takes a resource of the maps as the actions of walking and gathering do (D-289).
    case "gather":
    case "patrol":
    case "sense":
      return {
        kind: value.kind,
        resource: checkResource(value.resource, allowed),
      };
    // A verb with a target names an item among the verb's targets, and the action is built from the
    // two fields alone.
    case "drop":
    case "lightItem":
    case "feedCampfire":
    case "eat":
    case "craft":
    case "tend":
    case "pressure":
    case "equip":
    case "strike":
    case "repair":
    case "renew":
      return { kind: value.kind, item: checkTarget(value.kind, value.item) };
    // The actions on the campfire alone name nothing: the simulation picks the campfire on the
    // character's tile, or the nearest one.
    case "walkToCampfire":
      return { kind: "walkToCampfire" };
    case "craftCampfire":
      return { kind: "craftCampfire" };
    case "lightCampfire":
      return { kind: "lightCampfire" };
    case "kick":
      return { kind: "kick" };
    case "dodge":
      return { kind: "dodge" };
    // The spells that name nothing: „Otul” and the three of combat.
    case "wrap":
    case "spark":
    case "gust":
    case "gale":
      return { kind: value.kind };
    default:
      throw new ProgramCheckError(
        `program: action kind ${shown(value.kind)} is not on the closed list`,
      );
  }
}

/** A positive safe integer, so a stored identity remains exact. */
function checkIdentity(value: unknown): number {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 1)
    throw new ProgramCheckError(
      "program: an identity is not a positive safe integer",
    );
  return value;
}

/** Each identity occurs once and precedes its next-identity counter. */
function uniqueIdentity(
  value: unknown,
  next: number,
  seen: Set<number>,
): number {
  const id = checkIdentity(value);
  if (id >= next || seen.has(id))
    throw new ProgramCheckError(
      "program: an identity is duplicated or reaches its next counter",
    );
  seen.add(id);
  return id;
}

/** A trip list: items of the data, each once, each count a safe integer from 1 up (D-181). */
function checkTripList(value: unknown): TripEntry[] {
  if (!Array.isArray(value))
    throw new ProgramCheckError("program: no trip list");
  const seen = new Set<ItemId>();
  return value.map((entry: unknown) => {
    if (!isObject(entry)) throw new ProgramCheckError("program: no trip entry");
    const item = checkItem(entry.item);
    const count = entry.count;
    if (
      seen.has(item) ||
      typeof count !== "number" ||
      !Number.isSafeInteger(count) ||
      count < 1
    )
      throw new ProgramCheckError(
        "program: duplicate trip item or invalid count",
      );
    seen.add(item);
    return { item, count };
  });
}

/** A copy of the program built from the closed list; throws on anything outside it. */
export function checkProgram(value: unknown, run: MapRun | null): Program {
  return checkProgramBy(value, editorReading(allowedResources(run)));
}

/** A copy of the program built from the closed list, its conditions read by `reading`. */
export function checkProgramBy(
  value: unknown,
  reading: ConditionReading,
): Program {
  if (!isObject(value) || !Array.isArray(value.groups))
    throw new ProgramCheckError("program: no list of groups");
  const nextGroupId = checkIdentity(value.nextGroupId);
  const nextRuleId = checkIdentity(value.nextRuleId);
  const groupIds = new Set<number>();
  const ruleIds = new Set<number>();
  const groups = value.groups.map((group: unknown) => {
    if (
      !isObject(group) ||
      typeof group.name !== "string" ||
      !Array.isArray(group.rules) ||
      Object.hasOwn(group, "groups")
    )
      throw new ProgramCheckError(
        "program: a group must hold a name and a list of rules at one level",
      );
    const id = uniqueIdentity(group.id, nextGroupId, groupIds);
    const condition = checkTopCondition(group.condition, reading);
    const rules = group.rules.map((rule: unknown): ProgramRule => {
      if (!isObject(rule))
        throw new ProgramCheckError(
          "program: a rule is not a pair of a condition and an action",
        );
      return {
        id: uniqueIdentity(rule.id, nextRuleId, ruleIds),
        condition: checkTopCondition(rule.condition, reading),
        action: checkAction(rule.action, reading.resources),
      };
    });
    return { id, name: group.name, condition, rules };
  });
  if (!isObject(value.tripPlan))
    throw new ProgramCheckError("program: no trip plan");
  const tripPlan = {
    take: checkTripList(value.tripPlan.take),
    bring: checkTripList(value.tripPlan.bring),
  };
  return { groups, nextGroupId, nextRuleId, tripPlan };
}

/**
 * The counts of the rules of `previous` carried over to the rules of `program`: counts follow rule
 * identity and canonical validated content, never group or position.
 */
export function reconcileCounts(
  counts: GameState["ruleCounts"],
  previous: Program,
  program: Program,
): GameState["ruleCounts"] {
  if (counts === null) return null;
  const before = new Map(
    previous.groups.flatMap((group) =>
      group.rules.map((rule) => [rule.id, rule] as const),
    ),
  );
  return Object.fromEntries(
    program.groups.flatMap((group) =>
      group.rules.map((rule) => {
        const old = before.get(rule.id);
        const unchanged =
          old &&
          JSON.stringify([old.condition, old.action]) ===
            JSON.stringify([rule.condition, rule.action]);
        return [rule.id, unchanged ? (counts[rule.id] ?? 0) : 0];
      }),
    ),
  );
}

/** Deep equality of plain data: the same keys with equal values, arrays in order. */
export function sameData(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (!isObject(a) || !isObject(b) || Array.isArray(a) !== Array.isArray(b))
    return false;
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((key) => Object.hasOwn(b, key) && sameData(a[key], b[key]))
  );
}

/** The name of the program a new game holds. */
export const FIRST_PROGRAM_NAME = "Program";

/** The content of a new program: the empty rule group „Program” under „Zawsze” (D-91). */
export function emptyProgram(): Program {
  return {
    tripPlan: { take: [], bring: [] },
    groups: [
      { id: 1, name: "Program", condition: { kind: "always" }, rules: [] },
    ],
    nextGroupId: 2,
    nextRuleId: 1,
  };
}

/** The program of the list numbered `id`, or undefined where none is, such as after a deletion. */
export function programById(
  programs: readonly SavedProgram[],
  id: ProgramId | null | undefined,
): SavedProgram | undefined {
  return id === null || id === undefined
    ? undefined
    : programs.find((saved) => saved.id === id);
}

/**
 * The program a character with no pick and no program used last goes with (D-170): the program
 * with which a character last entered a map while it is on the list, or else the first of the list.
 */
export function teamProgram(state: GameState): SavedProgram {
  return (
    programById(state.programs, state.lastEnteredProgram) ?? state.programs[0]
  );
}

/**
 * The program a character enters a map with when the send names none (D-170): the first still on
 * the list of the program picked for that character in the card „Wyślij na wyprawę” of the page of
 * a map, the character's program used last, the program with which a character last entered a map
 * and the first program of the list.
 */
export function rowProgram(
  state: GameState,
  characterId: CharacterId,
): SavedProgram {
  return (
    programById(state.programs, state.pickedPrograms[characterId]) ??
    programById(state.programs, state.lastUsedPrograms[characterId]) ??
    teamProgram(state)
  );
}

/**
 * Whether two contents differ in what a character does by a program: the rules, the rule groups in
 * their order or the trip plan, compared as plain data, so the order in which an object's keys were
 * made counts for nothing. The identity counters of the program decide no behaviour and are left out
 * (D-442).
 */
function contentDiffers(before: Program, after: Program): boolean {
  return !sameData(
    [before.groups, before.tripPlan],
    [after.groups, after.tripPlan],
  );
}

/**
 * The list with the content of the program numbered `id` replaced, and its content revision one
 * higher where the content differs from what it was (D-442); the others stay.
 */
export function withProgramContent(
  programs: readonly SavedProgram[],
  id: ProgramId,
  program: Program,
): SavedProgram[] {
  return programs.map((saved) =>
    saved.id === id
      ? {
          ...saved,
          program,
          contentRevision:
            saved.contentRevision +
            (contentDiffers(saved.program, program) ? 1 : 0),
        }
      : saved,
  );
}

/**
 * The name a program takes from typed text (D-169): the text without white space at its start and
 * end. It is refused as `empty` where nothing is left, and as `taken` where the name of a program
 * other than `ownId` equals it regardless of letter case; a program's own name in another letter
 * case does not block its rename. The length is not limited.
 */
export function programName(
  programs: readonly SavedProgram[],
  text: string,
  ownId?: ProgramId,
): ProgramNameCheck {
  const name = typeof text === "string" ? text.trim() : "";
  if (name === "") return { ok: false, reason: "empty" };
  const folded = name.toLowerCase();
  const taken = programs.some(
    (saved) => saved.id !== ownId && saved.name.toLowerCase() === folded,
  );
  return taken ? { ok: false, reason: "taken" } : { ok: true, name };
}

/** „Program n” for the smallest n from 2 that no program's name takes, letter case ignored. */
export function suggestedProgramName(
  programs: readonly SavedProgram[],
): string {
  const taken = new Set(programs.map((saved) => saved.name.toLowerCase()));
  let n = 2;
  while (taken.has(`program ${n}`)) n += 1;
  return `Program ${n}`;
}

function requireProgram(
  state: GameState,
  programId: ProgramId,
  operation: string,
): SavedProgram {
  const saved = programById(state.programs, programId);
  if (!saved)
    throw new Error(
      `${operation}: no program ${String(programId)} on the list`,
    );
  return saved;
}

/**
 * Creates a program with the suggested name, the next program number and one empty rule group
 * „Program” under „Zawsze”, at the end of the list. The caller finds its number as the last
 * program of the new list, or as the previous `nextProgramId`.
 */
export function createProgram(state: GameState): GameResult {
  return {
    state: {
      ...state,
      programs: [
        ...state.programs,
        {
          id: state.nextProgramId,
          name: suggestedProgramName(state.programs),
          program: emptyProgram(),
          contentRevision: 0,
        },
      ],
      nextProgramId: state.nextProgramId + 1,
    },
    events: [],
  };
}

/**
 * The name a pulled or a copied program takes on the list: its own name where no program of the list
 * bears it, letter case ignored, else the name, a space and „(n)” for the smallest n from 2 that makes it
 * free (D-169).
 */
function freeName(taken: ReadonlySet<string>, name: string): string {
  if (!taken.has(name.toLowerCase())) return name;
  let n = 2;
  while (taken.has(`${name} (${n})`.toLowerCase())) n += 1;
  return `${name} (${n})`;
}

/**
 * Appends the programs a previous save gave to the end of the list, in order, each with the next
 * program number (`nextProgramId` rises by their count, D-165). Each name is numbered against the
 * list including the programs appended before it (D-169). Nothing else of the game state changes.
 */
export function appendPrograms(
  state: GameState,
  read: readonly { name: string; program: Program }[],
): GameState {
  const taken = new Set(
    state.programs.map((saved) => saved.name.toLowerCase()),
  );
  const appended: SavedProgram[] = [];
  let id = state.nextProgramId;
  for (const { name, program } of read) {
    const named = freeName(taken, name);
    taken.add(named.toLowerCase());
    appended.push({ id, name: named, program, contentRevision: 0 });
    id += 1;
  }
  return {
    ...state,
    programs: [...state.programs, ...appended],
    nextProgramId: id,
  };
}

/**
 * „Kopiuj” (D-167): appends to the end of the list a new program holding the saved content of the
 * program numbered `programId`, with the next program number (D-165) and the content revision 0
 * (D-442), named as a pulled program is named against the list (D-169), so the program it makes from „Las”
 * is „Las (2)” and the one it makes from „Las (2)” is „Las (2) (2)”. The two programs share no record that an
 * act on one changes. The caller finds the new program's number as the previous `nextProgramId`. Throws on
 * a program not on the list.
 */
export function copyProgram(
  state: GameState,
  programId: ProgramId,
): GameResult {
  const copied = requireProgram(state, programId, "copyProgram");
  const taken = new Set(
    state.programs.map((saved) => saved.name.toLowerCase()),
  );
  return {
    state: {
      ...state,
      programs: [
        ...state.programs,
        {
          id: state.nextProgramId,
          name: freeName(taken, copied.name),
          program: copied.program,
          contentRevision: 0,
        },
      ],
      nextProgramId: state.nextProgramId + 1,
    },
    events: [],
  };
}

/**
 * Renames the program numbered `programId` to the name `programName` gives for `text`, keeping its
 * place; throws on a program not on the list and on a refused name.
 */
export function renameProgram(
  state: GameState,
  programId: ProgramId,
  text: string,
): GameResult {
  requireProgram(state, programId, "renameProgram");
  const checked = programName(state.programs, text, programId);
  if (!checked.ok)
    throw new Error(`renameProgram: the name is refused as ${checked.reason}`);
  return {
    state: {
      ...state,
      programs: state.programs.map((saved) =>
        saved.id === programId ? { ...saved, name: checked.name } : saved,
      ),
    },
    events: [],
  };
}

/**
 * Deletes the program numbered `programId`; throws on a program not on the list and while the list
 * holds one program. Where the map run's copy belongs to it, the copy's number becomes none and the
 * copy keeps the name the program had; where the counts stand beside it after „Zakończ”, they are
 * cleared. Records that name it find no program from then on.
 */
export function deleteProgram(
  state: GameState,
  programId: ProgramId,
): GameResult {
  const deleted = requireProgram(state, programId, "deleteProgram");
  if (state.programs.length === 1)
    throw new Error("deleteProgram: the last program of the list stays");
  const run = state.run;
  const copyLosesProgram = run !== null && run.copy.programId === programId;
  const countsLoseProgram = state.countsProgram === programId;
  return {
    state: {
      ...state,
      programs: state.programs.filter((saved) => saved.id !== programId),
      ...(run &&
        copyLosesProgram && {
          run: {
            ...run,
            copy: { ...run.copy, programId: null, deletedName: deleted.name },
          },
        }),
      ...(countsLoseProgram && { ruleCounts: null, countsProgram: null }),
    },
    events: [],
  };
}

/**
 * Replaces the content of the program numbered `programId`, checked against the resources of every
 * map; throws on a program not on the list and on a program outside the closed lists. Where the
 * counts stand beside that program after „Zakończ”, they are reconciled with the new content. It
 * never changes the map run, its copy, its streak, its beaten attacks or its counts during one.
 */
export function editProgram(
  state: GameState,
  programId: ProgramId,
  program: Program,
): GameResult {
  const edited = requireProgram(state, programId, "editProgram");
  const checked = checkProgram(program, null);
  return {
    state: {
      ...state,
      programs: withProgramContent(state.programs, programId, checked),
      ...(state.countsProgram === programId && {
        ruleCounts: reconcileCounts(state.ruleCounts, edited.program, checked),
      }),
    },
    events: [],
  };
}

/**
 * Picks the program a character enters a map with, in the card „Wyślij na wyprawę” of the page of a
 * map (D-170), kept until that character is sent; throws on a character not in the team and on a
 * program not on the list.
 */
export function pickProgram(
  state: GameState,
  characterId: CharacterId,
  programId: ProgramId,
): GameResult {
  if (!state.team.characters.some((listed) => listed.id === characterId))
    throw new Error(
      `pickProgram: no character ${String(characterId)} in the team`,
    );
  requireProgram(state, programId, "pickProgram");
  return {
    state: {
      ...state,
      pickedPrograms: { ...state.pickedPrograms, [characterId]: programId },
    },
    events: [],
  };
}

/** The counts of a copy that has not yet fired: every rule of `program` at zero. */
export function zeroCounts(program: Program): GameState["ruleCounts"] {
  return Object.fromEntries(
    program.groups.flatMap((group) => group.rules.map((rule) => [rule.id, 0])),
  );
}

/**
 * The state with the map run's copy replaced by `program`, already checked: the counts are
 * reconciled with it and, where it differs from the copy before it — groups and rules in order with
 * their identities, conditions and actions, and the identity counters — the streak and the beaten
 * attacks of a map run not ended become 0, paused or not, and a streak that stood above zero is
 * reported as one event of its loss, at the map run's minute. A trip-plan-only change leaves that
 * progress and the counts. The copy's program number and base stay.
 */
export function withCopyProgram(
  state: GameState,
  run: GameMapRun,
  program: Program,
): GameResult {
  const previous = run.copy.program;
  const ruleContentChanged = !sameData(
    [previous.groups, previous.nextGroupId, previous.nextRuleId],
    [program.groups, program.nextGroupId, program.nextRuleId],
  );
  const zeroed = !mapRunEnded(run) && ruleContentChanged;
  const events: GameEvent[] =
    zeroed && run.streak > 0
      ? [
          {
            kind: "streakLost",
            minute: run.minute,
            streak: run.streak,
            cause: "programChanged",
          },
        ]
      : [];
  return {
    state: {
      ...state,
      ruleCounts: reconcileCounts(state.ruleCounts, run.copy.program, program),
      run: {
        ...run,
        copy: { ...run.copy, program },
        ...(zeroed && { streak: 0, defeatedAttacks: 0 }),
      },
    },
    events,
  };
}

/**
 * The measure „the copy has unsaved changes”: the map run's copy differs from its base, compared
 * as whole data (trip plan and identity counters included), or its program is gone from
 * the list. False without a map run.
 */
export function copyHasUnsavedChanges(state: GameState): boolean {
  const run = state.run;
  if (!run) return false;
  return (
    !sameData(run.copy.program, run.copy.base) ||
    programById(state.programs, run.copy.programId) === undefined
  );
}

/**
 * The measure „the copy's program has changes the copy lacks”: the copy's program is on the list
 * and its content differs from the copy's base, compared as `setProgram` compares programs. False
 * without a map run and where the program is gone.
 */
export function programHasChangesCopyLacks(state: GameState): boolean {
  const run = state.run;
  if (!run) return false;
  const owner = programById(state.programs, run.copy.programId);
  return owner !== undefined && !sameData(owner.program, run.copy.base);
}

function requireMapRun(state: GameState, operation: string): GameMapRun {
  if (!state.run) throw new Error(`${operation}: there is no map run`);
  return state.run;
}

/**
 * Saves the map run's copy into its program: the program's content and the copy's base become the
 * copy. The copy, the streak, the beaten attacks and the counts stay, and nothing asks for
 * confirmation where the program has changes the copy lacks. Allowed also in a map run ended in
 * death or a completion. Throws without a map run, without unsaved changes and with the copy's
 * program gone.
 */
export function saveCopyIntoProgram(state: GameState): GameResult {
  const run = requireMapRun(state, "saveCopyIntoProgram");
  const owner = programById(state.programs, run.copy.programId);
  if (!owner)
    throw new Error("saveCopyIntoProgram: the copy's program is gone");
  if (!copyHasUnsavedChanges(state))
    throw new Error("saveCopyIntoProgram: the copy has no unsaved changes");
  return {
    state: {
      ...state,
      programs: withProgramContent(state.programs, owner.id, run.copy.program),
      run: { ...run, copy: { ...run.copy, base: run.copy.program } },
    },
    events: [],
  };
}

/**
 * Saves the map run's copy as a new program named by `programName` for `text`, at the end of the
 * list with the next program number and the copy's content. The copy takes the new program's number
 * and its base becomes the copy; the character's program used last becomes the new program. The
 * copy's content, the streak, the beaten attacks and the counts stay, and this is no switch.
 * Allowed also in a map run ended in death or a completion and with the copy's program gone. Throws
 * without a map run, without unsaved changes and on a refused name.
 */
export function saveCopyAsNewProgram(
  state: GameState,
  text: string,
): GameResult {
  const run = requireMapRun(state, "saveCopyAsNewProgram");
  if (!copyHasUnsavedChanges(state))
    throw new Error("saveCopyAsNewProgram: the copy has no unsaved changes");
  const checked = programName(state.programs, text);
  if (!checked.ok)
    throw new Error(
      `saveCopyAsNewProgram: the name is refused as ${checked.reason}`,
    );
  const id = state.nextProgramId;
  return {
    state: {
      ...state,
      programs: [
        ...state.programs,
        {
          id,
          name: checked.name,
          program: run.copy.program,
          contentRevision: 0,
        },
      ],
      nextProgramId: id + 1,
      lastUsedPrograms: { ...state.lastUsedPrograms, [run.character.id]: id },
      run: {
        ...run,
        copy: {
          program: run.copy.program,
          programId: id,
          deletedName: null,
          base: run.copy.program,
        },
      },
    },
    events: [],
  };
}

/**
 * Discards the changes of the map run's copy: the copy becomes its base, as an edit of the copy
 * does — the counts are reconciled and the streak and the beaten attacks of a map run not ended
 * become 0 where the copy changes, a streak above zero being reported as its loss. Allowed also in a
 * map run ended in death or a completion. Throws
 * without a map run, without unsaved changes and with the copy's program gone.
 */
export function discardCopyChanges(state: GameState): GameResult {
  const run = requireMapRun(state, "discardCopyChanges");
  if (programById(state.programs, run.copy.programId) === undefined)
    throw new Error("discardCopyChanges: the copy's program is gone");
  if (!copyHasUnsavedChanges(state))
    throw new Error("discardCopyChanges: the copy has no unsaved changes");
  return withCopyProgram(state, run, run.copy.base);
}

/**
 * Switches the character of the map run to the program numbered `programId`: the map run gets a
 * fresh copy record of that program, the streak and the beaten attacks become 0, every count of
 * the new copy's rules starts from zero and the character's program used last becomes it. The seed,
 * the minute, the map, the body, the backpack, the action in progress and the pause, a pause at a
 * discovery included, stay as they are. A streak above zero is reported as its loss, at the map
 * run's minute. Throws without a map run, with a map run ended in death or
 * a completion, on a program not on the list and on the program the copy belongs to.
 */
export function switchProgram(
  state: GameState,
  programId: ProgramId,
): GameResult {
  const run = requireMapRun(state, "switchProgram");
  if (mapRunEnded(run)) throw new Error("switchProgram: the map run has ended");
  const chosen = requireProgram(state, programId, "switchProgram");
  if (run.copy.programId === programId)
    throw new Error("switchProgram: the copy already belongs to that program");
  return {
    state: {
      ...state,
      ruleCounts: zeroCounts(chosen.program),
      lastUsedPrograms: {
        ...state.lastUsedPrograms,
        [run.character.id]: chosen.id,
      },
      run: {
        ...run,
        copy: {
          program: chosen.program,
          programId: chosen.id,
          deletedName: null,
          base: chosen.program,
        },
        streak: 0,
        defeatedAttacks: 0,
      },
    },
    events:
      run.streak > 0
        ? [
            {
              kind: "streakLost",
              minute: run.minute,
              streak: run.streak,
              cause: "programSwitched",
            },
          ]
        : [],
  };
}
