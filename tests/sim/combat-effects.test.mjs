// The end of an effect over turns in combat (D-140) where the fight ends in its turn. Every expected
// number is written out by hand: the wolf has 24 health, bites for 4 and leaps for 10, „Żar” costs 15
// nature energy and burns 3 a turn for 4 turns, and the turns of the character after it pass with no
// action. The last case gives „Kopnij” an effect in its row of the data, against a fox of no defence.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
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

test("an action that is no spell leaves the effect its row of the data gives, for that many turns of the creature", (t) => {
  // decision: D-580 "The offensive spells of the mage differ by the effects they leave on the creature or on the character for the number of the creature's turns the game's data give, not by their damage alone, and such an effect is a mechanism of combat that any combat action may use."
  const program = programFromRules({
    condition: { kind: "always" },
    action: { kind: "kick" },
  });
  const { run } = newMapRun(MAPS.forest, 1, program, {
    mapId: "forest",
    characterId: 1,
  });
  const { combat } = ACTIONS.kick;
  t.after(() => {
    ACTIONS.kick.combat = combat;
  });
  const blows = (turns) => {
    const leaves = { kind: "stun", turns, recast: "refused" };
    ACTIONS.kick.combat = { ...combat, leaves };
    return resolveCombat(run, "fox", program)
      .exchanges.slice(0, 4)
      .map(({ creatureAction }) => creatureAction.damage ?? "lost");
  };

  // The blow announced in the round of the kick still falls, and the kick is refused while it lasts.
  assert.deepEqual(blows(1), [4, "lost", 10, "lost"]);
  assert.deepEqual(blows(2), [4, "lost", "lost", 10]);
});
