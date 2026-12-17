// The words of a piece kept piece by piece in the main hand on the screen of a map run (D-311, D-467,
// D-471): its blows left out of its own blows, and its damage as one number; and the backpack line, which
// counts pieces by kind as before (D-185, D-455). The expected values are written out here, not read back
// from the data or the simulation. The badges of the gear are tested in item-badges.test.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { newGear } from "../../dist/browser/sim/character.js";
import { backpackText } from "../../dist/browser/view/body-row.js";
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

// Catches a backpack line that names two clubs apart, or one that counts the pieces of a kind by their
// damage instead of by the kind. The backpack counts by kind, as today (D-185, D-455).
test("two clubs in the backpack read „tłuk 2” in the backpack line", () => {
  // decision: D-311 "The badge of a piece kept piece by piece gives its damage beside its wear (D-467), while the backpack counts by kind"
  assert.equal(backpackText(character({ club: 2 })), "Plecak 2/15: tłuk 2");
});

/** The character of a map run with the given backpack counts and carrying capacity. */
function character(backpack, carryingCapacity = 15) {
  return {
    id: 1,
    at: { q: 0, r: 0 },
    traits: { carryingCapacity },
    gear: newGear(),
    backpack: { stick: 0, berry: 0, moss: 0, fiber: 0, ...backpack },
  };
}
