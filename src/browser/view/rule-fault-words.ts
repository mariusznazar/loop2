/**
 * The explanation of a rule's fault as the player reads it under the mark of the rule (D-305): why the rule
 * never starts, with the numbers of the program and of the player. Pure; nothing here draws. It holds no
 * word that changes with the sex of the character or of the player, and it takes the character's name in
 * the nominative as it is (D-530).
 */
import { ACTION_NOUNS } from "../sim/data/action-nouns.js";
import { ACTIONS } from "../sim/data/actions.js";
import { CAMPFIRE } from "../sim/data/campfire.js";
import { CONDITIONS, type ConditionDef } from "../sim/data/conditions.js";
import { GEAR_PLACES, type GearPlace } from "../sim/data/gear.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { LANDS } from "../sim/data/lands.js";
import { RESOURCES } from "../sim/data/resources.js";
import { addsBy } from "../sim/action-kinds.js";
import { numberText, targetName } from "../sim/element-words.js";
import type { ConditionPlace } from "../sim/rule-conditions.js";
import type { RuleFault, ThresholdFault } from "../sim/rule-faults.js";
import type { Action, Condition, JoinedCondition } from "../sim/types.js";
import { countedName } from "./counted-name.js";
import { actionSentence, conditionSentence } from "./rule-sentence.js";

/** The words the mark of a rule says to a reader of the screen (D-305). */
export const FAULT_MARK_RULE = "Dlaczego ta reguła nie ruszy";
/** The words the mark of a folded rule group says to a reader of the screen (D-305). */
export const FAULT_MARK_GROUP = "Dlaczego reguła tej grupy nie ruszy";

const NEVER = "Ta reguła nigdy nie ruszy.";

/** The condition and the action of the rule that covers a covered rule, as its row writes them. */
export type CoveringRow = {
  /** The rule's own condition. */
  condition: JoinedCondition;
  /** The condition of the rule's group. */
  groupCondition: JoinedCondition;
  action: Action;
};

export type FaultWordsContext = {
  /** The name of the character of the map run, in the nominative. */
  name: string;
  /** The action of the rule whose fault is explained. */
  action: Action;
  /** The rule that covers the rule; required where the fault is a covered rule. */
  covering?: CoveringRow;
};

/** The subject of a threshold sentence: the thing the action makes or does, and whether its verb is plural. */
function subjectOf(action: Action): { subject: string; plural: boolean } {
  if (action.kind === "craftCampfire")
    return { subject: targetName(CAMPFIRE.name), plural: false };
  if (action.kind === "craft") {
    const made = ITEMS[action.item];
    return {
      subject: targetName(made.name),
      plural: made.gender === "plural",
    };
  }
  return {
    subject: ACTION_NOUNS[action.kind] ?? ACTIONS[action.kind].label,
    plural: false,
  };
}

/**
 * A count and the form of the item's name that follows it, in the accusative: „3 patyki”, „6 patyków”,
 * „1 patyk”, and for an item whose row holds a word for one piece, that word: „1 porcję grzybów z
 * jagodami”.
 */
function countOf(count: number, item: ItemId): string {
  const { accusative, plural } = ITEMS[item];
  const one = plural.oneAccusative ?? plural.one ?? accusative;
  return `${count} ${countedName(count, { one, few: plural.few, many: plural.many })}`;
}

/** The part of a threshold sentence that says the rule waits for the lacking pieces: the action's or the condition's. */
function needOf(fault: ThresholdFault, action: Action): string {
  const { item, needed, neededBy } = fault;
  if (neededBy !== "action") {
    const lead = neededBy === "group" ? "Jej grupa czeka" : "Czeka";
    return `${lead} na ${countOf(needed, item)}`;
  }
  const { subject, plural } = subjectOf(action);
  const verb = plural ? "wymagają" : "wymaga";
  return `${subject} ${verb} ${needed} ${ITEMS[item].plural.many}`;
}

/** A threshold: the rule asks for more pieces than the program gathers, and the gathering stops at a number. */
function thresholdSentence(
  fault: ThresholdFault,
  action: Action,
  name: string,
): string {
  const why = `a ${name} przestaje je zbierać, gdy ma ${fault.below}.`;
  return `${NEVER} ${needOf(fault, action)}, ${why}`;
}

/** How a place of the gear says that it cannot be empty and taken at once, by its grammar. */
const EMPTY_AND_TAKEN = {
  feminine: "nie może być naraz pusta i zajęta",
  masculine: "nie może być naraz pusty i zajęty",
  plural: "nie mogą być naraz puste i zajęte",
} as const;

/** The grammar of the name of each place of the gear; a new place fails the compiler. */
const PLACE_GRAMMAR: Record<GearPlace, keyof typeof EMPTY_AND_TAKEN> = {
  mainHand: "feminine",
  secondHand: "feminine",
  head: "feminine",
  torso: "masculine",
  legs: "plural",
  pocket: "feminine",
  back: "plural",
};

/**
 * The sentence that a condition and its opposite, both written in one place, never hold together. A
 * kind with a number and no words of its own here takes its label and the words of its directions.
 */
