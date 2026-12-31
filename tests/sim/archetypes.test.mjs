import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";

// The archetypes beside the mage, the cook and the craftsman: the name, the word the game's sentences
// stand each by, its flag of nature energy, its icon and its predispositions, which hold no spell
// (D-175, D-541).

test("the mage stands in the game's sentences as „mag” and has nature energy", () => {
  assert.ok(ARCHETYPES.elementalMage, "the mage is in the data");
  assert.equal(ARCHETYPES.elementalMage.word, "mag");
  assert.equal(ARCHETYPES.elementalMage.hasNatureEnergy, true);
});

test("the craftsman is named „Rzemieślnik” and stands in the sentences as „rzemieślnik”", () => {
  assert.ok(ARCHETYPES.craftsman, "the craftsman is in the data");
  assert.equal(ARCHETYPES.craftsman.name, "Rzemieślnik");
  assert.equal(ARCHETYPES.craftsman.word, "rzemieślnik");
});

test("the craftsman has no nature energy, so it has no spell and pays nothing for one", () => {
  // decision: D-175 "A character without nature energy has no spells and pays nothing for them"
  assert.ok(ARCHETYPES.craftsman, "the craftsman is in the data");
  assert.equal(ARCHETYPES.craftsman.hasNatureEnergy, false);
});

test("the craftsman's data name its own icon", () => {
  assert.ok(ARCHETYPES.craftsman, "the craftsman is in the data");
  assert.equal(ARCHETYPES.craftsman.icon, "craftsman");
});

test("the craftsman's predispositions are the fourteen skills of its work, and no spell", () => {
  // decision: D-175 "A character without nature energy has no spells and pays nothing for them"
  assert.ok(ARCHETYPES.craftsman, "the craftsman is in the data");
  assert.deepEqual([...ARCHETYPES.craftsman.predispositions].sort(), [
    "campfireCrafting",
    "clothingCrafting",
    "dodging",
    "eating",
    "exploration",
    "extraction",
    "fireStriking",
    "furnaceWork",
    "kicking",
    "oneHandedCombat",
    "smallItemGathering",
    "tending",
    "toolCrafting",
    "weaponCrafting",
  ]);
  for (const skill of ARCHETYPES.craftsman.predispositions) {
    assert.ok(
      !skill.endsWith("Spell"),
      `the craftsman holds the spell ${skill}`,
    );
  }
});

// The order decides which archetype a reason „robi to …” names first (D-310).
test("the data hold the mage, the cook and the craftsman in this order", () => {
  assert.deepEqual(Object.keys(ARCHETYPES), [
    "elementalMage",
    "cook",
    "craftsman",
  ]);
});

test("the cook is named „Kucharz”, stands in the sentences as „kucharz” and has no nature energy", () => {
  assert.ok(ARCHETYPES.cook, "the cook is in the data");
  assert.equal(ARCHETYPES.cook.name, "Kucharz");
  assert.equal(ARCHETYPES.cook.word, "kucharz");
  assert.equal(ARCHETYPES.cook.hasNatureEnergy, false);
});

test("the cook's icon is the file named after the cook", () => {
  assert.ok(ARCHETYPES.cook, "the cook is in the data");
  assert.equal(ARCHETYPES.cook.icon, "cook");
});

test("the cook's predispositions are the eight skills of survival, the cooking and the dressing, with no spell and no striking of a fire", () => {
  // decision: D-479 "„Gotowanie” stands among the predispositions of the cook"
  assert.ok(ARCHETYPES.cook, "the cook is in the data");
  assert.deepEqual([...ARCHETYPES.cook.predispositions].sort(), [
    "campfireCrafting",
    "cooking",
    "dodging",
    "dressing",
    "eating",
    "exploration",
    "kicking",
    "oneHandedCombat",
    "smallItemGathering",
    "tending",
  ]);
});

test("the meeting of the cook brings it into the Understanding", () => {
  // decision: D-541 "The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands"
  assert.ok(ARCHETYPES.cook, "the cook is in the data");
  assert.deepEqual(ARCHETYPES.cook.revealedBy, {
    kind: "met",
    archetype: "cook",
  });
});
