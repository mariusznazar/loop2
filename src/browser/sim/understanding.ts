import { ACTIONS, type ActionDef } from "./data/actions.js";
import {
  ARCHETYPES,
  CREATED_ARCHETYPE,
  type ArchetypeDef,
  type ArchetypeId,
} from "./data/archetypes.js";
import { BALANCE } from "./data/balance.js";
import { CAMPFIRE } from "./data/campfire.js";
import { CONDITIONS, type ConditionDef } from "./data/conditions.js";
import { CREATURES } from "./data/creatures.js";
import { ITEMS, type ItemId, type TargetProperty } from "./data/items.js";
import { MAPS, type MapId } from "./data/maps.js";
import type { Revelation } from "./data/revelations.js";
import { RESOURCES } from "./data/resources.js";
import {
  BRANCHES,
  SKILLS,
  type SkillDef,
  type SkillId,
} from "./data/skills.js";
import { itemTargets } from "./action-targets.js";
import { backpackCap, backpackCount } from "./character.js";
import {
  goneRuleReason,
  holdsActionOfToday,
  isGonePart,
} from "./gone-parts.js";
import {
  branchActionAvailable,
  branchConditionAvailable,
  skillsGrowing,
  targetItem,
} from "./skills.js";
import { sameHex, tileAt } from "./hex.js";
import type { GameEvent } from "./run.js";
import type {
  Action,
  CharacterSkills,
  Condition,
  GameState,
  JoinedCondition,
  MapRun,
  Program,
  ProgramRule,
  Understanding,
} from "./types.js";

/**
 * The subset of an Understanding that a character can use in a program, with the predispositions it
 * was computed through, by which an action that takes an item is judged by its pair of verb and
 * target (D-120); computed, never saved.
 */
export type Repertoire = Understanding & {
  /** The character skills of the archetype the repertoire was computed through. */
  predispositions: readonly SkillId[];
  /**
   * The action kinds the Understanding holds, before the predispositions narrow `actions` to those a
   * skill among them opens; an action the archetype of a character does not teach is still held (D-310).
   */
  heldActions: readonly Action["kind"][];
};

/**
 * The Understanding of a new game (D-118): what the data gives no revealing event, in the order of
 * its data — the condition "Zawsze", the action "Eksploruj" and the archetype of the mage — and
 * nothing else.
 */
export function newUnderstanding(): Understanding {
  return {
    actions: (Object.keys(ACTIONS) as Action["kind"][]).filter(
      (kind) => (ACTIONS[kind] as ActionDef).revealedBy === undefined,
    ),
    conditions: (Object.keys(CONDITIONS) as Condition["kind"][]).filter(
      (kind) => (CONDITIONS[kind] as ConditionDef).revealedBy === undefined,
    ),
    items: [],
    creatures: [],
    trees: [],
    archetypes: (Object.keys(ARCHETYPES) as ArchetypeId[]).filter(
      (id) => (ARCHETYPES[id] as ArchetypeDef).revealedBy === undefined,
    ),
  };
}

/**
 * The targets of the pairs of verb and target an action kind stands for: the items it takes, in the
 * data's order, or the verb alone, as an `undefined` target, for a kind that takes none.
 */
function pairTargets(kind: Action["kind"]): (ItemId | undefined)[] {
  const items = itemTargets(kind);
  return items.length > 0 ? items : [undefined];
}

/**
 * Whether the pair of a verb and a target is open to a list of predispositions: a skill among them
 * grows it, or no skill grows it.
 */
function pairOpen(
  kind: Action["kind"],
  item: ItemId | undefined,
  predispositions: readonly SkillId[],
): boolean {
  const growers = skillsGrowing(kind, item);
  return (
    growers.length === 0 ||
    growers.some((skill) => predispositions.includes(skill))
  );
}

/**
 * The character skills the map `mapId` suppresses (D-120), read from the map's data; none without a
 * map, outside a map run.
 */
export function suppressedOn(mapId: MapId | undefined): readonly SkillId[] {
  if (mapId === undefined) return [];
  return MAPS[mapId].suppresses ?? [];
}

/**
 * Whether the map `mapId` suppresses every character skill that grows the pair of a verb and its
 * target `item` (D-120), so that no character carries that pair out there; false for a pair no skill
 * grows, and where there is no map. Judged by the pair, as the repertoire judges it, so a pair a
 * skill the map does not suppress grows too stays open.
 */
export function suppressedPair(
  mapId: MapId | undefined,
  kind: Action["kind"],
  item?: ItemId,
): boolean {
  const growers = skillsGrowing(kind, item);
  const suppressed = suppressedOn(mapId);
  return (
    growers.length > 0 && growers.every((skill) => suppressed.includes(skill))
  );
}

/**
 * Whether a character of these predispositions could ever make the item on the map `mapId`: the pair
 * of „Wytwórz” and the item is open to them without the skills the map suppresses (D-120, D-327). It
 * looks at no discovery, material or bought branch, so that only what the character can do counts.
 */