function neverBoth(plain: Condition, opposite: Condition): string {
  const low = "value" in plain ? numberText(plain.value) : "";
  const high = "value" in opposite ? numberText(opposite.value) : "";
  switch (plain.kind) {
    case "inLand": {
      const [one, other] = [plain, opposite].map(
        (each) => LANDS[(each as typeof plain).land].name,
      );
      return `Postać nie może być naraz w dwóch krainach: ${one} i ${other}.`;
    }
    case "itemBelow":
      return `Zapas ${ITEMS[plain.item].plural.many} nie może być naraz poniżej ${low} i co najmniej ${high}.`;
    case "hereBelow": {
      const { unit } = CONDITIONS.hereBelow;
      const resource = targetName(RESOURCES[plain.resource].name);
      return `${resource}: na kafelku postaci nie może leżeć naraz mniej niż ${low} ${unit} i co najmniej ${high} ${unit}`;
    }
    case "backpackRoomBelow":
      return `Wolnych miejsc w plecaku nie może być naraz poniżej ${low} i co najmniej ${high}.`;
    case "emptyPlace": {
      const place = targetName(GEAR_PLACES[plain.place].name);
      return `${place} ${EMPTY_AND_TAKEN[PLACE_GRAMMAR[plain.place]]}.`;
    }
    case "awayFromCampfire":
      return "Ognisko nie może naraz tutaj być i nie być.";
    case "awayFromFurnace":
      return "Piec nie może naraz tutaj być i nie być.";
    default: {
      const { label, directions }: ConditionDef = CONDITIONS[plain.kind];
      return `${label} nie może być naraz ${directions!.plain} ${low} i ${directions!.opposite} ${high}.`;
    }
  }
}

/** The sentence of a stock of which one side stands in the group and the other in the rule. */
function splitStockSentence(
  item: ItemId,
  low: number,
  high: number,
  lowPlace: ConditionPlace,
): string {
  if (lowPlace === "group")
    return `Jej grupa działa przy zapasie ${ITEMS[item].plural.many} poniżej ${low}, a reguła czeka na co najmniej ${high}.`;
  return `Jej grupa czeka na co najmniej ${countOf(high, item)}, a reguła działa przy zapasie poniżej ${low}.`;
}

/** A contradiction: a condition and its opposite, each named with the place it is written in. */
function contradictionSentence(
  fault: Extract<RuleFault, { kind: "contradictory" }>,
): string {
  const [plain, opposite] =
    "lands" in fault ? fault.lands : [fault.plain, fault.opposite];
  if (plain.place === opposite.place) {
    const sentence = neverBoth(plain.condition, opposite.condition);
    if (plain.place === "rule") return `${NEVER} ${sentence}`;
    const inGroup = sentence.charAt(0).toLocaleLowerCase("pl");
    return `${NEVER} W warunku jej grupy ${inGroup}${sentence.slice(1)}`;
  }
  const stock = plain.condition;
  if (stock.kind === "itemBelow" && "value" in opposite.condition) {
    const high = opposite.condition.value;
    return `${NEVER} ${splitStockSentence(stock.item, stock.value, high, plain.place)}`;
  }
  const [ofGroup, ofRule] =
    plain.place === "group" ? [plain, opposite] : [opposite, plain];
  return `${NEVER} Jej grupa działa przy warunku „${conditionSentence(ofGroup.condition)}”, a reguła przy warunku „${conditionSentence(ofRule.condition)}”.`;
}

function isAlways(condition: JoinedCondition): boolean {
  return "kind" in condition && condition.kind === "always";
}

/** The condition the quoted row of the covering rule shows: its own, else its group's, else both joined by „i”. */
function coveringCondition(covering: CoveringRow): {
  text: string;
  bare: boolean;
} {
  const shown = [covering.groupCondition, covering.condition].filter(
    (condition) => !isAlways(condition),
  );
  if (shown.length === 0)
    return { text: conditionSentence(covering.condition), bare: true };
  const words = shown.length > 1 ? joinedSentence : conditionSentence;
  return { text: shown.map((each) => words(each)).join(" i "), bare: false };
}

/**
 * A condition beside another, joined to it by „i”: a list joined with „lub” is set in round brackets,
 * as the row writes it (D-288); other conditions stand bare.
 */
function joinedSentence(condition: JoinedCondition): string {
  const text = conditionSentence(condition);
  return "parts" in condition && condition.connective === "any"
    ? `(${text})`
    : text;
}

/** A carcass that neither list of the program names: it comes into the backpack only by „Wynieś” (D-1315). */
function notBroughtSentence(carcass: ItemId): string {
  const written = `Trzeba wpisać ${ITEMS[carcass].accusative} na listę „Wynieś”.`;
  return `${NEVER} ${written} Zadziała to od następnego przejścia.`;
}

/** A covered rule: the covering rule is above it and wins whenever this one could go. */
function coveredSentence(covering: CoveringRow): string {
  const { text, bare } = coveringCondition(covering);
  const quote = `${text} → ${actionSentence(covering.action)}`;
  const opening = "Do tej reguły postać nie dojdzie.";
  if (bare && covering.action.kind === "wander")
    return `${opening} Wyżej stoi „${quote}”, a wędrować można prawie zawsze.`;
  return `${opening} Wyżej stoi „${quote}”. Zawsze, gdy ta reguła mogłaby ruszyć, wygrywa tamta.`;
}

/**
 * The explanation of `fault` of the rule whose action is `context.action`, with the character's name in
 * the nominative. A covered rule needs `context.covering`; without it there is no sentence to give, and
 * the call fails.
 */
export function ruleFaultWords(
  fault: RuleFault,
  context: FaultWordsContext,
): string {
  if (fault.kind === "covered") {
    if (context.covering === undefined)
      throw new Error("a covered rule needs the row of its covering rule");
    return coveredSentence(context.covering);
  }
  if (fault.kind === "contradictory") return contradictionSentence(fault);
  if (fault.kind === "threshold")
    return thresholdSentence(fault, context.action, context.name);
  if (fault.kind === "notBrought" && addsBy(context.action, "dresses"))
    return notBroughtSentence(context.action.item);
  // A reason added to the faults has no sentence until it gets one here; another reason's sentence
  // would tell the player something untrue.
  throw new Error(`no words for the fault ${(fault as RuleFault).kind}`);
}
