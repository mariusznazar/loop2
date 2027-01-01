/**
 * The picks of the rule panel's editing as data (D-290, D-306): the named groups of the cells of a
 * condition and of an action, the two steps of an action's pick and the note under each target of a
 * map run. Built from the game state, with nothing drawn; the
 * cells of each pick and the reasons a cell stands greyed are made here too (D-289). In a camp program
 * the picks hold the closed lists of the camp alone, and the caller gives a state without its map run,
 * so that a map run going on narrows nothing (D-992).
 */
import {
  ACTION_GROUPS,
  ACTIONS,
  type ActionDef,
  type ActionGroupId,
} from "../sim/data/actions.js";
import {
  CONDITION_GROUPS,
  CONDITIONS,
  type ConditionGroupId,
  type ConditionTarget,
} from "../sim/data/conditions.js";
import { MOVE_KINDS, type MoveKind } from "../sim/data/creatures.js";
import { GEAR_PLACES, type GearPlace } from "../sim/data/gear.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { JOURNEY_LANDS, LANDS, type LandId } from "../sim/data/lands.js";
import { journeysOpen } from "../sim/journey-opening.js";
import { RESOURCES, type ResourceId } from "../sim/data/resources.js";
import {
  WANDER_DIRECTIONS,
  WANDER_QUESTION,
} from "../sim/data/wander-directions.js";
import {
  conditionTarget,
  itemTargets,
  takesItem,
} from "../sim/action-targets.js";
import { actionPrice } from "../sim/action-price.js";
import { isGonePart } from "../sim/gone-parts.js";
import { shownRun } from "../sim/outing.js";
import { isFunctionUse } from "../sim/program-functions.js";
import { isWalkTo, walkThings } from "../sim/walk-things.js";
import { fittedPlaces } from "../sim/gear-places.js";
import {
  branchActionAvailable,
  branchConditionAvailable,
} from "../sim/skills.js";
import {
  BRANCH_NOT_BOUGHT,
  cellTaughtElsewhere,
  editorRepertoire,
  knownRepertoire,
  reachOf,
  SUPPRESSED_ON_MAP,
  suppressedAction,
  understoodRepertoire,
} from "../sim/understanding.js";
import {
  CAMP_ACTION_KINDS,
  conditionGroupLabel,
  programConditionDef,
  programMayHold,
  programTakesAction,
  programTakesCondition,
} from "../sim/camp-programs.js";
import { suppressedHere } from "../sim/surroundings.js";
import type {
  Action,
  Condition,
  GameState,
  GonePart,
  ProgramKind,
  RuleAction,
  ShownRun,
} from "../sim/types.js";

import { targetName } from "../sim/element-words.js";
import {
  archetypeReason,
  itemTargetPick,
  itemTargetTime,
  knownTargets,
  namesItem,
} from "./item-target-pick.js";
import type { PickCell } from "./pick-cells.js";
import {
  actionCellLabel,
  actionTime,
  offeredItems,
  resourcesOfRun,
  targetableResources,
} from "./program-editor.js";
import { namesResource, takesResource } from "./rule-sentence.js";

type ActionKind = Action["kind"];
type ConditionKind = Condition["kind"];

/** One cell of a pick with the time and the note the rule panel draws beside it (D-293, D-306). */
export type RulePickCell<Value> = PickCell<Value> & {
  /** The time one carrying out takes, drawn beside the cell; null where none stands. */
  time: string | null;
  /** The note under the cell's name of what the run holds of its target; null where none stands. */
  note: string | null;
};

/** One of the named groups of a pick; `shown` marks the group of the value the rule holds (D-290). */
export type RulePickGroup<Value, Id extends string> = {
  id: Id;
  label: string;
  shown: boolean;
  cells: RulePickCell<Value>[];
};

/**
 * The second step of an action's pick: the question the data give over its targets, or the sentence
 * of an action that takes no target (D-306).
 */
export type TargetStep =
  | { takesTarget: true; question: string; cells: RulePickCell<string>[] }
  | { takesTarget: false; sentence: string };

const NO_TARGET_SENTENCE = "Ta czynność nie potrzebuje celu.";
const ON_MAP_NOTE = "leży na tej mapie";
const IN_WORLD_NOTE = "leży w odkrytym świecie";
const NOT_IN_BACKPACK_NOTE = "brak w plecaku — reguła poczeka";