export function couldEverMake(
  item: ItemId,
  predispositions: readonly SkillId[],
  mapId: MapId,
): boolean {
  const suppressed = suppressedOn(mapId);
  const open = predispositions.filter((skill) => !suppressed.includes(skill));
  return pairOpen("craft", item, open);
}

/**
 * Whether the map `mapId` suppresses an action kind whole: each of its pairs of verb and target, or
 * the verb alone for a kind that takes no item, as `suppressedPair` judges it. A branch's action is
 * grown by the skill of its branch.
 */
export function suppressedActionOn(
  kind: Action["kind"],
  mapId: MapId | undefined,
): boolean {
  return pairTargets(kind).every((item) => suppressedPair(mapId, kind, item));
}

/** The skills less those `suppressed` names, with their practice and their bought branches. */
function skillsWithout(
  skills: CharacterSkills,
  suppressed: readonly SkillId[],
): CharacterSkills {
  if (suppressed.length === 0) return skills;
  return Object.fromEntries(
    Object.entries(skills).filter(
      ([id]) => !suppressed.includes(id as SkillId),
    ),
  );
}

/**
 * The skills as the map `mapId` lets them act (D-120): less those it suppresses, so that no branch
 * bought in them counts there; the very skills given where it suppresses none and without a map. For
 * what a map run reads of them: the character keeps its skills, which these never replace. Inputs stay
 * unchanged.
 */
export function skillsOn(
  skills: CharacterSkills,
  mapId: MapId | undefined,
): CharacterSkills {
  return skillsWithout(skills, suppressedOn(mapId));
}

/**
 * The repertoire of an Understanding through a list of predispositions. An action of the
 * Understanding is in it where a skill among the predispositions grows its pair of verb and target,
 * or where no skill grows it; an action that takes an item stays where at least one of its pairs is
 * open, and `actionInRepertoire` judges each of its pairs through the predispositions the repertoire
 * keeps. A condition and an item are in it whatever the predispositions, but a condition that a
 * branch opens stays only where that branch is bought (D-119). A skill among `suppressed`, the skills
 * a map run's map suppresses (`suppressedOn`), counts as if it did not stand among the
 * predispositions, and its bought branches open no action and no condition (D-120).
 */
export function repertoireOf(
  understanding: Understanding,
  predispositions: readonly SkillId[],
  skills: CharacterSkills = {},
  suppressed: readonly SkillId[] = [],
): Repertoire {
  const open = predispositions.filter((skill) => !suppressed.includes(skill));
  const usable = skillsWithout(skills, suppressed);
  return {
    actions: understanding.actions.filter(
      (kind) =>
        pairTargets(kind).some((item) => pairOpen(kind, item, open)) &&
        branchActionAvailable(usable, kind),
    ),
    conditions: understanding.conditions.filter((kind) =>
      branchConditionAvailable(usable, kind),
    ),
    items: [...understanding.items],
    creatures: [...understanding.creatures],
    archetypes: [...understanding.archetypes],
    trees: understanding.trees.filter((id) => open.includes(id)),
    predispositions: open,
    heldActions: [...understanding.actions],
  };
}

/** Whether a condition, with the resource or item it names, lies in the repertoire. */
export function conditionInRepertoire(
  repertoire: Repertoire,
  condition: Condition,
): boolean {
  if (!repertoire.conditions.includes(condition.kind)) return false;
  switch (condition.kind) {
    case "hereBelow":
      return repertoire.items.includes(condition.resource);
    case "itemBelow":
    case "itemAtLeast":
      return repertoire.items.includes(condition.item);
    default:
      return true;
  }
}

/**
 * Whether a condition of one or of several lies in the repertoire: every condition of the closed
 * list in it, with its target, whatever the connectives (D-491, D-126, D-127). A gone part lies
 * outside every repertoire (D-547).
 */
export function joinedConditionInRepertoire(
  repertoire: Repertoire,
  condition: JoinedCondition,
): boolean {
  if (isGonePart(condition)) return false;
  return "kind" in condition
    ? conditionInRepertoire(repertoire, condition)
    : condition.parts.every((part) =>
        joinedConditionInRepertoire(repertoire, part),
      );
}

/**
 * The name of what the repertoire lacks of a condition of the closed list, as the player sees it: its
 * kind by its label, or, where the kind is held, its target by its name; null where it lies inside.
 */
function lackedByCondition(
  repertoire: Repertoire,
  condition: Condition,
): string | null {
  if (conditionInRepertoire(repertoire, condition)) return null;
  if (repertoire.conditions.includes(condition.kind)) {
    if (condition.kind === "hereBelow")
      return RESOURCES[condition.resource].name;
    if (condition.kind === "itemBelow" || condition.kind === "itemAtLeast")
      return ITEMS[condition.item].name;
  }
  return CONDITIONS[condition.kind].label;
}

/**
 * The first part of a condition of one or of several that lies outside the repertoire, in the order
 * the row reads, into brackets, named as the player sees it, a gone part by its former name; null
 * where the condition lies inside.
 */
