import { ACTIONS, type ActionDef } from "./data/actions.js";
import {
  ARCHETYPES,
  CREATED_ARCHETYPE,
  type ArchetypeDef,
  type ArchetypeId,
} from "./data/archetypes.js";
import { CAMPFIRE } from "./data/campfire.js";
import { FURNACE } from "./data/furnace.js";
import {
  CONDITIONS,
  revelationsOf,
  type ConditionDef,
} from "./data/conditions.js";
import { CREATURES } from "./data/creatures.js";
import { ITEMS, type ItemId } from "./data/items.js";
import type { MapDef } from "./data/map-defs.js";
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
import {
  holdsActionOfToday,
  isGonePart,
  passedOverPart,
} from "./gone-parts.js";
import {
  branchActionAvailable,
  branchConditionAvailable,
  skillsGrowing,
  targetItem,
} from "./skills.js";
import { happened, sameRevelation } from "./revealing-events.js";
import { numberedGroup } from "./numbered-group.js";
import { expandedProgram, isFunctionUse } from "./program-functions.js";
import type { GameEvent } from "./run.js";
import type {
  Action,
  CharacterSkills,
  Condition,
  GameState,
  GonePart,
  JoinedCondition,
  MapRun,
  Program,
  ProgramCopy,
  ProgramRule,
  Understanding,
} from "./types.js";

/**
 * What the Understanding records as items, each under its identifier: the items of the data, and the
 * campfire and the furnace, which are no items of the backpack.
 */
export const DISCOVERABLE_ITEMS = {
  ...ITEMS,
  [CAMPFIRE.id]: CAMPFIRE,
  [FURNACE.id]: FURNACE,
};

/**
 * The subset of an Understanding that a character can use in a program, with the predispositions it
 * was computed through, by which an action that takes an item is judged by its pair of verb and
 * target (D-120); computed, never saved.
 */
