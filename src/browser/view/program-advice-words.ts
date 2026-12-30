// The words of the advice of a program's layout (D-1190, D-1191) as the tutorial writes them: the count of rules with
// its form, the name of the other program and of the group, filled into the texts of the data. Pure; nothing here draws.
import type {
  HintLongGroupAdvice,
  HintSameRulesAdvice,
} from "../sim/data/hints.js";
import { countedName } from "./counted-name.js";
import type { SameRulesHeld } from "./tutorial-shared.js";

/**
 * The placeholders of the texts of the data. They are filled in one pass, so that a name the player typed, which may
 * hold a placeholder of its own, stands as typed.
 */
const PLACEHOLDER = /\{(liczba|reguły|program|grupa|numer|jest)\}/g;

/** The text with each of its placeholders replaced by its value, in one pass. */
function fill(text: string, values: Readonly<Record<string, string>>): string {
  return text.replace(
    PLACEHOLDER,
    (_match: string, key: string) => values[key] ?? "",
  );
}

/**
 * The text of the advice that the same rules stand in a second place (D-1191): the text of the place the advice names,
 * the copy of a map run taking the sentence that says to save the program first (P-9).
 */
export function sameRulesText(
  advice: SameRulesHeld,
  words: HintSameRulesAdvice,
): string {
  const { place, count } = advice;
  const values = {
    liczba: words.numberWords[count] ?? String(count),
    reguły: countedName(count, words.ruleWords),
  };
  if (place.kind === "program")
    return fill(advice.copy ? words.texts.copyProgram : words.texts.program, {
      ...values,
      program: place.name,
    });
  // A group without a name is named by its number in the program (task point 9).
  if (place.name === "")
    return fill(words.texts.numberedGroup, {
      ...values,
      numer: String(place.number),
    });
  return fill(words.texts.group, { ...values, grupa: place.name });
}

/**
 * The text of the advice of a long rule group (D-1190): its count of rules in digits, with the verb and the form of the
 * rules that the count takes („jest już 8 reguł”, „są już 22 reguły”).
 */
export function longGroupText(
  count: number,
  words: HintLongGroupAdvice,
): string {
  return fill(words.text, {
    liczba: String(count),
    reguły: countedName(count, words.ruleWords),
    jest: countedName(count, words.verbs),
  });
}
