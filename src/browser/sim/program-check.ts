import { itemTargets, type ItemAction } from "./action-targets.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { MAPS, type MapDef } from "./data/maps.js";
import { CONNECTIVES, type ConnectiveId } from "./data/conditions.js";
import { conditionNumber, fittedPlaces, onStep } from "./program.js";
import { GEAR_PLACES, type GearPlace } from "./data/gear.js";
import type {
  Action,
  Condition,
  ConditionList,
  JoinedCondition,
  MapRun,
  Program,
  ProgramRule,
  TripEntry,
} from "./types.js";
import type { ResourceId } from "./data/resources.js";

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
 * allowed and today's range, step and fitted places of the data (D-376); a stored condition by its
 * identifier and type alone (D-213).
 */
type ConditionReading = {
  resources: ReadonlySet<string>;
  number: (kind: Condition["kind"], value: unknown) => number;
  place: (value: unknown) => GearPlace;
};

/**
 * The reading of a stored condition, over the resources `allowed`: a finite number as it stands and a
 * place of the gear's data, so that a range, a step or a fitting the data narrow later refuses no
 * program the game once took. The load of a saved game reads every condition so, and an edit the
 * conditions it leaves as they were.
 */
function storedReading(allowed: ReadonlySet<string>): ConditionReading {
  return {
    resources: allowed,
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

/**
 * The editor's reading of a condition, over the resources `allowed`. A number or a place that
 * `previous`, the program before the edit, already holds in a condition of the same kind is one the
 * edit left as it was, read as stored; any other is one the player wrote, read against today's data
 * (D-376).
 */
function editorReading(
  allowed: ReadonlySet<string>,
  previous: Program | null,
): ConditionReading {
  const stored = storedReading(allowed);
  const held = heldConditions(previous);
  // Only a number or a text can stand in a condition the edit left as it was; an object from a
  // document may refuse to become text, so it is never looked up.
  const kept = (kind: string, value: unknown) =>
    (typeof value === "number" || typeof value === "string") &&
    held.has(`${kind} ${value}`);
  return {
    resources: allowed,
    number: (kind, value) =>
      kept(kind, value) ? stored.number(kind, value) : checkNumber(kind, value),
    place: (value) =>
      kept("emptyPlace", value) ? stored.place(value) : checkPlace(value),
  };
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
  return checkTopCondition(value, editorReading(allowedResources(run), null));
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

/**
 * A copy of the program built from the closed list; throws on anything outside it. `previous`, the
 * program an edit replaces, lets the conditions the edit left as they were stand as stored.
 */
export function checkProgram(
  value: unknown,
  run: MapRun | null,
  previous: Program | null = null,
): Program {
  return checkProgramBy(value, editorReading(allowedResources(run), previous));
}

/**
 * A program of a saved game state, read as `checkProgram` reads one without a map run, but every
 * condition read as stored (D-213).
 */
export function checkStoredProgram(value: unknown): Program {
  return checkProgramBy(value, storedReading(allowedResources(null)));
}

/** A copy of the program built from the closed list, its conditions read by `reading`. */
function checkProgramBy(value: unknown, reading: ConditionReading): Program {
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
