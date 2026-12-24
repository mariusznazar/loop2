// The words of the advice of a common condition (D-810), tested without a browser on the advice of the
// game's data. The texts are the three of the task's To do 6; each expected sentence is written out here,
// word for word, so the inflection of the number is checked against the Polish, not against the code.
import assert from "node:assert/strict";
import { test } from "node:test";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { sharedConditionAdvice } from "../../dist/browser/view/shared-condition-words.js";

const WORDS = HINTS.sharedCondition;

const CONDITION = { kind: "temperatureBelow", value: 36.5 };
const TAIL_START =
  " ten sam warunek: „Temperatura poniżej 36,5 °C”. Możesz dodać nad nią grupę z tym warunkiem i przenieść je tam w tej samej kolejności. W samych regułach wystarczy wtedy „Zawsze”.";
const TAIL_END =
  " ten sam warunek: „Temperatura poniżej 36,5 °C”. Możesz dodać pod nią grupę z tym warunkiem i przenieść je tam w tej samej kolejności. W samych regułach wystarczy wtedy „Zawsze”.";
const TAIL_WHOLE =
  " ten sam warunek: „Temperatura poniżej 36,5 °C”. Możesz wpisać go w warunku grupy. W samych regułach wystarczy wtedy „Zawsze”.";

test("the start advice says three first rules with words: „Trzy pierwsze reguły tej grupy mają”", () => {
  const text = sharedConditionAdvice(
    { place: "start", count: 3, condition: CONDITION },
    WORDS,
  );
  assert.equal(text, `Trzy pierwsze reguły tej grupy mają${TAIL_START}`);
});

test("the start advice takes the words of four and the nominative of the ordinal from 22 on: „Cztery pierwsze reguły tej grupy mają”, „22 pierwsze reguły tej grupy mają”", () => {
  const four = sharedConditionAdvice(
    { place: "start", count: 4, condition: CONDITION },
    WORDS,
  );
  assert.equal(four, `Cztery pierwsze reguły tej grupy mają${TAIL_START}`);
  const twentyTwo = sharedConditionAdvice(
    { place: "start", count: 22, condition: CONDITION },
    WORDS,
  );
  assert.equal(twentyTwo, `22 pierwsze reguły tej grupy mają${TAIL_START}`);
  const twentyThree = sharedConditionAdvice(
    { place: "start", count: 23, condition: CONDITION },
    WORDS,
  );
  assert.equal(twentyThree, `23 pierwsze reguły tej grupy mają${TAIL_START}`);
});

test("from five on the count is digits and the genitive takes the rest: „5 pierwszych reguł tej grupy ma”, „12 pierwszych reguł tej grupy ma”, „14 pierwszych reguł tej grupy ma”, „25 pierwszych reguł tej grupy ma”", () => {
  for (const [count, lead] of [
    [5, "5 pierwszych reguł tej grupy ma"],
    [12, "12 pierwszych reguł tej grupy ma"],
    [14, "14 pierwszych reguł tej grupy ma"],
    [25, "25 pierwszych reguł tej grupy ma"],
  ]) {
    const text = sharedConditionAdvice(
      { place: "start", count, condition: CONDITION },
      WORDS,
    );
    assert.equal(text, `${lead}${TAIL_START}`, String(count));
  }
});

test("the end advice takes the ordinal of the end: „Trzy ostatnie reguły tej grupy mają”, „12 ostatnich reguł tej grupy ma”, „22 ostatnie reguły tej grupy mają”", () => {
  for (const [count, lead] of [
    [3, "Trzy ostatnie reguły tej grupy mają"],
    [12, "12 ostatnich reguł tej grupy ma"],
    [22, "22 ostatnie reguły tej grupy mają"],
  ]) {
    const text = sharedConditionAdvice(
      { place: "end", count, condition: CONDITION },
      WORDS,
    );
    assert.equal(text, `${lead}${TAIL_END}`, String(count));
  }
});

test("the whole advice reads „Wszystkie reguły tej grupy mają” whatever the count", () => {
  for (const count of [3, 4, 12, 22]) {
    const text = sharedConditionAdvice(
      { place: "whole", count, condition: CONDITION },
      WORDS,
    );
    assert.equal(
      text,
      `Wszystkie reguły tej grupy mają${TAIL_WHOLE}`,
      String(count),
    );
  }
});

test("the condition fills the placeholder as the row of a rule writes it: „Zawsze” in the quotation marks", () => {
  const text = sharedConditionAdvice(
    {
      place: "whole",
      count: 3,
      condition: { kind: "always" },
    },
    { ...WORDS, texts: { ...WORDS.texts, whole: "Warunek: „{warunek}”." } },
  );
  assert.equal(text, "Warunek: „Zawsze”.");
});

// Catches words of the sentence written in the view beside those of the data (D-482).
test("the sentence follows the words it is given", () => {
  // decision: D-482 "The game teaches along a path and at moments, with hints of the tutorial — steps, windows and the first play of the animation of the pick — whose texts, places and moments stand in the game's data."
  const words = {
    texts: { start: "A {reguły}: {warunek}.", end: "", whole: "B {warunek}." },
    numberWords: { 3: "C" },
    ruleWords: { start: { one: "D", few: "E", many: "F" } },
  };
  const advice = { count: 3, condition: CONDITION };
  assert.equal(
    sharedConditionAdvice({ ...advice, place: "start" }, words),
    "A C E: Temperatura poniżej 36,5 °C.",
  );
  assert.equal(
    sharedConditionAdvice({ ...advice, place: "whole" }, words),
    "B Temperatura poniżej 36,5 °C.",
  );
});
