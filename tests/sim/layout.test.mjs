import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { offsetToAxial, sameHex } from "../../dist/browser/sim/hex.js";
import { drawLayout } from "../../dist/browser/sim/layout.js";
import {
  mixSeed,
  nextRandom,
  streamState,
} from "../../dist/browser/sim/random.js";

const map = MAPS.forest;
const resourceIds = map.resources.map((resource) => resource.id);

test("tiles are row-major, unrevealed, with the map step cost", () => {
  // decision: D-24 "A map is a grid of hexagonal tiles whose dimensions, entrance — fixed, or drawn by the map run —, cost of a move"
  const { tiles } = drawLayout(map, 1);
  assert.equal(tiles.length, map.width * map.height);
  tiles.forEach((tile, index) => {
    assert.equal(tile.col, index % map.width);
    assert.equal(tile.row, Math.floor(index / map.width));
    assert.deepEqual(tile.at, offsetToAxial(tile.col, tile.row));
    assert.equal(tile.revealed, false);
    assert.equal(tile.stepMinutes, map.stepMinutes);
  });
});

test("only the map resources appear, each with its full stock", () => {
  for (let seed = 1; seed <= 20; seed += 1) {
    for (const tile of drawLayout(map, seed).tiles) {
      for (const [id, stock] of Object.entries(tile.stock)) {
        const def = map.resources.find((resource) => resource.id === id);
        assert.ok(def, `unknown resource ${id}`);
        assert.equal(stock, def.stock);
      }
    }
  }
});

// invariant: first-map-stock
test("every tile of Skraj lasu holds its full stock of sticks and berries, whatever the seed", () => {
  // decision: D-398 "Skraj lasu is a grid of 4 × 4 tiles with its entrance fixed at column 1, row 1"
  // decision: D-398 "Its resources are sticks, with density 1, a stock of 12 per tile"
  const seeds = [0, ...Array.from({ length: 200 }, (_, index) => index + 1)];
  seeds.push(4294967295);
  for (const seed of seeds) {
    const { tiles } = drawLayout(MAPS.forestEdge, seed);
    assert.equal(tiles.length, 16, `seed ${seed}`);
    for (const tile of tiles) {
      assert.deepEqual(
        tile.stock,
        { stick: 12, berry: 8 },
        `seed ${seed}, tile ${tile.col}, ${tile.row}`,
      );
    }
  }
});

test("the entrance is the fixed one and lies on the map", () => {
  // decision: D-388 "Las is a grid of 4 × 4 tiles"
  // decision: D-24 "A map is a grid of hexagonal tiles whose dimensions, entrance — fixed, or drawn by the map run —"
  for (const seed of [1, 2, 3]) {
    const { tiles, entrance } = drawLayout(map, seed);
    assert.deepEqual(
      entrance,
      offsetToAxial(map.entrance.col, map.entrance.row),
    );
    assert.ok(tiles.some((tile) => sameHex(tile.at, entrance)));
  }
});

test("Las — głębiej draws its entrance from every row-major tile after resources", () => {
  // decision: D-388 "Las is a grid of 4 × 4 tiles"
  // decision: D-24 "A map is a grid of hexagonal tiles whose dimensions, entrance — fixed, or drawn by the map run —"
  // decision: D-22 "Every random draw of a map run comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw — attacks, gathering, the map's layout and wandering among them — and the map run draws its map's layout at its start, before the first game minute, in a fixed order"
  const deep = MAPS.forestDeep;
  const seedOne = drawLayout(deep, 1);
  assert.ok(
    resourceIds.every((id) => seedOne.tiles.some((tile) => id in tile.stock)),
    "precondition: seed 1 needs no resource-guarantee draws",
  );
  let drawState = streamState(1, "layout");
  for (
    let index = 0;
    index < deep.width * deep.height * deep.resources.length;
    index += 1
  ) {
    drawState = nextRandom(drawState).state;
  }
  const entranceDraw = nextRandom(drawState).value;
  const entranceIndex = Math.floor(entranceDraw * deep.width * deep.height);
  assert.deepEqual(
    seedOne.entrance,
    offsetToAxial(
      entranceIndex % deep.width,
      Math.floor(entranceIndex / deep.width),
    ),
    "entrance draw follows all row-major resource draws",
  );
  const entries = new Set();
  for (let seed = 1; seed <= 40; seed += 1) {
    const { tiles, entrance } = drawLayout(deep, seed);
    const entranceTile = tiles.find((tile) => sameHex(tile.at, entrance));
    assert.ok(entranceTile);
    entries.add(`${entranceTile.col},${entranceTile.row}`);
  }
  assert.ok(entries.size > 1, "the entrance does not stay fixed across seeds");
});

test("the same seed gives the same tiles, another seed other tiles", () => {
  // decision: D-24 "Which tile gets what is drawn by the map run from its seed, within the bounds the map sets"
  assert.deepEqual(drawLayout(map, 7), drawLayout(map, 7));
  assert.notDeepEqual(drawLayout(map, 1).tiles, drawLayout(map, 2).tiles);
});

