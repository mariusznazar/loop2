// The words of a piece kept piece by piece in the main hand on the screen of a map run (D-311, D-467,
// D-471): its blows left out of its own blows, and its damage as one number. The expected values are
// written out here, not read back from the data or the simulation. The badges of the gear and of the
// backpack are tested in item-badges.test.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { pieceWords } from "../../dist/browser/view/gear-lines.js";

/** A piece of a kind with the given damage, blows and wear, as the simulation holds it. */
const piece = (kind, damage, blows, wear) => ({
  kind,
  numbers: { damage, blows },
  wear,
});

// Catches a line that reads the blows of the character's count instead of the piece's own wear, a limit
// written from the data instead of the piece's, and a damage left out of the words.
test("a club of 14 damage worn by 6 of its 22 blows reads its blows left, its limit and its damage", () => {
  // decision: D-930 "The badge of a weapon kept piece by piece in the main hand gives its damage beside its wear, and the badge of a tool kept piece by piece in a pocket, or of a pickaxe in the main hand, the uses it has left (D-467, D-957)."
  assert.equal(
    pieceWords(piece("club", 14, 22, 6)),
    "Tłuk — 16/22 ciosów, 14 obrażeń",
  );
});

// Catches a damage written with a noun of the wrong form for its count: 1 takes „obrażenie”, 2 to 4 and 22
// take „obrażenia”, 12 to 14 and 5 take „obrażeń”.
test("the damage takes the noun its count asks for", () => {
  assert.equal(
    pieceWords(piece("club", 1, 20, 0)),
    "Tłuk — 20/20 ciosów, 1 obrażenie",
  );
  assert.equal(
    pieceWords(piece("club", 3, 20, 0)),
    "Tłuk — 20/20 ciosów, 3 obrażenia",
  );
  assert.equal(
    pieceWords(piece("club", 22, 20, 0)),
    "Tłuk — 20/20 ciosów, 22 obrażenia",
  );
  assert.equal(
    pieceWords(piece("club", 13, 20, 0)),
    "Tłuk — 20/20 ciosów, 13 obrażeń",
  );
  assert.equal(
    pieceWords(piece("club", 5, 20, 0)),
    "Tłuk — 20/20 ciosów, 5 obrażeń",
  );
});

// Catches an enchantment left out of the words, one written before the numbers, a number of the data
// written in place of the one the piece holds, and a number written after „szron”, which has none to say.
test("the words of an enchanted weapon give its power after its numbers, with the number the piece holds", () => {
  // decision: D-467 "The words of an enchanted piece give its enchantment after its numbers in each of these places, as „Tłuk — 16/22 ciosów, 14 obrażeń, płomyk 4”, „żar 5 na turę” or „szron” there, and „Kaftan ze skóry — 480/900 min, −26 % chłodu, ciepło 60 min”, the whole time of the warmth."
  const enchanted = (kind, value) =>
    pieceWords({
      ...piece("club", 14, 22, 6),
      enchantment: { kind, value },
    });
  const words = "Tłuk — 16/22 ciosów, 14 obrażeń";
  assert.equal(enchanted("flame", 4), `${words}, płomyk 4`);
  assert.equal(enchanted("flame", 6), `${words}, płomyk 6`);
  assert.equal(enchanted("ember", 5), `${words}, żar 5 na turę`);
  assert.equal(enchanted("frost", 1), `${words}, szron`);
});
