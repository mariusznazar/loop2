// The sentences of a map name no animal that does not attack there.
import assert from "node:assert/strict";
import { test } from "node:test";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";

/** Every form in which a sentence of the game could name each creature, by the Polish declension. */
const names = {
  wolf: [
    "wilk",
    "wilka",
    "wilkowi",
    "wilkiem",
    "wilku",
    "wilki",
    "wilków",
    "wilkom",
    "wilkami",
    "wilkach",
  ],
  fox: [
    "lis",
    "lisa",
    "lisowi",
    "lisem",
    "lisie",
    "lisy",
    "lisów",
    "lisom",
    "lisami",
    "lisach",
  ],
  bear: [
    "niedźwiedź",
    "niedźwiedzia",
    "niedźwiedziowi",
    "niedźwiedziem",
    "niedźwiedziu",
    "niedźwiedzie",
    "niedźwiedzi",
    "niedźwiedziom",
    "niedźwiedziami",
    "niedźwiedziach",
  ],
};

/** Whether the sentence holds one of the forms as a whole word, so that „listy” names no fox. */
const namesOneOf = (sentence, forms) =>
  new RegExp(`(?<!\\p{L})(${forms.join("|")})(?!\\p{L})`, "iu").test(sentence);

test("no sentence of a map with an attacker names a creature that does not attack there", () => {
  assert.deepEqual(
    Object.keys(names).sort(),
    Object.keys(CREATURES).sort(),
    "precondition: the forms of every creature stand in this test",
  );
  const attacked = Object.entries(MAPS).filter(
    ([, map]) => map.attackers !== undefined,
  );
  assert.ok(attacked.length > 0, "precondition: some map has an attacker");
  for (const [mapId, map] of attacked) {
    const attackers = map.attackers.map(({ id }) => id);
    for (const [creature, forms] of Object.entries(names)) {
      if (attackers.includes(creature)) continue;
      for (const key of ["solvingText", "goalText", "completionText"])
        assert.ok(
          !namesOneOf(map[key], forms),
          `${mapId} ${key} names the ${creature}, which does not attack there: ${map[key]}`,
        );
    }
  }
});