export function undiscoveredConditionPart(
  repertoire: Repertoire,
  condition: JoinedCondition,
): string | null {
  if (isGonePart(condition)) return condition.gone;
  if ("kind" in condition) return lackedByCondition(repertoire, condition);
  for (const part of condition.parts) {
    const lacked = undiscoveredConditionPart(repertoire, part);
    if (lacked !== null) return lacked;
  }
  return null;
}

/**
 * Whether the Understanding holds an action, with the resource or the item it names, whatever the
 * predispositions of the repertoire open: an action of an archetype the character does not teach is
 * held here, and it lies outside the repertoire (D-310).
 */
function actionHeld(repertoire: Repertoire, action: Action): boolean {
  if (!repertoire.heldActions.includes(action.kind)) return false;
  switch (action.kind) {
    case "walkTo":
    case "gather":
    case "patrol":
    case "sense":
    case "summon":
      return repertoire.items.includes(action.resource);
    default: {
      const item = targetItem(action);
      return item === undefined || repertoire.items.includes(item);
    }
  }
}

/**
 * Whether an action, with the resource or the item it names, lies in the repertoire; an action that
 * takes an item by its pair of verb and item, open to the predispositions of the repertoire.
 */
export function actionInRepertoire(
  repertoire: Repertoire,
  action: Action,
): boolean {
  if (!repertoire.actions.includes(action.kind)) return false;
  switch (action.kind) {
    case "walkTo":
    case "gather":
    case "patrol":
    case "sense":
    case "summon":
      return repertoire.items.includes(action.resource);
    default: {
      const item = targetItem(action);
      return (
        item === undefined ||
        (repertoire.items.includes(item) &&
          pairOpen(action.kind, item, repertoire.predispositions))
      );
    }
  }
}

/** Whether a program rule — its condition, its action and their targets — lies in the repertoire. */
export function ruleInRepertoire(
  repertoire: Repertoire,
  rule: ProgramRule,
): boolean {
  return (
    holdsActionOfToday(rule) &&
    joinedConditionInRepertoire(repertoire, rule.condition) &&
    actionInRepertoire(repertoire, rule.action)
  );
}

/**
 * The program reduced to a repertoire: the same groups and rules with their identities, less every
 * rule outside the repertoire and every group whose condition lies outside it — passed over as a
 * group whose condition does not hold.
 */
export function programInRepertoire(
  program: Program,
  repertoire: Repertoire,
): Program {
  return {
    ...program,
    groups: program.groups
      .filter((group) =>
        joinedConditionInRepertoire(repertoire, group.condition),
      )
      .map((group) => ({
        ...group,
        rules: group.rules.filter((rule) => ruleInRepertoire(repertoire, rule)),
      })),
  };
}

/**
 * The predispositions of every archetype the Understanding holds, taken together, each skill once (D-196).
 */
function predispositionsOfKnown(understanding: Understanding): SkillId[] {
  const held = (Object.keys(ARCHETYPES) as ArchetypeId[]).filter((id) =>
    understanding.archetypes.includes(id),
  );
  return [...new Set(held.flatMap((id) => ARCHETYPES[id].predispositions))];
}

/**
 * The archetype of the character in the map run during one, otherwise `CREATED_ARCHETYPE`.
 */
function runnerArchetype(state: GameState): ArchetypeId {
  const runner = state.run
    ? state.team.characters.find(
        (character) => character.id === state.run?.character.id,
      )
    : undefined;
  return runner?.archetypeId ?? CREATED_ARCHETYPE;
}

/**
 * The repertoire of the program the editor shows. In a map run it is that of the archetype of the
 * character in the run, less the skills its map suppresses. Outside a run it is every archetype the
 * Understanding holds, taken together, with no branch bought (D-196).
 */
export function editorRepertoire(state: GameState): Repertoire {
  if (!state.run)
    return repertoireOf(
      state.understanding,
      predispositionsOfKnown(state.understanding),
    );
  return repertoireOf(
    state.understanding,
    ARCHETYPES[runnerArchetype(state)].predispositions,
    state.run.character.skills,
    suppressedOn(state.run.mapId),
  );
}

/** The branches all bought: what the Understanding knows of the actions, whatever a character bought. */
function allBranchesBought(): CharacterSkills {
  const skills: CharacterSkills = {};
  for (const [id, branch] of Object.entries(BRANCHES)) {
    const own = skills[branch.skill] ?? { practice: 0, ranks: {} };
    skills[branch.skill] = { ...own, ranks: { ...own.ranks, [id]: 1 } };
  }
  return skills;
}

/**
 * What the Understanding holds that the archetype of the character the editor is shown through
 * teaches, bought or not: the knowledge, of which `editorRepertoire` is the part the character may
 * carry out now.
 */
export function knownRepertoire(state: GameState): Repertoire {
  return repertoireOf(
    state.understanding,
    ARCHETYPES[runnerArchetype(state)].predispositions,
    allBranchesBought(),
  );
}

