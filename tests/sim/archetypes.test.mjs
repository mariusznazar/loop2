import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";

// The craftsman is the second archetype: its name, the word the game's sentences stand it by, its
// flag of nature energy and its fourteen predispositions, which hold no spell (D-175, D-541).

test("the mage stands in the game's sentences as „mag” and has nature energy", () => {
  // decision: D-175 "Each spell costs the mage nature energy"
  assert.ok(ARCHETYPES.elementalMage, "the mage is in the data");
  assert.equal(ARCHETYPES.elementalMage.word, "mag");
  assert.equal(ARCHETYPES.elementalMage.hasNatureEnergy, true);
});

test("the craftsman is named „Rzemieślnik” and stands in the sentences as „rzemieślnik”", () => {
  // decision: D-541 "The mage stands in the Understanding from the start of a new game"
  assert.ok(ARCHETYPES.craftsman, "the craftsman is in the data");
  assert.equal(ARCHETYPES.craftsman.name, "Rzemieślnik");
  assert.equal(ARCHETYPES.craftsman.word, "rzemieślnik");
});

test("the craftsman has no nature energy, so it has no spell and pays nothing for one", () => {
  // decision: D-175 "A character without nature energy has no spells and pays nothing for them"
  assert.ok(ARCHETYPES.craftsman, "the craftsman is in the data");
  assert.equal(ARCHETYPES.craftsman.hasNatureEnergy, false);
});

test("the craftsman's icon is the anvil of game-icons.net, with its title, not the hammer", () => {
  // decision: D-27 "The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose, kept in `assets/icons/`"
  assert.ok(ARCHETYPES.craftsman, "the craftsman is in the data");
  assert.equal(ARCHETYPES.craftsman.icon, "anvil");
  assert.equal(ARCHETYPES.craftsman.iconTitle, "Anvil icon");
});

test("the craftsman's predispositions are the fourteen skills of its work, and no spell", () => {
  // decision: D-175 "A character without nature energy has no spells and pays nothing for them"
  // decision: D-479 "The making and the use of an item grow the character skill of its kind — food „Jedzenie”, healing „Opatrywanie małych ran”, fuel „Wytwarzanie ogniska” and the use of a weapon „Walka bronią jednoręczną” — and the making of weapons, of tools and of clothing grows three character skills, one for each of these kinds, which stand among the predispositions of the craftsman and not of the mage."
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
