import { ACTION_GROUPS, ACTIONS, type ActionDef } from "../sim/data/actions.js";
import {
  CONDITION_SECTIONS,
  CONDITIONS,
  type ConditionDef,
} from "../sim/data/conditions.js";
import { itemTargets, takesItem } from "../sim/action-targets.js";
import { GEAR_PLACES, type GearPlace } from "../sim/data/gear.js";
import { ITEMS } from "../sim/data/items.js";
import { MAPS, type MapDef } from "../sim/data/maps.js";
import { RESOURCES } from "../sim/data/resources.js";
import {
  actionPrice,
  conditionNumber,
  fittedPlaces,
  onStep,
  type ConditionNumber,
} from "../sim/program.js";
import { actionMinutes, branchActionAvailable } from "../sim/skills.js";
import {
  BRANCH_NOT_BOUGHT,
  editorRepertoire,
  knownRepertoire,
  skillsOn,
  SUPPRESSED_ON_MAP,
  suppressedActionOn,
} from "../sim/understanding.js";
import type {
  Action,
  Condition,
  GameState,
  GroupId,
  ItemId,
  JoinedCondition,
  Program,
  ProgramRule,
  ResourceId,
} from "../sim/types.js";

import {
  itemTargetPick,
  itemTargetTime,
  knownTargets,
  namesItem,
  priceText,
  targetName,
} from "./item-target-pick.js";
import { replaceRule, replaceRules } from "./condition-edits.js";
import {
  actionSentence,
  namesResource,
  takesResource,
} from "./rule-sentence.js";
export {
  withConditionItem,
  withConditionKind,
  withConditionPlace,
  withConditionResource,
  withConditionValue,
} from "./condition-edits.js";
export {
  actionSentence,
  conditionSentence,
  countText,
  groupSummary,
  ruleSentence,
} from "./rule-sentence.js";

type ConditionKind = Condition["kind"];
type ActionKind = Action["kind"];

/** Append an empty group; its number is never reused after deletion or rename. */
export function addGroup(program: Program): Program {
  return {
    ...program,
    nextGroupId: program.nextGroupId + 1,
    groups: [
      ...program.groups,
      {
        id: program.nextGroupId,
        name: `Grupa ${program.nextGroupId}`,
        condition: { kind: "always" },
        rules: [],
      },
    ],
  };
}

export function renameGroup(
  program: Program,
  id: GroupId,
  name: string,
): Program | null {
  const group = program.groups.find((each) => each.id === id);
  if (!group || group.name === name) return null;
  return {
    ...program,
    groups: program.groups.map((each) =>
      each.id === id ? { ...each, name } : each,
    ),
  };
}

export function removeGroup(program: Program, id: GroupId): Program | null {
  if (!program.groups.some((group) => group.id === id)) return null;
  return {
    ...program,
    groups: program.groups.filter((group) => group.id !== id),
  };
}

/** Resolve the destination after removal: a rule target means before it, a group means append. */
export function dropRule(
  program: Program,
  ruleId: number,
  groupId: GroupId,
  beforeId?: number,
): Program | null {
  const source = program.groups.find((group) =>
    group.rules.some((rule) => rule.id === ruleId),
  );
  const target = program.groups.find((group) => group.id === groupId);
  if (
    !source ||
    !target ||
    beforeId === ruleId ||
    (beforeId !== undefined &&
      !target.rules.some((rule) => rule.id === beforeId))
  )
    return null;
  const rule = source.rules.find((each) => each.id === ruleId)!;
  const removed = replaceRules(
    program,
    source.id,
    source.rules.filter((each) => each.id !== ruleId),
  );
  const rules = [
    ...removed.groups.find((group) => group.id === groupId)!.rules,
  ];
  const at =
    beforeId === undefined
      ? rules.length
      : rules.findIndex((each) => each.id === beforeId);
  rules.splice(at, 0, rule);
  return replaceRules(removed, groupId, rules);
}

/**
 * The items „Zapas poniżej” and „Mam co najmniej” offer, in the data's order: the repertoire's items
 * of the backpack, bound to no map, since an item can reach the backpack from elsewhere than the
 * map's tiles. The campfire is no item of the backpack. Pure.
 */
export function offeredItems(state: GameState): ItemId[] {
  const { items } = editorRepertoire(state);
  return (Object.keys(ITEMS) as ItemId[]).filter((id) => items.includes(id));
}