/**
 * What the Understanding holds through every archetype it holds, taken together, bought or not: the
 * knowledge that judges whether an action is discovered at all, „jeszcze nieodkryte” (D-310).
 */
export function understoodRepertoire(state: GameState): Repertoire {
  return repertoireOf(
    state.understanding,
    predispositionsOfKnown(state.understanding),
    allBranchesBought(),
  );
}

/**
 * The three repertoires the reasons of a program rule are judged by (D-310): the character's own,
 * what the Understanding knows through every archetype it holds, and what the archetype of the
 * character teaches, all branches bought.
 */
export type Reach = {
  repertoire: Repertoire;
  known: Repertoire;
  taught: Repertoire;
};

/** The reach of the map run's character, or of the editor's offer outside a run (see `editorRepertoire`). */
export function reachOf(state: GameState): Reach {
  return {
    repertoire: editorRepertoire(state),
    known: understoodRepertoire(state),
    taught: knownRepertoire(state),
  };
}

/** The reason a program rule shows for an action of a branch the character did not buy. */
export const BRANCH_NOT_BOUGHT = "gałąź niewykupiona";

/** The reason a program rule shows for an action of a skill the map of the map run suppresses (D-120). */
export const SUPPRESSED_ON_MAP = "wygaszone na tej mapie";

/**
 * The first thing of a rule the knowledge lacks, in the order the row reads: its condition, that
 * condition's target, its action, that action's target — named as the player sees it, a kind by its
 * label, a resource by its name and an item by the name its row gives. An action whose kind and item
 * the repertoire holds, but whose pair of verb and item its predispositions close, is named by the
 * label of its kind, as a kind the predispositions close whole.
 */
function undiscoveredPart(
  repertoire: Repertoire,
  rule: ProgramRule & { action: Action },
): string {
  return (
    undiscoveredConditionPart(repertoire, rule.condition) ??
    undiscoveredActionPart(repertoire, rule.action)
  );
}

/** The name of what the repertoire lacks of an action, as `undiscoveredPart` names it. */
function undiscoveredActionPart(
  repertoire: Repertoire,
  action: Action,
): string {
  if (!repertoire.actions.includes(action.kind))
    return ACTIONS[action.kind].label;
  if (
    (action.kind === "walkTo" ||
      action.kind === "gather" ||
      action.kind === "patrol" ||
      action.kind === "sense" ||
      action.kind === "summon") &&
    !repertoire.items.includes(action.resource)
  )
    return RESOURCES[action.resource].name;
  const item = targetItem(action);
  if (item !== undefined && !repertoire.items.includes(item))
    return ITEMS[item].name;
  return ACTIONS[action.kind].label;
}

/**
 * Why a program rule lies outside the repertoire, in the words of its row; null where it lies
 * inside. The first of these that holds is given (D-310): a gone part, „nie działa w tej wersji:
 * {name}”, then a thing the Understanding does not hold yet, „jeszcze nieodkryte: {name}”, then an
 * action the archetype of the character does not teach, „robi to {archetyp}”, then an action or a
 * condition of a branch the character did not buy, „gałąź niewykupiona”, then one of a skill the
 * map of the map run suppresses, „wygaszone na tej mapie”. `reach` holds the three repertoires
 * these are judged by (`reachOf`); `skills` are the character's own, bought branches included, and
 * `mapId` the map of the map run, outside a run none.
 */
export function outsideReason(
  reach: Reach,
  rule: ProgramRule,
  skills: CharacterSkills = {},
  mapId?: MapId,
): string | null {
  const gone = goneRuleReason(rule);
  if (gone !== null || !holdsActionOfToday(rule)) return gone;
  if (ruleInRepertoire(reach.repertoire, rule)) return null;
  if (undiscoveredConditionPart(reach.known, rule.condition) !== null)
    return `jeszcze nieodkryte: ${undiscoveredPart(reach.known, rule)}`;
  const action = actionReason(reach, rule.action, skills, mapId);
  // A branch not bought comes before the suppression, whether the action or the condition has it.
  if (action !== null && action !== SUPPRESSED_ON_MAP) return action;
  return conditionReason(reach.repertoire, rule.condition, skills) ?? action;
}

/** Whether the character of `skills` bought every branch that a condition of one or of several needs. */
function conditionBranchesBought(
  skills: CharacterSkills,
  condition: JoinedCondition,
): boolean {
  if (isGonePart(condition)) return true;
  return "kind" in condition
    ? branchConditionAvailable(skills, condition.kind)
    : condition.parts.every((part) => conditionBranchesBought(skills, part));
}

/**
 * Why a condition the Understanding knows lies outside the repertoire, which only a branch not bought
 * or a suppressed skill can cause (D-120, D-310); null where it lies inside.
 */
