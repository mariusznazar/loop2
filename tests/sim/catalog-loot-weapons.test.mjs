// The catalog's loot of a beaten wolf and a beaten bear, and its three weapons: the stone knife, the spear
// and the fang knife. Each gives a gain over the weapon it is measured against (D-144, D-145, D-478,
// Foundation entries rows 9 and 11), the first beaten attack of a creature reveals what its loot is
// (D-121, D-128), and the recipes and the marks of the rows say what the data hold (D-456, D-469). The
// numbers D-478 leaves free are compared and not written out.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { discover } from "../../dist/browser/sim/understanding.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";
import {
  completeUnderstanding,
  fullUnderstanding,
  newKnowingGame,
} from "./understanding-fixture.mjs";

// The items the beaten creatures reveal, and so the Understanding of a new game lacks them.
const BEATEN_ITEMS = [
  "wolfHide",
  "wolfFang",
  "bearFur",
  "wolfCarcass",
  "bearCarcass",
  "meat",
  "driedMeat",
  "fangKnife",
  "leatherTunic",
  "furTunic",
  "hideShield",
];
const KICK = programFromRules({
  condition: { kind: "always" },
  action: { kind: "kick" },
});
// The generator state of a hit of an attack, as the encounter tests use it.
const HIT = 35;

/** A sent character on Las — wataha (forestPack), whose Understanding is `understanding`. */
function sent(understanding) {
  const game = setProgram(
    createCharacter(
      { ...newKnowingGame(), solvedMaps: ["forest", "forestDeep"] },
      "Ala",
    ).state,
    KICK,
  ).state;
  const state = send(game, { mapId: "forestPack", characterId: 1 }, 1000).state;
  return { ...state, understanding };
}

/** The map run one minute before the wolf attacks, the explore that the attack interrupts. */
function beforeAttack(understanding) {
  const state = sent(understanding);
  return {
    ...state,
    run: {
      ...state.run,
      minute: 180,
      attackRandom: HIT,
      current: {
        activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
        startMinute: 175,
        endMinute: 195,
        stepTo: null,
      },
    },
  };
}

function discoveredItems(events) {
  return events
    .filter((event) => event.kind === "discovered")
    .flatMap((event) => event.items);
}

test("the loot of the beaten creatures and the three weapons are rows of the data with their names and icons", () => {
  // decision: D-121 "The first beaten attack of a wolf (D-128) brings the wolf's skin and fang, the fang knife, the leather tunic and the hide shield, and the first beaten attack of a bear the bear's fur and the fur tunic"
  assert.deepEqual(
    {
      name: ITEMS.wolfHide.name,
      icon: ITEMS.wolfHide.icon,
      keeping: ITEMS.wolfHide.keeping,
    },
    { name: "skóra wilka", icon: "wolf-hide", keeping: "counted" },
  );
  assert.deepEqual(
    {
      name: ITEMS.wolfFang.name,
      icon: ITEMS.wolfFang.icon,
      keeping: ITEMS.wolfFang.keeping,
    },
    { name: "kieł wilka", icon: "wolf-fang", keeping: "counted" },
  );
  assert.deepEqual(
    {
      name: ITEMS.bearFur.name,
      icon: ITEMS.bearFur.icon,
      keeping: ITEMS.bearFur.keeping,
    },
    { name: "futro niedźwiedzia", icon: "bear-fur", keeping: "counted" },
  );
  assert.deepEqual(
    {
      name: ITEMS.stoneKnife.name,
      icon: ITEMS.stoneKnife.icon,
      keeping: ITEMS.stoneKnife.keeping,
    },
    { name: "kamienny nóż", icon: "stone-knife", keeping: "piece-by-piece" },
  );
  assert.deepEqual(
    {
      name: ITEMS.spear.name,
      icon: ITEMS.spear.icon,
      keeping: ITEMS.spear.keeping,
    },
    { name: "włócznia", icon: "spear", keeping: "piece-by-piece" },
  );
  assert.deepEqual(
    {
      name: ITEMS.fangKnife.name,
      icon: ITEMS.fangKnife.icon,
      keeping: ITEMS.fangKnife.keeping,
    },
    { name: "nóż z kła", icon: "fang-knife", keeping: "piece-by-piece" },
  );
});