/** Why a cell of the rule panel's pick stands greyed (D-289); each is one sentence for the player. */
export const PICK_REASONS = {
  branchNotBought: BRANCH_NOT_BOUGHT,
  branchWithoutRun: "wybierzesz w przejściu postaci, która ją kupiła",
  noTarget: "nie znasz jeszcze celu",
  notOnMap: "nie ma go na tej mapie",
  notInWorld: "nie ma go w odkrytym świecie",
  onList: "już na liście",
  suppressedOnMap: SUPPRESSED_ON_MAP,
} as const;

/** The reason of a thing that does not lie where `run` goes: on its map, or in the revealed world. */
export function absentReason(run: ShownRun): string {
  return "world" in run ? PICK_REASONS.notInWorld : PICK_REASONS.notOnMap;
}

/**
 * The reason of a cell that finds no resource to point at: a journey tells a player who knows one it
 * may take that it lies on no revealed tile, as the resource's own cell does; a map does not (D-310).
 */
function noResourceReason(run: ShownRun | null, knowsOne: boolean): string {
  return run !== null && "world" in run && knowsOne
    ? PICK_REASONS.notInWorld
    : PICK_REASONS.noTarget;
}

/**
 * Whether the action of `kind` is picked also with a thing not yet seen (D-310): „Wyczuj” in a journey,
 * which reveals the nearest unrevealed tile the thing lies on. On a map the pick shows the map's things
 * alone.
 */
export function seeksUnseen(kind: ActionKind, run: ShownRun): boolean {
  return kind === "sense" && "world" in run;
}

/**
 * Whether an action of `kind` takes its target from the backpack, so that the note under the target
 * says how many pieces it holds (D-306): its price with no skill bought names that target, or the
 * action puts the piece the gear held back, so its target comes from the backpack to the gear. An
 * action of a fight does not count, nor one that gives the thing back or takes it apart.
 */
export function takesTargetFromBackpack(kind: ActionKind): boolean {
  const { combat, addsToBackpack }: ActionDef = ACTIONS[kind];
  if (combat !== undefined || addsToBackpack === "returns") return false;
  return (
    addsToBackpack === "putsBack" ||
    itemTargets(kind).some((item) =>
      actionPrice(kind, {}, item).pieces.some((piece) => piece.item === item),
    )
  );
}

/**
 * The note under a target in a run (D-306): „leży na tej mapie” at a target the seeking actions
 * find on the map, in a journey „leży w odkrytym świecie” or, at a thing not yet seen that stands open,
 * „nie ma go w odkrytym świecie” (D-310), „{n} w plecaku” or „brak w plecaku —
 * reguła poczeka” at one taken from the backpack. None outside a run, at a target that may not be picked, and at any other action's.
 */
function targetNote(
  state: GameState,
  kind: ActionKind,
  value: string,
  greyed: boolean,
): string | null {
  const run = shownRun(state);
  if (run === null || greyed) return null;
  if (takesResource(kind)) {
    if (!("world" in run)) return ON_MAP_NOTE;
    const seen = resourcesOfRun(run).has(value);
    return seen ? IN_WORLD_NOTE : PICK_REASONS.notInWorld;
  }
  if (!takesTargetFromBackpack(kind)) return null;
  const pieces = run.character.backpack[value as ItemId];
  return pieces > 0 ? `${pieces} w plecaku` : NOT_IN_BACKPACK_NOTE;
}

type KnownResource = { id: ResourceId; onMap: boolean };

/** The resources the Understanding holds, in the data's order, each with whether it lies where the run goes. */
function knownResources(state: GameState): KnownResource[] {
  const { items } = editorRepertoire(state);
  const run = shownRun(state);
  const lying = run && resourcesOfRun(run);
  return (Object.keys(RESOURCES) as ResourceId[])
    .filter((id) => items.includes(id))
    .map((id) => ({
      id,
      onMap: lying === null || lying.has(id),
    }));
}

/**
 * The cells of the conditions the Understanding holds, and the held condition's kind where it does not
 * hold it, in the order of the data's places (D-290): the places count within a group, and a tie keeps
 * the order of the data. A condition that needs a target to name stands greyed while none can be named,
 * and one that a branch opens while the character has not bought that branch (D-289). Pure.
 */
