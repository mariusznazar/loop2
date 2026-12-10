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
import { RESOURCES } from "../sim/data/resources.js";
import type {
  Action,
  Condition,
  GameState,
  JoinedCondition,
  ProgramRule,
  ResourceId,
  RuleGroup,
} from "../sim/types.js";

import { tenths } from "./body-row.js";
import { namesItem, targetName } from "./item-target-pick.js";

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
  const unit = def.unit === undefined ? "" : ` ${def.unit}`;
  const head =
    "value" in condition
      ? `${def.label} ${
          Number.isInteger(condition.value)
            ? condition.value
            : tenths(condition.value)
        }${unit}`
      : def.label;
  if (condition.kind === "hereBelow")
    return `${head} · ${targetName(RESOURCES[condition.resource].name)}`;
  if (condition.kind === "itemBelow" || condition.kind === "itemAtLeast")
    return `${head} · ${targetName(ITEMS[condition.item].name)}`;
  if (condition.kind === "emptyPlace")
    return `${head} — ${targetName(GEAR_PLACES[condition.place].name)}`;
  return head;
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

/**
 * One line of a condition shown in lines, as the row of a rule and the header of a rule group show it
 * (D-288): one condition of the closed list.
 */
export type ConditionLine = {
  /**
   * A column for each list the line stands in, from the whole condition inwards: the word of the
   * list's connective where the line starts a part of the list after its first, „(” where it starts a
   * bracket, and nothing otherwise. A list deeper than the columns asked for has no column of its own:
   * the first word or „(” of the line from the last column inwards stands in the last column, and each
   * further „(” before the text.
   */
  cells: string[];
  /** The condition in its words, after the „(” that found no column and before the „)” of each bracket it ends. */
  text: string;
};

/** The lines of `condition`, each with a column for every list it stands in, and the brackets each ends. */
function linesOf(
  condition: JoinedCondition,
): { cells: string[]; text: string; closes: number }[] {
  if ("kind" in condition)
    return [
      { cells: [""], text: closedConditionSentence(condition), closes: 0 },
    ];
  const word = CONNECTIVES[condition.connective].word;
  return condition.parts.flatMap((part, at) => {
    const lead = at === 0 ? "" : word;
    if ("kind" in part)
      return [
        { cells: [lead], text: closedConditionSentence(part), closes: 0 },
      ];
    const inner = linesOf(part);
    return inner.map((line, place) => ({
      cells:
        place === 0 ? [lead, "(", ...line.cells.slice(1)] : ["", ...line.cells],
      text: line.text,
      closes: line.closes + (place === inner.length - 1 ? 1 : 0),
    }));
  });
}

/**
 * A condition in lines (D-288), the same sentence `conditionSentence` gives in one string: each
 * condition of the closed list on a line of its own, a line after the first of its list starting with
 * the word of the list's connective, „i” or „lub”, and a bracket opening with „(” and closing with „)”.
 * Each line has a column for each list it stands in, so a bracket stands set in by one column; past
 * `columns` lists the columns stop, the first word or „(” of the deeper lists standing in the last
 * column and each further „(” before the text. Pure.
 */
export function conditionLines(
  condition: JoinedCondition,
  columns = Number.POSITIVE_INFINITY,
): ConditionLine[] {
  const last = Math.max(1, columns) - 1;
  return linesOf(condition).map(({ cells, text, closes }) => {
    const deep = cells.slice(last).filter((cell) => cell !== "");
    const shown = deep[0] ?? "";
    return {
      cells: cells.length > last + 1 ? [...cells.slice(0, last), shown] : cells,
      text: `${deep.slice(1).join("")}${text}${")".repeat(closes)}`,
    };
  });
}

/** An action as a part of a row's sentence: its name and its target — „Zbierz — Patyk”, „Opatrz — Opatrunek”. */
export function actionSentence(action: Action): string {
  const label = ACTIONS[action.kind].label;
  if (namesResource(action))
    return `${label} — ${targetName(RESOURCES[action.resource].name)}`;
  return namesItem(action)
    ? `${label} — ${targetName(ITEMS[action.item].name)}`
    : label;
}

/**
 * The two parts of a rule's sentence, the condition in one string then the action; the chronicle and
 * the end window read „{condition} → {action}”, while the row draws the condition in lines
 * (`conditionLines`) and „→ {action}” under them.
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