/**
 * The resources the resource selects offer, in the order of the maps' lists, each once: those of
 * the run's map during a map run, otherwise those of every map of the data, that the repertoire
 * holds as items, since while the game holds no map run every discovered target may be picked
 * (D-289). Pure.
 */
export function offeredResources(state: GameState): ResourceId[] {
  const maps: MapDef[] = state.run
    ? [MAPS[state.run.mapId]]
    : Object.values(MAPS);
  const { items } = editorRepertoire(state);
  const offered: ResourceId[] = [];
  for (const map of maps)
    for (const { id } of map.resources)
      if (items.includes(id) && !offered.includes(id)) offered.push(id);
  return offered;
}

/**
 * The number field's commit rule, by the number the rule's condition kind takes: text holding no
 * finite number keeps the previous value and commits nothing; otherwise the number is rounded to
 * the kind's step, clamped to its range and kept as the decimal the program check keeps, and
 * committed when it differs from the previous value. `value` is what the field shows.
 */
export function readNumberField(
  text: string,
  previous: number,
  number: ConditionNumber,
): { value: number; commit: boolean } {
  const parsed = text.trim() === "" ? Number.NaN : Number(text);
  if (!Number.isFinite(parsed)) return { value: previous, commit: false };
  const value = Math.min(
    number.max,
    Math.max(number.min, onStep(parsed, number)),
  );
  return { value, commit: value !== previous };
}

/** „Dodaj regułę”: append „Zawsze → Eksploruj” to the named group with a fresh identity. */
export function addRule(program: Program, groupId: GroupId): Program | null {
  const group = program.groups.find((each) => each.id === groupId);
  if (!group) return null;
  return {
    ...replaceRules(program, groupId, [
      ...group.rules,
      {
        id: program.nextRuleId,
        condition: { kind: "always" },
        action: { kind: "explore" },
      },
    ]),
    nextRuleId: program.nextRuleId + 1,
  };
}

/** „Usuń”: remove only the rule at `index` in the named group. */
export function removeRule(
  program: Program,
  groupId: GroupId,
  index: number,
): Program | null {
  const group = program.groups.find((each) => each.id === groupId);
  if (!group?.rules[index]) return null;
  return replaceRules(
    program,
    groupId,
    group.rules.filter((_, at) => at !== index),
  );
}

/**
 * „↑” or „↓” on the rule at `index` of the named group: a swap with its neighbour in the group, and
 * at the group's edge the move across it — „↓” on the last rule to the start of the next group, „↑”
 * on the first to the end of the previous one (D-297). Null only where there is no group to move
 * to: „↑” at the group's edge with no group before the rule's group, „↓” with none after it.
 */
export function moveRule(
  program: Program,
  groupId: GroupId,
  index: number,
  offset: -1 | 1,
): Program | null {
  const at = program.groups.findIndex((each) => each.id === groupId);
  const group = program.groups[at];
  if (!group || index < 0 || index >= group.rules.length) return null;
  const other = index + offset;
  if (other >= 0 && other < group.rules.length) {
    const rules = [...group.rules];
    [rules[index], rules[other]] = [rules[other], rules[index]];
    return replaceRules(program, groupId, rules);
  }
  const neighbour = program.groups[at + offset];
  if (!neighbour) return null;
  const rule = group.rules[index];
  return replaceRules(
    replaceRules(
      program,
      groupId,
      group.rules.filter((_, each) => each !== index),
    ),
    neighbour.id,
    offset === 1 ? [rule, ...neighbour.rules] : [...neighbour.rules, rule],
  );
}

/**
 * Whether „↑” and „↓” of the rule at `index` of the named group act: off only where no group stands
 * on that side of the rule's group.
 */
export function ruleArrows(
  program: Program,
  groupId: GroupId,
  index: number,
): { up: boolean; down: boolean } {
  return {
    up: moveRule(program, groupId, index, -1) !== null,
    down: moveRule(program, groupId, index, 1) !== null,
  };
}

/**
 * „↑” or „↓” on the rule group at `index` of the program: the group swaps with its neighbour, one
 * place at a time, as the arrows of a rule do (D-288). Null where the group is unknown or stands at
 * the program's edge on that side. The input is kept.
 */
