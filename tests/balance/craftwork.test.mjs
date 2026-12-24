import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import {
  canEnchant,
  enchantWith,
  existsOnMap,
  isWorkOfAnother,
  makeFromStock,
  rawListOf,
} from "../../balance/craftwork.mjs";

// The craftsman's things of the balance instrument (D-477): the work of another archetype than the
// measured mage, the maps where it exists, its raw ingredients, and its making from a stock. The
// expected values are written out from the data of the items (`src/browser/sim/data/items.ts`), the
// maps and the skills' pairs, by hand.

const MAGE = "elementalMage";
const CRAFTSMAN_THINGS = [
  "stoneHatchet",
  "rope",
  "club",
  "stoneKnife",
  "spear",
  "fangKnife",
  "hideCarrier",
  "fiberCap",
  "fiberTunic",
  "fiberLeggings",
  "leatherTunic",
  "furTunic",
  "hideShield",
];

test("the things the craftsman makes are the work of another archetype for the mage alone", () => {
  for (const item of CRAFTSMAN_THINGS)
    assert.equal(isWorkOfAnother(item, MAGE), true, item);
});

test("the things the mage makes too, and the raw items, are no work of another archetype", () => {
  for (const item of [
    "bandage",
    "poultice",
    "driedBerry",
    "firewood",
    "torch",
    "stone",
    "stick",
    "fiber",
    "wolfHide",
    "berry",
  ])
    assert.equal(isWorkOfAnother(item, MAGE), false, item);
});

test("the craftsman's own things are no work of another archetype for the craftsman", () => {
  assert.equal(isWorkOfAnother("club", "craftsman"), false);
  assert.equal(isWorkOfAnother("stoneHatchet", "craftsman"), false);
});

test("a craftsman's thing stands on no map before the meeting map and on the meeting map itself", () => {
  // The meeting map is Zbocze, the map whose row places the craftsman's figure (D-438).
  for (const mapId of ["forestEdge", "forestDeep", "wasteland3", "slope"])
    assert.equal(existsOnMap("club", mapId, MAGE), false, mapId);
});

test("a craftsman's thing stands on the maps that follow the meeting map in the order of the data", () => {
  assert.equal(existsOnMap("club", "slopeRidge", MAGE), true);
  assert.equal(existsOnMap("stoneHatchet", "forestLair", MAGE), true);
});

test("an item no archetype makes stands on every map", () => {
  assert.equal(existsOnMap("stone", "forestEdge", MAGE), true);
  assert.equal(existsOnMap("bandage", "forestEdge", MAGE), true);
});

test("moving the craftsman's figure moves the border where the things appear", () => {
  // The figure moved from Zbocze to the first map: the border moves with it, though no name changed.
  const moved = {
    ...MAPS,
    forestEdge: { ...MAPS.forestEdge, figure: MAPS.slope.figure },
    slope: { ...MAPS.slope, figure: undefined },
  };
  assert.equal(existsOnMap("club", "forestEdge", MAGE, moved), false);
  assert.equal(existsOnMap("club", "forest", MAGE, moved), true);
  assert.equal(existsOnMap("club", "slope", MAGE, moved), true);
});

test("a map set without the craftsman's figure refuses to say where his things stand", () => {
  const withoutFigure = {
    ...MAPS,
    slope: { ...MAPS.slope, figure: undefined },
  };
  assert.throws(() => existsOnMap("club", "slopeRidge", MAGE, withoutFigure));
});

test("a stone hatchet is brought out raw as one stone, one stick and three fibres", () => {
  assert.deepEqual(rawListOf([{ item: "stoneHatchet", count: 1 }], MAGE), [
    { item: "stone", count: 1 },
    { item: "stick", count: 1 },
    { item: "fiber", count: 3 },
  ]);
});

test("the raw list keeps the other entries and adds the counts of one thing", () => {
  assert.deepEqual(
    rawListOf(
      [
        { item: "stone", count: 1 },
        { item: "hideCarrier", count: 1 },
        { item: "berry", count: 2 },
      ],
      MAGE,
    ),
    [
      { item: "stone", count: 1 },
      { item: "wolfHide", count: 2 },
      { item: "fiber", count: 3 },
      { item: "berry", count: 2 },
    ],
  );
  assert.deepEqual(
    rawListOf(
      [
        { item: "stoneHatchet", count: 1 },
        { item: "stick", count: 2 },
      ],
      MAGE,
    ),
    [
      { item: "stone", count: 1 },
      { item: "stick", count: 3 },
      { item: "fiber", count: 3 },
    ],
  );
});

test("a count of several pieces is opened by its recipe for each piece", () => {
  assert.deepEqual(rawListOf([{ item: "hideShield", count: 2 }], MAGE), [
    { item: "stick", count: 6 },
    { item: "wolfHide", count: 2 },
  ]);
});