export type Repertoire = Understanding & {
  /** The character skills of the archetype the repertoire was computed through. */
  predispositions: readonly SkillId[];
  /**
   * Those of them that an archetype with no nature energy has, by which an action the data keep for
   * such archetypes is judged (D-120); absent where no such archetype is among those it was computed
   * through, so that such an action stays closed.
   */
  skillsWithoutEnergy?: readonly SkillId[];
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
 * grows it, or no skill grows it. An action the data keep for archetypes with no nature energy asks
 * the same of `skillsWithoutEnergy`, the skills of such archetypes alone, and is closed without them
 * (D-120).
 */
function pairOpen(
  kind: Action["kind"],
  item: ItemId | undefined,
  predispositions: readonly SkillId[],
  skillsWithoutEnergy: readonly SkillId[] | undefined,
): boolean {
  const { onlyWithoutNatureEnergy } = ACTIONS[kind] as ActionDef;
  const skills = onlyWithoutNatureEnergy
    ? skillsWithoutEnergy
    : predispositions;
  if (skills === undefined) return false;
  const growers = skillsGrowing(kind, item);
  return (
    growers.length === 0 || growers.some((skill) => skills.includes(skill))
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

/** The predispositions less those `suppressed` names. */
function unsuppressed(
  predispositions: readonly SkillId[],
  suppressed: readonly SkillId[],
): SkillId[] {
  return predispositions.filter((skill) => !suppressed.includes(skill));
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
  const open = unsuppressed(predispositions, suppressedOn(mapId));
  return pairOpen("craft", item, open, undefined);
}

/**
 * Whether a character of `archetype` could ever do an action on the map `mapId`: its pair of verb and
 * item is open to it without the skills the map suppresses (D-120). As `couldEverMake`, it looks at no
 * discovery, item or bought branch.
 */
export function couldEverDo(
  action: Action,
  archetype: ArchetypeId,
  mapId: MapId,
): boolean {
  const { predispositions, hasNatureEnergy } = ARCHETYPES[archetype];
  const open = unsuppressed(predispositions, suppressedOn(mapId));
  return pairOpen(
    action.kind,
    targetItem(action),
    open,
    hasNatureEnergy ? undefined : open,
  );
}

/**
 * Whether a character of these predispositions could ever extract the material `item` on the map
 * `mapId`: an action that takes a material by extraction is open to them with it, without the skills
 * the map suppresses (D-120, D-327); false for an item that no extraction takes. As `couldEverMake`, it
 * looks at no discovery, tool or bought branch.
 */
export function couldEverExtract(
  item: ItemId,
  predispositions: readonly SkillId[],
  mapId: MapId,
): boolean {
  if (ITEMS[item].extraction === undefined) return false;
  const open = unsuppressed(predispositions, suppressedOn(mapId));
  return (Object.keys(ACTIONS) as Action["kind"][]).some(
    (kind) =>
      (ACTIONS[kind] as ActionDef).resourceTargets?.extraction === true &&
      pairOpen(kind, item, open, undefined),
  );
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
 * `skillsWithoutEnergy` is the field of that name of the repertoire; `repertoireThrough` gives it from
 * the archetypes.
 */
export function repertoireOf(
  understanding: Understanding,
  predispositions: readonly SkillId[],
  skills: CharacterSkills = {},
  suppressed: readonly SkillId[] = [],
  skillsWithoutEnergy?: readonly SkillId[],
): Repertoire {
  const open = unsuppressed(predispositions, suppressed);
  const openWithoutEnergy =
    skillsWithoutEnergy && unsuppressed(skillsWithoutEnergy, suppressed);
  const usable = skillsWithout(skills, suppressed);
  return {
    actions: understanding.actions.filter(
      (kind) =>
        pairTargets(kind).some((item) =>
          pairOpen(kind, item, open, openWithoutEnergy),
        ) && branchActionAvailable(usable, kind),
    ),
    conditions: understanding.conditions.filter((kind) =>
      branchConditionAvailable(usable, kind),
    ),
    items: [...understanding.items],
    creatures: [...understanding.creatures],
    archetypes: [...understanding.archetypes],
    trees: understanding.trees.filter((id) => open.includes(id)),
    predispositions: open,
    ...(openWithoutEnergy && { skillsWithoutEnergy: openWithoutEnergy }),
    heldActions: [...understanding.actions],
  };
}

/** The predispositions of the archetypes taken together, each skill once. */
function skillsOfAll(archetypes: readonly ArchetypeId[]): SkillId[] {
  return [
    ...new Set(archetypes.flatMap((id) => ARCHETYPES[id].predispositions)),
  ];
}

/**
 * The repertoire of an Understanding through archetypes taken together: that of a character through
 * its one archetype, and what the whole team knows through several. Whatever reads a repertoire of
 * archetypes takes it from here, since an action kept for archetypes with no nature energy is judged
 * by what each archetype has, which their predispositions alone do not tell (D-120).
 */
export function repertoireThrough(
  understanding: Understanding,
  archetypes: readonly ArchetypeId[],
  skills: CharacterSkills = {},
  suppressed: readonly SkillId[] = [],
): Repertoire {
  const withoutEnergy = archetypes.filter(
    (id) => !ARCHETYPES[id].hasNatureEnergy,
  );
  return repertoireOf(
    understanding,
    skillsOfAll(archetypes),
    skills,
    suppressed,
    withoutEnergy.length > 0 ? skillsOfAll(withoutEnergy) : undefined,
  );
}

/** Whether a condition, with the resource or item it names, lies in the repertoire. */
export function conditionInRepertoire(
  repertoire: Repertoire,
  condition: Condition,
): boolean {
  if (!repertoire.conditions.includes(condition.kind)) return false;
  if ("resource" in condition)
    return repertoire.items.includes(condition.resource);
  return !("item" in condition) || repertoire.items.includes(condition.item);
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
    if ("resource" in condition) return RESOURCES[condition.resource].name;
    if ("item" in condition) return ITEMS[condition.item].name;
  }
  return CONDITIONS[condition.kind].label;
}

/**
 * Whether the Understanding holds an action, with the resource or the item it names, whatever the
 * predispositions of the repertoire open: an action of an archetype the character does not teach is
 * held here, and it lies outside the repertoire (D-310).
 */
function actionHeld(repertoire: Repertoire, action: Action): boolean {
  if (!repertoire.heldActions.includes(action.kind)) return false;
  if ("resource" in action) return repertoire.items.includes(action.resource);
  const item = targetItem(action);
  return item === undefined || repertoire.items.includes(item);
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
  if ("resource" in action) return repertoire.items.includes(action.resource);
  const item = targetItem(action);
  return (
    item === undefined ||
    (repertoire.items.includes(item) &&
      pairOpen(
        action.kind,
        item,
        repertoire.predispositions,
        repertoire.skillsWithoutEnergy,
      ))
  );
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

/** The archetypes the Understanding holds, in the order of the data (D-196). */
function knownArchetypes(understanding: Understanding): ArchetypeId[] {
  return (Object.keys(ARCHETYPES) as ArchetypeId[]).filter((id) =>
    understanding.archetypes.includes(id),
  );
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
    return repertoireThrough(
      state.understanding,
      knownArchetypes(state.understanding),
    );
  return repertoireThrough(
    state.understanding,
    [runnerArchetype(state)],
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

/** What the Understanding holds that `archetype` teaches, bought or not. */
function taughtRepertoire(
  understanding: Understanding,
  archetype: ArchetypeId,
): Repertoire {
  return repertoireThrough(understanding, [archetype], allBranchesBought());
}

/**
 * What the Understanding holds that the archetype of the character the editor is shown through
 * teaches, bought or not: the knowledge, of which `editorRepertoire` is the part the character may
 * carry out now.
 */
export function knownRepertoire(state: GameState): Repertoire {
  return taughtRepertoire(state.understanding, runnerArchetype(state));
}

/**
 * What the Understanding holds through every archetype it holds, taken together, bought or not: the
 * knowledge that judges whether an action is discovered at all, „jeszcze nieodkryte” (D-310).
 */
export function understoodRepertoire(understanding: Understanding): Repertoire {
  return repertoireThrough(
    understanding,
    knownArchetypes(understanding),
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

/**
 * The reach of one character: of `archetype` with `skills`, its bought branches among them, on the map
 * `mapId`, whose suppressed skills open nothing there (D-120). The one source for the character in a map
 * run and for one that is only picked to be sent on the map, so both get the same reasons.
 */
export function characterReach(
  understanding: Understanding,
  archetype: ArchetypeId,
  skills: CharacterSkills,
  mapId: MapId,
): Reach {
  return {
    repertoire: repertoireThrough(
      understanding,
      [archetype],
      skills,
      suppressedOn(mapId),
    ),
    known: understoodRepertoire(understanding),
    taught: taughtRepertoire(understanding, archetype),
  };
}

/** The reach of the map run's character, or of the editor's offer outside a run (see `editorRepertoire`). */
export function reachOf(state: GameState): Reach {
  if (state.run)
    return characterReach(
      state.understanding,
      runnerArchetype(state),
      state.run.character.skills,
      state.run.mapId,
    );
  return {
    repertoire: editorRepertoire(state),
    known: understoodRepertoire(state.understanding),
    taught: knownRepertoire(state),
  };
}

/** The reason a program rule shows for an action of a branch the character did not buy. */
export const BRANCH_NOT_BOUGHT = "gałąź niewykupiona";

/** The reason a program rule shows for an action of a skill the map of the map run suppresses (D-120). */
export const SUPPRESSED_ON_MAP = "wygaszone na tej mapie";

/**
 * The name of what the knowledge lacks of an action, as the player sees it: its kind by its label, or
 * its target, a resource or an item, by its name. An action whose kind and item the repertoire holds,
 * but whose pair of verb and item its predispositions close, is named by the label of its kind, as a
 * kind the predispositions close whole.
 */
function undiscoveredActionPart(
  repertoire: Repertoire,
  action: Action,
): string {
  if (!repertoire.actions.includes(action.kind))
    return ACTIONS[action.kind].label;
  if ("resource" in action && !repertoire.items.includes(action.resource))
    return RESOURCES[action.resource].name;
  const item = targetItem(action);
  if (item !== undefined && !repertoire.items.includes(item))
    return ITEMS[item].name;
  return ACTIONS[action.kind].label;
}

/**
 * The causes a rule or a rule group lies outside the repertoire for, in the order in which the first
 * that holds is given (D-310): a gone part, „nie działa w tej wersji: {name}”, a thing of a use that
 * does not fit the rule of the function, „{rzecz} tu nie pasuje”, a thing the Understanding does not
 * hold yet, „jeszcze nieodkryte: {name}”, an action the archetype of the character does not teach,
 * „robi to {archetyp}”, a branch the character did not buy, „gałąź niewykupiona”, and a skill the map
 * of the map run suppresses, „wygaszone na tej mapie”.
 */
const CAUSES = [
  "gone",
  "misfit",
  "undiscovered",
  "taught",
  "branch",
  "suppressed",
] as const;
type Cause = (typeof CAUSES)[number];

/** Why an action or a condition lies outside the repertoire: the cause, and its words for the player. */
type Outside = { cause: Cause; reason: string };

/** What the reason of a rule concerns: its action, or the part of its condition the character cannot use. */
export type OutsidePart =
  | { of: "action"; action: Action | GonePart }
  | { of: "condition"; condition: Condition | GonePart };

/** Why a rule or a rule group lies outside the repertoire, and what of it that concerns. */
export type OutsideRule = Outside & { part: OutsidePart };

/**
 * Why a program rule lies outside the repertoire, in the words of its row, and what of it that
 * concerns; null where it lies inside. The first of `CAUSES` that holds for its action or its condition
 * is given; of one cause that both have, the condition's stands, save that a reason the two share
 * concerns the action. `reach` holds the three repertoires these are judged by (`characterReach`);
 * `skills` are the character's own, bought branches included, and `mapId` the map of the map run,
 * outside a run none. Of a rule that uses a function its condition alone is judged here, and the rules of
 * the function each by itself.
 */
export function outsideRule(
  reach: Reach,
  rule: ProgramRule,
  skills: CharacterSkills = {},
  mapId?: MapId,
): OutsideRule | null {
  if (ruleInRepertoire(reach.repertoire, rule)) return null;
  const condition = outsideCondition(reach, rule.condition, skills);
  const { action } = rule;
  if (isFunctionUse(action)) return condition;
  const judged: Outside | null = isGonePart(action)
    ? passedOverPart(action)
    : outsideAction(reach, action, skills, mapId);
  if (judged === null) return condition;
  const ofAction: OutsideRule = { ...judged, part: { of: "action", action } };
  if (condition === null || condition.reason === judged.reason) return ofAction;
  return CAUSES.indexOf(judged.cause) < CAUSES.indexOf(condition.cause)
    ? ofAction
    : condition;
}

/** The reason of `outsideRule` alone, as the row of a rule shows it; null where the rule lies inside. */
export function outsideReason(
  reach: Reach,
  rule: ProgramRule,
  skills: CharacterSkills = {},
  mapId?: MapId,
): string | null {
  return outsideRule(reach, rule, skills, mapId)?.reason ?? null;
}

/** The conditions of the closed list and the gone parts of a condition of one or of several, in reading order. */
function conditionLeaves(condition: JoinedCondition): (Condition | GonePart)[] {
  return isGonePart(condition) || "kind" in condition
    ? [condition]
    : condition.parts.flatMap(conditionLeaves);
}

/**
 * Why a condition of one or of several, of a rule or of a rule group, lies outside the repertoire, and
 * the first of its parts, in the order the row reads, that this concerns; null where it lies inside. A
 * condition the Understanding knows lies outside for a branch not bought or a suppressed skill alone
 * (D-120, D-310).
 */
export function outsideCondition(
  reach: Reach,
  condition: JoinedCondition,
  skills: CharacterSkills = {},
): OutsideRule | null {
  if (joinedConditionInRepertoire(reach.repertoire, condition)) return null;
  const judged = conditionLeaves(condition).flatMap((part): OutsideRule[] => {
    const outside = outsideLeaf(reach, part, skills);
    return outside === null
      ? []
      : [{ ...outside, part: { of: "condition", condition: part } }];
  });
  for (const cause of CAUSES) {
    const first = judged.find((outside) => outside.cause === cause);
    if (first !== undefined) return first;
  }
  return null;
}

/** Why one condition of the closed list, or a gone part in its place, lies outside the repertoire; null inside. */
function outsideLeaf(
  reach: Reach,
  part: Condition | GonePart,
  skills: CharacterSkills,
): Outside | null {
  if (isGonePart(part)) return passedOverPart(part);
  if (conditionInRepertoire(reach.repertoire, part)) return null;
  const lacked = lackedByCondition(reach.known, part);
  if (lacked !== null) return undiscovered(lacked);
  return branchConditionAvailable(skills, part.kind)
    ? { cause: "suppressed", reason: SUPPRESSED_ON_MAP }
    : { cause: "branch", reason: BRANCH_NOT_BOUGHT };
}

/** The reason of a thing the Understanding does not hold yet, which names it. */
function undiscovered(name: string): Outside {
  return { cause: "undiscovered", reason: `jeszcze nieodkryte: ${name}` };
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
      repertoireThrough(held, [id], allBranchesBought()),
      action,
    ),
  );
  return teacher ?? null;
}

/**
 * Why an action lies outside the repertoire (D-310); null where it lies inside. The first of `CAUSES`
 * that holds is given. Judged for an action alone: an action with no target names every target of its
 * kind, as the rule panel's cell does.
 */
function outsideAction(
  reach: Reach,
  action: Action,
  skills: CharacterSkills,
  mapId: MapId | undefined,
): Outside | null {
  if (actionInRepertoire(reach.repertoire, action)) return null;
  if (!actionHeld(reach.known, action))
    return undiscovered(undiscoveredActionPart(reach.known, action));
  const teacher = teachingArchetype(reach.known, action);
  if (teacher !== null && !actionInRepertoire(reach.taught, action))
    return {
      cause: "taught",
      reason: `${TAUGHT_BY_PREFIX}${ARCHETYPES[teacher].word}`,
    };
  if (!branchActionAvailable(skills, action.kind))
    return { cause: "branch", reason: BRANCH_NOT_BOUGHT };
  const item = targetItem(action);
  const suppressed =
    item === undefined
      ? suppressedActionOn(action.kind, mapId)
      : suppressedPair(mapId, action.kind, item);
  if (suppressed) return { cause: "suppressed", reason: SUPPRESSED_ON_MAP };
  return undiscovered(undiscoveredActionPart(reach.known, action));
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
  const teaches = (id: ArchetypeId): boolean => {
    const repertoire = repertoireThrough(judged, [id], allBranchesBought());
    return probes.some((probe) => actionInRepertoire(repertoire, probe));
  };
  if (teaches(runnerArchetype(state))) return null;
  const teacher = (Object.keys(ARCHETYPES) as ArchetypeId[]).find(teaches);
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
  const outside = outsideAction(
    reachOf(state),
    action,
    state.run?.character.skills ?? {},
    state.run?.mapId,
  );
  return outside?.reason ?? null;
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
      !understanding.items.includes(item) &&
      revelationsOf(ITEMS[item].revealedBy).some(revealing),
  );
  for (const thing of [CAMPFIRE, FURNACE])
    if (!understanding.items.includes(thing.id) && revealing(thing.revealedBy))
      items.push(thing.id);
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
        const { revealedBy } = CONDITIONS[kind] as ConditionDef;
        return (
          !understanding.conditions.includes(kind) &&
          revelationsOf(revealedBy).some(
            (revelation) => revealing(revelation) || entersWithTree(revelation),
          )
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
 * A game minute's discovery with the recipe of the dish `dish` in it, which a completion by hand gives
 * in that minute (D-1006): `understanding` is the one after what else the minute revealed, `revealed`,
 * null where it revealed nothing. The dish enters alone, with no tree or condition of its own, since
 * the cook and the cooking are met as today. Null where the Understanding holds the dish already.
 * Inputs are not changed.
 */
export function withRecipe(
  understanding: Understanding,
  revealed: Understanding | null,
  dish: ItemId,
): Pick<Discovered, "understanding" | "revealed"> | null {
  if (understanding.items.includes(dish)) return null;
  const found: Understanding = revealed ?? {
    actions: [],
    conditions: [],
    items: [],
    trees: [],
    creatures: [],
    archetypes: [],
  };
  return {
    understanding: {
      ...understanding,
      items: [...understanding.items, dish],
    },
    revealed: {
      ...found,
      items: (Object.keys(DISCOVERABLE_ITEMS) as Understanding["items"]).filter(
        (item) => item === dish || found.items.includes(item),
      ),
    },
  };
}

/**
 * The program with the rule "Zawsze → Eksploruj" appended to its first group, with the next rule
 * identity; where it has no group, with a group made for it, with the next group identity, named and
 * under "Zawsze" as `numberedGroup` gives it (D-123). Inputs are not changed.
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
    groups: [{ ...numberedGroup(program.nextGroupId), rules: [rule] }],
    nextGroupId: program.nextGroupId + 1,
    nextRuleId: program.nextRuleId + 1,
  };
}

/**
 * Whether a rule of the copy, in any of its groups or of the functions it uses and under any condition,
 * has the action `kind`.
 */
export function holdsRuleWith(
  { program, functions }: Pick<ProgramCopy, "program" | "functions">,
  kind: Action["kind"],
): boolean {
  return expandedProgram(program, functions).groups.some((group) =>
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
    conditions.some((kind) =>
      revelationsOf((CONDITIONS[kind] as ConditionDef).revealedBy).some(
        (revelation) => revelation.kind === "chilled",
      ),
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

/**
 * The figure the data of `map` place while `archetypes`, those a player knows, do not hold its
 * archetype, so that the player has not met it (D-541); null otherwise.
 */
export function unmetFigure(
  map: MapDef,
  archetypes: readonly ArchetypeId[],
): NonNullable<MapDef["figure"]> | null {
  const { figure } = map;
  return figure === undefined || archetypes.includes(figure.archetype)
    ? null
    : figure;
}
