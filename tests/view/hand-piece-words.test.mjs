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
  // decision: D-311 "The badge of a piece kept piece by piece gives its damage beside its wear (D-467)"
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
