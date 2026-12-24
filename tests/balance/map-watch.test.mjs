import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resourceTargets } from "../../dist/browser/sim/action-targets.js";
import { prerequisitesOf, runSeeds } from "../../balance/engine.mjs";
import { watched } from "../../balance/map-watch.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import { STOCK_CHUNKS } from "../../balance/stock.mjs";
import { withThreads } from "../../balance/threads.mjs";
import { forestBest, forestClearcutMaker } from "../sim/reference-programs.mjs";

// The watch over the maps a chunk does not play: which reads mark the chunk, that every read gives the
// true value, and that the table of the maps comes out as it went in. forestDeep opens after forest and
// forest after forestEdge, while forestRavine3 lies in no chain of theirs.

const FAR = "forestRavine3";

test("a read of a map not played that no key covers marks the chunk, and gives the true value", () => {
  const far = structuredClone(MAPS[FAR]);
  const cases = {
    "a field": [() => MAPS[FAR].ambientTemperature, far.ambientTemperature],
    "a field no map has": [() => MAPS[FAR].noSuchField, undefined],
    "a number of a resource": [
      () => MAPS[FAR].resources.map(({ id, density }) => [id, density]),
      far.resources.map(({ id, density }) => [id, density]),
    ],
    "a resource whole": [
      () => ({ ...MAPS[FAR].resources[0] }),
      far.resources[0],
    ],
    "the names of the fields": [() => Object.keys(MAPS[FAR]), Object.keys(far)],
    "every name on the map": [
      () => Reflect.ownKeys(MAPS[FAR]),
      Reflect.ownKeys(far),
    ],
    "whether a field stands": [() => "noSuchField" in MAPS[FAR], false],
    "the descriptor of a field": [
      () => Object.getOwnPropertyDescriptor(MAPS[FAR], "name").value,
      far.name,
    ],
    "the opener of a map outside the chain": [
      () => MAPS[FAR].opensAfter,
      far.opensAfter,
    ],
    "a field of an opener": [
      () => MAPS.forest.ambientTemperature,
      structuredClone(MAPS.forest).ambientTemperature,
    ],
  };
  for (const [read, [count, expected]] of Object.entries(cases))
    assert.deepEqual(
      watched(["forestDeep"], count),
      { result: expected, marked: true },
      read,
    );
});

test("a read of the identifiers of the resources, of the openers in the chain and of the maps played marks nothing", () => {
  const cases = {
    "the resources of every map": [
      () => Object.values(MAPS).map((map) => map.resources.map(({ id }) => id)),
      Object.values(structuredClone(MAPS)).map((map) =>
        map.resources.map(({ id }) => id),
      ),
    ],
    "the game's own reader of them": [
      () => resourceTargets("summon"),
      resourceTargets("summon"),
    ],
    "the chain of openers": [
      () => prerequisitesOf("forestDeep"),
      ["forestEdge", "forest"],
    ],
    "a map played": [
      () => ({ ...MAPS.forestDeep }),
      structuredClone(MAPS.forestDeep),
    ],
    "another table": [() => ITEMS.stick, structuredClone(ITEMS.stick)],
  };
  for (const [read, [count, expected]] of Object.entries(cases))
    assert.deepEqual(
      watched(["forestDeep"], count),
      { result: expected, marked: false },
      read,
    );
});

test("the table of the maps is the same after a chunk, a marked one, and one that throws", () => {
  const before = Object.entries(MAPS);
  const values = structuredClone(MAPS);
  const assertSame = () => {
    const after = Object.entries(MAPS);
    assert.deepEqual(
      after.map(([mapId]) => mapId),
      before.map(([mapId]) => mapId),
    );
    // Each map is the very object it was, not a copy or one still under the watch.
    after.forEach(([mapId, map], index) =>
      assert.ok(map === before[index][1], mapId),
    );
    assert.deepEqual(MAPS, values);
  };
  watched(["forest"], () => MAPS.forest.name);
  assertSame();
  watched(["forest"], () => MAPS[FAR].name);
  assertSame();
  assert.throws(
    () =>
      watched(["forest"], () => {
        throw new Error("the chunk failed");
      }),
    /the chunk failed/,
  );
  assertSame();
});

const STICK = { item: "stick", count: 2 };
const BERRY = { item: "berry", count: 2 };
const candidate = {
  mapId: "forestDeep",
  program: forestClearcutMaker,
  branches: [],
  gear: [],
  enchanted: {},
  standing: [],
  feed: {
    mapId: "forest",
    program: forestBest,
    branches: [],
    target: [STICK],
  },
};
const START = { practice: {}, gear: {}, maxRuns: 4 };
/** One chunk of each kind, with the maps it plays. */
const CHUNK_OF_EACH_KIND = [
  [
    "runSeeds",
    { mapId: "forest", program: forestBest, seeds: [1, 2, 3] },
    ["forest"],
  ],
  [
    "stockAttempts",
    { ...START, takes: [[STICK], [BERRY]], candidate },
    ["forestDeep"],
  ],
  [
    "fedAttempts",
    {
      ...START,
      entries: [{ take: [STICK, BERRY], ownItems: [BERRY] }],
      candidate,
    },
    ["forestDeep", "forest"],
  ],
];

// Catches a reader the game or the instrument gains that takes from a map not played more than the keys cover.
test("no chunk a line is counted by reads of other maps more than the keys cover, and its result under the watch is the one without it", () => {
  const functions = { runSeeds, ...STOCK_CHUNKS };
  for (const [name, args, played] of CHUNK_OF_EACH_KIND) {
    const plain = functions[name](args);
    assert.deepEqual(
      watched(played, () => functions[name](args)),
      { result: plain, marked: false },
      name,
    );
  }
});

const OVERLAY = {
  MAPS: {
    watchedForest: {
      ...MAPS.forest,
      name: "Las próby",
      ambientTemperature: 18,
    },
  },
};

/** The answers of the one way to count a chunk, on `threads` threads with the overlay laid. */
function answersOn(threads) {
  const runs = { mapId: "watchedForest", program: forestBest, seeds: [1, 2] };
  return withThreads({ threads, overlays: [OVERLAY] }, ({ count }) =>
    Promise.all([
      ...CHUNK_OF_EACH_KIND.map(([name, args, played]) =>
        count(name, args, { played }),
      ),
      count("runSeeds", runs, { played: ["watchedForest"], rank: 2 }),
      // The map of the runs is left out of the maps played, so the runs read a map under the watch.
      count("runSeeds", runs, { played: ["forest"] }),
      count("runSeeds", runs),
    ]),
  );
}

// invariant: balance-instrument-threads
test("a chunk is counted the same on one thread and on two, under the watch and without it, with the overlay laid", async () => {
  const restore = applyOverlay(OVERLAY);
  try {
    const one = await answersOn(1);
    assert.deepEqual(
      one.map(({ marked }) => marked),
      [false, false, false, false, true, undefined],
    );
    const plain = one.at(-1);
    assert.deepEqual(
      plain.map(({ seed }) => seed),
      [1, 2],
    );
    assert.deepEqual(one.at(-2).result, plain);
    assert.deepEqual(one.at(-3).result, plain);
    assert.deepEqual(await answersOn(2), one);
  } finally {
    restore();
  }
});

test("an error of a chunk under the watch reaches the caller on one thread and on two", async () => {
  const args = { mapId: "noSuchMap", program: forestBest, seeds: [1] };
  for (const threads of [1, 2])
    await assert.rejects(
      withThreads({ threads }, ({ count }) =>
        count("runSeeds", args, { played: ["noSuchMap"] }),
      ),
      /noSuchMap/,
    );
});