function conditionReason(
  repertoire: Repertoire,
  condition: JoinedCondition,
  skills: CharacterSkills,
): string | null {
  if (joinedConditionInRepertoire(repertoire, condition)) return null;
  return conditionBranchesBought(skills, condition)
    ? SUPPRESSED_ON_MAP
    : BRANCH_NOT_BOUGHT;
}

/** The start of the reason „robi to {archetyp}”, which the pick of the rule panel recognizes (D-289). */
export const TAUGHT_BY_PREFIX = "robi to ";

/**
 * The archetype whose word stands in „robi to {archetyp}” for an action the character does not learn:
 * the first archetype of the data that teaches the action, with every branch bought (D-310), held by
 * the Understanding or not, so that the reason names it from the first thing it makes; null where none
 * does. The action itself is judged as held by the Understanding, so its kind is read from
 * `heldActions`, not from the predisposition-narrowed `actions`.
 */
function teachingArchetype(
  known: Repertoire,
  action: Action,
): ArchetypeId | null {
  const held: Understanding = { ...known, actions: [...known.heldActions] };
  const teacher = (Object.keys(ARCHETYPES) as ArchetypeId[]).find((id) =>
    actionInRepertoire(
      repertoireOf(held, ARCHETYPES[id].predispositions, allBranchesBought()),
      action,
    ),
  );
  return teacher ?? null;
}

/**
 * Why an action lies outside the repertoire, in the words of the player (D-310); null where it lies
 * inside. The first of these that holds is given: a thing the Understanding does not hold, „jeszcze
 * nieodkryte: {name}”, then an action the archetype of the character does not teach, „robi to
 * {archetyp}”, then a branch the character did not buy, „gałąź niewykupiona”, then an action of a skill
 * the map suppresses, „wygaszone na tej mapie”. Judged for an action alone: an action with no target
 * names every target of its kind, as the rule panel's cell does.
 */
function actionReason(
  reach: Reach,
  action: Action,
  skills: CharacterSkills,
  mapId: MapId | undefined,
): string | null {
  if (actionInRepertoire(reach.repertoire, action)) return null;
  if (!actionHeld(reach.known, action))
    return `jeszcze nieodkryte: ${undiscoveredActionPart(reach.known, action)}`;
  const teacher = teachingArchetype(reach.known, action);
  if (teacher !== null && !actionInRepertoire(reach.taught, action))
    return `${TAUGHT_BY_PREFIX}${ARCHETYPES[teacher].word}`;
  if (!branchActionAvailable(skills, action.kind)) return BRANCH_NOT_BOUGHT;
  const item = targetItem(action);
  const suppressed =
    item === undefined
      ? suppressedActionOn(action.kind, mapId)
      : suppressedPair(mapId, action.kind, item);
  if (suppressed) return SUPPRESSED_ON_MAP;
  return `jeszcze nieodkryte: ${undiscoveredActionPart(reach.known, action)}`;
}

/**
 * The reason „robi to {archetyp}” of an action's cell in a map run (D-289), judged by each of the
 * `probes` the cell judges, the action with each target of the data, held or not. Null where the
 * run's archetype teaches the action with one of them, where no archetype of the data teaches it with
 * one, or where the Understanding does not hold the action at all; otherwise the word of the first
 * archetype of the data that teaches it, held or not (D-310).
 */
export function cellTaughtElsewhere(
  state: GameState,
  kind: Action["kind"],
  probes: readonly Action[],
): string | null {
  if (state.run === null || !state.understanding.actions.includes(kind))
    return null;
  const judged: Understanding = {
    ...state.understanding,
    actions: [kind],
    items: probes
      .map((probe) =>
        "resource" in probe ? probe.resource : targetItem(probe),
      )
      .filter((id): id is ItemId => id !== undefined),
  };
  const teaches = (predispositions: readonly SkillId[]): boolean => {
    const repertoire = repertoireOf(
      judged,
      predispositions,
      allBranchesBought(),
    );
    return probes.some((probe) => actionInRepertoire(repertoire, probe));
  };
  if (teaches(ARCHETYPES[runnerArchetype(state)].predispositions)) return null;
  const teacher = (Object.keys(ARCHETYPES) as ArchetypeId[]).find((id) =>
    teaches(ARCHETYPES[id].predispositions),
  );
  return teacher === undefined
    ? null
    : `${TAUGHT_BY_PREFIX}${ARCHETYPES[teacher].word}`;
}

/**
 * The reason a cell of the rule panel's action stands outside the repertoire of the character in the
 * map run, or of the editor's offer outside a run; null where the cell lies inside (D-289, D-310). An
 * action with no target judges every target of its kind, so the cell shows the reason of its kind.
 */
export function actionOutsideReason(
  state: GameState,
  action: Action,
): string | null {
  return actionReason(
    reachOf(state),
    action,
    state.run?.character.skills ?? {},
    state.run?.mapId,
  );
}