function conditionCells(
  state: GameState,
  held: Condition | GonePart,
  programKind: ProgramKind,
): PickCell<ConditionKind>[] {
  const offered = editorRepertoire(state).conditions;
  // A condition of a branch not bought is known and not offered.
  const known = state.understanding.conditions;
  // A gone part holds no kind, so no cell is chosen (D-547).
  const heldKind = isGonePart(held) ? null : held.kind;
  // Only a resource or an item can be lacking: a target of any other sort always stands to be named.
  const resources = knownResources(state);
  const lacking: Partial<Record<ConditionTarget, string>> = {};
  if (!resources.some((resource) => resource.onMap))
    lacking.resource = noResourceReason(shownRun(state), resources.length > 0);
  if (offeredItems(state).length === 0) lacking.item = PICK_REASONS.noTarget;
  return (Object.keys(CONDITIONS) as ConditionKind[])
    .filter((kind) => programTakesCondition(programKind, kind))
    .filter((kind) => known.includes(kind) || kind === heldKind)
    .sort((a, b) => CONDITIONS[a].place - CONDITIONS[b].place)
    .map((kind) => {
      const closed = known.includes(kind) && !offered.includes(kind);
      const missing = lacking[conditionTarget(kind)] ?? null;
      const reason = closed ? closedConditionReason(state, kind) : missing;
      return {
        value: kind,
        label: programConditionDef(programKind, kind).label,
        chosen: kind === heldKind,
        greyed: reason !== null || !known.includes(kind),
        reason,
      };
    });
}

/** The reason of a cell whose branch the character has not bought, in a run or outside one. */
function branchReason(state: GameState): string {
  return shownRun(state)
    ? PICK_REASONS.branchNotBought
    : PICK_REASONS.branchWithoutRun;
}

/** The reason of a cell of a skill suppressed where the character stands, as a rule words it (D-310). */
function suppressedReason(state: GameState): string {
  return reachOf(state).suppressedReason ?? PICK_REASONS.suppressedOnMap;
}

/**
 * The reason of a condition the Understanding holds and the editor does not offer: a branch not
 * bought, or else the skill of a bought one suppressed where the character stands (D-120).
 */
function closedConditionReason(state: GameState, kind: ConditionKind): string {
  const skills = shownRun(state)?.character.skills ?? {};
  return branchConditionAvailable(skills, kind)
    ? suppressedReason(state)
    : branchReason(state);
}

/**
 * The cells of the actions the Understanding holds, and the held action's kind where they do not hold
 * it, in the order of the data. An action that cannot be picked stands greyed with its reason (D-289):
 * a branch action not bought, an action with no target to name, or an action of a skill suppressed
 * where the character stands. The actions of combat stand picked outside combat too. Pure.
 */
function actionCells(
  state: GameState,
  held: RuleAction,
  programKind: ProgramKind,
): PickCell<ActionKind>[] {
  const offered = editorRepertoire(state).actions;
  // Outside a map run the cells are the actions of every archetype the Understanding holds (D-196).
  const run = shownRun(state);
  const known = (
    run ? knownRepertoire(state) : understoodRepertoire(state.understanding)
  ).actions;
  const resources = knownResources(state);
  // A gone part and a use of a function hold no kind, so no cell is chosen (D-547).
  const heldKind = isGonePart(held) || isFunctionUse(held) ? null : held.kind;
  return (Object.keys(ACTIONS) as ActionKind[])
    .filter(
      (kind) =>
        known.includes(kind) ||
        kind === heldKind ||
        (run !== null &&
          state.understanding.actions.includes(kind) &&
          archetypeCellReason(state, kind) !== null),
    )
    .map((kind) => {
      const closed = known.includes(kind) && !offered.includes(kind);
      // „robi to {archetyp}” stands before every other reason of the cell (D-289).
      const reason =
        archetypeCellReason(state, kind) ??
        ownCellReason(state, programKind, kind, closed, resources);
      return {
        value: kind,
        label: actionCellLabel(state, kind),
        chosen: kind === heldKind,
        greyed: reason !== null || !known.includes(kind),
        reason,
      };
    });
}

/** Whether `resources` hold one that the action of `kind` may be picked with where `run` goes. */
function namesResourceToPick(
  kind: ActionKind,
  resources: readonly KnownResource[],
  run: ShownRun | null,
): boolean {
  const unseen = run !== null && seeksUnseen(kind, run);
  const open = resources.filter((resource) => unseen || resource.onMap);
  const ids = open.map((resource) => resource.id);
  return targetableResources(kind, ids).length > 0;
}

/** The known targets of an action of `kind` that a program of `programKind` may hold. */
function heldTargets(
  state: GameState,
  programKind: ProgramKind,
  kind: ActionKind,
): ItemId[] {
  return knownTargets(state, kind).filter((item) =>
    programMayHold(programKind, { kind, item } as Action),
  );
}

