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
  GonePart,
  JoinedCondition,
  ProgramRule,
  RuleGroup,
} from "../sim/types.js";

import { goneWords, isGonePart } from "../sim/gone-parts.js";
import {
  actionName,
  conditionName,
  targetName,
  type ConditionPieces,
} from "../sim/element-words.js";
import { namesItem } from "./item-target-pick.js";

type ActionKind = Action["kind"];

/**
 * A piece of a rule's sentence as the row draws it: plain text, or the words of an element the game no
 * longer has (D-547), which stand in the warning role where the element stood.
 */
export type SentencePiece = { text: string; gone: boolean };

const plain = (text: string): SentencePiece => ({ text, gone: false });

/**
 * An action that names a resource of the map: „Idź”, „Zbierz” and „Obchód”, „Odłup” and „Rozłup”, which
 * take the materials taken by extraction alone (D-953), „Wyczuj”, which takes any resource (D-289),
 * those materials included, which „Zbierz” and „Obchód” do not take, and „Przywołaj”, which takes a food (D-775). No other action names a resource: a verb that takes an item names the item, as the data of its kind say (D-443),
 * and every remaining action names nothing — „Idź — ognisko” and „Zapal — ognisko” among them, whose
 * campfire the simulation picks — so the editor offers it without a target.
 */
export type ResourceAction = Extract<Action, { resource: ResourceId }>;

const RESOURCE_ACTION_KINDS: readonly ActionKind[] = [
  "walkTo",
  "gather",
  "patrol",
  "chip",
  "split",
  "sense",
  "summon",
];

export function takesResource(
  kind: ActionKind,
): kind is ResourceAction["kind"] {
  return RESOURCE_ACTION_KINDS.includes(kind);
}

export function namesResource(action: Action): action is ResourceAction {
  return takesResource(action.kind);
}

/** The word of the direction a condition holds in, none for a condition of one direction. */
function directionPiece(
  { directions }: ConditionDef,
  condition: Condition,
): ConditionPieces["direction"] {
  if (directions === undefined) return undefined;
  const opposite = "opposite" in condition && condition.opposite === true;
  return {
    word: opposite ? directions.opposite : directions.plain,
    joint: directions.joint,
  };
}

/** The target a condition names, in the player's words; none for a condition that names nothing. */
function targetPiece(condition: Condition): ConditionPieces["target"] {
  if ("resource" in condition)
    return {
      name: targetName(RESOURCES[condition.resource].name),
      joint: "·",
    };
  if ("item" in condition)
    return { name: targetName(ITEMS[condition.item].name), joint: "·" };
  if ("place" in condition)
    return {
      name: targetName(GEAR_PLACES[condition.place].name),
      joint: "—",
    };
  return undefined;
}

/**
 * A condition of the closed list in words: its name, the word of its direction, its number with the
 * unit of its data and its target — „Zapas poniżej 8 szt. · Patyk”. The unit stands after the number;
 * a number with a fraction, such as „36,5”, has the decimal comma the body row writes.
 */
function closedConditionSentence(condition: Condition): string {
  const def: ConditionDef = CONDITIONS[condition.kind];
  return conditionName({
    label: def.label,
    direction: directionPiece(def, condition),
    value: "value" in condition ? condition.value : undefined,
    unit: def.unit,
    target: targetPiece(condition),
  });
}

/**
 * A condition as a part of a row's sentence, in pieces: a condition of the closed list in its words, a
 * gone part in its place (D-547), and a list as the pieces of each part with the word of its connective
 * between two parts, a bracket in parentheses — „… i (… lub …)”. Pure.
 */
export function conditionParts(condition: JoinedCondition): SentencePiece[] {
  if (isGonePart(condition))
    return [{ text: goneWords(condition.gone), gone: true }];
  if ("kind" in condition) return [plain(closedConditionSentence(condition))];
  const word = CONNECTIVES[condition.connective].word;
  const pieces: SentencePiece[] = [];
  condition.parts.forEach((part, index) => {
    if (index > 0) pieces.push(plain(` ${word} `));
    if (isGonePart(part)) {
      pieces.push({ text: goneWords(part.gone), gone: true });
    } else if ("kind" in part) {
      pieces.push(plain(closedConditionSentence(part)));
    } else {
      pieces.push(plain("("), ...conditionParts(part), plain(")"));
    }
  });
  return pieces;
}

/** A condition as a part of a row's sentence, in one string; see `conditionParts`. Pure. */
export function conditionSentence(condition: JoinedCondition): string {
  return conditionParts(condition)
    .map((piece) => piece.text)
    .join("");
}

/** An action as a part of a row's sentence: its name and its target — „Zbierz — Patyk”, „Opatrz — Opatrunek”. */
export function actionSentence(action: Action | GonePart): string {
  if (isGonePart(action)) return goneWords(action.gone);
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

/** An action as a part of a row's sentence in pieces: its words, or a gone part's words in their place. */
export function actionParts(action: Action | GonePart): SentencePiece[] {
  return [{ text: actionSentence(action), gone: isGonePart(action) }];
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
