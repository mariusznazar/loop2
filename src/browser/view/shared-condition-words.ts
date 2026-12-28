// The advice of a common condition (D-810): the sentence of each place, from the words of the game's data
// (D-482), with its number of rules and its condition filled in. Pure; nothing here draws.
import type { HintAdvice } from "../sim/data/hints.js";
import { countedName } from "./counted-name.js";
import { conditionSentence } from "./rule-sentence.js";
import type { ProgramAdvice } from "./tutorial-shared.js";

/** What the data hold of the advice: its texts and the words its number of rules takes. */
export type AdviceWords = Pick<
  HintAdvice,
  "texts" | "numberWords" | "ruleWords"
>;

const RULES_PLACEHOLDER = "{reguły}";
const CONDITION_PLACEHOLDER = "{warunek}";

/**
 * The advice text of one rule group: the text of its place with the rules' phrase and the condition
 * filled in. The condition stands as the row of a rule writes it (`rule-sentence.ts`).
 */
export function sharedConditionAdvice(
  shared: Pick<ProgramAdvice, "place" | "count" | "condition" | "programKind">,
  words: AdviceWords,
): string {
  const { place, count } = shared;
  let text = words.texts[place];
  // The whole group is named without a count, so its text stands whole in the data.
  if (place !== "whole") {
    const number = words.numberWords[count] ?? String(count);
    const phrase = `${number} ${countedName(count, words.ruleWords[place])}`;
    text = text.split(RULES_PLACEHOLDER).join(phrase);
  }
  return text
    .split(CONDITION_PLACEHOLDER)
    .join(conditionSentence(shared.condition, shared.programKind));
}