export function moveGroup(
  program: Program,
  index: number,
  offset: -1 | 1,
): Program | null {
  const group = program.groups[index];
  const other = index + offset;
  if (!group || other < 0 || other >= program.groups.length) return null;
  const groups = [...program.groups];
  [groups[index], groups[other]] = [groups[other], groups[index]];
  return { ...program, groups };
}

/**
 * Whether „↑” and „↓” of the rule group at `index` act: off only where no group stands on that side
 * of it (D-288).
 */
export function groupArrows(
  program: Program,
  index: number,
): { up: boolean; down: boolean } {
  return {
    up: moveGroup(program, index, -1) !== null,
    down: moveGroup(program, index, 1) !== null,
  };
}

/**
 * A rule group dropped before another group, or at the end where `beforeId` is left out. Null where
 * a group is unknown, dropped before itself, or where the order does not change.
 */
export function dropGroup(
  program: Program,
  id: GroupId,
  beforeId?: GroupId,
): Program | null {
  const moved = program.groups.find((group) => group.id === id);
  if (
    !moved ||
    beforeId === id ||
    (beforeId !== undefined &&
      !program.groups.some((group) => group.id === beforeId))
  )
    return null;
  const rest = program.groups.filter((group) => group.id !== id);
  const at =
    beforeId === undefined
      ? rest.length
      : rest.findIndex((group) => group.id === beforeId);
  const groups = [...rest.slice(0, at), moved, ...rest.slice(at)];
  return groups.every((group, each) => group === program.groups[each])
    ? null
    : { ...program, groups };
}

/**
 * The rule's action switched to `kind`; an action that names a resource — „Idź”, „Zbierz” — takes
 * the first of `resources`, and one that names an item — „Wytwórz”, „Opatrz” — the first of the
 * action's targets that `items` holds, in the data's order. Null when the kind is already chosen,
 * and where an action that names a target has none offered.
 */
export function withActionKind(
  program: Program,
  groupId: GroupId,
  index: number,
  kind: ActionKind,
  resources: readonly ResourceId[],
  items: readonly ItemId[],
): Program | null {
  const rule = program.groups.find((group) => group.id === groupId)?.rules[
    index
  ];
  if (!rule || rule.action.kind === kind) return null;
  if (takesItem(kind)) {
    const item = itemTargets(kind).find((id) => items.includes(id));
    if (item === undefined) return null;
    return replaceRule(program, groupId, index, {
      ...rule,
      action: { kind, item },
    });
  }
  if (!takesResource(kind))
    return replaceRule(program, groupId, index, { ...rule, action: { kind } });
  const resource = resources[0];
  if (resource === undefined) return null;
  return replaceRule(program, groupId, index, {
    ...rule,
    action: { kind, resource },
  });
}

/** The resource of the rule's action; null when unchanged or the action names none. */
export function withActionResource(
  program: Program,
  groupId: GroupId,
  index: number,
  resource: ResourceId,
): Program | null {
  const rule = program.groups.find((group) => group.id === groupId)?.rules[
    index
  ];
  if (!rule || !namesResource(rule.action) || rule.action.resource === resource)
    return null;
  return replaceRule(program, groupId, index, {
    ...rule,
    action: { ...rule.action, resource },
  });
}

/**
 * The item of the rule's action, where the action names one and the item is among the targets its
 * kind takes; null when unchanged, when the action names no item or when the kind does not take it.
 */
export function withActionItem(
  program: Program,
  groupId: GroupId,
  index: number,
  item: ItemId,
): Program | null {
  const rule = program.groups.find((group) => group.id === groupId)?.rules[
    index
  ];
  if (
    !rule ||
    !namesItem(rule.action) ||
    rule.action.item === item ||
    !itemTargets(rule.action.kind).includes(item)
  )
    return null;
  return replaceRule(program, groupId, index, {
    ...rule,
    action: { ...rule.action, item },
  });
}

/** Why a cell of the rule panel's pick stands greyed (D-289); each is one sentence for the player. */
export const PICK_REASONS = {
  branchNotBought: BRANCH_NOT_BOUGHT,
  branchWithoutRun: "wybierzesz w przejściu postaci, która ją kupiła",
  noTarget: "nie znasz jeszcze celu",
  notOnMap: "nie ma go na tej mapie",
  suppressedOnMap: SUPPRESSED_ON_MAP,
} as const;

