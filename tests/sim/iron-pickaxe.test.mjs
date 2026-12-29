// The iron pickaxe (D-953): it takes ore and is sharpened as the pickaxe does and lasts 50 uses
// against 30. The expected numbers are written out: „Odłup” takes 10 uses and lasts 15 minutes,
// „Rozłup” breaks its tool, a sharpening gives 20 uses back.
import assert from "node:assert/strict";
import { test } from "node:test";
import { finishExtraction } from "../../dist/browser/sim/extraction.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { sharpened } from "../../dist/browser/sim/mending.js";
import { actionPrice } from "../../dist/browser/sim/action-price.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import { actionMinutes, practiced } from "../../dist/browser/sim/skills.js";
import { laidRun } from "./order-fixture.mjs";

const map = MAPS.forest;
const CHIP = { kind: "chip", resource: "ore" };
const SPLIT = { kind: "split", resource: "ore" };
const iron = (wear) => ({ kind: "ironPickaxe", numbers: { uses: 50 }, wear });
const stone = (wear) => ({ kind: "pickaxe", numbers: { uses: 30 }, wear });

/** A run with `held` in the main hand on tiles holding 4 ore. */
function holding(held, items = {}) {
  const run = laidRun({ map, items, gearPieces: { mainHand: held } });
  return {
    ...run,
    tiles: run.tiles.map((tile) => ({
      ...tile,
      revealed: true,
      stock: { ...tile.stock, ore: 4 },
    })),
  };
}

test("„Odłup” with the iron pickaxe hits and lasts as with the pickaxe and takes the same uses", () => {
  // decision: D-953 "The iron pickaxe, „żelazny kilof”, takes ore and is sharpened (D-561) as the pickaxe does, and in that work differs from it only in withstanding more uses."
  const ofIron = finishExtraction(holding(iron(0)), CHIP, {}, []);
  const ofStone = finishExtraction(holding(stone(0)), CHIP, {}, []);
  assert.equal(ofIron.succeeded, ofStone.succeeded);
  assert.equal(
    ofIron.state.character.backpack.ore,
    ofStone.state.character.backpack.ore,
  );
  assert.deepEqual(ofIron.state.character.gearPieces.mainHand, iron(10));
  assert.equal(actionMinutes(15, "chip", {}, "ore"), 15);
  assert.equal(actionRefusal(holding(iron(0)), CHIP), null);
});

test("„Rozłup” breaks the iron pickaxe and brings two ores", () => {
  const made = finishExtraction(holding(iron(0)), SPLIT, {}, []);
  assert.equal(made.broken, "ironPickaxe");
  assert.equal(made.state.character.gear.mainHand, null);
  assert.equal(made.state.character.backpack.ore, 2);
});

test("the price of „Odłup” and „Rozłup” names the tool in the main hand", () => {
  assert.deepEqual(actionPrice("chip", {}, "ore", "ironPickaxe").toolUse, {
    item: "ironPickaxe",
    uses: 10,
  });
  assert.equal(
    actionPrice("split", {}, "ore", "ironPickaxe").breaks,
    "ironPickaxe",
  );
  // With no tool of extraction in the hand the price is that of the pickaxe.
  for (const held of [undefined, null, "sword"]) {
    assert.equal(actionPrice("chip", {}, "ore", held).toolUse.item, "pickaxe");
    assert.equal(actionPrice("split", {}, "ore", held).breaks, "pickaxe");
  }
});

test("„Naostrz” gives the iron pickaxe 20 uses back for a stone, with the branch „Ostrzenie”", () => {
  // decision: D-561 "The iron pickaxe is sharpened as the pickaxe is (D-953)"
  const run = holding(iron(30), { stone: 1 });
  const after = sharpened(run.character, "ironPickaxe");
  assert.deepEqual(after.gearPieces.mainHand, iron(10));
  assert.equal(after.backpack.stone, 0);
  assert.equal(
    actionRefusal(run, { kind: "sharpen", item: "ironPickaxe" }),
    "gałąź niewykupiona",
  );
  assert.deepEqual(practiced({}, "sharpen", "ironPickaxe"), {
    toolCrafting: 1,
  });
});
