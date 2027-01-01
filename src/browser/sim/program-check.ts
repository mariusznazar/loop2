import {
  itemTargets,
  resourceTargets,
  type ItemAction,
} from "./action-targets.js";
import { fitsCamp } from "./camp-programs.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { MAPS } from "./data/maps.js";
import { type MapDef } from "./data/map-defs.js";
import {
  CONDITIONS,
  CONNECTIVES,
  type ConnectiveId,
} from "./data/conditions.js";
import { MOVE_KINDS, type MoveKind } from "./data/creatures.js";
import { goneInCondition, goneParts, type GonePlaces } from "./gone-parts.js";
import { fittedPlaces } from "./gear-places.js";
import { conditionNumber, onStep } from "./program.js";
import { COMPOSED_NUMBER_BOUND } from "./program-functions.js";
import { GEAR_PLACES, type GearPlace } from "./data/gear.js";
import type {
  Action,
  Condition,
  ConditionList,
  FunctionUse,
  FunctionVariable,
  GoneEntry,
  GonePart,
  JoinedCondition,
  MapRun,
  OutingRun,
  Program,
  ProgramFunction,
  ProgramKind,
  ProgramRule,
  RuleAction,
  TripEntry,
  TripPlan,
} from "./types.js";
import type { ResourceId } from "./data/resources.js";
import {
  checkUseValues,
  checkVariables,
  goneValues,
  heldNumbers,
  initialValues,
  refuseAddedNames,
  refuseAddedValues,
  usedValues,
  withMarks,
  type Refuse,
  type ValueReading,
  checkWalk,
} from "./variable-check.js";
import { namedResources } from "./walk-things.js";
import { checkWander } from "./wander.js";
import { checkLand } from "./surroundings.js";

/**
 * The program check's refusal of a value outside the closed lists, told apart from a fault of the
 * code: the load of a saved game state turns this one error into its own refusal.
 */
export class ProgramCheckError extends Error {}

const refuse: Refuse = (message) => {
  throw new ProgramCheckError(message);
};

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** A value in a refusal's message; an object may refuse to become text, so it stays a word. */
function shown(value: unknown): string {
  return isObject(value) ? "an object" : String(value);
}

/**
 * The resources any part of a program may name: the run's map's, or without a run and on a journey, which
 * goes over no map, those of any map. An edit of the copy keeps besides what the copy named before it
 * (D-990).
 */
