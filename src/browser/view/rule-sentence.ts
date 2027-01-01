/**
 * The words of a rule's sentence in the program editor and in the lists that show a rule: a condition,
 * an action, a rule, the count of its runs and the header of a rule group. Pure; nothing here draws.
 */
import { ACTIONS } from "../sim/data/actions.js";
import { CONNECTIVES } from "../sim/data/conditions.js";
import { MOVE_KINDS, type MoveKind } from "../sim/data/creatures.js";
import { GEAR_PLACES } from "../sim/data/gear.js";
import { ITEMS } from "../sim/data/items.js";
import { LANDS } from "../sim/data/lands.js";
import { WANDER_DIRECTIONS } from "../sim/data/wander-directions.js";
import { RESOURCES, type ResourceId } from "../sim/data/resources.js";
import { programConditionDef } from "../sim/camp-programs.js";
import type {
  Action,
  Condition,
  GameState,
  JoinedCondition,
  ProgramKind,
  ProgramRule,
  RuleAction,
  RuleGroup,
  VariableId,
} from "../sim/types.js";

import { isGonePart, passedOverPart } from "../sim/gone-parts.js";
import { isFunctionUse, useCount } from "../sim/program-functions.js";
import {
  actionName,
  conditionName,
  directionPiece,
  joint,
  namesInRow,
  targetName,
  type ConditionPieces,
} from "../sim/element-words.js";
import { isOpposite } from "../sim/rule-conditions.js";
import {
  isWalkTo,
  namedResources,
  walkThings,
  type WalkAction,
} from "../sim/walk-things.js";
import { namesItem } from "./item-target-pick.js";

type ActionKind = Action["kind"];

/**
 * A piece of a rule's sentence as the row draws it: plain text, or the words of an element the game no
 * longer has (D-547), which stand in the warning role where the element stood. A piece that stands in
 * the place of a variable of a function says whether it is a value of a use or the name of the variable.
 * The words of an announced move carry `icon`, the file of the sign that stands before them (D-1243).
 */
export type SentencePiece = {
  text: string;
  gone: boolean;
  icon?: string;
  variable?: "value" | "name";
};

/**
 * What stands in the place of the variable a part of a rule of a function marks; undefined for a part
 * with no mark. Where none is given, a sentence reads the thing and the number the rule holds.
 */
export type ShowVariable = (
  id: VariableId | undefined,
) => SentencePiece | undefined;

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

/** The target „Wędruj” names in the direction away from the camp, in small letters. */
export const AWAY_TARGET = WANDER_DIRECTIONS.away.label.toLocaleLowerCase("pl");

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

/** The sentence of „Przeciwnik szykuje”, which ends on the words of its move: they are a piece of their own. */
function movePieces(sentence: string, move: MoveKind): SentencePiece[] {
  const { label, icon } = MOVE_KINDS[move];
  return [
    plain(sentence.slice(0, -label.length)),
    { text: label, gone: false, icon },
  ];
}

/**
 * A condition of the closed list in words: its name, the word of its direction or the move it names, its number with the
 * unit of its data and its target — „Zapas poniżej 8 szt. · Patyk”. The unit stands after the number;
 * a number with a fraction, such as „36,5”, has the decimal comma the body row writes. A camp program
 * has its own names: „Zapas w skrzynce poniżej 8 szt. · Patyk”. Where `show` puts something in the
 * place of a variable, that is a piece of its own; a value holds its unit, a name leaves it outside.
 */
function closedConditionPieces(
  condition: Condition,
  programKind: ProgramKind,
  show: ShowVariable | null,
): SentencePiece[] {
  const def = programConditionDef(programKind, condition.kind);
  // A move and a land follow the label after a colon, as the word of a direction with that joint does.
  const named =
    "move" in condition
      ? MOVE_KINDS[condition.move].label
      : "land" in condition
        ? LANDS[condition.land].name
        : undefined;
  const head = {
    label: def.label,
    direction:
      named === undefined
        ? directionPiece(def, isOpposite(condition))
        : { word: named, joint: ":" as const },
  };
  const numbered = {
    ...head,
    value: "value" in condition ? condition.value : undefined,
    unit: def.unit,
  };
  const target = targetPiece(condition);
  const sentence = conditionName({ ...numbered, target });
  const thing = show?.(
    "thingVariable" in condition ? condition.thingVariable : undefined,
  );
  const number = show?.(
    "numberVariable" in condition ? condition.numberVariable : undefined,
  );
  if (thing === undefined && number === undefined)
    return "move" in condition
      ? movePieces(sentence, condition.move)
      : [plain(sentence)];
  const beforeTarget = conditionName(numbered);
  const unit =
    number?.variable === "name" && def.unit !== undefined ? ` ${def.unit}` : "";
  const pieces =
    number === undefined
      ? [plain(beforeTarget)]
      : [plain(`${conditionName(head)} `), number, plain(unit)];
  const after = sentence.slice(beforeTarget.length);
  if (thing === undefined || target === undefined)
    return [...pieces, plain(after)];
  return [...pieces, plain(after.slice(0, -target.name.length)), thing];
}