/** Whether two revealing events are the same event, including its named item, creature or archetype. */
function sameRevelation(
  a: Revelation,
  b: {
    kind: string;
    item?: string;
    creature?: string;
    skill?: string;
    archetype?: string;
    property?: string;
  },
): boolean {
  return (
    a.kind === b.kind &&
    ("item" in a ? "item" in b && a.item === b.item : !("item" in b)) &&
    ("creature" in a
      ? "creature" in b && a.creature === b.creature
      : !("creature" in b)) &&
    ("archetype" in a ? a.archetype === b.archetype : !("archetype" in b)) &&
    ("skill" in a ? a.skill === b.skill : !("skill" in b)) &&
    ("property" in a ? a.property === b.property : !("property" in b))
  );
}

/** The first event of `kind` among the events of a minute. */
function eventOf<K extends GameEvent["kind"]>(
  events: readonly GameEvent[],
  kind: K,
): Extract<GameEvent, { kind: K }> | undefined {
  return events.find(
    (event): event is Extract<GameEvent, { kind: K }> => event.kind === kind,
  );
}

/**
 * The items lying on the tiles the events of a minute revealed, each as its revealing event, in the
 * order of the data: what a revealed tile adds to the Understanding (D-121).
 */
function tileHoldings(
  after: MapRun,
  events: readonly GameEvent[],
): Revelation[] {
  const revealed = events.filter((event) => event.kind === "tileRevealed");
  return (Object.keys(ITEMS) as ItemId[])
    .filter((item) =>
      revealed.some((event) =>
        Object.hasOwn(tileAt(after.tiles, event.at)!.stock, item),
      ),
    )
    .map((item): Revelation => ({ kind: "tileHolds", item }));
}

/**
 * The meeting of the archetype whose figure stands on a tile the events of a minute revealed, whatever
 * revealed it (D-541).
 */
function meetings(after: MapRun, events: readonly GameEvent[]): Revelation[] {
  const { figure } = after;
  const revealed =
    figure !== null &&
    events.some(
      (event) => event.kind === "tileRevealed" && sameHex(event.at, figure.at),
    );
  return revealed ? [{ kind: "met", archetype: figure.archetype }] : [];
}

/** Whether some recipe of the data uses the item. */
function usedByARecipe(item: ItemId): boolean {
  return Object.values(ITEMS).some((def) =>
    def.recipe?.uses.some((use) => use.item === item),
  );
}

/** Whether the backpack holds as many pieces as its height. */
function backpackIsFull(run: MapRun): boolean {
  return backpackCount(run.character.backpack) >= backpackCap(run.character);
}

/**
 * The events of the first crafting of any item of a list that a crafting of `item` is: one for each
 * property its row holds, since an event of revelations.ts names its list by such a property (D-121).
 */
function craftingsOfAny(item: ItemId): Revelation[] {
  return (Object.keys(ITEMS[item]) as TargetProperty[]).map((property) => ({
    kind: "craftedAny",
    property,
  }));
}

/**
 * The revealing events that happened in a game minute, read from the map run before the minute and
 * after it up to the pick, and from the events of that minute: the chill from the body after its
 * step; a full backpack from the map run after the minute, as the chill is, though not in the minute
 * of a death; a finished exploration from its revealed tile and the items that tile holds; a landing
 * „Wyczuj” from the items the tiles it revealed hold, with no exploration (D-25); either of the two
 * also the meeting of an archetype whose figure stands on a tile it revealed (D-541); a gathering,
 * or a „Przywołaj”, from the pieces that entered the backpack; a crafting from the campfire put on the
 * tile, and a „Wytwórz” from the piece of its target that entered the backpack; a lighting by the
 * spell from its successful effect, which reveals the condition and a fire started, and a lighting by
 * the flint from its successful effect, which reveals a fire started alone (D-121); a piece of an item
 * some recipe uses from the pieces that entered the backpack by a gathering, a patrol or a
 * „Przywołaj”, or that the loot of a beaten creature took into it, and not from loot lost for want of
 * room (D-121, D-480). The effect of an action takes hold only where the character lives, so in the
 * minute of death only the body's event happens.
 */
