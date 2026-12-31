// The one fault of each program rule that surely will not start (D-305), and whether it is in sight in a
// map run. A fault of the conditions comes from `rule-conditions.ts`; a dressing whose carcass cannot
// come (D-1315) and a stock threshold too low, only where the lacking item can come by gathering alone,
// are found here. It holds no words.
import { addsBy, type ActionsWith } from "./action-kinds.js";
import { actionPrice } from "./action-price.js";
import { judgeProgram, joinedConditionHolds, type RunView } from "./program.js";
import { newGear } from "./character.js";
import { turnOfRule } from "./combat-rules.js";
import { combatPiece } from "./combat-pieces.js";
import { attackContext, firstDefenceTurn } from "./combat.js";
import { ACTIONS, type ActionDef } from "./data/actions.js";
import { CREATURES } from "./data/creatures.js";
import { GEAR_SLOTS } from "./data/gear.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { MAPS, type MapId } from "./data/maps.js";
import { extractionAmount } from "./extraction.js";
import { gatheringAmount } from "./gathering.js";
import { holdsActionOfToday, isGonePart } from "./gone-parts.js";
import {
  conditionAlternatives,
  contradictionIn,
  isOpposite,
  judged,
  ruleConditionFault,
  type ConditionAlternative,
  type ConditionPlace,
  type RuleConditionFault,
} from "./rule-conditions.js";
import { targetItem } from "./skills.js";
import { skillsHere } from "./surroundings.js";
import { programInRepertoire, type Reach } from "./understanding.js";
import type {
  Action,
  Backpack,
  CharacterSkills,
  Gear,
  JoinedCondition,
  MapRun,
  Program,
  ProgramRule,
  RuleGroup,
  RuleId,
} from "./types.js";

/** What a program is judged with. */
export type FaultInputs = {
  program: Program;
  reach: Reach;
  /** The skills as the place of the character lets them act (`skillsHere`). */
  skills: CharacterSkills;
  mapId: MapId;
  backpack: Backpack;
  gear: Gear;
};

/** A rule that asks for more pieces of an item than the character has and can gather. */
export type ThresholdFault = {
  kind: "threshold";
  item: ItemId;
  /** The pieces the rule asks for. */
  needed: number;
  /** Its action, or „Zapas” co najmniej of the rule or of its group. */
  neededBy: "action" | ConditionPlace;
  /** The gathering rule that gathers the item to the highest number. */
  gatherer: RuleId;
  /** The number of its „Zapas” poniżej that gives that bound. */
  below: number;
};

/** A dressing whose carcass neither list of the program brings, with none in the backpack (D-1315). */
export type NotBroughtFault = { kind: "notBrought" };

export type RuleFault = RuleConditionFault | NotBroughtFault | ThresholdFault;

/**
 * A rule that can be carried out as far as the knowledge goes and that the player has not switched off.
 * `alternatives` leaves out those that contradict themselves; it is null past the most there may be.
 */
type Candidate = {
  group: RuleGroup;
  rule: ProgramRule & { action: Action };
  alternatives: ConditionAlternative[] | null;
  fault: RuleConditionFault | null;
};

/** How far the live gathering rules of an item take its stock. */
type Supply = {
  /** The most pieces they give; with what the backpack holds, the most the character can have. */
  bound: number;
  gatherer: RuleId;
  below: number;
  /** The highest number any of them writes: from it on, none gathers the item. */
  stopsAt: number;
};

type Lack = Omit<ThresholdFault, "kind" | "gatherer" | "below">;

function candidates(inputs: FaultInputs): Candidate[] {
  const { program, reach, skills } = inputs;
  return program.groups.flatMap((group) =>
    group.rules.flatMap((rule) => {
      if (!holdsActionOfToday(rule)) return [];
      if (!judged(group, rule, reach, skills)) return [];
      const all = conditionAlternatives(group.condition, rule.condition);
      if (all?.length === 0) return [];
      const alternatives =
        all && all.filter((each) => contradictionIn(each) === null);
      const fault = ruleConditionFault(program, rule.id, reach, skills);
      return [{ group, rule, alternatives, fault }];
    }),
  );
}

/**
 * The lowest „Zapas” poniżej of `item` in each alternative, the highest of those; null where some
 * alternative has none, so that nothing bounds the rule.
 */