/**
 * Whether the branch that opens the action of `kind` is bought: by the character of the map run, or in a
 * camp program by any character of the team, since the camp's pot serves all of them (D-196). An action
 * no branch opens counts as bought, as `branchActionAvailable` gives it.
 */
function actionBranchBought(
  state: GameState,
  programKind: ProgramKind,
  kind: ActionKind,
): boolean {
  if (programKind !== "camp")
    return branchActionAvailable(shownRun(state)?.character.skills ?? {}, kind);
  return (
    branchActionAvailable({}, kind) ||
    state.team.characters.some((character) =>
      branchActionAvailable(character.skills, kind),
    )
  );
}

/**
 * The reason of an action's cell that is not „robi to {archetyp}”: a branch not bought, a target the
 * map or the Understanding lacks, a suppressed skill (D-289). Null where none of them holds.
 */
function ownCellReason(
  state: GameState,
  programKind: ProgramKind,
  kind: ActionKind,
  closed: boolean,
  resources: readonly KnownResource[],
): string | null {
  if (closed && !actionBranchBought(state, programKind, kind))
    return programKind === "camp"
      ? PICK_REASONS.branchNotBought
      : branchReason(state);
  const run = shownRun(state);
  if (takesResource(kind) && !namesResourceToPick(kind, resources, run)) {
    const ids = resources.map((resource) => resource.id);
    return noResourceReason(run, targetableResources(kind, ids).length > 0);
  }
  if (takesItem(kind) && heldTargets(state, programKind, kind).length === 0)
    return PICK_REASONS.noTarget;
  if (closed && suppressedAction(kind, suppressedHere(run)))
    return suppressedReason(state);
  return null;
}

/**
 * The reason „robi to {archetyp}” of an action's cell in a map run or a journey (D-289): the
 * archetype of its character teaches the action with any target of the data, or with the action itself
 * where it takes none, and then the cell stays open; otherwise, when another archetype of the data
 * teaches it, met or not, the reason stands on the cell. Null outside a map run and a journey, and for
 * an action no archetype teaches.
 */
function archetypeCellReason(
  state: GameState,
  kind: ActionKind,
): string | null {
  if (shownRun(state) === null) return null;
  return cellTaughtElsewhere(state, kind, actionProbes(kind));
}

/**
 * The actions of one kind that the cell of the kind judges: the kind alone when it takes no target,
 * and with each target of the data when it takes one, held or not, since the archetype's teaching
 * of the cell does not wait for the Understanding to hold a target (D-289).
 */
function actionProbes(kind: ActionKind): Action[] {
  if (takesResource(kind))
    return targetableResources(
      kind,
      Object.keys(RESOURCES) as ResourceId[],
    ).map((id) => ({ kind, resource: id }));
  if (takesItem(kind)) return itemTargets(kind).map((item) => ({ kind, item }));
  return [{ kind }];
}

/**
 * The pick of a resource: every resource the Understanding holds that the action of `kind` may take,
 * every one for a condition, those that do not lie where the run goes greyed unless the action seeks the
 * unseen (D-310), and so those of `beside`, the other things of the same „Idź” (D-289). `held` is undefined where none is picked yet.
 */
