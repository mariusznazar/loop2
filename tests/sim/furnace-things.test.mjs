// The iron pickaxe, „żelazny kilof”, and the breastplate, „napierśnik”: their rows of the data, that
// they are made only at a burning furnace and revealed by the lighting of one, the numbers of a piece
// of each, how the pickaxe is sharpened and both are reforged, and that their pieces outlast a save.
// Every number is written out by hand. The effects of the armour in combat and warmth are elsewhere.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { reforged } from "../../dist/browser/sim/furnace.js";
import { offsetToAxial, sameHex } from "../../dist/browser/sim/hex.js";
import { sharpened } from "../../dist/browser/sim/mending.js";
import {
  drawPiece,
  takesEnchantment,
  wearLimit,
} from "../../dist/browser/sim/pieces.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import { pickActivity, stepMinute } from "../../dist/browser/sim/run.js";
import { newGame, withSaveTime } from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import {
  discover,
  newUnderstanding,
} from "../../dist/browser/sim/understanding.js";
import { laidRun } from "./order-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";

const withFurnace = { ...MAPS.forest, furnace: { col: 2, row: 1 } };
const furnaceAt = offsetToAxial(2, 1);
const IDLE = programFromRules();

const ironPickaxe = (wear = 0) => ({
  kind: "ironPickaxe",
  numbers: { uses: 50 },
  wear,
});
const breastplate = (wear = 0) => ({
  kind: "breastplate",
  numbers: { reduction: 2, insulation: 10, blows: 40 },
  wear,
});

/** A run of a craftsman holding `items` and `pieces`, on the furnace of the map or beside it. */
function at({ minutesLeft, here = furnaceAt, items = {}, pieces = [], gear }) {
  const run = laidRun({
    map: withFurnace,
    items,
    backpackPieces: pieces,
    gearPieces: gear,
  });
  return {
    ...run,
    furnace: { ...run.furnace, minutesLeft },
    character: { ...run.character, at: here },
  };
}

/** The run after it picks the making of `item` and carries it to its end, with the minutes it took. */
function made(run, item) {
  const program = programFromRules({
    condition: { kind: "always" },
    action: { kind: "craft", item },
  });
  let current = pickActivity(run, program).run;
  const { startMinute, endMinute } = current.current;
  while (current.minute < endMinute)
    current = stepMinute(current, withFurnace, IDLE).run;
  return { run: current, minutes: endMinute - startMinute };
}

test("the iron pickaxe is a tool of extraction made of 4 ore, a stick and a rope at a furnace", () => {
  const { description, ...row } = ITEMS.ironPickaxe;
  assert.equal(typeof description, "string");
  assert.deepEqual(row, {
    group: "tools",
    name: "żelazny kilof",
    gender: "masculine",
    accusative: "żelazny kilof",
    instrumental: "żelaznym kilofem",
    genitive: "żelaznego kilofa",
    plural: { few: "żelazne kilofy", many: "żelaznych kilofów" },
    icon: "war-pick",
    iconTitle: "War pick icon",
    revealedBy: { kind: "furnaceLit" },
    keeping: "piece-by-piece",
    recipe: {
      uses: [
        { item: "ore", count: 4 },
        { item: "stick", count: 1 },
        { item: "rope", count: 1 },
      ],
      minutes: 40,
      workplace: "furnace",
    },
    fits: "mainHand",
    tool: { uses: 50 },
    drawn: { uses: { width: 6, bonus: 2 } },
    sharpen: { uses: { item: "stone", count: 1 }, wear: 20 },
    reforge: { returns: { item: "ore", count: 2 } },
  });
});

test("the breastplate is armour of its own, made of 6 ore and 2 wolf hides at a furnace", () => {
  const { description, ...row } = ITEMS.breastplate;
  assert.equal(
    description,
    "Żelazny napierśnik, który chroni przed ciosami i słabo grzeje.",
  );
  assert.deepEqual(row, {
    group: "clothing",
    name: "napierśnik",
    gender: "masculine",
    accusative: "napierśnik",
    instrumental: "napierśnikiem",
    genitive: "napierśnika",
    plural: { few: "napierśniki", many: "napierśników" },
    icon: "breastplate",
    iconTitle: "Breastplate icon",
    revealedBy: { kind: "furnaceLit" },
    keeping: "piece-by-piece",
    recipe: {
      uses: [
        { item: "ore", count: 6 },
        { item: "wolfHide", count: 2 },
      ],
      minutes: 40,
      workplace: "furnace",
    },
    fits: "torso",
    armour: { reduction: 2, insulation: 10, blows: 40 },
    drawn: {
      reduction: "fixed",
      insulation: "fixed",
      blows: { width: 6, bonus: 2 },
    },
    reforge: { returns: { item: "ore", count: 3 } },
  });
});

test("each of the two is made only at a burning furnace, in 40 minutes", () => {
  const cases = [
    ["ironPickaxe", { ore: 4, stick: 1, rope: 1 }],
    ["breastplate", { ore: 6, wolfHide: 2 }],
  ];
  for (const [item, items] of cases) {
    const refusalAt = (where) =>
      actionRefusal(at({ items, ...where }), { kind: "craft", item });
    assert.equal(
      refusalAt({ minutesLeft: 60, here: offsetToAxial(0, 3) }),
      "nie ma tu pieca",
    );
    assert.equal(refusalAt({ minutesLeft: 0 }), "piec jest zimny");
    assert.equal(refusalAt({ minutesLeft: 39 }), "piec zgaśnie za wcześnie");

    const done = made(at({ minutesLeft: 40, items }), item);
    assert.equal(done.minutes, 40);
    assert.equal(done.run.character.backpack[item], 1);
    assert.equal(done.run.character.backpack.ore, 0);
    assert.deepEqual(
      done.run.character.backpackPieces.map((piece) => piece.kind),
      [item],
    );
  }
});

