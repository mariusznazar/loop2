/**
 * The words about the program rules a character will not carry out on a map (D-1020): the sentence and the
 * lines of the card „Wyślij na wyprawę” and the note of the bar of the phone. Pure.
 */
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { isGonePart, passedOverPart } from "../sim/gone-parts.js";
import type { UnusableLine, UnusableRules } from "../sim/unusable-rules.js";
import { actionSentence, conditionSentence } from "./rule-sentence.js";

/** „nie wykona 3 z 17 reguł”, with „reguły” after one rule alone. */
export function unusableNote({ count, total }: UnusableRules): string {
  return `nie wykona ${count} z ${total} ${total === 1 ? "reguły" : "reguł"}`;
}

/** The sentence over the lines, of the character `name`: „Ala nie wykona 3 z 17 reguł tego programu:”. */
export function unusableLead(name: string, rules: UnusableRules): string {
  return `${name} ${unusableNote(rules)} tego programu:`;
}

/** The form of „potrzebny” an item takes. */
const NEEDED: Record<(typeof ITEMS)[ItemId]["gender"], string> = {
  masculine: "potrzebny",
  feminine: "potrzebna",
  neuter: "potrzebne",
  plural: "potrzebne",
};

/**
 * What a line begins with: the action with its target or the condition its reason concerns, a gone part by its
 * former name. Null for a thing that does not fit, which its reason names already (D-1202).
 */
function subjectOf(
  line: Exclude<UnusableLine, { of: "group" }>,
): string | null {
  const part = line.of === "action" ? line.action : line.condition;
  if (isGonePart(part))
    return passedOverPart(part).cause === "misfit" ? null : part.gone;
  return line.of === "action"
    ? actionSentence(line.action)
    : conditionSentence(line.condition);
}

/**
 * One line: „Iskra — robi to mag”, a rule group as „Grupa „Walka” — gałąź niewykupiona”, and a lighting that
 * others stand in for as „Zapal — ognisko → Skrzesaj — ognisko, potrzebne krzesiwo”, which gives no reason.
 */
export function unusableLineText(line: UnusableLine): string {
  if (line.of === "group") return `Grupa „${line.name}” — ${line.reason}`;
  const subject = subjectOf(line);
  if (subject === null) return line.reason;
  if (line.substitutes.length === 0) return `${subject} — ${line.reason}`;
  const others = line.substitutes.map(({ action, needs }) =>
    needs === null
      ? actionSentence(action)
      : `${actionSentence(action)}, ${NEEDED[ITEMS[needs].gender]} ${ITEMS[needs].name}`,
  );
  return `${subject} → ${others.join(", albo ")}`;
}