function happened(
  before: MapRun,
  after: MapRun,
  events: readonly GameEvent[],
): Revelation[] {
  const found: Revelation[] = [];
  if (after.body.temperature < BALANCE.body.chilledBelow)
    found.push({ kind: "chilled" });
  if (after.death) return found;
  if (backpackIsFull(after)) found.push({ kind: "backpackFull" });

  const attacked = eventOf(events, "attacked");
  if (attacked)
    found.push(
      { kind: "attackedByAny" },
      { kind: "attacked", creature: attacked.creature },
    );
  // The turns of an encounter resolve beaten in this minute: the creature of the encounter is beaten (D-128).
  const resolved = eventOf(events, "combatEnded");
  if (resolved?.outcome === "creatureDefeated" && after.lastCombat)
    found.push({ kind: "beaten", creature: after.lastCombat.creatureId });
  const looted = eventOf(events, "looted");
  if (looted?.taken.some((piece) => usedByARecipe(piece.item)))
    found.push({ kind: "ingredientCollected" });

  const finished = eventOf(events, "activityFinished");
  if (finished?.activity.kind !== "rule") return found;
  const action = finished.activity.action;
  switch (action.kind) {
    case "explore":
      found.push(
        { kind: "explored" },
        ...tileHoldings(after, events),
        ...meetings(after, events),
      );
      break;
    case "sense":
      found.push(...tileHoldings(after, events), ...meetings(after, events));
      break;
    // A summoned piece reveals what the same thing gathered reveals (D-121).
    case "gather":
    case "patrol":
    case "summon":
      {
        const entered = (Object.keys(ITEMS) as ItemId[]).filter(
          (item) =>
            after.character.backpack[item] > before.character.backpack[item],
        );
        for (const item of entered) found.push({ kind: "gathered", item });
        if (entered.some(usedByARecipe))
          found.push({ kind: "ingredientCollected" });
      }
      break;
    case "craftCampfire":
      if (after.campfires.length > before.campfires.length)
        found.push({ kind: "campfireCrafted" });
      break;
    case "lightCampfire":
    case "lightItem":
      // The spell's first finished lighting reveals the condition, and a fire started by it „Zasil” (D-121).
      if ((after.practice.flameSpell ?? 0) > (before.practice.flameSpell ?? 0))
        found.push({ kind: "lit" }, { kind: "kindled" });
      break;
    case "flintCampfire":
    case "flintItem":
      // A fire started by the flint reveals „Zasil” alone, not the condition (D-121).
      if (
        (after.practice.fireStriking ?? 0) > (before.practice.fireStriking ?? 0)
      )
        found.push({ kind: "kindled" });
      break;
    case "craft":
      if (
        after.character.backpack[action.item] >
        before.character.backpack[action.item]
      )
        found.push(
          { kind: "crafted", item: action.item },
          ...craftingsOfAny(action.item),
        );
      break;
    default:
      break;
  }
  return found;
}

/** What a game minute revealed, and the Understanding with it. */
export type Discovered = {
  /** The Understanding after the minute. */
  understanding: Understanding;
  /** What is new to the Understanding, each list in the order of its data. */
  revealed: Understanding;
  /** Whether the chill revealed something new: the first chill. */
  chill: boolean;
};

/** What the revealing events `happening` reveal that the Understanding does not hold yet. */
function newlyRevealed(
  understanding: Understanding,
  happening: readonly Revelation[],
): Understanding {
  const revealing = (revealedBy: Revelation | undefined) =>
    revealedBy !== undefined &&
    happening.some((event) => sameRevelation(event, revealedBy));
  const items: Understanding["items"] = (Object.keys(ITEMS) as ItemId[]).filter(
    (item) =>
      !understanding.items.includes(item) && revealing(ITEMS[item].revealedBy),
  );
  if (
    !understanding.items.includes(CAMPFIRE.id) &&
    revealing(CAMPFIRE.revealedBy)
  )
    items.push(CAMPFIRE.id);
  const archetypes = (Object.keys(ARCHETYPES) as ArchetypeId[]).filter(
    (id) =>
      !understanding.archetypes.includes(id) &&
      revealing((ARCHETYPES[id] as ArchetypeDef).revealedBy),
  );
  const creatures = (
    Object.keys(CREATURES) as (keyof typeof CREATURES)[]
  ).filter(
    (id) =>
      !understanding.creatures.includes(id) &&
      revealing(CREATURES[id].revealedBy),
  );
  const actions = (Object.keys(ACTIONS) as Action["kind"][]).filter(
    (kind) =>
      !understanding.actions.includes(kind) &&
      revealing((ACTIONS[kind] as ActionDef).revealedBy),
  );
  // A tree enters with the first pair it grows whose verb and target the Understanding holds after
  // the minute, at least one of them new in it (D-195).
  const verbHeld = (kind: Action["kind"]) =>
    understanding.actions.includes(kind) || actions.includes(kind);
  const itemHeld = (item: ItemId) =>
    understanding.items.includes(item) || items.includes(item);
  const trees = (Object.keys(SKILLS) as SkillId[]).filter(
    (id) =>
      !understanding.trees.includes(id) &&
      ((SKILLS[id] as SkillDef).grownBy.some(
        (pair) =>
          verbHeld(pair.action) &&
          (pair.item === undefined || itemHeld(pair.item)) &&
          (actions.includes(pair.action) ||
            (pair.item !== undefined && items.includes(pair.item))),
      ) ||
        revealing((SKILLS[id] as SkillDef).revealedBy)),
  );
  // What a branch of a tree opens enters with the tree (D-195).
  const entersWithTree = (revelation: Revelation | undefined) =>
    revelation?.kind === "treeDiscovered" && trees.includes(revelation.skill);
  const unlocked = (Object.keys(ACTIONS) as Action["kind"][]).filter(
    (kind) =>
      entersWithTree((ACTIONS[kind] as ActionDef).revealedBy) &&
      !understanding.actions.includes(kind),
  );
  return {
    actions: (Object.keys(ACTIONS) as Action["kind"][]).filter(
      (kind) => actions.includes(kind) || unlocked.includes(kind),
    ),
    trees,
    conditions: (Object.keys(CONDITIONS) as Condition["kind"][]).filter(
      (kind) => {
        const revelation = (CONDITIONS[kind] as ConditionDef).revealedBy;
        return (
          !understanding.conditions.includes(kind) &&
          (revealing(revelation) || entersWithTree(revelation))
        );
      },
    ),
    items,
    creatures,
    archetypes,
  };
}

