// Whether a character could ever make an item of an order on a map (D-120, D-327): the pair of
// „Wytwórz” and the item against the predispositions of the archetype, without the skills the map
// suppresses. No map of the data suppresses a craft of an order, so the cases lay one on Las.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { couldEverMake } from "../../dist/browser/sim/understanding.js";
import { withLaidMap } from "./laid-map.mjs";

const MAGE = ARCHETYPES.elementalMage.predispositions;
const CRAFTSMAN = ARCHETYPES.craftsman.predispositions;

test("the craftsman could make a hatchet and a cap, and the mage neither", () => {
  // decision: D-327 "Where the character picked in the card „Wyślij na wyprawę” cannot make one of them, the card says so in `warning`, as „Mag nie robi toporków, więc tej mapy nie rozwiąże.”, from what the character can do and not from the name of its archetype."
  for (const item of ["stoneHatchet", "fiberCap", "rope"]) {
    assert.equal(couldEverMake(item, CRAFTSMAN, "forest"), true, item);
    assert.equal(couldEverMake(item, MAGE, "forest"), false, item);
  }
});

test("the list of predispositions decides and not the archetype's name", () => {
  assert.equal(couldEverMake("stoneHatchet", ["toolCrafting"], "forest"), true);
  assert.equal(
    couldEverMake("stoneHatchet", ["weaponCrafting"], "forest"),
    false,
  );
});

test("a skill the map suppresses counts as if the character lacked it, and on another map it stays", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype"
  withLaidMap("forest", { suppresses: ["toolCrafting"] }, () => {
    assert.equal(couldEverMake("stoneHatchet", CRAFTSMAN, "forest"), false);
    assert.equal(couldEverMake("fiberCap", CRAFTSMAN, "forest"), true);
    assert.equal(couldEverMake("stoneHatchet", CRAFTSMAN, "forestEdge"), true);
  });
});

test("an item no skill grows is open to every list of predispositions, the empty one too", () => {
  assert.equal(couldEverMake("stick", [], "forest"), true);
});