/**
 * One cell of a field's pick. `greyed` cells cannot be picked; `reason` says why, and is null only on
 * a cell that may be picked and on a held value no reason of `PICK_REASONS` fits — the editor makes
 * none up. A held value outside the pick is `chosen` and `greyed`.
 */
export type PickCell<Value> = {
  value: Value;
  label: string;
  chosen: boolean;
  greyed: boolean;
  reason: string | null;
};

/** The cells of one group of actions, or one section of conditions (`name` null: a section bears none). */
export type PickSection<Value> = {
  name: string | null;
  cells: PickCell<Value>[];
};

/** The fields of the rule panel, in the order the player moves through them (D-306). */
export type RuleField =
  "condition" | "number" | "conditionTarget" | "action" | "actionTarget";

/**
 * The actions the Understanding holds that the archetype of the character the editor is shown
 * through teaches, bought or not: the knowledge, of which `editorRepertoire` is the part the
 * character may carry out.
 */
function knownActions(state: GameState): readonly ActionKind[] {
  return knownRepertoire(state).actions;
}

/** The resources the Understanding holds, in the data's order, each with whether the map of the map run holds it. */
function knownResources(
  state: GameState,
): { id: ResourceId; onMap: boolean }[] {
  const { items } = editorRepertoire(state);
  const map = state.run ? MAPS[state.run.mapId] : undefined;
  return (Object.keys(RESOURCES) as ResourceId[])
    .filter((id) => items.includes(id))
    .map((id) => ({
      id,
      onMap: !map || map.resources.some((resource) => resource.id === id),
    }));
}

/** A section of one group's cells, in a plan that parts what the data sets apart. */
function sectionsOf<Value>(
  names: readonly (string | null)[],
  cells: readonly { at: number; cell: PickCell<Value> }[],
): PickSection<Value>[] {
  return names
    .map((name, at) => ({
      name,
      cells: cells.filter((each) => each.at === at).map((each) => each.cell),
    }))
    .filter((section) => section.cells.length > 0);
}

/**
 * The pick of the condition field, in the sections of the data: the conditions the Understanding
 * holds, and the held condition's kind where the Understanding does not hold it. „Tu leży mniej niż”,
 * „Zapas poniżej” and „Mam co najmniej” with no target to name stand greyed, „nie znasz jeszcze celu”.
 * Pure.
 */
export function conditionPick(
  state: GameState,
  held: Condition,
): PickSection<ConditionKind>[] {
  const known = editorRepertoire(state).conditions;
  const named = {
    hereBelow: knownResources(state).some((resource) => resource.onMap),
    itemBelow: offeredItems(state).length > 0,
    itemAtLeast: offeredItems(state).length > 0,
  };
  const cells = (Object.keys(CONDITIONS) as ConditionKind[])
    .filter((kind) => known.includes(kind) || kind === held.kind)
    .map((kind) => {
      const def: ConditionDef = CONDITIONS[kind];
      const reason =
        (kind === "hereBelow" ||
          kind === "itemBelow" ||
          kind === "itemAtLeast") &&
        !named[kind]
          ? PICK_REASONS.noTarget
          : null;
      return {
        at: CONDITION_SECTIONS.indexOf(def.section),
        place: def.place,
        cell: {
          value: kind,
          label: def.label,
          chosen: kind === held.kind,
          greyed: reason !== null || !known.includes(kind),
          reason,
        },
      };
    })
    .sort((a, b) => a.place - b.place);
  return sectionsOf(
    CONDITION_SECTIONS.map(() => null),
    cells,
  );
}

/**
 * The pick of the action field, in the groups of the data: the actions the Understanding holds and
 * the archetype teaches, and the held action's kind where they do not hold it. A branch action
 * stands greyed — „gałąź niewykupiona” during a map run, „wybierzesz w przejściu postaci, która ją
 * kupiła” with none; „Idź”, „Zbierz”, „Obchód” and „Wyczuj” with no target to name, „nie znasz
 * jeszcze celu”; and last, an action of a skill the map of the map run suppresses, „wygaszone na
 * tej mapie” (D-289). The actions of combat stand picked outside combat too. Pure.
 */