test("a lighting reveals both, also to a character who lit a furnace before and holds the sword", () => {
  // decision: D-998 "It brings the iron pickaxe, „żelazny kilof”, and the breastplate too"
  const understanding = { ...newUnderstanding(), items: ["furnace", "sword"] };
  const cold = at({ minutesLeft: 0 });
  const burning = at({ minutesLeft: 60 });
  const { revealed } = discover(understanding, cold, burning, []);
  assert.deepEqual([...revealed.items].sort(), ["breastplate", "ironPickaxe"]);
});

test("a piece of each is drawn in its blows or uses alone, and the armour's protection is fixed", () => {
  // decision: D-469 "The iron pickaxe, „żelazny kilof” (D-953), is a tool kept piece by piece as the pickaxe is"
  // decision: D-469 "The breastplate (D-1021) is kept piece by piece too"
  // decision: D-1021 "Neither chance nor its maker changes its protection, and the mage does not enchant it."
  const skilled = { furnaceWork: { practice: 100000, ranks: {} } };
  const elsewhere = { clothingCrafting: { practice: 100000, ranks: {} } };
  const limits = (item, maker) => {
    const seen = new Set();
    let state = 1;
    for (let i = 0; i < 300; i += 1) {
      const drawn = drawPiece(item, maker, state);
      state = drawn.state;
      seen.add(wearLimit(drawn.piece));
      if (item === "breastplate") {
        assert.equal(drawn.piece.numbers.reduction, 2);
        assert.equal(drawn.piece.numbers.insulation, 10);
      }
    }
    return [Math.min(...seen), Math.max(...seen)];
  };
  assert.deepEqual(limits("ironPickaxe", null), [47, 53]);
  assert.deepEqual(limits("breastplate", null), [37, 43]);
  // The level of „Praca przy piecu”, which the making grows, moves the blows by 2 for each of 3 levels;
  // the level of a skill that does not grow it moves nothing.
  assert.deepEqual(limits("breastplate", skilled), [43, 49]);
  assert.deepEqual(limits("breastplate", elsewhere), [37, 43]);
  assert.equal(takesEnchantment("breastplate", "warmth"), false);
  assert.equal(takesEnchantment("ironPickaxe", "flame"), false);
});

test("the iron pickaxe is sharpened for a stone, which gives back 20 uses", () => {
  // decision: D-953 "The iron pickaxe, „żelazny kilof”, takes ore and is sharpened (D-561) as the pickaxe does, and in that work differs from it only in withstanding more uses."
  const run = at({
    minutesLeft: 0,
    items: { stone: 1 },
    gear: { mainHand: ironPickaxe(30) },
  });
  const after = sharpened(run.character, "ironPickaxe");
  assert.equal(after.gearPieces.mainHand.wear, 10);
  assert.equal(after.backpack.stone, 0);
});

test("an attempt of „Odłup” with the iron pickaxe in the hand wears it by 10 uses", () => {
  // decision: D-953 "The iron pickaxe, „żelazny kilof”, takes ore and is sharpened (D-561) as the pickaxe does, and in that work differs from it only in withstanding more uses."
  const chip = { kind: "chip", resource: "ore" };
  const run = at({ minutesLeft: 0, gear: { mainHand: ironPickaxe() } });
  const onOre = {
    ...run,
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, run.character.at)
        ? { ...tile, revealed: true, stock: { ore: 6 } }
        : tile,
    ),
  };
  assert.equal(actionRefusal(onOre, chip), null);
  const program = programFromRules({
    condition: { kind: "always" },
    action: chip,
  });
  let current = pickActivity(onOre, program).run;
  const { endMinute } = current.current;
  while (current.minute < endMinute)
    current = stepMinute(current, withFurnace, IDLE).run;
  assert.equal(current.character.gearPieces.mainHand.wear, 10);
});

test("a worn iron pickaxe turns into 2 ore and a worn breastplate into 3", () => {
  const cases = [
    [ironPickaxe(25), 2],
    [breastplate(20), 3],
  ];
  for (const [piece, ore] of cases) {
    const run = at({ minutesLeft: 60, pieces: [piece] });
    const after = reforged(run, piece.kind);
    assert.equal(after.backpack[piece.kind], 0);
    assert.equal(after.backpack.ore, ore);
    assert.deepEqual(after.backpackPieces, []);
  }
});

test("the pieces of both and their wear outlast a save and a load", () => {
  const game = withSaveTime(newGame(1760000000003), 1760000000003);
  const saved = savedGame({
    ...game,
    team: {
      ...game.team,
      chest: { pieces: { ironPickaxe: 1, breastplate: 1 } },
      chestPieces: [ironPickaxe(7), breastplate(9)],
    },
  });
  const loaded = loadSavedGame(saved);
  assert.equal(loaded.ok, true);
  assert.deepEqual(loaded.state.team.chestPieces, [
    ironPickaxe(7),
    breastplate(9),
  ]);
});
