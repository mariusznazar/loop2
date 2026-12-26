/**
 * The explanation of a rule's fault as the player reads it under the mark of the rule (D-305): why the rule
 * never starts, with the numbers of the program and of the player. Pure; nothing here draws. It holds no
 * word that changes with the sex of the character or of the player, and it takes the character's name in
 * the nominative as it is (D-530).
 */
import { ACTIONS } from "../sim/data/actions.js";
import { CAMPFIRE } from "../sim/data/campfire.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { targetName } from "../sim/element-words.js";
import type { RuleFault, ThresholdFault } from "../sim/rule-faults.js";
import type { Action, JoinedCondition } from "../sim/types.js";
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

/**
 * The verbal noun that names what an action does, as the sentence of a threshold takes it for its subject.
 * The made item of „Wytwórz” is named by the item itself, below; an action with no noun here, null, takes
 * its own label as the subject (`subjectOf`). The table names every kind, so a new kind fails the compiler.
 */
const DOING_NOUN: Record<Action["kind"], string | null> = {
  explore: null,
  wander: null,
  walkTo: null,
  walkToCampfire: null,
  gather: null,
  patrol: null,
  chip: "Odłupanie",
  split: "Rozłupanie",
  drop: "Wyrzucenie",
  craftCampfire: null,
  lightCampfire: "Zapalenie ogniska",
  lightItem: "Zapalenie",
  flintCampfire: "Zapalenie ogniska",
  flintItem: "Zapalenie",
  feedCampfire: "Zasilenie",
  dismantleCampfire: null,
  eat: "Zjedzenie",
  tend: "Opatrzenie",
  strike: null,
  throwWeapon: null,
  kick: null,
  kickPaw: null,
  dodge: null,
  pressure: "Ucisk",
  equip: null,
  craft: null,
  repair: "Naprawa",
  sharpen: "Naostrzenie",
  patch: "Łatanie",
  wrap: null,
  spark: null,
  gust: null,
  ember: null,
  frost: null,
  gale: null,
  renew: null,
  greatRenewal: null,
  sense: null,
  summon: null,
  enchantFlame: "Zaklęcie",
  enchantEmber: "Zaklęcie",
  enchantFrost: "Zaklęcie",
  enchantWarmth: "Zaklęcie",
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
    subject: DOING_NOUN[action.kind] ?? ACTIONS[action.kind].label,
    plural: false,
  };
}

/** A count and the form of the item's name that follows it: „3 patyki”, „6 patyków”, „1 patyk”. */
function countOf(count: number, item: ItemId): string {
  const { accusative, plural } = ITEMS[item];
  return `${count} ${countedName(count, { one: accusative, few: plural.few, many: plural.many })}`;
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

/** A contradiction: the two counts that cannot both hold, each named with the place it is written in. */
function contradictionSentence(
  fault: Extract<RuleFault, { kind: "contradictory" }>,
): string {
  const { item, below, atLeast } = fault;
  const stock = ITEMS[item].plural.many;
  const low = below.value;
  const high = atLeast.value;
  if (below.place === atLeast.place) {
    const where =
      below.place === "group"
        ? `W warunku jej grupy zapas ${stock}`
        : `Zapas ${stock}`;
    return `${NEVER} ${where} nie może być naraz poniżej ${low} i co najmniej ${high}.`;
  }
  if (below.place === "group")
    return `${NEVER} Jej grupa działa przy zapasie ${stock} poniżej ${low}, a reguła czeka na co najmniej ${high}.`;
  return `${NEVER} Jej grupa czeka na co najmniej ${countOf(high, item)}, a reguła działa przy zapasie poniżej ${low}.`;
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
  return { text: shown.map(words).join(" i "), bare: false };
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
  return thresholdSentence(fault, context.action, context.name);
}
