import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";

// Each kind of action names in its row how it adds an item to the backpack. Loot is no action and
// is not listed here; every other kind says "none".
const SOURCES = {
  gather: "gathers",
  patrol: "gathers",
  chip: "gathers",
  split: "gathers",
  craft: "makes",
  cookDish: "makes",
  cookPot: "makes",
  dress: "dresses",
  equip: "putsBack",
  dismantleCampfire: "returns",
  reforge: "returns",
  summon: "brings",
};

test("every kind of action says how it adds an item to the backpack", () => {
  for (const [kind, def] of Object.entries(ACTIONS)) {
    assert.equal(def.addsToBackpack, SOURCES[kind] ?? "none", kind);
  }
});
