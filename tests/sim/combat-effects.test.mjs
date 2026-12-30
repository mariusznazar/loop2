// The end of an effect over turns in combat (D-140) where the fight ends in its turn. Every expected
// number is written out by hand: the wolf has 24 health, bites for 4 and leaps for 10, „Żar” costs 15
// nature energy and burns 3 a turn for 4 turns, and the turns of the character after it pass with no
// action.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

/** A fight with a wolf of a character at `health` whose 15 nature energy pays one „Żar”. */
function fight(health) {
  const program = programFromRules({
    condition: { kind: "always" },
    action: { kind: "ember" },
  });
  const { run } = newMapRun(MAPS.forest, 1, program, {
    mapId: "forest",
    characterId: 1,
  });
  const body = { ...run.body, health };
  return resolveCombat({ ...run, natureEnergy: 15, body }, "wolf", program);
}

const fourthFire = (result) => result.exchanges[3].creatureEffects;

test("a creature's blow that ends the fight ends no effect", () => {
  // The wolf's four blows of 4, 10, 4 and 10 take the character at 28 health in the last turn of the
  // fire. Catches `ends` set in a turn the creature's blow ended the fight.
  const killed = fight(28);

  assert.equal(killed.outcome, "characterDied");
  assert.equal(killed.exchanges.length, 4);
  assert.deepEqual(fourthFire(killed), {
    burn: { damage: 3, creatureHealth: 12, ends: false },
  });
  assert.deepEqual(fourthFire(fight(100)), {
    burn: { damage: 3, creatureHealth: 12, ends: true },
  });
});
