/**
 * The words of a rule's sentence in the program editor and in the lists that show a rule: a condition,
 * an action, a rule, the count of its runs and the header of a rule group. Pure; nothing here draws.
 */
import { ACTIONS } from "../sim/data/actions.js";
import {
  CONDITIONS,
  CONNECTIVES,
  type ConditionDef,
} from "../sim/data/conditions.js";
import { GEAR_PLACES } from "../sim/data/gear.js";
import { ITEMS } from "../sim/data/items.js";
import { RESOURCES, type ResourceId } from "../sim/data/resources.js";
import type {
  Action,
  Condition,
  GameState,
  JoinedCondition,
  ProgramRule,
  RuleGroup,
} from "../sim/types.js";

import {
  actionName,
  conditionName,
  targetName,
} from "../sim/element-words.js";
import { namesItem } from "./item-target-pick.js";

type ActionKind = Action["kind"];

/**
 * An action that names a resource of the map: „Idź”, „Zbierz” and „Obchód”, and „Wyczuj”, which takes
 * a resource as „Zbierz” does (D-289). No other action names a resource: a verb that takes an item
 * names the item, as the data of its kind say (D-443), and every remaining action names nothing —
 * „Idź — ognisko” and „Zapal — ognisko” among them, whose campfire the simulation picks — so the
 * editor offers it without a target.
 */
export type ResourceAction = Extract<Action, { resource: ResourceId }>;

const RESOURCE_ACTION_KINDS: readonly ActionKind[] = [
  "walkTo",
  "gather",
  "patrol",
  "sense",
];

export function takesResource(
  kind: ActionKind,
): kind is ResourceAction["kind"] {
  return RESOURCE_ACTION_KINDS.includes(kind);
}

export function namesResource(action: Action): action is ResourceAction {
  return takesResource(action.kind);
}

/**
 * A condition of the closed list in words: its name, its number with the unit of its data and its
 * target — „Zapas poniżej 8 szt. · Patyk”. The unit stands after the number, as the band of a discovery
 * writes it; a number with a fraction, such as „36,5”, has the decimal comma the body row writes.
 */
function closedConditionSentence(condition: Condition): string {
  const def: ConditionDef = CONDITIONS[condition.kind];
  const value = "value" in condition ? condition.value : undefined;
  if (condition.kind === "hereBelow")
    return conditionName({
      label: def.label,
      value,
      unit: def.unit,
      target: {
        name: targetName(RESOURCES[condition.resource].name),
        joint: "·",
      },
    });
  if (condition.kind === "itemBelow" || condition.kind === "itemAtLeast")
    return conditionName({
      label: def.label,
      value,
      unit: def.unit,
      target: { name: targetName(ITEMS[condition.item].name), joint: "·" },
    });
  if (condition.kind === "emptyPlace")
    return conditionName({
      label: def.label,
      target: {
        name: targetName(GEAR_PLACES[condition.place].name),
        joint: "—",
      },
    });
  return conditionName({ label: def.label, value, unit: def.unit });
}

/**
 * A condition as a part of a row's sentence, in one string: a condition of the closed list in its
 * words, and a list as the sentence of each part with the word of its connective between two parts,
 * a bracket in parentheses — „… i (… lub …)”. Pure.
 */
export function conditionSentence(condition: JoinedCondition): string {
  if ("kind" in condition) return closedConditionSentence(condition);
  const word = CONNECTIVES[condition.connective].word;
  return condition.parts
    .map((part) =>
      "kind" in part
        ? closedConditionSentence(part)
        : `(${conditionSentence(part)})`,
    )
    .join(` ${word} `);
}

/** An action as a part of a row's sentence: its name and its target — „Zbierz — Patyk”, „Opatrz — Opatrunek”. */
export function actionSentence(action: Action): string {
  const label = ACTIONS[action.kind].label;
  if (namesResource(action))
    return actionName({
      label,
      target: targetName(RESOURCES[action.resource].name),
    });
  return namesItem(action)
    ? actionName({ label, target: targetName(ITEMS[action.item].name) })
    : actionName({ label });
}

/**
 * The two parts of a rule's sentence, the condition in one string then the action; the chronicle and
 * the end window read „{condition} → {action}”, while the row draws the condition and „→ {action}”
 * under it.
 */
export function ruleSentence(rule: ProgramRule): {
  condition: string;
  action: string;
} {
  return {
    condition: conditionSentence(rule.condition),
    action: actionSentence(rule.action),
  };
}

/** „Wykonano {n}×”, the form of a count beside a rule and, summed, beside its rule group (D-93). */
export function countText(count: number): string {
  return `Wykonano ${count}×`;
}

/**
 * What a rule group's header says: its name, its condition, the number of its rules and, where
 * counts stand, the sum of its rules' counts, a rule with no entry counting zero; null where none do.
 */
export function groupSummary(
  group: RuleGroup,
  counts: GameState["ruleCounts"],
): {
  name: string;
  condition: string;
  ruleCount: number;
  executed: number | null;
} {
  return {
    name: group.name,
    condition: conditionSentence(group.condition),
    ruleCount: group.rules.length,
    executed:
      counts === null
        ? null
        : group.rules.reduce((sum, rule) => sum + (counts[rule.id] ?? 0), 0),
  };
}