function isEmpty(revealed: Understanding): boolean {
  return (
    revealed.actions.length +
      revealed.conditions.length +
      revealed.items.length +
      revealed.creatures.length +
      revealed.archetypes.length ===
      0 && revealed.trees.length === 0
  );
}

/**
 * What a game minute up to the pick reveals, from the map run before it, the map run after it and
 * its events, read against the revealing events of the data. What the Understanding already holds
 * reveals nothing; null where nothing is new. Inputs are not changed.
 */
export function discover(
  understanding: Understanding,
  before: MapRun,
  after: MapRun,
  events: readonly GameEvent[],
): Discovered | null {
  const happening = happened(before, after, events);
  const revealed = newlyRevealed(understanding, happening);
  if (isEmpty(revealed)) return null;
  return {
    understanding: {
      actions: [...understanding.actions, ...revealed.actions],
      conditions: [...understanding.conditions, ...revealed.conditions],
      items: [...understanding.items, ...revealed.items],
      creatures: [...understanding.creatures, ...revealed.creatures],
      trees: [...understanding.trees, ...revealed.trees],
      archetypes: [...understanding.archetypes, ...revealed.archetypes],
    },
    revealed,
    chill: !isEmpty(
      newlyRevealed(
        understanding,
        happening.filter((event) => event.kind === "chilled"),
      ),
    ),
  };
}

/**
 * The program with the rule "Zawsze → Eksploruj" appended to its first group, with the next rule
 * identity; where it has no group, with a group "Program" under "Zawsze" made for it, with the
 * next group identity. Inputs are not changed.
 */
export function withFirstChillRule(program: Program): Program {
  const rule: ProgramRule = {
    id: program.nextRuleId,
    condition: { kind: "always" },
    action: { kind: "explore" },
  };
  const [first, ...rest] = program.groups;
  if (first)
    return {
      ...program,
      groups: [{ ...first, rules: [...first.rules, rule] }, ...rest],
      nextRuleId: program.nextRuleId + 1,
    };
  return {
    ...program,
    groups: [
      {
        id: program.nextGroupId,
        name: "Program",
        condition: { kind: "always" },
        rules: [rule],
      },
    ],
    nextGroupId: program.nextGroupId + 1,
    nextRuleId: program.nextRuleId + 1,
  };
}

/** Whether a rule of the program, in any of its groups and under any condition, has the action `kind`. */
export function holdsRuleWith(program: Program, kind: Action["kind"]): boolean {
  return program.groups.some((group) =>
    group.rules.some(
      (rule) => holdsActionOfToday(rule) && rule.action.kind === kind,
    ),
  );
}

/**
 * The name of the first rule group of the copy the map run carries out, in the copy's order, that
 * holds a program rule "Zawsze → Eksploruj" — where the rule the game wrote at the held discovery
 * stands now. Null where the state holds no map run or no discovery, where the held discovery is
 * not the one at which the game wrote that rule (the first chill; it holds an action or a condition
 * the data reveals by the chill), where the game wrote none because the copy already held a rule
 * "Eksploruj" of the player's own, or where no group of the copy holds such a rule any more. Inputs
 * are not changed.
 *
 * The state keeps no note that the game wrote the rule; it tells it from the map run's record. At
 * the first chill the copy held a rule "Eksploruj" before the game's turn only if the player wrote
 * one, and a rule the player wrote that the character has carried out leaves minutes of exploring
 * in the record, which a rule the game wrote in that very minute cannot yet have left. So a record
 * with a minute of exploring says the rule is the player's.
 */
export function chillRuleGroupName(state: GameState): string | null {
  if (!state.run || !state.discovery) return null;
  const { actions, conditions } = state.discovery;
  const atChill =
    actions.some(
      (kind) => (ACTIONS[kind] as ActionDef).revealedBy?.kind === "chilled",
    ) ||
    conditions.some(
      (kind) =>
        (CONDITIONS[kind] as ConditionDef).revealedBy?.kind === "chilled",
    );
  if (!atChill) return null;
  if (state.run.minutesByAction.explore > 0) return null;
  const group = state.run.copy.program.groups.find((candidate) =>
    candidate.rules.some(
      (rule) =>
        // A bare „Zawsze”, as the game wrote it: no list of conditions is that rule.
        "kind" in rule.condition &&
        rule.condition.kind === "always" &&
        holdsActionOfToday(rule) &&
        rule.action.kind === "explore",
    ),
  );
  return group ? group.name : null;
}
