import assert from "node:assert/strict";
import { test } from "node:test";
import { drawLayout } from "../../dist/browser/sim/layout.js";

/** A made-up map with a furnace on the tile (0, 0); density 1 fills every allowed tile. */
function madeUp({ width, height, resources }) {
  return {
    width,
    height,
    furnace: { col: 0, row: 0 },
    entrance: null,
    stepMinutes: 1,
    resources,
  };
}

const holding = (tiles, id) =>
  tiles.filter((tile) => id in tile.stock).map((tile) => [tile.col, tile.row]);

test("no tile nearer the furnace than the least distance holds the resource", () => {
  // decision: D-24 "The data of a map with a furnace may give a distance from it nearer than which no ore lies."
  const map = madeUp({
    width: 3,
    height: 3,
    resources: [{ id: "ore", density: 1, stock: 4, minFurnaceDistance: 2 }],
  });
  // Odd rows are shifted right, so (1, 0) and (0, 1) touch the furnace and (1, 1) is 2 tiles away.
  assert.deepEqual(holding(drawLayout(map, 1).tiles, "ore"), [
    [2, 0],
    [1, 1],
    [2, 1],
    [0, 2],
    [1, 2],
    [2, 2],
  ]);
});

test("the least distance leaves every other draw of the layout as it was", () => {
  const ore = { id: "ore", density: 0.5, stock: 4 };
  const stick = { id: "stick", density: 0.5, stock: 2 };
  const free = madeUp({ width: 6, height: 1, resources: [ore, stick] });
  const kept = madeUp({
    width: 6,
    height: 1,
    resources: [{ ...ore, minFurnaceDistance: 3 }, stick],
  });
  let compared = 0;
  for (let seed = 1; seed <= 40; seed += 1) {
    const before = drawLayout(free, seed);
    // Where no tile from column 3 on drew ore, the fallback takes a further draw; see the next test.
    if (!before.tiles.slice(3).some((tile) => "ore" in tile.stock)) continue;
    const after = drawLayout(kept, seed);
    assert.deepEqual(after.entrance, before.entrance, `seed ${seed}`);
    assert.deepEqual(
      after.tiles.map((tile) => tile.stock),
      before.tiles.map((tile) => {
        const stock = { ...tile.stock };
        if (tile.col < 3) delete stock.ore;
        return stock;
      }),
      `seed ${seed}`,
    );
    compared += 1;
  }
  assert.ok(compared > 0, "precondition: some seed draws ore far away");
});

test("the resource no allowed tile drew is placed on an allowed tile", () => {
  // decision: D-24 "The data of a map with a furnace may give a distance from it nearer than which no ore lies."
  const map = madeUp({
    width: 6,
    height: 1,
    resources: [
      { id: "ore", density: 0.000001, stock: 4, minFurnaceDistance: 3 },
    ],
  });
  const columns = new Set();
  for (let seed = 1; seed <= 60; seed += 1) {
    const placed = holding(drawLayout(map, seed).tiles, "ore");
    assert.equal(placed.length, 1, `seed ${seed}`);
    columns.add(placed[0][0]);
  }
  assert.deepEqual([...columns].sort(), [3, 4, 5]);
});