function highestBelow(
  alternatives: ConditionAlternative[] | null,
  item: ItemId,
): number | null {
  if (alternatives === null || alternatives.length === 0) return null;
  const lowest = alternatives.map((alternative) =>
    Math.min(
      ...alternative.map(({ condition }) =>
        condition.kind === "itemBelow" &&
        !isOpposite(condition) &&
        condition.item === item
          ? condition.value
          : Infinity,
      ),
    ),
  );
  const highest = Math.max(...lowest);
  return highest === Infinity ? null : highest;
}

/** The most pieces of its resource that one end of a gathering puts into the backpack. */
function gatheredAtOnce(
  action: ActionsWith<{ addsToBackpack: "gathers" }>,
  skills: CharacterSkills,
): number {
  switch (action.kind) {
    case "gather":
      return gatheringAmount(skills, false);
    case "patrol":
      return gatheringAmount(skills, true);
    case "chip":
    case "split":
      return extractionAmount(action, skills);
  }
}

/** Null where no live rule gathers `item` or one of them has no limit: then nothing is certain. */
function supplyOf(
  live: Candidate[],
  item: ItemId,
  skills: CharacterSkills,
): Supply | null {
  let supply: Supply | null = null;
  for (const { rule, alternatives } of live) {
    const { action } = rule;
    if (!addsBy(action, "gathers") || action.resource !== item) continue;
    const below = highestBelow(alternatives, item);
    if (below === null) return null;
    const bound = below - 1 + gatheredAtOnce(action, skills);
    const stopsAt = Math.max(below, supply?.stopsAt ?? 0);
    if (supply !== null && bound <= supply.bound) supply.stopsAt = stopsAt;
    else supply = { bound, gatherer: rule.id, below, stopsAt };
  }
  return supply;
}

/** Whether a rule of `inPlay` could take a piece of `item` from the backpack into its place. */
function takenToGear(inPlay: Candidate[], item: ItemId): boolean {
  return inPlay.some(({ rule: { action }, fault }) => {
    if (fault !== null || targetItem(action) !== item) return false;
    if (ACTIONS[action.kind].addsToBackpack === "putsBack") return true;
    const character = { gear: newGear(), backpack: { [item]: 1 } as Backpack };
    const slot = combatPiece(character, action)?.slot;
    return slot !== undefined && GEAR_SLOTS[slot] === ITEMS[item].fits;
  });
}

/** Whether „Załóż” of another item of the place of `item` could put a piece of it into the backpack. */
function canBePutBack(
  inputs: FaultInputs,
  inPlay: Candidate[],
  item: ItemId,
): boolean {
  const place = ITEMS[item].fits;
  if (place === undefined) return false;
  const swaps = inPlay.some(({ rule: { action }, fault }) => {
    const other = targetItem(action);
    return (
      fault === null &&
      ACTIONS[action.kind].addsToBackpack === "putsBack" &&
      other !== undefined &&
      other !== item &&
      ITEMS[other].fits === place
    );
  });
  const lies = Object.entries(inputs.gear).some(
    ([slot, held]) => held === item && GEAR_SLOTS[slot as keyof Gear] === place,
  );
  return swaps && (lies || takenToGear(inPlay, item));
}

/** Whether the action puts pieces of `item` into the backpack in a way that no number of a rule bounds. */
function putsIn(action: Action, item: ItemId): boolean {
  const def: ActionDef = ACTIONS[action.kind];
  switch (def.addsToBackpack) {
    case "makes":
      return targetItem(action) === item;
    case "returns": {
      // The action's own row gives the item back, or the row of the thing it targets.
      const target = targetItem(action);
      return (
        def.returns?.item === item ||
        (target !== undefined && ITEMS[target].reforge?.returns.item === item)
      );
    }
    case "brings":
      return "resource" in action && action.resource === item;
    default:
      return false;
  }
}

/** Whether a creature of the map leaves `item` behind. */
function leftOnMap(mapId: MapId, item: ItemId): boolean {
  return (MAPS[mapId].attackers ?? []).some(({ id }) =>
    CREATURES[id].loot.some((piece) => piece.item === item),
  );
}

