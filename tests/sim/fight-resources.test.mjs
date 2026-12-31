import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import {
  characterFightPool,
  creatureFightPool,
  fightCost,
} from "../../dist/browser/sim/fight-resources.js";

test("a mage fights with the nature energy it has, which does not come back in a round", () => {
  // decision: D-1260 "An action of a fight uses up one resource of the character, which the data of its archetype name: a mage nature energy, every other archetype stamina."
  assert.equal(ARCHETYPES.elementalMage.resource, "natureEnergy");
  assert.deepEqual(characterFightPool(true, 37), {
    resource: "natureEnergy",
    max: 100,
    start: 37,
    regain: 0,
  });
});

test("every other archetype fights with a full stamina that gets 20 back a round", () => {
  // decision: D-1260 "An action of a fight uses up one resource of the character, which the data of its archetype name: a mage nature energy, every other archetype stamina."
  assert.equal(ARCHETYPES.cook.resource, "stamina");
  assert.equal(ARCHETYPES.craftsman.resource, "stamina");
  assert.deepEqual(characterFightPool(false, 37), {
    resource: "stamina",
    max: 100,
    start: 100,
    regain: 20,
  });
});

test("each action of a fight costs its own amount of each resource", () => {
  // decision: D-175 "In a fight „Uderz”, „Rzuć” and „Odskocz” take a mage's nature energy too, at costs of their own that are lower than their costs in stamina (D-1260)."
  const rows = [
    [{ kind: "strike", item: "stick" }, 40, 4],
    [{ kind: "throwWeapon", item: "spear" }, 40, 4],
    [{ kind: "dodge" }, 10, 5],
    [{ kind: "kick" }, 0, 0],
    [{ kind: "equip", item: "stick" }, 0, 0],
    [{ kind: "pressure", item: "bandage" }, 0, 0],
  ];
  for (const [action, stamina, natureEnergy] of rows) {
    assert.equal(fightCost(action, false, {}), stamina, action.kind);
    assert.equal(fightCost(action, true, {}), natureEnergy, action.kind);
  }
});

test("a spell costs a mage its price in nature energy, less the bought ranks of its branch", () => {
  const spark = { kind: "spark" };
  assert.equal(fightCost(spark, true, {}), 10);
  const cheaper = {
    sparkSpell: { practice: 70, ranks: { cheaperSpark: 2 } },
  };
  assert.equal(fightCost(spark, true, cheaper), 4);
});

test("the dodge of the character succeeds with a chance of 70 in 100", () => {
  assert.equal(ACTIONS.dodge.dodgeChance, 70);
});

test("the wolf dodges a strike and a kick with its stamina, and gets all of it back a round", () => {
  assert.deepEqual(CREATURES.wolf.defence, {
    kind: "dodge",
    chance: 30,
    against: ["strike", "kick"],
    stamina: { max: 30, cost: 30, regain: 30 },
  });
  assert.deepEqual(creatureFightPool("wolf"), {
    max: 30,
    start: 30,
    cost: 30,
    regain: 30,
  });
});

test("the bear counterattacks a strike and a kick, and can at most every other round", () => {
  assert.deepEqual(CREATURES.bear.defence, {
    kind: "counterattack",
    damage: 15,
    against: ["strike", "kick"],
    strikesBackAt: ["strike"],
    stamina: { max: 100, cost: 100, regain: 50 },
  });
  assert.deepEqual(creatureFightPool("bear"), {
    max: 100,
    start: 100,
    cost: 100,
    regain: 50,
  });
});

test("the fox has no defence, and no key that says so", () => {
  assert.equal(Object.hasOwn(CREATURES.fox, "defence"), false);
  assert.equal(creatureFightPool("fox"), null);
});
