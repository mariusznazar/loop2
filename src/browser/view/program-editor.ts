import { ACTIONS, type ActionDef } from "../sim/data/actions.js";
import {
  itemTargets,
  resourceTargets,
  takesItem,
} from "../sim/action-targets.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { JOURNEY } from "../sim/data/lands.js";
import { MAPS } from "../sim/data/maps.js";
import { type MapDef } from "../sim/data/map-defs.js";
import {
  goneRuleReason,
  groupHoldsGone,
  isGonePart,
} from "../sim/gone-parts.js";
import { programMayHold } from "../sim/camp-programs.js";
import { isFunctionUse } from "../sim/program-functions.js";
import { numberedGroup } from "../sim/numbered-group.js";
import { actionPrice } from "../sim/action-price.js";
import { journeyTile } from "../sim/journey-tiles.js";
import { mapRun, shownRun } from "../sim/outing.js";
import { onStep, type ConditionNumber } from "../sim/program.js";
import { freeName } from "../sim/programs.js";
import { sameData } from "../sim/program-lookup.js";
import { actionMinutes, actionTarget } from "../sim/skills.js";
import { editorRepertoire } from "../sim/understanding.js";
import { markIn } from "../sim/variable-edits.js";
import { skillsHere } from "../sim/surroundings.js";
import type {
  Action,
  GameState,
  GroupId,
  Program,
  ProgramRule,
  RuleAction,
  RuleGroup,
  ProgramKind,
  ShownRun,
} from "../sim/types.js";
import type { ResourceId } from "../sim/data/resources.js";
import { isWalkTo, walkThings, walkTo } from "../sim/walk-things.js";

import {
  itemTargetTime,
  namesItem,
  mainHandOf,
  priceText,
  targetGreyed,
} from "./item-target-pick.js";
import { replaceRule, replaceRules } from "./condition-edits.js";
import {
  actionSentence,
  namesResource,
  takesResource,
} from "./rule-sentence.js";

type ActionKind = Action["kind"];