test("a stone hatchet made from a stock takes out its stone, its stick and the rope made of three fibres", () => {
  const before = {
    chest: { stone: 1, stick: 1, fiber: 3 },
    chestPieces: [],
  };
  const snapshot = JSON.stringify(before);
  const after = makeFromStock(
    before,
    [{ item: "stoneHatchet", count: 1 }],
    MAGE,
  );
  assert.equal(after.chest.stoneHatchet, 1);
  assert.equal(after.chest.stone, 0);
  assert.equal(after.chest.stick, 0);
  assert.equal(after.chest.fiber, 0);
  assert.equal(after.chest.rope, 0);
  // The piece takes the middle of its kind: shortening 4 and uses 30 (`stoneHatchet` in the data).
  assert.deepEqual(after.chestPieces, [
    { kind: "stoneHatchet", numbers: { shortening: 4, uses: 30 }, wear: 0 },
  ]);
  assert.equal(
    JSON.stringify(before),
    snapshot,
    "the stock given is not changed",
  );
});

test("a thing one ingredient short is not made, and the stock keeps what it holds", () => {
  const stock = { chest: { stone: 1, stick: 1, fiber: 2 }, chestPieces: [] };
  const after = makeFromStock(
    stock,
    [{ item: "stoneHatchet", count: 1 }],
    MAGE,
  );
  assert.equal(after.chest.stoneHatchet ?? 0, 0);
  assert.equal(after.chest.stone, 1);
  assert.equal(after.chest.stick, 1);
  assert.equal(after.chest.fiber, 2);
  assert.deepEqual(after.chestPieces, []);
});

test("a list is made in its order, each piece as long as the stock holds its ingredients, the piece made last in the chest", () => {
  const stock = {
    chest: { stone: 2, stick: 2, fiber: 3, stoneKnife: 1 },
    chestPieces: [pieceOfKind("stoneKnife")],
  };
  const after = makeFromStock(stock, [{ item: "club", count: 2 }], MAGE);
  // One club: its rope made of the three fibres, then stone, stick and rope taken out. The second
  // club lacks the fibres for its rope and is not made.
  assert.equal(after.chest.club, 1);
  assert.equal(after.chest.stone, 1);
  assert.equal(after.chest.stick, 1);
  assert.equal(after.chest.fiber, 0);
  assert.equal(after.chest.stoneKnife, 1);
  assert.deepEqual(after.chestPieces, [
    { kind: "stoneKnife", numbers: { damage: 8, blows: 30 }, wear: 0 },
    { kind: "club", numbers: { damage: 12, blows: 20 }, wear: 0 },
  ]);
});

test("a counted thing made from a stock is counted and gives no piece", () => {
  const stock = { chest: { wolfHide: 2, fiber: 3 }, chestPieces: [] };
  const after = makeFromStock(stock, [{ item: "hideCarrier", count: 1 }], MAGE);
  assert.equal(after.chest.hideCarrier, 1);
  assert.equal(after.chest.wolfHide, 0);
  assert.equal(after.chest.rope, 0);
  assert.equal(after.chest.fiber, 0);
  assert.deepEqual(after.chestPieces, []);
});

test("an entry that is no work of another archetype is not made here", () => {
  const stock = { chest: { berry: 3 }, chestPieces: [] };
  const after = makeFromStock(stock, [{ item: "driedBerry", count: 1 }], MAGE);
  assert.equal(after.chest.berry, 3);
  assert.equal(after.chest.driedBerry ?? 0, 0);
});

// Catches a power that a branch opens put in by the instrument, a power put into a thing of the other
// kind, and a power put into a thing that carries none.
// decision: D-794 "Where a reference program names an enchanted thing, the balance instrument enchants the piece it made from the stock (D-477) as a mage at the first level does, with no branch and no chance, so it puts in „płomyk” or „ciepło”, and neither „żar” nor „szron”, which branches open (D-793)."
test("a mage at the first level puts „płomyk” into a weapon and „ciepło” into clothing, and nothing else", () => {
  assert.equal(canEnchant("club", "flame"), true);
  assert.equal(canEnchant("fangKnife", "flame"), true);
  assert.equal(canEnchant("leatherTunic", "warmth"), true);
  for (const [item, power] of [
    ["club", "ember"],
    ["club", "frost"],
    ["club", "warmth"],
    ["leatherTunic", "flame"],
    ["stick", "flame"],
    ["hideCarrier", "warmth"],
    ["club", "noSuchPower"],
    ["club", "toString"],
  ])
    assert.equal(canEnchant(item, power), false, `${power} in ${item}`);
});

// Catches the base number not taken from the data, a rank of a branch counted, the fang not taken,
// and a state changed in place.
test("a worn club takes „płomyk” of 4 for one fang of the chest, and without a fang stays as it was", () => {
  const club = { kind: "club", numbers: { damage: 12, blows: 20 }, wear: 0 };
  const worn = { gear: { mainHand: "club" }, gearPieces: { mainHand: club } };
  const snapshot = JSON.stringify(worn);
  const made = enchantWith(worn, { wolfFang: 2, stick: 1 }, "club", "flame");
  assert.deepEqual(made.gearPieces.mainHand, {
    ...club,
    enchantment: { kind: "flame", value: 4 },
  });
  assert.deepEqual(made.chest, { wolfFang: 1, stick: 1 });
  assert.equal(JSON.stringify(worn), snapshot);
  assert.equal(enchantWith(worn, { stick: 1 }, "club", "flame"), null);
});