test("the loot fits no slot and the three weapons fit the main hand", () => {
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick, the club, the stone knife, the spear and the fang knife"
  // decision: D-456 "The data of each item name the place it fits."
  for (const id of ["wolfHide", "wolfFang", "bearFur"]) {
    assert.equal(ITEMS[id].fits, undefined, id);
  }
  for (const id of ["stoneKnife", "spear", "fangKnife"]) {
    assert.equal(ITEMS[id].fits, "mainHand", id);
    assert.ok(ITEMS[id].weapon, `${id} is a weapon, a target of „Uderz”`);
  }
});

test("the stone knife is weaker than the club and wears slower, the spear is stronger and wears faster, the fang knife beats the stone knife in both numbers", () => {
  // decision: D-478 "The stone knife wears more slowly than the club, the spear deals more damage than the club, and the"
  const club = ITEMS.club.weapon;
  assert.ok(ITEMS.stoneKnife.weapon.damage < club.damage);
  assert.ok(ITEMS.stoneKnife.weapon.blows > club.blows);
  assert.ok(ITEMS.spear.weapon.damage > club.damage);
  assert.ok(ITEMS.spear.weapon.blows < club.blows);
  assert.ok(ITEMS.fangKnife.weapon.damage > ITEMS.stoneKnife.weapon.damage);
  assert.ok(ITEMS.fangKnife.weapon.blows > ITEMS.stoneKnife.weapon.blows);
});

test("the spear is bound with rope, mended with rope like the club, and the knives have neither mark", () => {
  // decision: D-145 "The bought branch „Naprawa” of „Wytwarzanie broni” opens „Napraw — {rzecz}”, whose targets are the items the game's data mark for a repair with rope, the club and the spear and not the stick or a knife."
  assert.equal(ITEMS.spear.binding, true);
  assert.deepEqual(ITEMS.spear.repair, ITEMS.club.repair);
  assert.deepEqual(ITEMS.spear.repair, {
    uses: { item: "rope", count: 1 },
    blows: 10,
  });
  for (const id of ["stoneKnife", "fangKnife"]) {
    assert.equal(ITEMS[id].binding, undefined, id);
    assert.equal(ITEMS[id].repair, undefined, id);
  }
});

test("a row carrying the mark of binding is a weapon kept piece by piece, so no counted kind is bound", () => {
  // decision: D-469 "The data mark for binding (D-562) only a weapon kept piece by piece."
  for (const [id, row] of Object.entries(ITEMS)) {
    if (row.binding === true) {
      assert.equal(row.keeping, "piece-by-piece", id);
      assert.ok(row.weapon, `${id} carries the mark of binding as a weapon`);
    }
  }
  const counted = { ...ITEMS.wolfHide, binding: true };
  assert.equal(counted.keeping, "counted");
  assert.equal(counted.binding, true);
});

test("the recipes make the stone knife from stone, the spear from a stick, a stone and a rope, and the fang knife from a fang", () => {
  assert.deepEqual(
    ITEMS.stoneKnife.recipe.uses.map((use) => use.item),
    ["stone"],
  );
  assert.deepEqual(ITEMS.spear.recipe.uses, [
    { item: "stick", count: 1 },
    { item: "stone", count: 1 },
    { item: "rope", count: 1 },
  ]);
  assert.deepEqual(ITEMS.fangKnife.recipe.uses, [
    { item: "wolfFang", count: 1 },
  ]);
});

test("the weapons and their repairs grow the tree of weapons, the toporek, its sharpening, the flint, the rope and the things of extraction the tree of tools, and the garments and the shield the tree of clothing, the patching of each garment with it", () => {
  // decision: D-479 "The making and the use of an item grow the character skill of its kind"
  // decision: D-479 "The making of the rope, the making of the item that raises the backpack's height (D-64) and the repair of a weapon with a rope grow one of those three skills, as the game's data give"
  // decision: D-561 "„Naostrz” grows „Wytwarzanie narzędzi” and „Załataj” grows „Wytwarzanie ubrań”"
  // decision: D-561 "Outside combat it patches the piece the character wears in the place of that clothing"
  // decision: D-469 "The flint is a tool kept piece by piece as the hatchet is: its making grows „Wytwarzanie narzędzi”"
  assert.deepEqual(SKILLS.weaponCrafting.grownBy, [
    { action: "craft", item: "club" },
    { action: "repair", item: "club" },
    { action: "craft", item: "stoneKnife" },
    { action: "craft", item: "spear" },
    { action: "craft", item: "fangKnife" },
    { action: "repair", item: "spear" },
  ]);
  assert.deepEqual(SKILLS.toolCrafting.grownBy, [
    { action: "craft", item: "rope" },
    { action: "craft", item: "stoneHatchet" },
    { action: "sharpen", item: "stoneHatchet" },
    { action: "sharpen", item: "pickaxe" },
    { action: "sharpen", item: "ironPickaxe" },
    { action: "craft", item: "flint" },
    { action: "craft", item: "hideCarrier" },
    { action: "craft", item: "pickaxe" },
    { action: "craft", item: "whetstone" },
  ]);
  assert.deepEqual(SKILLS.clothingCrafting.grownBy, [
    { action: "craft", item: "fiberCap" },
    { action: "craft", item: "fiberTunic" },
    { action: "craft", item: "fiberLeggings" },
    { action: "craft", item: "leatherTunic" },
    { action: "craft", item: "furTunic" },
    { action: "craft", item: "hideShield" },
    { action: "patch", item: "fiberCap" },
    { action: "patch", item: "fiberTunic" },
    { action: "patch", item: "fiberLeggings" },
    { action: "patch", item: "leatherTunic" },
    { action: "patch", item: "furTunic" },
  ]);
});