/**
 * Whether the action is a dressing whose carcass a creature of the map leaves, which only the lists of
 * the program as it stands now bring (D-1315), and the backpack holds none.
 */
function notBrought(inputs: FaultInputs, action: Action): boolean {
  if (!addsBy(action, "dresses")) return false;
  const { item } = action;
  const { take, bring } = inputs.program.tripPlan;
  const listed = [...take, ...bring].some(
    (entry) => !isGonePart(entry) && entry.item === item,
  );
  return (
    !listed && inputs.backpack[item] === 0 && leftOnMap(inputs.mapId, item)
  );
}

/** Whether `count` pieces of `item` can reach the backpack by another way than gathering. */
function comesAnotherWay(
  inputs: FaultInputs,
  inPlay: Candidate[],
  own: Candidate,
  { item, needed }: Lack,
): boolean {
  const putIn = inPlay.some(
    (other) => other !== own && putsIn(other.rule.action, item),
  );
  const looted = leftOnMap(inputs.mapId, item);
  const taken = inputs.program.tripPlan.take.some(
    (entry) =>
      !isGonePart(entry) && entry.item === item && entry.count >= needed,
  );
  return putIn || looted || taken || canBePutBack(inputs, inPlay, item);
}

/** What the rule of `own` asks for and cannot get, and the supply of each such item. */
function lacksOf(inputs: FaultInputs, inPlay: Candidate[], own: Candidate) {
  const live = inPlay.filter((each) => each.fault === null);
  const supplies = new Map<ItemId, Supply>();
  const lack = (
    item: ItemId,
    needed: number,
    neededBy: Lack["neededBy"],
  ): Lack[] => {
    const supply = supplyOf(live, item, inputs.skills);
    if (supply === null) return [];
    const most = Math.max(supply.bound, inputs.backpack[item]);
    const found = { item, needed, neededBy };
    if (needed <= most || comesAnotherWay(inputs, inPlay, own, found))
      return [];
    supplies.set(item, supply);
    return [found];
  };
  const ofAlternatives = (own.alternatives ?? []).map((alternative) =>
    alternative.flatMap(({ condition, place }) =>
      condition.kind === "itemBelow" && isOpposite(condition)
        ? lack(condition.item, condition.value, place)
        : [],
    ),
  );
  // „którykolwiek” blocks the rule only where each of its alternatives is blocked.
  const conditions = ofAlternatives.every((found) => found.length > 0)
    ? ofAlternatives.flat()
    : [];
  const { action } = own.rule;
  const price = actionPrice(action.kind, inputs.skills, targetItem(action));
  const actions = price.pieces.flatMap(({ item, count }) =>
    lack(item, count, "action"),
  );
  return { all: [...conditions, ...actions], supplies };
}

/** The fault of the rule `ruleId` and, for a threshold, what the rule lacks. */
function judgeRuleFault(
  inputs: FaultInputs,
  inPlay: Candidate[],
  ruleId: RuleId,
) {
  const own = inPlay.find(({ rule }) => rule.id === ruleId);
  // A rule that is not in play has no condition fault either.
  if (!own) return { fault: null, lacks: null };
  if (own.fault !== null) return { fault: own.fault, lacks: null };
  if (notBrought(inputs, own.rule.action)) {
    const fault: NotBroughtFault = { kind: "notBrought" };
    return { fault, lacks: null };
  }
  if (own.alternatives === null) return { fault: null, lacks: null };
  const lacks = lacksOf(inputs, inPlay, own);
  const [first] = lacks.all;
  if (first === undefined) return { fault: null, lacks: null };
  const { gatherer, below } = lacks.supplies.get(first.item)!;
  const fault: ThresholdFault = {
    kind: "threshold",
    ...first,
    gatherer,
    below,
  };
  return { fault, lacks };
}

/**
 * The fault of each rule of the program that has one: contradictory, covered, not brought or a
 * threshold.
 */
export function ruleFaults(inputs: FaultInputs): Record<RuleId, RuleFault> {
  const inPlay = candidates(inputs);
  const faults: Record<RuleId, RuleFault> = {};
  for (const group of inputs.program.groups)
    for (const rule of group.rules) {
      const { fault } = judgeRuleFault(inputs, inPlay, rule.id);
      if (fault !== null) faults[rule.id] = fault;
    }
  return faults;
}