/**
 * A condition as a part of a row's sentence, in pieces: a condition of the closed list in its words, a
 * gone or misfit part in its place (D-547, D-1202), and a list as the pieces of each part with the word of its connective
 * between two parts, a bracket in parentheses — „… i (… lub …)” — in the words of a program of
 * `programKind`. Pure.
 */
export function conditionParts(
  condition: JoinedCondition,
  programKind: ProgramKind = "map",
  show: ShowVariable | null = null,
): SentencePiece[] {
  if (isGonePart(condition))
    return [{ text: passedOverPart(condition).reason, gone: true }];
  if ("kind" in condition)
    return closedConditionPieces(condition, programKind, show);
  const word = CONNECTIVES[condition.connective].word;
  const pieces: SentencePiece[] = [];
  condition.parts.forEach((part, index) => {
    if (index > 0) pieces.push(plain(` ${word} `));
    const own = conditionParts(part, programKind, show);
    if (isGonePart(part) || "kind" in part) pieces.push(...own);
    else pieces.push(plain("("), ...own, plain(")"));
  });
  return pieces;
}

/** A condition as a part of a row's sentence, in one string; see `conditionParts`. Pure. */
export function conditionSentence(
  condition: JoinedCondition,
  programKind: ProgramKind = "map",
): string {
  return conditionParts(condition, programKind)
    .map((piece) => piece.text)
    .join("");
}

/** An action as a part of a row's sentence: its name and its targets — „Zbierz — Patyk”, „Idź — Patyk i Jagoda”. */
export function actionSentence(action: RuleAction): string {
  if (isGonePart(action)) return passedOverPart(action).reason;
  // A use holds only the number of its function, so it has no words of its own to give.
  if (isFunctionUse(action)) return "";
  const label = ACTIONS[action.kind].label;
  // „Gdziekolwiek” is written by the name of the action alone, and the other direction after it.
  if (action.kind === "wander" && action.away)
    return actionName({ label, target: AWAY_TARGET });
  if (namesResource(action))
    return actionName({
      label,
      target: namesInRow(
        namedResources(action).map((id) => targetName(RESOURCES[id].name)),
      ),
    });
  return namesItem(action)
    ? actionName({ label, target: targetName(ITEMS[action.item].name) })
    : actionName({ label });
}

/** The words of each thing of „Idź”: its name, or what `show` puts in the place of its variable. */
export function walkThingPieces(
  walk: WalkAction,
  show: ShowVariable | null,
): SentencePiece[] {
  return walkThings(walk).map(
    ({ resource, thingVariable }) =>
      show?.(thingVariable) ?? plain(targetName(RESOURCES[resource].name)),
  );
}

/**
 * The things of „Idź” in a sentence, in the order of picking: what `show` puts in the place of a variable is a
 * piece of its own. Of two things that are one with the values of a use the first alone stands (D-1141).
 */
function walkPieces(walk: WalkAction, show: ShowVariable): SentencePiece[] {
  const pieces = walkThingPieces(walk, show);
  const isThing = (piece: SentencePiece) => piece.variable !== "name";
  const once = pieces.filter(
    (piece, at) =>
      !isThing(piece) ||
      pieces.findIndex((each) => isThing(each) && each.text === piece.text) ===
        at,
  );
  return once.flatMap((piece, at) =>
    at === 0 ? [piece] : [plain(joint(at, once.length)), piece],
  );
}

/**
 * An action as a part of a row's sentence in pieces: its words, or a gone part's words in their place;
 * what `show` puts in the place of its variable stands after „—” as a piece of its own.
 */
export function actionParts(
  action: RuleAction,
  show: ShowVariable | null = null,
): SentencePiece[] {
  if (!isGonePart(action) && !isFunctionUse(action)) {
    if (
      show !== null &&
      isWalkTo(action) &&
      walkThings(action).some((each) => show(each.thingVariable))
    )
      return [
        plain(actionName({ label: ACTIONS.walkTo.label, target: "" })),
        ...walkPieces(action, show),
      ];
    const thing = show?.(
      "thingVariable" in action ? action.thingVariable : undefined,
    );
    if (thing !== undefined) {
      const { label } = ACTIONS[action.kind];
      return [plain(actionName({ label, target: "" })), thing];
    }
  }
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
 * A use of a function counts what the function's rules did in it (D-93).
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
        : group.rules.reduce(
            (sum, rule) =>
              sum +
              (isFunctionUse(rule.action)
                ? useCount(counts, rule.id)
                : (counts[rule.id] ?? 0)),
            0,
          ),
  };
}
