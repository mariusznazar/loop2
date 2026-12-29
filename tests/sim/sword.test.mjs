// The sword, „miecz” (D-996): its row of the data with the place of its recipe, what a strike, a throw,
// „Załóż” and „Wielka odnowa” do with it, and that „Napraw” and „Odnów” do not take it. Every number
// below is written out by hand: it deals 18 and withstands 40 blows, so a throw deals 54, and the bear
// starts with 70 health.
import assert from "node:assert/strict";
import { test } from "node:test";
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { checkProgram } from "../../dist/browser/sim/program-check.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";

const ALWAYS = { kind: "always" };
const rules = (...actions) =>
  programFromRules(...actions.map((action) => ({ condition: ALWAYS, action })));

const sword = (wear = 0) => ({
  kind: "sword",
  numbers: { damage: 18, blows: 40 },
  wear,
});

/** A run of forest at its start: `hand` in the main hand and the pieces `pack` in the backpack. */
function carrying(program, { hand = null, pack = [], skills = {} } = {}) {
  const { run } = newMapRun(
    MAPS.forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    { skills },
  );
  const { gear, gearPieces, backpack } = run.character;
  return {
    ...run,
    body: { ...run.body, health: 500 },
    character: {
      ...run.character,
      gear: { ...gear, mainHand: hand?.kind ?? null },
      gearPieces: { ...gearPieces, mainHand: hand },
      backpack: { ...backpack, sword: pack.length },
      backpackPieces: [...pack],
    },
  };
}

const bearFight = (program, fields) =>
  resolveCombat(carrying(program, fields), "bear", program);

test("the sword is a weapon kept piece by piece, made of 6 ores and 1 rope in 40 minutes at a furnace and revealed by its first lighting", () => {
  // decision: D-996 "The sword, „miecz”, is a weapon kept piece by piece (D-469) that either archetype holds in the main hand (D-456), made of 6 ores and one rope in 40 game minutes at a burning furnace alone (D-994)."
  // decision: D-996 "Its data give the damage 18, with an interval 4 wide and a bonus of 1, and 40 blows, with an interval 6 wide and a bonus of 2, both drawn as D-472 gives by the level of „Praca przy piecu”."
  // decision: D-995 "„Przekuj — miecz” turns a sword of the backpack that has lost at least half of its blows into 3 ores in 20 game minutes"
  // decision: D-469 "The sword is kept piece by piece too, and the data mark it neither for repair nor for binding, sharpening or patching (D-996)."
  const { description, group, ...row } = ITEMS.sword;
  assert.equal(typeof description, "string");
  assert.equal(group, "weapons");
  assert.deepEqual(row, {
    name: "miecz",
    gender: "masculine",
    accusative: "miecz",
    instrumental: "mieczem",
    genitive: "miecza",
    plural: { few: "miecze", many: "mieczy" },
    icon: "broadsword",
    iconTitle: "Broadsword icon",
    revealedBy: { kind: "furnaceLit" },
    keeping: "piece-by-piece",
    recipe: {
      uses: [
        { item: "ore", count: 6 },
        { item: "rope", count: 1 },
      ],
      minutes: 40,
      workplace: "furnace",
    },
    fits: "mainHand",
    weapon: { damage: 18, blows: 40 },
    enchantable: true,
    reforge: { returns: { item: "ore", count: 3 } },
    drawn: {
      damage: { width: 4, bonus: 1 },
      blows: { width: 6, bonus: 2 },
    },
  });
});

test("the recipes of the sword, the breastplate and the iron pickaxe alone name a place of work", () => {
  // Catches another making tied to the furnace.
  const placed = Object.entries(ITEMS)
    .filter(([, item]) => item.recipe?.workplace !== undefined)
    .map(([id]) => id);
  assert.deepEqual(placed, ["sword", "breastplate", "ironPickaxe"]);
});

test("a strike with the sword deals its damage and uses one blow", () => {
  // decision: D-144 "„Uderz” names the sword too (D-996)."
  const result = bearFight(rules({ kind: "strike", item: "sword" }), {
    hand: sword(),
  });
  const [first] = result.exchanges;
  assert.equal(first.characterAction.damage, 18);
  assert.equal(first.characterAction.creatureHealth, 52);
  assert.equal(result.gearPieces.mainHand.kind, "sword");
});

test("a thrown sword deals three times its damage and is gone", () => {
  // decision: D-996 "„Uderz”, „Załóż”, „Rzuć”, „Wielka odnowa” and the enchantings of a weapon (D-792) act on the sword as on every other weapon."
  // decision: D-774 "The sword is a weapon kept piece by piece (D-996) and is thrown by the same rules."
  const skills = {
    oneHandedCombat: { practice: 550, ranks: { weaponThrow: 1 } },
  };
  const result = bearFight(rules({ kind: "throwWeapon", item: "sword" }), {
    hand: sword(),
    skills,
  });
  assert.equal(result.exchanges[0].characterAction.damage, 54);
  assert.equal(result.exchanges[0].characterAction.creatureHealth, 16);
  assert.equal(result.gearPieces.mainHand, null);
});

test("„Załóż” takes the sword from the backpack into the main hand", () => {
  // decision: D-996 "„Uderz”, „Załóż”, „Rzuć”, „Wielka odnowa” and the enchantings of a weapon (D-792) act on the sword as on every other weapon."
  const result = bearFight(rules({ kind: "equip", item: "sword" }), {
    pack: [sword(3)],
  });
  assert.equal(result.gear.mainHand, "sword");
  assert.deepEqual(result.gearPieces.mainHand, sword(3));
  assert.equal(result.backpack.sword, 0);
});

test("„Wielka odnowa” ends a sword of 39 of 40 blows at 20", () => {
  // decision: D-996 "„Uderz”, „Załóż”, „Rzuć”, „Wielka odnowa” and the enchantings of a weapon (D-792) act on the sword as on every other weapon."
  const skills = {
    renewSpell: { practice: 80, ranks: { greatRenewing: 1 } },
  };
  const program = programFromRules();
  const run = carrying(program, { hand: sword(39), skills });
  const after = stepMinute(
    {
      ...run,
      natureEnergy: 50,
      current: {
        activity: ruleActivity({ kind: "greatRenewal" }),
        startMinute: run.minute - 39,
        endMinute: run.minute + 1,
        stepTo: null,
      },
    },
    MAPS.forest,
    program,
  ).run;
  assert.equal(after.character.gearPieces.mainHand.wear, 20);
});

test("„Napraw” and „Odnów” do not take the sword", () => {
  // decision: D-996 "„Napraw”, „Odnów” and the branches of „Wytwarzanie broni”, „Mocne wiązanie”, „Ostra krawędź” and „Sprawne ręce” included, do nothing to it."
  for (const kind of ["repair", "renew"]) {
    assert.equal(itemTargets(kind).includes("sword"), false, kind);
    assert.throws(
      () => checkProgram(rules({ kind, item: "sword" }), null),
      /sword/,
      kind,
    );
  }
});