function resourcePick(
  state: GameState,
  kind: ActionKind | null,
  held: ResourceId | undefined,
  beside: readonly ResourceId[] = [],
): PickCell<ItemId>[] {
  const run = shownRun(state);
  const resources = knownResources(state);
  const ids = resources.map((resource) => resource.id);
  const allowed = kind === null ? ids : targetableResources(kind, ids);
  const known = resources.filter((resource) => allowed.includes(resource.id));
  return (Object.keys(RESOURCES) as ResourceId[])
    .filter((id) => id === held || allowed.includes(id))
    .map((id) => {
      const found = known.find((resource) => resource.id === id);
      const taught =
        kind === null
          ? null
          : archetypeReason(state, { kind, resource: id } as Action);
      const absent =
        run &&
        found &&
        !found.onMap &&
        !(kind !== null && seeksUnseen(kind, run));
      const lacked = absent ? absentReason(run) : null;
      const reason =
        taught ?? (beside.includes(id) ? PICK_REASONS.onList : lacked);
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
 * The places of the gear „Miejsce wyposażenia” offers: those some item of the data fits, in the
 * order of the places, and the held one greyed where no item fits it any more (D-459). Pure.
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

/** The moves „Przeciwnik szykuje” may name, in the order of the data (D-1242). */
function movePick(held: MoveKind): PickCell<MoveKind>[] {
  return (Object.keys(MOVE_KINDS) as MoveKind[]).map((move) => ({
    value: move,
    label: MOVE_KINDS[move].label,
    chosen: move === held,
    greyed: false,
    reason: null,
  }));
}

/** The lands „Jestem w” may name, in the order the player reads them, all open from the start. */
function landPick(held: LandId): PickCell<LandId>[] {
  return JOURNEY_LANDS.map((land) => ({
    value: land,
    label: LANDS[land].name,
    chosen: land === held,
    greyed: false,
    reason: null,
  }));
}

/**
 * The second step of „Wędruj”: where it goes, once the journeys are open (D-1471), and also for a rule
 * that holds the other direction after a reset closed them, so that the player can turn it back.
 */
function directionStep(
  state: GameState,
  held: Extract<Action, { kind: "wander" }>,
): TargetStep {
  if (!journeysOpen(state.solvedMaps) && !held.away)
    return { takesTarget: false, sentence: NO_TARGET_SENTENCE };
  return {
    takesTarget: true,
    question: WANDER_QUESTION,
    cells: (["anywhere", "away"] as const).map((value) => ({
      value,
      label: WANDER_DIRECTIONS[value].label,
      chosen: (value === "away") === (held.away === true),
      greyed: false,
      reason: null,
      time: null,
      note: null,
    })),
  };
}

/**
 * The pick of the condition's target: the resources for „Tu leży”, the items of the
 * backpack for „Zapas”, the places of the gear for „Miejsce wyposażenia”, the moves for
 * „Przeciwnik szykuje”, the lands for „Jestem w”; null for a condition that names none. Pure.
 */
export function conditionTargetPick(
  state: GameState,
  held: Condition | GonePart,
): PickCell<ItemId | GearPlace | MoveKind | LandId>[] | null {
  if (isGonePart(held)) return null;
  if ("move" in held) return movePick(held.move);
  if ("land" in held) return landPick(held.land);
  if ("resource" in held) return resourcePick(state, null, held.resource);
  if ("place" in held) return placePick(held.place);
  if (!("item" in held)) return null;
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
 * The pick of the action's target: the resources for „Idź”, „Zbierz”, „Obchód”, „Odłup”, „Rozłup” and
 * „Wyczuj”, of them only those the kind may take, the food for „Przywołaj”, the items its kind takes for
 * „Wytwórz” and „Opatrz”; null for an action that names none. Of „Idź” it is the pick of the thing `nth`,
 * the number of its things standing for one more. Pure.
 */
function actionTargetPick(
  state: GameState,
  held: RuleAction,
  programKind: ProgramKind,
  nth = 0,
): PickCell<ItemId>[] | null {
  if (isGonePart(held) || isFunctionUse(held)) return null;
  if (isWalkTo(held)) {
    const things = walkThings(held);
    const beside = things
      .filter((thing, at) => at !== nth && thing.thingVariable === undefined)
      .map(({ resource }) => resource);
    return resourcePick(state, held.kind, things[nth]?.resource, beside);
  }
  if (namesResource(held)) return resourcePick(state, held.kind, held.resource);
  if (!namesItem(held)) return null;
  return itemTargetPick(state, held).filter((cell) =>
    programMayHold(programKind, { ...held, item: cell.value }),
  );
}

/**
 * The named groups of the conditions, in the order of the data (D-290), each with its cells in
 * the order of the places; the group of the held condition is the one shown, and the first group
 * where the held value is a gone part (D-547). A group that holds nothing a program of `programKind`
 * takes is left out. Pure.
 */
export function conditionPickGroups(
  state: GameState,
  held: Condition | GonePart,
  programKind: ProgramKind = "map",
): RulePickGroup<ConditionKind, ConditionGroupId>[] {
  const cells = conditionCells(state, held, programKind);
  const takes = (Object.keys(CONDITIONS) as ConditionKind[])
    .filter((kind) => programTakesCondition(programKind, kind))
    .map((kind) => CONDITIONS[kind].group);
  const ids = (Object.keys(CONDITION_GROUPS) as ConditionGroupId[]).filter(
    (id) => takes.includes(id),
  );
  const shownId = isGonePart(held) ? ids[0] : CONDITIONS[held.kind].group;
  return ids.map((id) => ({
    id,
    label: conditionGroupLabel(programKind, id),
    shown: shownId === id,
    cells: cells
      .filter((cell) => CONDITIONS[cell.value].group === id)
      .map((cell) => ({ ...cell, time: null, note: null })),
  }));
}

/**
 * Whether a program of `programKind` may hold an action of the group `id`: the pick shows no other
 * group (D-992). Pure.
 */
export function programTakesActionGroup(
  programKind: ProgramKind,
  id: ActionGroupId,
): boolean {
  return (Object.keys(ACTIONS) as ActionKind[]).some(
    (kind) =>
      (ACTIONS[kind] as ActionDef).group === id &&
      programTakesAction(programKind, kind),
  );
}

/**
 * The named groups of the actions, in the order of the data (D-290), each with its cells in the
 * order of the actions; a cell carries its time beside it, and the group of the held action is the one
 * shown, the first group where the held value is a gone part (D-547) or a use of a function. A group with no cell in sight
 * stays in the list, so the names always stand in a row; a group that holds nothing a program of
 * `programKind` takes is left out. Pure.
 */
export function actionPickGroups(
  state: GameState,
  held: RuleAction,
  programKind: ProgramKind = "map",
): RulePickGroup<ActionKind, ActionGroupId>[] {
  const cells = actionCells(state, held, programKind).filter((cell) =>
    programTakesAction(programKind, cell.value),
  );
  const ids = (Object.keys(ACTION_GROUPS) as ActionGroupId[]).filter((id) =>
    programTakesActionGroup(programKind, id),
  );
  const shownId =
    isGonePart(held) || isFunctionUse(held)
      ? ids[0]
      : (ACTIONS[held.kind] as ActionDef).group;
  return ids.map((id) => ({
    id,
    label: ACTION_GROUPS[id].label,
    shown: shownId === id,
    cells: cells
      .filter((cell) => (ACTIONS[cell.value] as ActionDef).group === id)
      .map((cell) => ({
        ...cell,
        time: actionTime(state, cell.value),
        note: null,
      })),
  }));
}

/**
 * The second step of an action's pick (D-306): the question the data give and the targets the
 * Understanding holds, each with its time where the item's action takes one (D-293) and its note; or
 * the sentence of an action that takes no target. Of „Idź” they are the targets of its thing `nth`, the number
 * of its things standing for one more. Pure.
 */
export function actionTargetStep(
  state: GameState,
  held: RuleAction,
  programKind: ProgramKind = "map",
  nth = 0,
): TargetStep {
  // A gone action and a use of a function have no target to pick, so no second step (D-547).
  if (isGonePart(held) || isFunctionUse(held))
    return { takesTarget: false, sentence: NO_TARGET_SENTENCE };
  if (held.kind === "wander") return directionStep(state, held);
  const def: ActionDef = ACTIONS[held.kind];
  const targets = actionTargetPick(state, held, programKind, nth);
  if (targets === null || def.question === undefined)
    return { takesTarget: false, sentence: NO_TARGET_SENTENCE };
  return {
    takesTarget: true,
    question: def.question,
    cells: targets.map((cell) => ({
      ...cell,
      time: takesItem(held.kind)
        ? itemTargetTime(state, held.kind, cell.value)
        : null,
      note: targetNote(state, held.kind, cell.value, cell.greyed),
    })),
  };
}

/**
 * Whether the player could pick `action` with its target now: neither its cell nor the cell of its
 * target stands greyed (D-289). Pure.
 */
export function mayBePicked(
  state: GameState,
  action: Action,
  programKind: ProgramKind = "map",
): boolean {
  if (!programMayHold(programKind, action)) return false;
  const cell = actionCells(state, action, programKind).find(
    (each) => each.chosen,
  );
  const target = actionTargetPick(state, action, programKind)?.find(
    (each) => each.chosen,
  );
  return cell?.greyed === false && target?.greyed !== true;
}

/**
 * The action a rule added by „+ reguła” starts from: „Eksploruj” in a map program, and in a camp
 * program the first action of the camp's list the player could pick now, with the first target it
 * could be picked with; null where there is none (D-124, D-992). Pure.
 */
export function addedRuleAction(
  state: GameState,
  programKind: ProgramKind,
): Action | null {
  if (programKind === "map") return { kind: "explore" };
  for (const kind of CAMP_ACTION_KINDS) {
    const actions: Action[] = takesItem(kind)
      ? heldTargets(state, programKind, kind).map((item) => ({ kind, item }))
      : [{ kind }];
    const open = actions.find((action) =>
      mayBePicked(state, action, programKind),
    );
    if (open !== undefined) return open;
  }
  return null;
}