export function actionPick(
  state: GameState,
  held: Action,
): PickSection<ActionKind>[] {
  const offered = editorRepertoire(state).actions;
  const known = knownActions(state);
  const named = knownResources(state).some((resource) => resource.onMap);
  const skills = state.run?.character.skills ?? {};
  const groups = Object.keys(ACTION_GROUPS);
  const cells = (Object.keys(ACTIONS) as ActionKind[])
    .filter((kind) => known.includes(kind) || kind === held.kind)
    .map((kind) => {
      const def: ActionDef = ACTIONS[kind];
      const closed = known.includes(kind) && !offered.includes(kind);
      let reason: string | null = null;
      if (closed && !branchActionAvailable(skills, kind))
        reason = state.run
          ? PICK_REASONS.branchNotBought
          : PICK_REASONS.branchWithoutRun;
      else if (takesResource(kind) && !named) reason = PICK_REASONS.noTarget;
      else if (takesItem(kind) && knownTargets(state, kind).length === 0)
        reason = PICK_REASONS.noTarget;
      else if (closed && suppressedActionOn(kind, state.run?.mapId))
        reason = PICK_REASONS.suppressedOnMap;
      return {
        at: groups.indexOf(def.group),
        cell: {
          value: kind,
          label: actionCellLabel(state, kind),
          chosen: kind === held.kind,
          greyed: reason !== null || !known.includes(kind),
          reason,
        },
      };
    });
  return sectionsOf(
    Object.values(ACTION_GROUPS).map((group) => group.label),
    cells,
  );
}

/** The pick of a resource: every resource the Understanding holds, those the map of the map run lacks greyed. */
function resourcePick(state: GameState, held: ResourceId): PickCell<ItemId>[] {
  const known = knownResources(state);
  return (Object.keys(RESOURCES) as ResourceId[])
    .filter((id) => id === held || known.some((resource) => resource.id === id))
    .map((id) => {
      const found = known.find((resource) => resource.id === id);
      const reason = found && !found.onMap ? PICK_REASONS.notOnMap : null;
      return {
        value: id,
        label: targetName(RESOURCES[id].name),
        chosen: id === held,
        greyed: reason !== null || !found,
        reason,
      };
    });
}

/**
 * The places of the gear „Puste” offers: those some item of the data fits, in the order of the places,
 * and the held one greyed where no item fits it any more (D-459). Pure.
 */
function placePick(held: GearPlace): PickCell<GearPlace>[] {
  const fitted = fittedPlaces();
  return (Object.keys(GEAR_PLACES) as GearPlace[])
    .filter((place) => place === held || fitted.includes(place))
    .map((place) => ({
      value: place,
      label: targetName(GEAR_PLACES[place].name),
      chosen: place === held,
      greyed: !fitted.includes(place),
      reason: null,
    }));
}

/**
 * The pick of the condition's target: the resources for „Tu leży mniej niż”, the items of the
 * backpack for „Zapas poniżej” and „Mam co najmniej”, the places of the gear for „Puste”; null for a condition that names
 * none. Pure.
 */
export function conditionTargetPick(
  state: GameState,
  held: Condition,
): PickCell<ItemId | GearPlace>[] | null {
  if (held.kind === "hereBelow") return resourcePick(state, held.resource);
  if (held.kind === "emptyPlace") return placePick(held.place);
  if (held.kind !== "itemBelow" && held.kind !== "itemAtLeast") return null;
  const known = offeredItems(state);
  return (Object.keys(ITEMS) as ItemId[])
    .filter((id) => id === held.item || known.includes(id))
    .map((id) => ({
      value: id,
      label: targetName(ITEMS[id].name),
      chosen: id === held.item,
      greyed: !known.includes(id),
      reason: null,
    }));
}

/**
 * The pick of the action's target: the resources for „Idź”, „Zbierz”, „Obchód” and „Wyczuj”, the items its kind
 * takes for „Wytwórz” and „Opatrz”; null for an action that names none. Pure.
 */
export function actionTargetPick(
  state: GameState,
  held: Action,
): PickCell<ItemId>[] | null {
  if (namesResource(held)) return resourcePick(state, held.resource);
  return namesItem(held) ? itemTargetPick(state, held) : null;
}

/**
 * The fields a condition stands in, in order: the number only where it takes one, a target only
 * where it names one; none for a list of conditions.
 */
