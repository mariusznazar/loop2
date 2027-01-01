// Invariant map-run-tiles: when a map run starts, each tile holds, of each resource on its game
// map's list of resources, either none or the stock per tile that the game map's data gives, and
// holds no resource missing from that list.
//
// For each game map written out in MAP_RESOURCES, map runs are started through the public
// functions of the built game, `newGame`, `setProgram`, `createCharacter`, `send`,
// `advanceMinutes`, `restart` and `end`, recording the map run's tiles at each start. The new game
// of each start has an Understanding that holds everything the data lists, so that the rules of
// the program stay what the check drives. Its solved maps are SOLVED_MAPS, the prerequisites for
// the maps of MAP_RESOURCES that the check sends to (D-149); this input opens the maps without
// changing their generated tiles.
//
// Reading of the sentence:
// - a map run starts: the state a `send` returns, and the state a `restart` returns;
// - the game map's list of resources and its stock per tile: written out below in MAP_RESOURCES,
//   transcribed from the entries of `resources` of the game map in `MAPS`
//   (`src/browser/sim/data/maps.ts`), each with its `id` and `stock`; the check does not read the
//   data for its expected values, so a game map added to the data is checked only once it is
//   written out here, and a stock changed in the data fails the check until it is written out
//   anew; a tripwire reads the game maps of `MAPS` with their lists of resources and stocks, only
//   to fail when one of them is not written out here, telling the maintainer to add it;
// - a tile holds of a resource: `tile.stock[id]`; holds none: the key is missing, or its value is
//   0;
// - holds no resource missing from that list: every key of `tile.stock` is an `id` of the list.
//
// Scenarios: for every game map of MAP_RESOURCES, with a character created in a new game, a send at
// each of 15 real times written out below, then 50 game minutes, a restart, an end and a second
// send (whose seed comes from the first), so 45 map run starts for each game map. Three of the real
// times (SINGLE_TILE_TIMES) give, on Las, a map run in which berry, fiber or moss stands on one
// tile alone, the outcome of a layout that places on one tile a resource its draw left on none.
//
// Controls, so the check can fail: each send at SINGLE_TILE_TIMES gives its resource on exactly
// one tile, read from the public state as the number of tiles whose stock of it is above 0 — a
// draw of one tile and a resource placed after a draw of none look alike there, so the control
// shows the starts reach that outcome, not which path gave it; over the starts, each resource of
// the list stands on some tile with its stock and is missing from some tile, so a layout giving
// every tile everything or nothing would show, except on Skraj lasu, whose resources lie on every
// tile (density 1, D-397), where each resource stands on every tile with its stock; and the
// comparison flags made-up tiles holding, of each resource of the list, a stock one more, one less
// or half the stock written out, and a resource off the list.
//
// Tripwire: every game map of the data, and every resource of its list with its stock, stands in
// MAP_RESOURCES; a control shows it fails on made-up data with a game map, a resource or a stock
// that is not written out.
//
// Does NOT cover: tiles after the start of a map run; whether a tile's resources follow the
// densities of the data.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  end,
  restart,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { programWithRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

// The game maps and, for each, its list of resources with the stock per tile, as
// src/browser/sim/data/maps.ts gives them.
const MAP_RESOURCES = {
  forestEdge: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
  ],
  forest: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  forestDeep: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  forestPack: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
    { id: "mushroom", stock: 6 },
    { id: "herb", stock: 6 },
  ],
  forestDeep2: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  forestDeep3: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  forestDeep4: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  forestClearcut: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  forestClearcut2: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  wasteland: [{ id: "berry", stock: 6 }],
  wastelandDen: [{ id: "berry", stock: 6 }],
  wastelandDen2: [{ id: "berry", stock: 6 }],
  wasteland2: [{ id: "berry", stock: 6 }],
  wasteland3: [{ id: "berry", stock: 6 }],
  slope: [
    { id: "stone", stock: 15 },
    { id: "stick", stock: 8 },
    { id: "berry", stock: 6 },
    { id: "mushroom", stock: 5 },
    { id: "herb", stock: 5 },
  ],
  slopeRidge: [
    { id: "stick", stock: 4 },
    { id: "berry", stock: 6 },
  ],
  slopeRidge2: [
    { id: "stick", stock: 4 },
    { id: "berry", stock: 6 },
  ],
  slopeRidge3: [
    { id: "stick", stock: 4 },
    { id: "berry", stock: 6 },
  ],
  slope2: [
    { id: "stone", stock: 15 },
    { id: "stick", stock: 8 },
    { id: "berry", stock: 6 },
    { id: "mushroom", stock: 5 },
    { id: "herb", stock: 5 },
  ],
  slope3: [
    { id: "stone", stock: 15 },
    { id: "stick", stock: 8 },
    { id: "berry", stock: 6 },
    { id: "mushroom", stock: 5 },
    { id: "herb", stock: 5 },
  ],
  forestCrossroads: [
    { id: "berry", stock: 8 },
    { id: "stick", stock: 8 },
    { id: "moss", stock: 6 },
  ],
  slopeHut: [
    { id: "stick", stock: 8 },
    { id: "berry", stock: 4 },
    { id: "mushroom", stock: 8 },
    { id: "herb", stock: 5 },
  ],
  wastelandWreck: [{ id: "berry", stock: 6 }],
  forestGlade: [
    { id: "stick", stock: 8 },
    { id: "berry", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  forestGlade2: [
    { id: "stick", stock: 8 },
    { id: "berry", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  forestSaplings: [
    { id: "stick", stock: 9 },
    { id: "berry", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  slopeScree: [
    { id: "stone", stock: 15 },
    { id: "stick", stock: 8 },
    { id: "berry", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  slopeScree2: [
    { id: "stone", stock: 15 },
    { id: "stick", stock: 8 },
    { id: "berry", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  slopePass: [
    { id: "stick", stock: 8 },
    { id: "berry", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  slopePass2: [
    { id: "stick", stock: 8 },
    { id: "berry", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  forestWolfTrail: [
    { id: "stick", stock: 8 },
    { id: "berry", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  forestWolfTrail2: [
    { id: "stick", stock: 8 },
    { id: "berry", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  slopeGully: [
    { id: "ore", stock: 15 },
    { id: "stick", stock: 8 },
    { id: "berry", stock: 6 },
  ],
  slopeGully2: [
    { id: "ore", stock: 15 },
    { id: "stick", stock: 8 },
    { id: "berry", stock: 6 },
  ],
  slopeAlp: [
    { id: "stick", stock: 8 },
    { id: "berry", stock: 4 },
    { id: "fiber", stock: 6 },
  ],
  slopeFurnace: [
    { id: "ore", stock: 3 },
    { id: "stick", stock: 8 },
    { id: "berry", stock: 6 },
  ],
  slopeLong: [
    { id: "ore", stock: 3 },
    { id: "stone", stock: 15 },
    { id: "stick", stock: 8 },
    { id: "berry", stock: 6 },
  ],
  slopeForge: [
    { id: "stick", stock: 8 },
    { id: "berry", stock: 6 },
  ],
  forestLair: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  forestRavine: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
    { id: "mushroom", stock: 6 },
    { id: "herb", stock: 6 },
  ],
  deadZone: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  deadZone2: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  deadZone3: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  forestRavine2: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
    { id: "mushroom", stock: 6 },
    { id: "herb", stock: 6 },
  ],
  forestRavine3: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
    { id: "mushroom", stock: 6 },
    { id: "herb", stock: 6 },
  ],
  forestPack2: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
    { id: "mushroom", stock: 6 },
    { id: "herb", stock: 6 },
  ],
  forestPack3: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
    { id: "mushroom", stock: 6 },
    { id: "herb", stock: 6 },
  ],
  forestUprooted: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  forestHunt: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  forestThreeBears: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  wastelandHush: [{ id: "berry", stock: 6 }],
  forestHides: [
    { id: "stick", stock: 12 },
    { id: "berry", stock: 8 },
    { id: "moss", stock: 6 },
    { id: "fiber", stock: 6 },
  ],
  slopeBlizzard: [
    { id: "stick", stock: 6 },
    { id: "berry", stock: 6 },
  ],
};
// The game maps whose resources lie on every tile: the density of each resource is 1 in the data.
const ON_EVERY_TILE = ["forestEdge"];
const CHARACTER_NAME = "Ala";
// The first character a new game creates takes the id 1.
const CHARACTER_ID = 1;
const SOLVED_MAPS = [
  "forestEdge",
  "forest",
  "forestDeep",
  "forestPack",
  "forestDeep2",
  "forestDeep3",
  "forestDeep4",
  "forestClearcut",
  "wasteland",
  "wastelandDen",
  "wastelandDen2",
  "wasteland2",
  "slope",
  "slopeRidge",
  "slopeRidge2",
  "slope2",
  "forestCrossroads",
  "slopeHut",
  "forestGlade",
  "slopeScree",
  "slopePass",
  "forestWolfTrail",
  "slopeGully",
  "slopeFurnace",
  "forestRavine",
  "deadZone",
  "deadZone2",
  "forestRavine2",
  "forestPack2",
  "forestPack3",
  "forestHunt",
  "forestHides",
];
// Real times of a send from a new game whose map run of Las holds a resource on one tile alone —
// the outcome a layout gives where the draw left the resource on no tile and it is placed on one
// tile all the same, a case a few starts in a thousand reach: berry, fiber and moss in turn.
const SINGLE_TILE_TIMES = [
  [1760001609000, "berry"],
  [1760002975000, "fiber"],
  [1760006249000, "moss"],
];
const REAL_TIMES = [
  1760000000000,
  1760000123456,
  1760000200000,
  1760000300000,
  1760000400000,
  1760000500000,
  1,
  86400000,
  1700000000000,
  1800000000000,
  1760000000001,
  1765432109876,
  ...SINGLE_TILE_TIMES.map(([realMs]) => realMs),
];
const ALWAYS = { kind: "always" };
const PROGRAM = programWithRules([
  { condition: ALWAYS, action: { kind: "explore" } },
  { condition: ALWAYS, action: { kind: "wander" } },
]);
const STARTS_PER_TIME = 3;

let startsOnce;

/** The tiles at each start of each map run of the scenarios, computed once for the file. */
function starts() {
  if (startsOnce === undefined) {
    startsOnce = [];
    for (const mapId of Object.keys(MAP_RESOURCES)) {
      for (const realMs of REAL_TIMES) {
        let state = setProgram(newKnowingGame(), PROGRAM).state;
        state = { ...state, solvedMaps: SOLVED_MAPS };
        state = createCharacter(state, CHARACTER_NAME).state;
        const record = (how) =>
          startsOnce.push({
            mapId,
            how,
            realMs,
            tiles: JSON.parse(JSON.stringify(state.run.tiles)),
          });
        state = send(state, { mapId, characterId: CHARACTER_ID }, realMs).state;
        record("send");
        state = advanceMinutes(state, 50).state;
        state = restart(state).state;
        record("restart");
        state = end(state).state;
        state = send(
          state,
          { mapId, characterId: CHARACTER_ID },
          realMs + 1000,
        ).state;
        record("second send");
      }
    }
  }
  return startsOnce;
}

/** The game maps of the data with their lists — read only for the tripwire, never as an expected value. */
function dataMaps() {
  return Object.fromEntries(
    Object.entries(MAPS).map(([mapId, map]) => [
      mapId,
      (map.resources || []).map((resource) => ({
        id: resource.id,
        stock: resource.stock,
      })),
    ]),
  );
}

/** What the data gives that `written` lacks, as messages for the maintainer. */
function notWrittenOut(read, written) {
  const where = "MAP_RESOURCES in tests/sim/map-run-tiles.test.mjs";
  const found = [];
  for (const [mapId, resources] of Object.entries(read)) {
    if (!(mapId in written)) {
      found.push(
        `the data gives the game map '${mapId}', which ${where} does not hold; add it there with its resources and stocks`,
      );
      continue;
    }
    const known = new Set(
      written[mapId].map((resource) => `${resource.id}:${resource.stock}`),
    );
    for (const resource of resources) {
      if (!known.has(`${resource.id}:${resource.stock}`)) {
        found.push(
          `the data gives '${mapId}' the resource '${resource.id}' with the stock ${resource.stock}, which ${where} does not hold; write it out there`,
        );
      }
    }
  }
  return found;
}

/** What breaks the sentence in one start's tiles, given the game map's list. */
function violations(start, resources) {
  const stockOf = Object.fromEntries(
    resources.map((resource) => [resource.id, resource.stock]),
  );
  const found = [];
  for (const tile of start.tiles) {
    const where = `${start.mapId} (${start.how} at ${start.realMs}) tile ${tile.col},${tile.row}`;
    for (const [resource, value] of Object.entries(tile.stock)) {
      if (!(resource in stockOf)) {
        found.push(`${where} holds ${resource}, missing from the map's list`);
      } else if (value !== 0 && value !== stockOf[resource]) {
        found.push(
          `${where} holds ${value} of ${resource}, neither none nor the stock per tile ${stockOf[resource]}`,
        );
      }
    }
  }
  return found;
}

test("each map run starts with tiles holding none or the stock per tile of each resource of the list, and nothing off it", () => {
  // invariant: map-run-tiles
  const result = starts();
  for (const mapId of Object.keys(MAP_RESOURCES)) {
    assert.equal(
      result.filter((start) => start.mapId === mapId).length,
      REAL_TIMES.length * STARTS_PER_TIME,
    );
  }
  const found = [];
  for (const start of result) {
    assert.ok(start.tiles.length > 0, "a map run started with no tiles");
    found.push(...violations(start, MAP_RESOURCES[start.mapId]));
  }
  assert.deepEqual(found, []);
});

test("over the starts each resource of a list stands on some tile with its stock and, except on Skraj lasu, is missing from some tile", () => {
  // invariant: map-run-tiles
  // decision: D-398 "Its resources are sticks, with density 1, a stock of 12 per tile"
  const result = starts();
  for (const [mapId, resources] of Object.entries(MAP_RESOURCES)) {
    for (const resource of resources) {
      const tiles = result
        .filter((start) => start.mapId === mapId)
        .flatMap((start) => start.tiles);
      assert.ok(
        tiles.some((tile) => tile.stock[resource.id] === resource.stock),
        `no tile of ${mapId} holds ${resource.id}`,
      );
      if (ON_EVERY_TILE.includes(mapId)) {
        assert.ok(
          tiles.every((tile) => tile.stock[resource.id] === resource.stock),
          `a tile of ${mapId} lacks ${resource.id}`,
        );
        continue;
      }
      assert.ok(
        tiles.some((tile) => !tile.stock[resource.id]),
        `every tile of ${mapId} holds ${resource.id}`,
      );
    }
  }
});

test("each send at a real time of SINGLE_TILE_TIMES gives its resource on one tile alone, within the sentence", () => {
  // invariant: map-run-tiles
  const result = starts();
  for (const [realMs, resource] of SINGLE_TILE_TIMES) {
    const start = result.find(
      (candidate) =>
        candidate.mapId === "forest" &&
        candidate.how === "send" &&
        candidate.realMs === realMs,
    );
    const holding = start.tiles.filter((tile) => tile.stock[resource]);
    assert.equal(
      holding.length,
      1,
      `the send at ${realMs} no longer gives ${resource} on one tile alone, so the starts may not reach a layout that places a resource no tile drew`,
    );
    assert.deepEqual(violations(start, MAP_RESOURCES.forest), []);
  }
});

test("every game map of the data and every resource of its list with its stock is written out in MAP_RESOURCES", () => {
  // invariant: map-run-tiles
  const read = dataMaps();
  assert.ok(
    Object.keys(read).length > 0,
    "the tripwire read no game map of the data",
  );
  assert.deepEqual(notWrittenOut(read, MAP_RESOURCES), []);
});

test("the tripwire fails on a game map, a resource or a stock that is not written out", () => {
  // invariant: map-run-tiles
  const same = Object.fromEntries(
    Object.entries(MAP_RESOURCES).map(([mapId, resources]) => [
      mapId,
      resources.map((resource) => ({ ...resource })),
    ]),
  );
  assert.deepEqual(notWrittenOut(same, MAP_RESOURCES), []);
  const newMap = { ...same, cave: [{ id: "stone", stock: 4 }] };
  assert.ok(
    notWrittenOut(newMap, MAP_RESOURCES).length > 0,
    "a new game map goes unseen",
  );
  const newResource = Object.fromEntries(
    Object.entries(same).map(([mapId, resources]) => [
      mapId,
      [...resources, { id: "stone", stock: 4 }],
    ]),
  );
  assert.ok(
    notWrittenOut(newResource, MAP_RESOURCES).length > 0,
    "a new resource on a map's list goes unseen",
  );
  const newStock = Object.fromEntries(
    Object.entries(same).map(([mapId, resources]) => [
      mapId,
      resources.map((resource) => ({ ...resource, stock: resource.stock + 1 })),
    ]),
  );
  assert.ok(
    notWrittenOut(newStock, MAP_RESOURCES).length > 0,
    "a changed stock goes unseen",
  );
});

test("the comparison flags a stock one more, one less or half of the one written out and a resource off the list", () => {
  // invariant: map-run-tiles
  const start = starts()[0];
  const resources = MAP_RESOURCES[start.mapId];
  assert.deepEqual(violations(start, resources), []);
  const changes = {
    "one more": (stock) => stock + 1,
    "one less": (stock) => stock - 1,
    half: (stock) => stock / 2,
  };
  for (const resource of resources) {
    for (const [label, change] of Object.entries(changes)) {
      const madeUp = structuredClone(start);
      madeUp.tiles[0].stock[resource.id] = change(resource.stock);
      assert.ok(
        violations(madeUp, resources).length > 0,
        `${label} of ${resource.id} goes unseen`,
      );
    }
  }
  const madeUp = structuredClone(start);
  madeUp.tiles[0].stock["off-the-list"] = 1;
  assert.ok(
    violations(madeUp, resources).length > 0,
    "a resource off the list goes unseen",
  );
});
