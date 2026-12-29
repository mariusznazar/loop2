import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";

// The archetypes beside the mage, the cook and the craftsman: the name, the word the game's sentences
// stand each by, its flag of nature energy, its icon and its predispositions, which hold no spell
// (D-175, D-541).

test("the mage stands in the game's sentences as „mag” and has nature energy", () => {
  // decision: D-289 "In a map run an action or a target that the archetype of the map run's character does not teach stands greyed with „robi to {archetyp}”, {archetyp} being the word by which the archetype that teaches it stands in the game's sentences, as „robi to mag”, and that reason stands before every other reason of the cell."
  assert.ok(ARCHETYPES.elementalMage, "the mage is in the data");
  assert.equal(ARCHETYPES.elementalMage.word, "mag");
  assert.equal(ARCHETYPES.elementalMage.hasNatureEnergy, true);
});

test("the craftsman is named „Rzemieślnik” and stands in the sentences as „rzemieślnik”", () => {
  // decision: D-122 "At the discovery of an archetype (D-541) the band says „Poznano: {archetyp}.”, {archetyp} being the word by which that archetype stands in the game's sentences, such as „Poznano: rzemieślnik.”."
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

test("the cook's icon is the chef's toque of game-icons.net, with its title", () => {
  assert.ok(ARCHETYPES.cook, "the cook is in the data");
  assert.equal(ARCHETYPES.cook.icon, "chef-toque");
  assert.equal(ARCHETYPES.cook.iconTitle, "Chef toque icon");
});

test("the cook's predispositions are the eight skills of survival and the cooking, with no spell and no striking of a fire", () => {
  // decision: D-479 "„Gotowanie” stands among the predispositions of the cook alone and not among those of the mage or the craftsman, while eating a dish grows „Jedzenie”, as eating anything does."
  assert.ok(ARCHETYPES.cook, "the cook is in the data");
  assert.deepEqual([...ARCHETYPES.cook.predispositions].sort(), [
    "campfireCrafting",
    "cooking",
    "dodging",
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
