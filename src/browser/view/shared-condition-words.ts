// The words of the advice of a common condition (D-810): the sentence of each place with its number of
// rules and its condition filled in. Pure; nothing here draws.
import type { SharedCondition, SharedPlace } from "../sim/shared-condition.js";
import { countedName } from "./counted-name.js";
import { conditionSentence } from "./rule-sentence.js";

/** The texts of the advice for each place, with the placeholders `{reguły}` and `{warunek}`. */
export type AdviceTexts = Record<SharedPlace, string>;

const RULES_PLACEHOLDER = "{reguły}";
const CONDITION_PLACEHOLDER = "{warunek}";

/** The number of the rules as a word where it is three or four, else as digits. */
const NUMBER_WORDS: Partial<Record<number, string>> = {
  3: "Trzy",
  4: "Cztery",
};

/** The start and the end name their rules by their place in the group, in the form their count takes. */
const ORDINALS = {
  start: { one: "pierwsza", few: "pierwsze", many: "pierwszych" },
  end: { one: "ostatnia", few: "ostatnie", many: "ostatnich" },
} as const;

const RULE_NOUN = { one: "reguła", few: "reguły", many: "reguł" };
const HAVE = { one: "ma", few: "mają", many: "ma" };

/** The beginning of the sentence up to the verb: „Trzy pierwsze reguły tej grupy mają”. */
function rulesPhrase(place: "start" | "end", count: number): string {
  const number = NUMBER_WORDS[count] ?? String(count);
  const ordinal = countedName(count, ORDINALS[place]);
  const noun = countedName(count, RULE_NOUN);
  const have = countedName(count, HAVE);
  return `${number} ${ordinal} ${noun} tej grupy ${have}`;
}

/** The whole group names its rules without a count, so its sentence holds the same words for any count. */
const WHOLE_RULES = "Wszystkie reguły tej grupy mają";

/**
 * The advice text of one rule group: the text of its place with the rules' phrase and the condition
 * filled in. The condition stands as the row of a rule writes it (`rule-sentence.ts`).
 */
export function sharedConditionAdvice(
  shared: Pick<SharedCondition, "place" | "count" | "condition">,
  texts: AdviceTexts,
): string {
  const rules =
    shared.place === "whole"
      ? WHOLE_RULES
      : rulesPhrase(shared.place, shared.count);
  const condition = conditionSentence(shared.condition);
  return texts[shared.place]
    .split(RULES_PLACEHOLDER)
    .join(rules)
    .split(CONDITION_PLACEHOLDER)
    .join(condition);
}