/** `condition` with „Zapas” poniżej of the items lacking, where it holds now, read as „Zawsze”. */
function readPastStock(
  run: RunView,
  condition: JoinedCondition,
  items: ItemId[],
): JoinedCondition {
  if (isGonePart(condition)) return condition;
  if (!("kind" in condition))
    return {
      ...condition,
      parts: condition.parts.map((part) => readPastStock(run, part, items)),
    };
  return condition.kind === "itemBelow" &&
    !isOpposite(condition) &&
    items.includes(condition.item) &&
    joinedConditionHolds(run, condition)
    ? { kind: "always" }
    : condition;
}

/**
 * The map run and the context the rule `ruleId` is judged by as the run stands: in the minutes of an
 * attack a rule that defends is read on the state the character's first turn leaves (D-1263), and
 * null where the creature does not get to strike after it.
 */
function judgedIn(
  run: MapRun,
  program: Program,
  reach: Reach,
  ruleId: RuleId,
): { view: RunView; combat: ReturnType<typeof attackContext> } | null {
  const rule = program.groups
    .flatMap((group) => group.rules)
    .find((each) => each.id === ruleId)!;
  if (!run.activeCombat || turnOfRule(rule) !== "creature")
    return { view: run, combat: attackContext(run) };
  const turn = firstDefenceTurn(
    run,
    run.activeCombat.creatureId,
    programInRepertoire(program, reach.repertoire),
  );
  return turn.strikes ? { view: turn.view, combat: turn.context } : null;
}

/** Whether the rule would start now, were the pieces it lacks in the backpack. */
function wouldStart(
  run: MapRun,
  program: Program,
  reach: Reach,
  ruleId: RuleId,
  lacks: Lack[],
): boolean {
  const judgedBy = judgedIn(run, program, reach, ruleId);
  if (judgedBy === null) return false;
  const { view, combat } = judgedBy;
  const backpack = { ...view.character.backpack };
  for (const { item, needed } of lacks)
    backpack[item] = Math.max(backpack[item], needed);
  const items = lacks.map((each) => each.item);
  const read = <T extends { condition: JoinedCondition }>(each: T): T => ({
    ...each,
    condition: readPastStock(view, each.condition, items),
  });
  const judgedProgram = {
    ...program,
    groups: program.groups.map((group) =>
      group.rules.some((rule) => rule.id === ruleId)
        ? {
            ...read(group),
            rules: group.rules.map((rule) =>
              rule.id === ruleId ? read(rule) : rule,
            ),
          }
        : group,
    ),
  };
  const raised = { ...view, character: { ...view.character, backpack } };
  const judgement = judgeProgram(raised, judgedProgram, { reach, combat });
  return judgement.rules[ruleId]?.bar === "go";
}

/**
 * The reason of the fault of the rule `ruleId` of `program` that shows in `run` as it stands, null
 * where none shows: a contradiction and a carcass not brought always; a covered rule while it could
 * start and the covering one wins; a threshold once no live gathering rule gathers a lacking item any
 * more and the rule would start with those pieces.
 */
export function faultInSight(
  run: MapRun,
  program: Program,
  reach: Reach,
  ruleId: RuleId,
): RuleFault["kind"] | null {
  const { mapId, character } = run;
  const inputs: FaultInputs = {
    program,
    reach,
    skills: skillsHere(run),
    mapId,
    backpack: character.backpack,
    gear: character.gear,
  };
  const inPlay = candidates(inputs);
  const { fault, lacks } = judgeRuleFault(inputs, inPlay, ruleId);
  if (fault === null) return null;
  const { kind } = fault;
  if (kind === "contradictory" || kind === "notBrought") return kind;
  if (kind === "covered") {
    const judgement = judgeProgram(run, program, {
      reach,
      combat: attackContext(run),
    });
    const wins =
      judgement.rules[ruleId]?.bar === "go" &&
      judgement.winner?.id === fault.by;
    return wins ? kind : null;
  }
  const stopped = lacks!.all.every(
    ({ item }) =>
      character.backpack[item] >= lacks!.supplies.get(item)!.stopsAt,
  );
  return stopped && wouldStart(run, program, reach, ruleId, lacks!.all)
    ? kind
    : null;
}