test("the first beaten wolf reveals the skin, the fang, the fang knife, the leather tunic and the hide shield, in the minute its turns resolve, in a manual map run", () => {
  // decision: D-121 "The first beaten attack of a wolf (D-128) brings the wolf's skin and fang, the fang knife, the leather tunic and the hide shield, and the first beaten attack of a bear the bear's fur and the fur tunic"
  // decision: D-128 "The first beaten attack of a creature is such a kind too, read in the game minute in which the turns of its encounter resolve, whether or not the backpack had room for what the attack leaves (D-480)"
  // decision: D-249 "A map run of an earning loop discovers nothing: the Understanding and the program stay as they stand, game time goes on, and the game writes no program rule at a discovery, and the player discovers what the character met in a manual map run"
  const understanding = {
    ...fullUnderstanding(),
    items: fullUnderstanding().items.filter((id) => !BEATEN_ITEMS.includes(id)),
  };
  const result = advanceMinutes(beforeAttack(understanding), 10);
  const ended = result.events.find((event) => event.kind === "combatEnded");
  assert.equal(ended.outcome, "creatureDefeated");
  assert.deepEqual(discoveredItems(result.events), [
    "wolfHide",
    "wolfFang",
    "wolfCarcass",
    "meat",
    "driedMeat",
    "fangKnife",
    "leatherTunic",
    "hideShield",
  ]);
  assert.equal(result.state.run.minute, 186);
});

test("a wolf beaten when its items are all known reveals no item", () => {
  // decision: D-128 "The first beaten attack of a creature is such a kind too, read in the game minute in which the turns of its encounter resolve, whether or not the backpack had room for what the attack leaves (D-480)"
  const result = advanceMinutes(beforeAttack(fullUnderstanding()), 10);
  const ended = result.events.find((event) => event.kind === "combatEnded");
  assert.equal(ended.outcome, "creatureDefeated");
  assert.deepEqual(discoveredItems(result.events), []);
});

test("the first beaten bear reveals its fur and the fur tunic, and no minute before the turns resolve reveals them", () => {
  // decision: D-121 "The first beaten attack of a wolf (D-128) brings the wolf's skin and fang, the fang knife, the leather tunic and the hide shield, and the first beaten attack of a bear the bear's fur and the fur tunic"
  // The reveal is read from the minute the fight resolves beaten, as the simulation reads it.
  const { run } = newMapRun(MAPS.forestDeep, 3, programFromRules(), {
    mapId: "forestDeep",
    characterId: 1,
  });
  const understanding = completeUnderstanding({ creatures: ["bear"] });
  const resolved = {
    ...run,
    lastCombat: {
      creatureId: "bear",
      attackMinute: run.minute,
      resolveMinute: run.minute + 5,
      result: { outcome: "creatureDefeated" },
    },
  };
  const beaten = discover(understanding, run, resolved, [
    { kind: "combatEnded", minute: run.minute, outcome: "creatureDefeated" },
  ]);
  assert.deepEqual(beaten.revealed.items, [
    "bearFur",
    "bearCarcass",
    "meat",
    "driedMeat",
    "furTunic",
  ]);
  const unbeaten = discover(understanding, run, resolved, []);
  assert.deepEqual(unbeaten?.revealed.items ?? [], []);
});