test("every resource with positive density lies on at least one tile, seeds 1-20", () => {
  for (let seed = 1; seed <= 20; seed += 1) {
    const { tiles } = drawLayout(map, seed);
    for (const id of resourceIds) {
      assert.ok(
        tiles.some((tile) => id in tile.stock),
        `seed ${seed}: ${id} missing`,
      );
    }
  }
});

test("the minimum guarantee places a resource nobody drew", () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  const rare = {
    ...map,
    resources: map.resources.map((resource) => ({
      ...resource,
      density: 0.0001,
    })),
  };
  for (let seed = 1; seed <= 20; seed += 1) {
    const { tiles } = drawLayout(rare, seed);
    for (const id of resourceIds) {
      assert.ok(
        tiles.some((tile) => id in tile.stock),
        `seed ${seed}: ${id} missing`,
      );
    }
  }
});

test("a resource of zero density is never placed", () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  // decision: D-24 "Which tile gets what is drawn by the map run from its seed, within the bounds the map sets"
  const none = {
    ...map,
    resources: map.resources.map((resource) => ({ ...resource, density: 0 })),
  };
  assert.ok(
    drawLayout(none, 3).tiles.every(
      (tile) => Object.keys(tile.stock).length === 0,
    ),
  );
});

test("drawLayout does not change the map", () => {
  const before = JSON.stringify(map);
  drawLayout(map, 4);
  assert.equal(JSON.stringify(map), before);
});

/** Las — rozstaje with its berries kept off the middle tile, where those fed stand, at a density. */
function keptOff(density, offFedTile = true) {
  return {
    ...MAPS.forestCrossroads,
    fed: { at: { col: 2, row: 2 }, people: ["oldMan", "girl"] },
    resources: [
      { id: "berry", density, stock: 8, offFedTile },
      { id: "stick", density: 1, stock: 8 },
    ],
  };
}

const isFedTile = (tile) => tile.col === 2 && tile.row === 2;

test("a resource kept off the tile of those fed lies on every other tile at density 1", () => {
  for (let seed = 1; seed <= 20; seed += 1) {
    for (const tile of drawLayout(keptOff(1), seed).tiles) {
      assert.deepEqual(
        tile.stock,
        isFedTile(tile) ? { stick: 8 } : { berry: 8, stick: 8 },
        `seed ${seed}, tile ${tile.col}, ${tile.row}`,
      );
    }
  }
});

test("a resource kept off the tile of those fed and drawn by no tile is put on another tile", () => {
  for (let seed = 1; seed <= 200; seed += 1) {
    const holding = drawLayout(keptOff(0.000001), seed).tiles.filter(
      (tile) => "berry" in tile.stock,
    );
    assert.equal(holding.length, 1, `seed ${seed}`);
    assert.equal(isFedTile(holding[0]), false, `seed ${seed}`);
  }
});

test("keeping a resource off the tile of those fed moves no other draw", () => {
  for (let seed = 1; seed <= 20; seed += 1) {
    const plain = drawLayout(keptOff(0.5, false), seed);
    for (const tile of plain.tiles)
      if (isFedTile(tile)) delete tile.stock.berry;
    assert.deepEqual(drawLayout(keptOff(0.5), seed), plain, `seed ${seed}`);
  }
});

// Fixed expected values (D-22: the generator, the seed mixing and the draw order are a contract).
// Written out once from the code; a change to any of the three fails here.
test("golden values: the layout stream of seed 1, mixSeed(1, 1000) and the stocks of Las for seed 1", () => {
  // decision: D-22 "Every random draw of a map run comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw — attacks, gathering, the map's layout and wandering among them — and the map run draws its map's layout at its start, before the first game minute, in a fixed order"
  let state = streamState(1, "layout");
  const values = [];
  for (let i = 0; i < 3; i += 1) {
    const step = nextRandom(state);
    values.push(step.value);
    state = step.state;
  }
  assert.deepEqual(
    values,
    [0.044911144534125924, 0.7811651250813156, 0.3564910045824945],
  );

  assert.equal(mixSeed(1, 1000), 2244977679);

  const stick = { stick: 12 };
  const berry = { berry: 8 };
  const moss = { moss: 6 };
  const fiber = { fiber: 6 };
  assert.deepEqual(
    drawLayout(MAPS.forest, 1).tiles.map((tile) => tile.stock),
    [
      { ...stick, ...moss },
      { ...stick, ...berry, ...fiber },
      {},
      { ...stick, ...berry },
      { ...berry },
      { ...stick },
      { ...stick, ...berry, ...moss },
      { ...stick },
      { ...stick, ...berry, ...fiber },
      { ...stick, ...fiber },
      { ...stick, ...berry, ...moss },
      { ...stick },
      { ...stick, ...fiber },
      { ...stick, ...berry, ...moss },
      { ...stick },
      { ...stick, ...moss },
    ],
  );
});