/** Append an empty group; its number is never reused after deletion or rename. */
export function addGroup(program: Program): Program {
  return {
    ...program,
    nextGroupId: program.nextGroupId + 1,
    groups: [...program.groups, numberedGroup(program.nextGroupId)],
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

/** Whether a rule holds an element the game no longer has, which no edit may double (D-547). */
export function ruleHoldsGone(rule: ProgramRule): boolean {
  // A gone thing in a value of a use of a function counts too, which only the group's reading sees.
  return (
    goneRuleReason(rule) !== null ||
    groupHoldsGone({
      ...numberedGroup(0),
      condition: { kind: "always" },
      rules: [rule],
    })
  );
}

/**
 * „Kopiuj regułę” (D-987): the rule at `index` copied right under it, with a fresh identity. Null where
 * the rule is unknown or holds an element the game no longer has. The program checked after the edit
 * is a copy of its own, so the two rules share no record an edit of one changes.
 */
export function copyRule(
  program: Program,
  groupId: GroupId,
  index: number,
): Program | null {
  const rules = program.groups.find((each) => each.id === groupId)?.rules;
  const rule = rules?.[index];
  if (rules === undefined || rule === undefined || ruleHoldsGone(rule))
    return null;
  return {
    ...replaceRules(
      program,
      groupId,
      rules.flatMap((each) =>
        each === rule ? [rule, { ...rule, id: program.nextRuleId }] : [each],
      ),
    ),
    nextRuleId: program.nextRuleId + 1,
  };
}

/**
 * „Kopiuj z regułami” (D-987): the group copied with its rules right under it, the group and each rule
 * with a fresh identity, its name numbered as the name of a copied program is; a group whose name holds
 * nothing to read keeps it. Null where the group is unknown or holds an element the game no longer has.
 */
export function copyGroup(program: Program, id: GroupId): Program | null {
  const group = program.groups.find((each) => each.id === id);
  if (group === undefined || groupHoldsGone(group)) return null;
  const taken = new Set(program.groups.map((each) => each.name.toLowerCase()));
  const copy: RuleGroup = {
    ...group,
    id: program.nextGroupId,
    name: group.name.trim() === "" ? group.name : freeName(taken, group.name),
    rules: group.rules.map((rule, place) => ({
      ...rule,
      id: program.nextRuleId + place,
    })),
  };
  return {
    ...program,
    groups: program.groups.flatMap((each) =>
      each === group ? [group, copy] : [each],
    ),
    nextGroupId: program.nextGroupId + 1,
    nextRuleId: program.nextRuleId + group.rules.length,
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
 * The items „Zapas” offers, in the data's order: the repertoire's items
 * of the backpack, bound to no map, since an item can reach the backpack from elsewhere than the
 * map's tiles. The campfire is no item of the backpack. Pure.
 */
export function offeredItems(state: GameState): ItemId[] {
  const { items } = editorRepertoire(state);
  return (Object.keys(ITEMS) as ItemId[]).filter((id) => items.includes(id));
}

/**
 * What lies on the revealed tiles of a journey, kept for that map of tiles, which a reveal replaces
 * and never changes. The picks ask once for every thing they name, and a long journey has thousands
 * of tiles to draw again.
 */
const lyingOnRevealed = new WeakMap<object, ReadonlySet<string>>();

/**
 * The resources that lie where `run` goes: on the map of a map run, or on the revealed tiles of a
 * journey, which goes over no map. A resource with none left still lies there.
 */
export function resourcesOfRun(run: ShownRun): ReadonlySet<string> {
  if (!("world" in run))
    return new Set(MAPS[run.mapId].resources.map(({ id }) => id));
  const { seed, revealed } = run.world;
  let lying = lyingOnRevealed.get(revealed);
  if (lying === undefined) {
    lying = new Set(
      [...revealed.values()].flatMap((at) =>
        journeyTile(seed, at).resources.map(({ id }) => id),
      ),
    );
    lyingOnRevealed.set(revealed, lying);
  }
  return lying;
}

/**
 * The resources the resource selects offer, in the order of the maps' lists, each once: those of
 * the run's map during a map run, those on the revealed tiles during a journey, otherwise those of
 * every map of the data, that the repertoire
 * holds as items, since while the game holds no map run every discovered target may be picked
 * (D-289). Pure.
 */
export function offeredResources(state: GameState): ResourceId[] {
  const onMap = mapRun(state);
  const maps: MapDef[] = onMap ? [MAPS[onMap.mapId]] : Object.values(MAPS);
  const run = shownRun(state);
  const lying = run && resourcesOfRun(run);
  const { items } = editorRepertoire(state);
  const offered: ResourceId[] = [];
  for (const map of maps)
    for (const { id } of map.resources)
      if (
        items.includes(id) &&
        !offered.includes(id) &&
        (lying === null || lying.has(id))
      )
        offered.push(id);
  return offered;
}

/**
 * The resources of `resources` a kind of action may take as its target: all of them, unless the data
 * narrow the kind's targets, as they narrow „Przywołaj” to the food (D-775). Pure.
 */
export function targetableResources(
  kind: ActionKind,
  resources: readonly ResourceId[],
): ResourceId[] {
  if ((ACTIONS[kind] as ActionDef).resourceTargets === undefined)
    return [...resources];
  const allowed = resourceTargets(kind);
  return resources.filter((id) => allowed.includes(id));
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

/** „+ reguła”: append „Zawsze” with `action`, „Eksploruj” unless told, to the named group with a fresh identity. */
export function addRule(
  program: Program,
  groupId: GroupId,
  action: Action = { kind: "explore" },
): Program | null {
  const group = program.groups.find((each) => each.id === groupId);
  if (!group) return null;
  return {
    ...replaceRules(program, groupId, [
      ...group.rules,
      {
        id: program.nextRuleId,
        condition: { kind: "always" },
        action,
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
 * The rule's action switched to `kind`; an action that names a resource takes the first of
 * `resources` its kind may target, and one that names an item the first of the action's targets that `items` holds, in
 * the data's order. A gone action is replaced by the kind (D-547), as a use of a function is. Null when the kind is already
 * chosen, and where an action that names a target has none offered.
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
  if (
    !rule ||
    (!isGonePart(rule.action) &&
      !isFunctionUse(rule.action) &&
      rule.action.kind === kind)
  )
    return null;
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
  const resource = targetableResources(kind, resources)[0];
  if (resource === undefined) return null;
  return replaceRule(program, groupId, index, {
    ...rule,
    action: { kind, resource },
  });
}

/** The rule at `index` with the whole action `action`; null when the rule holds it already. */
export function withAction(
  program: Program,
  groupId: GroupId,
  index: number,
  action: Action,
): Program | null {
  const rule = program.groups.find((group) => group.id === groupId)?.rules[
    index
  ];
  if (rule === undefined || sameData(rule.action, action)) return null;
  return replaceRule(program, groupId, index, { ...rule, action });
}

/**
 * The items an action with an item target takes on its switch, in the data's order: those the pick
 * shows open, the first of which the switch writes (D-289); where every target stands greyed, the
 * items the Understanding holds, as before. Outside a map run the pick greys none, so this is
 * `offeredItems`. A camp program takes none it may not hold (D-992). Pure.
 */
export function switchItems(
  state: GameState,
  kind: ActionKind,
  programKind: ProgramKind = "map",
): ItemId[] {
  if (!takesItem(kind)) return offeredItems(state);
  const offered = offeredItems(state).filter((item) =>
    programMayHold(programKind, { kind, item }),
  );
  const open = offered.filter((item) => !targetGreyed(state, { kind, item }));
  return open.length > 0 ? open : offered;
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
  if (
    !rule ||
    isGonePart(rule.action) ||
    isFunctionUse(rule.action) ||
    !namesResource(rule.action) ||
    rule.action.resource === resource
  )
    return null;
  return replaceRule(program, groupId, index, {
    ...rule,
    action: { ...rule.action, resource },
  });
}

/**
 * The „Wędruj” of the rule with the direction `away` or not; null when unchanged and when the action is
 * no „Wędruj”.
 */
export function withWanderDirection(
  program: Program,
  groupId: GroupId,
  index: number,
  away: boolean,
): Program | null {
  const action = program.groups.find((group) => group.id === groupId)?.rules[
    index
  ]?.action;
  if (
    !action ||
    isGonePart(action) ||
    isFunctionUse(action) ||
    action.kind !== "wander"
  )
    return null;
  return withAction(
    program,
    groupId,
    index,
    away ? { kind: "wander", away: true } : { kind: "wander" },
  );
}

/**
 * The „Idź” of the rule with `resource` as its thing `nth`, counted from zero, or as one more where `nth` is
 * the number of its things, and without the thing `nth` for a null; null when unchanged, when the action is
 * no „Idź” and when no thing would be left (D-1232).
 */
export function withWalkThing(
  program: Program,
  groupId: GroupId,
  index: number,
  nth: number,
  resource: ResourceId | null,
): Program | null {
  const rule = program.groups.find((group) => group.id === groupId)?.rules[
    index
  ];
  if (!rule || !("kind" in rule.action) || !isWalkTo(rule.action)) return null;
  const things = walkThings(rule.action);
  const changed = [
    ...things.slice(0, nth),
    ...(resource === null ? [] : [{ resource }]),
    ...things.slice(nth + 1),
  ];
  return changed.length === 0
    ? null
    : withAction(program, groupId, index, walkTo(changed));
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
    isGonePart(rule.action) ||
    isFunctionUse(rule.action) ||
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

/** The fields of the rule panel, in the order the player moves through them (D-306). */
export type RuleField =
  | "condition"
  | "conditionDirection"
  | "number"
  | "conditionTarget"
  | "action"
  | "actionTarget";

/**
 * The time one carrying out of an action takes, as the editor shows it: its minutes from the data,
 * during a map run as the simulation gives them for the character of the map run, without the
 * branches suppressed where it stands (D-120); „tura” for an action of combat; for a movement the
 * step of the map of the map run, that of a journey during one, and nothing outside a run. An action whose time its target gives
 * has it from `target`, and none of the bare verb; the toporek of the map run's character shortens
 * a gathering (D-387), and the flint of its backpack both „Skrzesaj” (D-560).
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
  const run = shownRun(state);
  const step =
    run && ("world" in run ? JOURNEY.stepMinutes : MAPS[run.mapId].stepMinutes);
  const base = def.minutes ?? step;
  if (base === null) return null;
  const minutes = run
    ? actionMinutes(base, kind, skillsHere(run), target, run.character)
    : base;
  return `${minutes} min`;
}

/**
 * The time beside the action of a rule (D-293), that of its target where the target gives it. A variable in
 * place of the target has another thing in each use, so the time is that of the bare verb there, and none
 * where the target gives it. A gone action has no time (D-547), and neither has a use of a function.
 */
export function ruleActionTime(
  state: GameState,
  action: RuleAction,
): string | null {
  if (isGonePart(action) || isFunctionUse(action)) return null;
  const varied = markIn(action, "thing") !== undefined;
  return actionTime(
    state,
    action.kind,
    varied ? undefined : actionTarget(action),
  );
}

/**
 * What one carrying out of an action costs, as the rule panel shows it after the action's name
 * (D-363): the pieces it uses up, then the nature energy or the use of a tool of the backpack, each
 * with its name in the form the count takes — „6 patyków”, „2 patyki, 10 energii natury”,
 * „2 patyki, 1 użycie krzesiwa”. The price follows the character of the map
 * run as the simulation gives it, branches of a skill suppressed where it stands left out (D-120), and
 * outside a map run it is the price from the data. Null for an action that costs nothing, a strike
 * with a stick among them, which leaves the stick in the backpack (D-145). An action with a target
 * is priced by it, given as `item`: the bare verb costs nothing. Pure.
 */
export function actionPriceText(
  state: GameState,
  kind: ActionKind,
  item?: ItemId,
): string | null {
  const run = shownRun(state);
  const skills = run ? skillsHere(run) : {};
  return priceText(actionPrice(kind, skills, item, mainHandOf(state)));
}

/** The name of an action in the pick of the rule panel: its label, with its price in brackets where it has one. */
export function actionCellLabel(state: GameState, kind: ActionKind): string {
  const price = actionPriceText(state, kind);
  return price === null
    ? ACTIONS[kind].label
    : `${ACTIONS[kind].label} (${price})`;
}

/**
 * The value the action field shows while its pick is closed: an action that names an item — the verb,
 * its target and its price, „Wytwórz — Opatrunek (2 mchy)”; one that names a resource and has a price
 * the same, „Odłup — Ruda (10 użyć kilofa)”; any other the name of its cell in the pick.
 */
export function actionFieldValue(state: GameState, action: Action): string {
  if (namesItem(action)) {
    const price = actionPriceText(state, action.kind, action.item);
    const sentence = actionSentence(action);
    return price === null ? sentence : `${sentence} (${price})`;
  }
  if (namesResource(action)) {
    const price = actionPriceText(state, action.kind, action.resource);
    if (price !== null) return `${actionSentence(action)} (${price})`;
  }
  // „Dalej od obozu” is part of what the field holds, while the cell of the pick names the action alone.
  if (action.kind === "wander" && action.away) return actionSentence(action);
  return actionCellLabel(state, action.kind);
}

/** The number of the rule group at `groupIndex` of the program, counted from zero: „2” for the second. */
export function groupNumber(groupIndex: number): string {
  return String(groupIndex + 1);
}

/** The number of a rule: its group's and its own in the group, both counted from zero: „2.1”. */
export function ruleNumber(groupIndex: number, ruleIndex: number): string {
  return `${groupIndex + 1}.${ruleIndex + 1}`;
}