export function allowedResources(run: OutingRun | null): ReadonlySet<string> {
  const onMap = run && !("world" in run) ? run : null;
  const maps: MapDef[] = onMap ? [MAPS[onMap.mapId]] : Object.values(MAPS);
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

/**
 * A resource of the map that a kind of action takes as its target: one of those the row of the kind
 * narrows the resources to, as the food for „Przywołaj” (D-775) and the materials taken by
 * extraction for „Odłup” (D-953).
 */
function checkTargetResource(
  kind: Action["kind"],
  value: unknown,
  allowed: ReadonlySet<string>,
): ResourceId {
  const resource = checkResource(value, allowed);
  if (!resourceTargets(kind).includes(resource))
    throw new ProgramCheckError(
      `program: resource ${resource} is not a target of the action kind ${kind}`,
    );
  return resource;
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
 * A place of the gear that the condition „Miejsce wyposażenia” names: one some item of the data fits at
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

/** A kind of a creature's move that the condition „Przeciwnik szykuje” names (D-1242). */
function checkMoveKind(value: unknown): MoveKind {
  if (typeof value !== "string" || !Object.hasOwn(MOVE_KINDS, value))
    throw new ProgramCheckError(
      `program: ${shown(value)} is not a kind of a move`,
    );
  return value as MoveKind;
}

/**
 * How far a number may lie from its step's grid and still be taken, as a part of the step: binary
 * rounding, never a number the player could type.
 */
const STEP_TOLERANCE = 1e-9;

/**
 * The number of a condition of `kind` in a program of `programKind`: a finite number from the kind's
 * minimum to its maximum, on its step counted from the minimum, held as the decimal of that step.
 */
function checkNumber(
  kind: Condition["kind"],
  value: unknown,
  programKind: ProgramKind,
): number {
  const number = conditionNumber(kind, programKind);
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
 * How a condition's resource, number and place, and an action's resource, are read: by the editor
 * against the resources allowed and today's range, step and fitted places of the data (D-376); a
 * stored condition by its identifier and type alone (D-213).
 */
type ConditionReading = {
  /** The resources a condition or an action of `kind` may name. */
  resources: (kind: unknown) => ReadonlySet<string>;
  number: (kind: Condition["kind"], value: unknown) => number;
  place: (value: unknown) => GearPlace;
  /** The most lists of a condition that may stand one within another. */
  depth: number;
  /**
   * The variables of the function whose rules are read, by their numbers; null in a program, which
   * holds no mark of a variable.
   */
  variables: ReadonlyMap<unknown, FunctionVariable> | null;
};

/**
 * The reading of a stored condition, over the resources `allowed`: a finite number as it stands and a
 * place of the gear's data, so that a range, a step or a fitting the data narrow later refuses no
 * program the game once took. The load of a saved game reads every condition so, and an edit the
 * conditions it leaves as they were.
 */
function storedReading(allowed: ReadonlySet<string>): ConditionReading {
  return {
    resources: () => allowed,
    number: (_kind, value) => {
      if (typeof value === "number" && Number.isFinite(value)) return value;
      throw new ProgramCheckError(`program: ${shown(value)} is not a number`);
    },
    place: (value) => {
      if (typeof value === "string" && Object.hasOwn(GEAR_PLACES, value))
        return value as GearPlace;
      throw new ProgramCheckError(
        `program: place ${shown(value)} is not a place of the gear`,
      );
    },
    depth: CONDITION_DEPTH_BOUND,
    variables: null,
  };
}

/** The kind and the number or place of each condition of `program`, at any depth of its lists. */
function heldConditions(program: Program | null): Set<string> {
  const held = new Set<string>();
  const visit = (condition: JoinedCondition): void => {
    if ("parts" in condition) condition.parts.forEach(visit);
    else if ("value" in condition)
      held.add(`${condition.kind} ${condition.value}`);
    else if ("place" in condition)
      held.add(`${condition.kind} ${condition.place}`);
  };
  for (const group of program?.groups ?? []) {
    visit(group.condition);
    for (const rule of group.rules) visit(rule.condition);
  }
  return held;
}

/** The resources that the conditions and the actions of `program` name, by the kind that names them. */
function heldResources(program: Program | null): Map<unknown, Set<string>> {
  const held = new Map<unknown, Set<string>>();
  const hold = (kind: string, resources: readonly string[]): void => {
    held.set(kind, new Set([...(held.get(kind) ?? []), ...resources]));
  };
  const visit = (condition: JoinedCondition): void => {
    if ("parts" in condition) condition.parts.forEach(visit);
    else if ("resource" in condition)
      hold(condition.kind, [condition.resource]);
  };
  for (const group of program?.groups ?? []) {
    visit(group.condition);
    for (const rule of group.rules) {
      visit(rule.condition);
      if ("kind" in rule.action)
        hold(rule.action.kind, namedResources(rule.action));
    }
  }
  return held;
}

/**
 * The editor's reading of a program, over the resources `allowed`. A resource outside them that
 * `previous`, the program before the edit, names in a condition or an action of the same kind is taken
 * too (D-990): a program written for another map names what the map of the run lacks, and the edit keeps
 * it, also where it copies the rule (D-987). A number or a place that `previous` already holds in a
 * condition of the same kind is one the edit left as it was, read as stored; any other is one the
 * player wrote, read against today's data (D-376). `besides` gives the numbers that the variables of
 * functions held before the edit, each after the kind of its condition.
 */
function editorReading(
  allowed: ReadonlySet<string>,
  previous: Program | null,
  programKind: ProgramKind = "map",
  besides: readonly string[] = [],
): ConditionReading {
  const stored = storedReading(allowed);
  const held = new Set([...heldConditions(previous), ...besides]);
  const resources = heldResources(previous);
  // Only a number or a text can stand in a condition the edit left as it was; an object from a
  // document may refuse to become text, so it is never looked up.
  const kept = (kind: string, value: unknown) =>
    (typeof value === "number" || typeof value === "string") &&
    held.has(`${kind} ${value}`);
  return {
    resources: (kind) => {
      const named = resources.get(kind);
      return named === undefined ? allowed : new Set([...allowed, ...named]);
    },
    number: (kind, value) =>
      kept(kind, value)
        ? stored.number(kind, value)
        : checkNumber(kind, value, programKind),
    place: (value) =>
      kept("emptyPlace", value) ? stored.place(value) : checkPlace(value),
    depth: CONDITION_DEPTH_BOUND,
    variables: null,
  };
}

/** The copy of a condition's kind and fields, without its direction. */
function checkKind(
  value: Record<string, unknown>,
  reading: ConditionReading,
): Condition {
  // As in `checkAction`: the switch tells whether the kind is one of the closed list.
  const kind = value.kind as Condition["kind"];
  switch (kind) {
    case "always":
      return { kind: "always" };
    case "hereBelow": {
      const number = reading.number("hereBelow", value.value);
      return {
        kind: "hereBelow",
        resource: checkResource(value.resource, reading.resources(kind)),
        value: number,
      };
    }
    case "itemBelow": {
      const number = reading.number("itemBelow", value.value);
      return { kind: "itemBelow", item: checkItem(value.item), value: number };
    }
    // The body's conditions, nature energy's, stamina's, that on the free places, those on the
    // campfire and the furnace, on those fed and on the next attack name nothing: the simulation reads
    // the character's body, energy and backpack, its stamina in a turn of a fight, the campfire on its
    // tile or the nearest one, the furnace of the map, those fed on it, the quiet of the map run and
    // the working dish.
    case "temperatureBelow":
    case "satietyBelow":
    case "fedSatietyBelow":
    case "dishBelow":
    case "natureEnergyBelow":
    case "staminaBelow":
    case "backpackRoomBelow":
    case "campfireLeftBelow":
    case "furnaceLeftBelow":
    case "healthBelow":
    case "opponentHealthBelow":
    case "attackPossibleWithin":
    case "campDistanceBelow":
    case "farthestBelow":
      return {
        kind,
        value: reading.number(kind, value.value),
      };
    case "awayFromCampfire":
      return { kind: "awayFromCampfire" };
    case "awayFromFurnace":
      return { kind: "awayFromFurnace" };
    case "emptyPlace":
      return { kind: "emptyPlace", place: reading.place(value.place) };
    case "opponentPrepares":
      return { kind: "opponentPrepares", move: checkMoveKind(value.move) };
    case "inLand":
      return { kind: "inLand", land: checkLand(value.land, refuse) };
    default:
      throw new ProgramCheckError(
        `program: condition kind ${shown(kind satisfies never)} is not on the closed list`,
      );
  }
}

/**
 * A copy of a condition of the closed list. The key `opposite` stands for the second direction
 * (D-376): only a kind the data give two directions takes it, and `true` is its one value.
 */
function checkCondition(value: unknown, reading: ConditionReading): Condition {
  if (!isObject(value))
    throw new ProgramCheckError("program: a rule has no condition");
  const condition = checkKind(value, reading);
  if (!Object.hasOwn(value, "opposite"))
    return withMarks(value, condition, reading.variables, refuse);
  if (!("directions" in CONDITIONS[condition.kind]))
    throw new ProgramCheckError(
      `program: condition kind ${condition.kind} has one direction`,
    );
  if (value.opposite !== true)
    throw new ProgramCheckError(
      `program: ${shown(value.opposite)} is not a direction of a condition`,
    );
  const reversed = { ...condition, opposite: true } as Condition;
  return withMarks(value, reversed, reading.variables, refuse);
}

/**
 * The most lists of a condition that may stand one within another, the list at the top counting as
 * the first (D-491).
 */
export const CONDITION_DEPTH_BOUND = 100;

/** The most characters of the former name a gone part holds (D-547). */
export const GONE_NAME_BOUND = 100;

/** Whether a value is meant as a gone part (D-547): it has a field `gone` of its own. */
function meantAsGone(value: unknown): boolean {
  return isObject(value) && Object.hasOwn(value, "gone");
}

/** A gone part built from its name alone, the name kept as it stands. */
function checkGonePart(value: unknown): GonePart {
  const gone = isObject(value) ? value.gone : undefined;
  if (
    typeof gone !== "string" ||
    gone.trim() === "" ||
    gone.length > GONE_NAME_BOUND
  )
    throw new ProgramCheckError("program: a gone part has no name it can hold");
  return { gone };
}

/**
 * A condition of the closed list, a list of conditions or a gone part, `depth` being how deep a list
 * stands there. A value with no `kind` and no `gone` is read as a list.
 */
function checkPart(
  value: unknown,
  reading: ConditionReading,
  depth: number,
): JoinedCondition {
  if (meantAsGone(value)) return checkGonePart(value);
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
  if (depth > reading.depth)
    throw new ProgramCheckError(
      `program: lists of conditions stand more than ${reading.depth} deep`,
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
 * stays as it stands. It takes no gone part, having no program before the edit to hold one.
 */
export function checkJoinedCondition(
  value: unknown,
  run: MapRun | null,
): JoinedCondition {
  const condition = checkTopCondition(
    value,
    editorReading(allowedResources(run), null),
  );
  if (goneInCondition(condition).length > 0)
    throw new ProgramCheckError("program: a gone part is added to a condition");
  return condition;
}

export function checkAction(
  value: unknown,
  allowed: ReadonlySet<string>,
): Action {
  if (!isObject(value))
    throw new ProgramCheckError("program: a rule has no action");
  // The value may hold any kind; the switch tells whether it is one of the closed list.
  const kind = value.kind as Action["kind"];
  switch (kind) {
    case "explore":
      return { kind: "explore" };
    case "wander":
      return checkWander(value, refuse);
    case "walkTo":
      return checkWalk(
        value,
        (resource) => checkResource(resource, allowed),
        refuse,
      );
    // „Wyczuj” takes any resource of the maps, as the walk to a resource does (D-289).
    case "sense":
      return {
        kind: "sense",
        resource: checkResource(value.resource, allowed),
      };
    // The gatherings, the extractions and „Przywołaj” take only the resources their rows narrow
    // them to (D-775, D-953).
    case "gather":
    case "patrol":
    case "chip":
    case "split":
    case "summon":
      return {
        kind,
        resource: checkTargetResource(kind, value.resource, allowed),
      };
    // A verb with a target names an item among the verb's targets, and the action is built from the
    // two fields alone.
    case "drop":
    case "lightItem":
    case "flintItem":
    case "feedCampfire":
    case "feedFurnace":
    case "reforge":
    case "eat":
    case "cookDish":
    case "cookPot":
    case "dress":
    case "feed":
    case "craft":
    case "tend":
    case "pressure":
    case "equip":
    case "strike":
    case "throwWeapon":
    case "repair":
    case "sharpen":
    case "patch":
    case "renew":
    case "enchantFlame":
    case "enchantEmber":
    case "enchantFrost":
    case "enchantWarmth":
      return { kind, item: checkTarget(kind, value.item) };
    // The actions on the campfire alone name nothing: the simulation picks the campfire on the
    // character's tile, or the nearest one.
    case "walkToCampfire":
      return { kind: "walkToCampfire" };
    case "craftCampfire":
      return { kind: "craftCampfire" };
    case "lightCampfire":
      return { kind: "lightCampfire" };
    case "dismantleCampfire":
      return { kind: "dismantleCampfire" };
    case "flintCampfire":
      return { kind: "flintCampfire" };
    case "lanternCampfire":
      return { kind: "lanternCampfire" };
    // The actions on the furnace, the walk to those fed and the walk to the camp name nothing: a map
    // has one furnace and one tile of those fed, and a journey one camp.
    case "walkToFurnace":
    case "walkToWanderers":
    case "walkToCamp":
    case "lightFurnace":
    case "rekindleFurnace":
      return { kind };
    case "kick":
      return { kind: "kick" };
    case "dodge":
      return { kind: "dodge" };
    // The spells that name nothing: „Otul”, „Wielka odnowa” and those of combat.
    case "wrap":
    case "greatRenewal":
    case "spark":
    case "gust":
    case "gale":
    case "ember":
    case "frost":
      return { kind };
    default:
      throw new ProgramCheckError(
        `program: action kind ${shown(kind satisfies never)} is not on the closed list`,
      );
  }
}

/** The functions a program may use: those of its kind, among which a use has to name one. */
type UsableFunctions = {
  functions: readonly ProgramFunction[];
  programKind: ProgramKind;
};

/** Whether a value is meant as a use of a function (D-1140): it has a field `use` of its own. */
function meantAsUse(value: unknown): value is Record<"use", unknown> {
  return isObject(value) && Object.hasOwn(value, "use");
}

/** The readers of a variable and of a value of one, its numbers read as those of `reading`. */
function valueReading({ number }: ConditionReading): ValueReading {
  return {
    thing: (value) =>
      meantAsGone(value) ? checkGonePart(value) : checkItem(value),
    number,
    identity: checkIdentity,
    unique: uniqueIdentity,
    refuse,
  };
}

/**
 * A use of a function by the rule numbered `ruleId`, built from the function's number and the values of
 * its variables. The number of the rule and those of the function's rules have to be small enough to
 * compose (`innerRuleId`).
 */
function checkFunctionUse(
  value: Record<"use", unknown>,
  ruleId: number,
  reading: ConditionReading,
  { functions, programKind }: UsableFunctions,
): FunctionUse {
  const used = functions.find(({ id }) => id === value.use);
  if (used === undefined || used.kind !== programKind)
    throw new ProgramCheckError(
      `program: ${shown(value.use)} is not a function the program may use`,
    );
  if (
    [ruleId, ...used.rules.map(({ id }) => id)].some(
      (id) => id >= COMPOSED_NUMBER_BOUND,
    )
  )
    throw new ProgramCheckError(
      "program: the numbers of a use of a function are too large to compose",
    );
  const values = checkUseValues(value, used, valueReading(reading));
  return { use: used.id, ...(values && { values }) };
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

/**
 * A trip list: items of the data and gone parts, each item and each gone name once, each count a
 * safe integer from 1 up (D-181).
 */
function checkTripList(value: unknown): (TripEntry | GoneEntry)[] {
  if (!Array.isArray(value))
    throw new ProgramCheckError("program: no trip list");
  const seen = new Set<string>();
  return value.map((entry: unknown) => {
    if (!isObject(entry)) throw new ProgramCheckError("program: no trip entry");
    const named = meantAsGone(entry)
      ? checkGonePart(entry)
      : { item: checkItem(entry.item) };
    // No item's identifier holds a space, so no gone name is taken for an item.
    const key = "item" in named ? named.item : `gone ${named.gone}`;
    const count = entry.count;
    if (
      seen.has(key) ||
      typeof count !== "number" ||
      !Number.isSafeInteger(count) ||
      count < 1
    )
      throw new ProgramCheckError(
        "program: duplicate trip item or invalid count",
      );
    seen.add(key);
    return { ...named, count };
  });
}

/** A copy of a trip plan. The key `waitForAll` is its switch (D-179), and `true` is its one value. */
function checkTripPlan(value: unknown): TripPlan {
  if (!isObject(value)) throw new ProgramCheckError("program: no trip plan");
  const plan = {
    take: checkTripList(value.take),
    bring: checkTripList(value.bring),
  };
  if (!Object.hasOwn(value, "waitForAll")) return plan;
  if (value.waitForAll !== true)
    throw new ProgramCheckError(
      `program: ${shown(value.waitForAll)} is not a setting of the switch of a trip plan`,
    );
  return { ...plan, waitForAll: true };
}

/**
 * Throws where `program` holds more gone parts of one name in one kind of place (action, condition,
 * „Zabierz”, „Wynieś”) than `previous`, the program before the edit, held: an edit moves them and
 * removes them, and adds, doubles and renames none (D-547).
 */
function refuseAddedGoneParts(
  program: Program,
  previous: Program | null,
): void {
  const before = previous ? goneParts(previous) : null;
  const after = goneParts(program);
  for (const place of Object.keys(after) as (keyof GonePlaces)[])
    refuseAddedNames(after[place], before?.[place] ?? [], place, refuse);
}

/**
 * Throws where a camp program holds what only a map program may: an action or a condition outside the
 * camp's closed lists, or a trip plan with a thing in it or its switch set.
 */
function refuseOutsideKind(program: Program, programKind: ProgramKind): void {
  if (programKind === "camp" && !fitsCamp(program))
    throw new ProgramCheckError(
      "program: a camp program holds a part of a map program alone",
    );
}

/**
 * A copy of the program built from the closed list; throws on anything outside it, and in a program
 * of the kind `programKind` on what that kind does not take. `previous`, the
 * program an edit replaces, lets the conditions the edit left as they were stand as stored, and
 * gives the resources the map of the run lacks and the gone parts the edit may keep. A rule may use
 * those of `functions` that are of the program's kind.
 */
export function checkProgram(
  value: unknown,
  run: OutingRun | null,
  previous: Program | null = null,
  programKind: ProgramKind = "map",
  functions: readonly ProgramFunction[] = [],
): Program {
  const before = usedValues(previous, functions);
  const checked = checkProgramBy(
    value,
    editorReading(
      allowedResources(run),
      previous,
      programKind,
      heldNumbers(before),
    ),
    { functions, programKind },
  );
  refuseOutsideKind(checked, programKind);
  refuseAddedGoneParts(checked, previous);
  refuseAddedValues(
    usedValues(checked, functions),
    before,
    previous,
    run && { resources: allowedResources(run) },
    refuse,
  );
  return checked;
}

/**
 * A program of a saved game state, read as `checkProgram` reads one without a map run, but every
 * condition read as stored (D-213) and every well-formed gone part taken as it stands. A camp program
 * with a part outside the lists of the camp is refused, though the data hold that part (D-992).
 */
export function checkStoredProgram(
  value: unknown,
  programKind: ProgramKind = "map",
  functions: readonly ProgramFunction[] = [],
): Program {
  const checked = checkProgramBy(value, storedReading(allowedResources(null)), {
    functions,
    programKind,
  });
  refuseOutsideKind(checked, programKind);
  return checked;
}

/**
 * The program of an earning loop of a saved game state, read as `checkStoredProgram` reads a map program
 * that uses no function. The rules of functions stand in it as plain ones (D-1141), and a condition
 * joined with that of its use may stand one list deeper than the player writes (D-1143).
 */
export function checkStoredLoopProgram(value: unknown): Program {
  return checkProgramBy(
    value,
    {
      ...storedReading(allowedResources(null)),
      depth: CONDITION_DEPTH_BOUND + 1,
    },
    { functions: [], programKind: "map" },
  );
}

/** What an edit of a function changes in it: its rules, its variables and the counters of both. */
export type FunctionContent = Pick<
  ProgramFunction,
  "rules" | "nextRuleId" | "variables" | "nextVariableId"
>;

/**
 * The rules of a function as those of a program with one group, by which the program check reads them.
 * What stands in `value` is not checked here, but by the check the program is given to.
 */
function asProgram(value: unknown) {
  if (!isObject(value) || !Array.isArray(value.rules))
    throw new ProgramCheckError("program: a function has no list of rules");
  return {
    tripPlan: { take: [], bring: [] },
    groups: [
      { id: 1, name: "", condition: { kind: "always" }, rules: value.rules },
    ],
    nextGroupId: 2,
    nextRuleId: value.nextRuleId,
  };
}

/**
 * The content of a function read as a program. A rule whose number is too large to compose is refused
 * also where nothing uses the function, since every program that came to use it would be refused with it.
 */
function contentOf({
  groups: [{ rules }],
  nextRuleId,
}: Program): FunctionContent {
  if (rules.some(({ id }) => id >= COMPOSED_NUMBER_BOUND))
    throw new ProgramCheckError(
      "program: the number of a rule of a function is too large to compose",
    );
  return { rules, nextRuleId };
}

/**
 * The content of a function of `programKind` read by `reading`: its variables, then its rules, in which
 * alone a mark of a variable may stand. A use of a function is refused in them (D-1140).
 */
function contentBy(
  value: unknown,
  reading: ConditionReading,
  programKind: ProgramKind,
): FunctionContent {
  const program = asProgram(value);
  // `asProgram` has refused a value that is no object.
  const held = checkVariables(
    value as Record<string, unknown>,
    programKind,
    valueReading(reading),
  );
  const variables = new Map(held.variables?.map((each) => [each.id, each]));
  const checked = checkProgramBy(
    program,
    { ...reading, variables },
    { functions: [], programKind },
  );
  refuseOutsideKind(checked, programKind);
  return { ...contentOf(checked), ...held };
}

/**
 * A copy of the content of a function of `programKind`, read as `checkProgram` reads the rules of a
 * program of that kind, `previous` being the function before the edit.
 */
export function checkFunctionContent(
  value: unknown,
  run: OutingRun | null,
  previous: FunctionContent | null,
  programKind: ProgramKind,
): FunctionContent {
  const before = previous && (asProgram(previous) as Program);
  const initials = initialValues(previous);
  const reading = editorReading(
    allowedResources(run),
    before,
    programKind,
    heldNumbers(initials),
  );
  const content = contentBy(value, reading, programKind);
  refuseAddedGoneParts(asProgram(content) as Program, before);
  refuseAddedNames(
    goneValues(initialValues(content)),
    goneValues(initials),
    "an initial value",
    refuse,
  );
  return content;
}

/** The content of a function of a saved game state, read as `checkStoredProgram` reads a program. */
export function checkStoredFunctionContent(
  value: unknown,
  programKind: ProgramKind,
): FunctionContent {
  const reading = storedReading(allowedResources(null));
  return contentBy(value, reading, programKind);
}

/**
 * What stands as the action of the rule numbered `ruleId`: a gone part, a use of one of the `usable`
 * functions, or an action of the closed list.
 */
function checkRuleAction(
  value: unknown,
  ruleId: number,
  reading: ConditionReading,
  usable: UsableFunctions,
): RuleAction {
  if (meantAsGone(value)) return checkGonePart(value);
  if (meantAsUse(value))
    return checkFunctionUse(value, ruleId, reading, usable);
  const action = checkAction(
    value,
    reading.resources(isObject(value) ? value.kind : undefined),
  );
  // `checkAction` has refused a value that is no object.
  return withMarks(
    value as Record<string, unknown>,
    action,
    reading.variables,
    refuse,
  );
}

/** A copy of the program built from the closed list, read by `reading`. */
function checkProgramBy(
  value: unknown,
  reading: ConditionReading,
  usable: UsableFunctions,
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
      const ruleId = uniqueIdentity(rule.id, nextRuleId, ruleIds);
      return {
        id: ruleId,
        condition: checkTopCondition(rule.condition, reading),
        action: checkRuleAction(rule.action, ruleId, reading, usable),
      };
    });
    return { id, name: group.name, condition, rules };
  });
  const tripPlan = checkTripPlan(value.tripPlan);
  return { groups, nextGroupId, nextRuleId, tripPlan };
}
