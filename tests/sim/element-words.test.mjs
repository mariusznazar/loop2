// The words of an element's name as the player reads it, composed from pieces: a label, a number
// with its unit and a target. Each case gives its pieces and the sentence they must make; a piece
// left out leaves no separator behind.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  actionName,
  conditionName,
  numberText,
  targetName,
  tenths,
} from "../../dist/browser/sim/element-words.js";

test("a resource or item name is written with a capital letter at its start", () => {
  assert.equal(targetName("patyk"), "Patyk");
  assert.equal(targetName("głowa"), "Głowa");
});

test("a number is cut down to tenths with a decimal comma, never rounded", () => {
  assert.equal(tenths(36.976), "36,9");
  assert.equal(tenths(36.5), "36,5");
  assert.equal(tenths(10), "10,0");
});

test("a whole number is written as it is, any other as tenths with a decimal comma", () => {
  assert.equal(numberText(8), "8");
  assert.equal(numberText(36.5), "36,5");
  assert.equal(numberText(36.976), "36,9");
});

test("a condition with a number, its unit and a dotted target reads „Zapas poniżej 8 szt. · Patyk”", () => {
  assert.equal(
    conditionName({
      label: "Zapas poniżej",
      value: 8,
      unit: "szt.",
      target: { name: "Patyk", joint: "·" },
    }),
    "Zapas poniżej 8 szt. · Patyk",
  );
});

test("a condition on a gear place reads „Miejsce wyposażenia puste — Głowa” with the dash joint", () => {
  assert.equal(
    conditionName({
      label: "Miejsce wyposażenia",
      direction: { word: "puste" },
      target: { name: "Głowa", joint: "—" },
    }),
    "Miejsce wyposażenia puste — Głowa",
  );
});

test("a condition with a decimal number keeps the decimal comma and its unit", () => {
  assert.equal(
    conditionName({ label: "Temperatura poniżej", value: 36.5, unit: "°C" }),
    "Temperatura poniżej 36,5 °C",
  );
});

test("a condition with no number and no target is its label alone", () => {
  assert.equal(conditionName({ label: "Zawsze" }), "Zawsze");
});

test("a condition with no target leaves no separator behind", () => {
  assert.equal(
    conditionName({ label: "Zapas poniżej", value: 8, unit: "szt." }),
    "Zapas poniżej 8 szt.",
  );
});

test("a condition with a unit and no number leaves the unit out too", () => {
  assert.equal(
    conditionName({ label: "Zapas poniżej", unit: "szt." }),
    "Zapas poniżej",
  );
});

test("a condition with a target and no number leaves no number-space behind", () => {
  assert.equal(
    conditionName({
      label: "Zapas poniżej",
      target: { name: "Patyk", joint: "·" },
    }),
    "Zapas poniżej · Patyk",
  );
});

test("the word of a direction stands after the label and before the number", () => {
  assert.equal(
    conditionName({
      label: "Zapas",
      direction: { word: "co najmniej" },
      value: 3,
      unit: "szt.",
      target: { name: "Patyk", joint: "·" },
    }),
    "Zapas co najmniej 3 szt. · Patyk",
  );
});

test("the word of a direction stands before the target of a condition with no number", () => {
  assert.equal(
    conditionName({
      label: "Miejsce wyposażenia",
      direction: { word: "puste" },
      target: { name: "Kieszeń", joint: "—" },
    }),
    "Miejsce wyposażenia puste — Kieszeń",
  );
});

test("a direction with a colon joins its word to the label by it", () => {
  assert.equal(
    conditionName({
      label: "Ognisko tutaj",
      direction: { word: "nie ma", joint: ":" },
    }),
    "Ognisko tutaj: nie ma",
  );
});

test("an action with a target reads „Wytwórz — Opatrunek”", () => {
  assert.equal(
    actionName({ label: "Wytwórz", target: "Opatrunek" }),
    "Wytwórz — Opatrunek",
  );
});

test("an action with no target is its label alone, with no dash behind it", () => {
  assert.equal(actionName({ label: "Odpocznij" }), "Odpocznij");
});