export function conditionFields(
  condition: JoinedCondition,
): ("condition" | "number" | "conditionTarget")[] {
  if (!("kind" in condition)) return [];
  return [
    "condition",
    ...(conditionNumber(condition.kind) ? (["number"] as const) : []),
    ...(condition.kind === "hereBelow" ||
    condition.kind === "itemBelow" ||
    condition.kind === "itemAtLeast" ||
    condition.kind === "emptyPlace"
      ? (["conditionTarget"] as const)
      : []),
  ];
}

/** The fields of the rule panel for a rule, in order (D-306). */
export function ruleFields(rule: ProgramRule): RuleField[] {
  return [
    ...conditionFields(rule.condition),
    "action",
    ...(namesResource(rule.action) || namesItem(rule.action)
      ? (["actionTarget"] as const)
      : []),
  ];
}

/**
 * The field the panel moves to after a pick: the one following `current` in `fields`, which are those
 * of the rule or group as the pick left it; null after the last. A pick of the value already chosen
 * moves on too.
 */
export function fieldAfter<Field>(
  fields: readonly Field[],
  current: Field,
): Field | null {
  const at = fields.indexOf(current);
  return at < 0 ? null : (fields[at + 1] ?? null);
}

/**
 * The time one carrying out of an action takes, as the editor shows it: its minutes from the data,
 * during a map run as the simulation gives them for the character of the map run, without the
 * branches the map suppresses (D-120); „tura” for an action of combat; for a movement the step of
 * the map of the map run, and nothing outside one. An action whose time its target gives has it from
 * `target`, the item, and none of the bare action. A gathering takes its resource as `target`, and the
 * toporek of the map run's character shortens it (D-387); the bare verb has no target, so none.
 */
export function actionTime(
  state: GameState,
  kind: ActionKind,
  target?: ItemId,
): string | null {
  const def: ActionDef = ACTIONS[kind];
  if (def.combat) return "tura";
  if (def.minutes !== null && typeof def.minutes === "object")
    return target === undefined ? null : itemTargetTime(state, kind, target);
  const run = state.run;
  const base = def.minutes ?? (run ? MAPS[run.mapId].stepMinutes : null);
  if (base === null) return null;
  const minutes = run
    ? actionMinutes(
        base,
        kind,
        skillsOn(run.character.skills, run.mapId),
        target,
        run.character,
      )
    : base;
  return `${minutes} min`;
}

/**
 * What one carrying out of an action costs, as the rule panel shows it after the action's name (D-363): the
 * pieces it uses up, then the nature energy, each with its name in the form the count takes — „6
 * patyków”, „2 patyki, 10 energii natury”. The price follows the character of the map run as the
 * simulation gives it (the character with the branch „Czysty płomień” lights a campfire for 10 energii
 * natury alone, save on a map that suppresses its skill, D-120), and outside a map run it is the price
 * from the data. Null for an action that costs nothing, a strike with a stick among them, which
 * leaves the stick in the backpack (D-145). An action with a target is priced by it, given as `item`:
 * the bare verb costs nothing. Pure.
 */
export function actionPriceText(
  state: GameState,
  kind: ActionKind,
  item?: ItemId,
): string | null {
  const skills = skillsOn(state.run?.character.skills ?? {}, state.run?.mapId);
  return priceText(actionPrice(kind, skills, item));
}

/** The name of an action in the pick of the rule panel: its label, with its price in brackets where it has one. */
function actionCellLabel(state: GameState, kind: ActionKind): string {
  const price = actionPriceText(state, kind);
  return price === null
    ? ACTIONS[kind].label
    : `${ACTIONS[kind].label} (${price})`;
}

/**
 * The value the action field shows while its pick is closed: an action that names an item — the verb,
 * its target and its price, „Wytwórz — Opatrunek (2 mchy)”; any other the name of its cell in the pick.
 */
export function actionFieldValue(state: GameState, action: Action): string {
  if (!namesItem(action)) return actionCellLabel(state, action.kind);
  const price = actionPriceText(state, action.kind, action.item);
  const sentence = actionSentence(action);
  return price === null ? sentence : `${sentence} (${price})`;
}

/** The number of the rule group at `groupIndex` of the program, counted from zero: „2” for the second. */
export function groupNumber(groupIndex: number): string {
  return String(groupIndex + 1);
}

/** The number of a rule: its group's and its own in the group, both counted from zero: „2.1”. */
export function ruleNumber(groupIndex: number, ruleIndex: number): string {
  return `${groupIndex + 1}.${ruleIndex + 1}`;
}
