import assert from "node:assert/strict";
import { test } from "node:test";
import { joinStocks } from "../../balance/extraction-stock.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import {
  measureProgram,
  measureProgression,
  programStocks,
  programStocksBy,
  renderProgression,
} from "../../balance/progression.mjs";
import { STOCK_CHUNKS, stockSteps } from "../../balance/stock.mjs";
import { countChunk } from "../../balance/threads.mjs";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_ARCHETYPES,
  REFERENCE_PROGRAM_MAPS,
  REFERENCE_PROGRAM_NEEDS,
  always,
  eat,
  explore,
  gather,
  itemBelow,
  program,
  satietyBelow,
  walkTo,
  wander,
} from "../sim/reference-programs.mjs";
import { WARM_MAP } from "./progression-fixture.mjs";

// The ore of the mage's stock in the mode `progression` (D-477, D-956, D-982), on made-up maps laid by an
// overlay after the game's own and measured in the order of LADDER. Larder, a map of the mage, lays
// berries. Scree and Gully are maps of the craftsman: Scree lays all a pickaxe is made of, and Gully ore
// and berries, so that nobody chips the ore of Gully with what Gully lays. Open and Later are maps of the
// mage: Open is solved with a whetstone in the backpack, which is made of two pieces of ore.

const CRAFTSMAN = "craftsman";
const MAGE = "elementalMage";
const laying = (...ids) =>
  ids.map((id) => ({ id, density: 1, stock: 12, renewMinutes: 30 }));
const OVERLAY = {
  MAPS: {
    extLarder: {
      ...WARM_MAP,
      name: "Larder",
      resources: laying("berry"),
      solving: { streak: 60 },
    },
    extScree: {
      ...WARM_MAP,
      name: "Scree",
      resources: laying("stone", "stick", "fiber"),
      solving: { streak: 60 },
      measuredBy: CRAFTSMAN,
    },
    extGully: {
      ...WARM_MAP,
      name: "Gully",
      resources: laying("ore", "berry"),
      solving: { streak: 60, extractedHere: { item: "ore", count: 1 } },
      measuredBy: CRAFTSMAN,
    },
    extOpen: {
      ...WARM_MAP,
      name: "Open",
      resources: laying("berry"),
      solving: { streak: 10, backpackItem: { item: "whetstone", count: 1 } },
    },
    extLater: {
      ...WARM_MAP,
      name: "Later",
      resources: laying("berry"),
      solving: { streak: 10 },
    },
  },
};
const LADDER = Object.keys(OVERLAY.MAPS);

/** A program that brings each item of `goals` up to its count, by the action `take` gives for it. */
const getting = (goals, take = gather) =>
  program({
    bring: goals,
    groups: [
      {
        name: "Program",
        rules: [
          [satietyBelow(50), eat],
          ...goals.map(([item, count]) => [itemBelow(item, count), take(item)]),
          ...goals.map(([item, count]) => [
            itemBelow(item, count),
            walkTo(item),
          ]),
          [always, explore],
          [always, wander],
        ],
      },
    ],
  });
const living = (take) =>
  program({
    take,
    groups: [
      {
        name: "Program",
        rules: [
          [satietyBelow(50), eat],
          [always, explore],
          [always, wander],
        ],
      },
    ],
  });
const PROGRAMS = {
  extPicker: getting([["berry", 3]]),
  extQuarry: getting([
    ["stone", 2],
    ["stick", 1],
    ["fiber", 3],
  ]),
  extMiner: getting(
    [
      ["ore", 2],
      ["berry", 3],
    ],
    (item) =>
      item === "ore" ? { kind: "chip", resource: "ore" } : gather(item),
  ),
  extBearer: living([
    ["whetstone", 1],
    ["berry", 2],
  ]),
  // The bearer without its thing of ore.
  extTwin: living([["berry", 2]]),
};
const WRITTEN_FOR = {
  extPicker: ["extLarder", MAGE],
  extQuarry: ["extScree", CRAFTSMAN],
  extMiner: ["extGully", CRAFTSMAN],
  extBearer: ["extOpen", MAGE],
  extTwin: ["extOpen", MAGE],
};

/** Runs `work` with the made-up maps and programs laid, and takes them away once it has ended. */
async function withMadeUp(work, maps = {}) {
  const restore = applyOverlay({ MAPS: { ...OVERLAY.MAPS, ...maps } });
  Object.assign(REFERENCE_PROGRAMS, PROGRAMS);
  REFERENCE_PROGRAM_NEEDS.extMiner = { gear: ["pickaxe"] };
  for (const [id, [mapId, archetype]] of Object.entries(WRITTEN_FOR)) {
    REFERENCE_PROGRAM_MAPS[id] = mapId;
    REFERENCE_PROGRAM_ARCHETYPES[id] = archetype;
  }
  try {
    return await work();
  } finally {
    delete REFERENCE_PROGRAM_NEEDS.extMiner;
    for (const id of Object.keys(PROGRAMS)) {
      delete REFERENCE_PROGRAMS[id];
      delete REFERENCE_PROGRAM_MAPS[id];
      delete REFERENCE_PROGRAM_ARCHETYPES[id];
    }
    restore();
  }
}

const optionsOf = (given) => ({
  mapIds: ["extOpen"],
  ladder: LADDER,
  seeds: [1, 2, 3, 4],
  programIds: Object.keys(PROGRAMS),
  ...given,
});

/** The full measurement of `given`, with every measurement that asked for stocks and every program measured. */
async function fullOf(given) {
  const asked = [];
  const measured = [];
  const result = await measureProgression({
    ...optionsOf(given),
    runStocks: async (measurement) => {
      asked.push(measurement);
      return programStocks(measurement);
    },
    runProgram: async (measurement) => {
      const program = measureProgram(measurement);
      measured.push({ ...program, programId: measurement.programId });
      return program;
    },
  });
  const on = (mapId, programId) =>
    measured.find(
      (each) => each.row.mapId === mapId && each.programId === programId,
    );
  return { asked, on, result };
}

let whole;
/** The full measurement of Open and Later, made once. */
function wholeOf() {
  whole ??= withMadeUp(() => fullOf({ mapIds: ["extOpen", "extLater"] }));
  return whole;
}

/** The chunks the stocks of `programIds` ask for on Open, from what `asked` gave its measurement there. */
async function chunksOf(asked, given) {
  const chunks = [];
  const measurement = asked.find(({ mapId }) => mapId === "extOpen");
  await programStocksBy({ ...measurement, ...given }, async (name, args) => {
    chunks.push({ name, args });
    return STOCK_CHUNKS[name](args);
  });
  return chunks;
}

// Catches ore that never comes, and a Gully taken as a map of the mage, whose berries would count for him.
// decision: D-956 "The candidate maps of the extracted part are the maps before the measured one in the order of the data that are measured with another archetype than the mage, lay a material of that part at a density above 0 and can be solved by that archetype (D-438)."
// decision: D-956 "Of what the runs of the extracted part bring out, the stock holds the materials of that part alone, up to the count the list asks."
test("a mage's program with a thing of ore gets it from ore the craftsman's runs brought out, and its chest holds nothing else of those runs", async () => {
  // decision: D-438 "The stock of a map measured only with characters of other archetypes than the mage does not count for a map measured with the mage, save a material that the game's data mark as taken by extraction alone and the pieces made from it, directly or through other pieces."
  // decision: D-982 "A map measured only with characters of other archetypes than the mage is neither a candidate map nor a supplier for a map measured with the mage (D-438), save that such a map gives the mage the materials taken by extraction alone, as D-956 gives."
  const { on } = await wholeOf();
  const { row, results } = on("extOpen", "extBearer");
  const twin = on("extOpen", "extTwin").row.stock;
  assert.equal(row.stock.complete, true);
  assert.deepEqual(row.stock.chest, { ...twin.chest, ore: 2 });
  assert.deepEqual(row.stock.chestPieces, twin.chestPieces);
  assert.equal(row.solvedShare, 100);
  for (const { taken } of results) assert.equal(taken.whetstone, 1);
});

// Catches a source with no supplier or with the mage's program, and a number of runs of one part alone.
// decision: D-956 "The stock is complete where both parts are, its number of runs is the sum of the runs of the two, and the report of the measurement names the maps of both."
test("the ore comes from the craftsman's map fed by the supplier of its own measurement, and the runs and the maps of both parts are reported", async () => {
  // decision: D-956 "Their runs are those of a character of that archetype, with the best program for it and with its practice."
  const { asked, on, result } = await wholeOf();
  const { stock } = on("extOpen", "extBearer").row;
  const { runs } = on("extOpen", "extTwin").row.stock;
  assert.deepEqual(stock.parts, {
    extracted: {
      mapId: "extGully",
      mapName: "Gully",
      feederMapId: "extScree",
      feederName: "Scree",
    },
    rest: {
      mapId: "extLarder",
      mapName: "Larder",
      feederMapId: null,
      feederName: null,
    },
  });
  const [source] = asked.find(
    ({ mapId }) => mapId === "extOpen",
  ).extractionSources;
  assert.equal(source.archetype, CRAFTSMAN);
  assert.equal(source.program, PROGRAMS.extMiner);
  assert.ok(source.practice.extraction > 0, "the practice of the craftsman");
  const ofOre = await withMadeUp(() =>
    STOCK_CHUNKS.fedAttempts({
      candidate: source,
      entries: [
        {
          take: [{ item: "ore", count: 2 }],
          ownItems: [{ item: "ore", count: 2 }],
        },
      ],
      practice: source.practice,
      gear: {},
      maxRuns: 100,
    }),
  );
  assert.ok(ofOre[0].runs >= 2, "precondition: Gully and its supplier are run");
  assert.equal(stock.runs, runs + ofOre[0].runs);
  assert.ok(
    renderProgression(result).includes(
      `Open: ${stock.runs} manual runs, the materials taken by extraction from Gully fed by manual runs of Scree and the rest from Larder`,
    ),
  );
});

// Catches a split that moves the runs of the rest, and maps of the craftsman measured for no ore.
// decision: D-956 "The other ingredients of a thing made of ore belong to the rest, and a list with no extracted part is brought out as D-477 alone gives."
test("a list with no ore asks for the runs it asks for with no map of ore, and the rest of a list with ore for the same", async () => {
  const { asked } = await wholeOf();
  await withMadeUp(async () => {
    const plain = await chunksOf(asked, { programIds: ["extTwin"] });
    const { candidates, practiceIn } = asked.find(
      ({ mapId }) => mapId === "extOpen",
    );
    const bare = stockSteps({
      takes: [[{ item: "berry", count: 2 }]],
      candidates,
      practice: practiceIn,
      gear: {},
    }).next().value;
    const split = await chunksOf(asked, { programIds: ["extBearer"] });
    const onLarder = split.filter(
      ({ args }) => args.candidate.mapId === "extLarder",
    );
    assert.deepEqual(plain, bare);
    assert.deepEqual(onLarder, plain);
    const none = await fullOf({
      programIds: Object.keys(PROGRAMS).filter((id) => id !== "extBearer"),
    });
    assert.deepEqual(
      none.asked.map(({ mapId }) => mapId),
      ["extLarder", "extOpen"],
    );
  });
});

// Catches ore given with no runs, a Gully counted though nobody can solve it, and one behind the map.
test("where no map before the measured one gives ore, the stock is not complete and the thing of ore is not made", async () => {
  const cases = {
    "no supplier": { ladder: ["extLarder", "extGully", "extOpen"] },
    "no ore": { ladder: ["extLarder", "extScree", "extOpen"] },
    "the ore behind": {
      ladder: ["extLarder", "extScree", "extOpen", "extGully"],
    },
    "no program of the craftsman": { programIds: ["extPicker", "extBearer"] },
  };
  for (const [name, given] of Object.entries(cases)) {
    const { on } = await withMadeUp(() => fullOf(given));
    const { row, results } = on("extOpen", "extBearer");
    assert.equal(row.stock.complete, false, name);
    assert.equal(row.stock.chest.ore ?? 0, 0, name);
    assert.ok(row.stock.chest.berry >= 2, `${name}: the rest is brought out`);
    for (const { taken } of results)
      assert.equal(taken.whetstone ?? 0, 0, name);
  }
});

// Catches a map of the mage taken for the supplier, also where the craftsman measures it beside him.
// decision: D-956 "Such a map keeps the supplier its own measurement has only where that supplier is measured with that archetype alone, and goes without a supplier where the mage measures the supplier too; the runs of a supplier are never fed themselves."
test("a map of ore whose supplier the mage measures too goes without it", async () => {
  const { measuredBy, ...scree } = OVERLAY.MAPS.extScree;
  assert.equal(measuredBy, CRAFTSMAN, "precondition");
  const { asked, on } = await withMadeUp(() => fullOf(), { extScree: scree });
  const [source] = asked.find(
    ({ mapId }) => mapId === "extOpen",
  ).extractionSources;
  assert.equal(source.mapId, "extGully");
  assert.equal(source.feed, null);
  assert.equal(on("extOpen", "extBearer").row.stock.complete, false);
});

// Catches the row of a wall that names the maps of the rest alone.
test("the comparison of a wall names the maps of both parts of the thing program's stock", async () => {
  const { result } = await withMadeUp(() =>
    fullOf({ thingProgramId: "extBearer" }),
  );
  const [, row] = result.comparisons[0].rows;
  assert.equal(row.stock.parts.extracted.mapId, "extGully", "precondition");
  assert.ok(
    renderProgression(result).includes(
      `${row.programLabel} ${row.stock.runs} manual runs, the materials taken by extraction from Gully fed by manual runs of Scree and the rest from Larder`,
    ),
  );
});

// Catches a fill of a map of the mage that waits for ore its supplier never brings.
test("what a fill brings a later map's chest to leaves out the ore of a map of the mage", async () => {
  const { asked } = await wholeOf();
  const { candidates } = asked.find(({ mapId }) => mapId === "extLater");
  const { feed } = candidates.find(({ mapId }) => mapId === "extOpen");
  assert.equal(feed.mapId, "extLarder");
  assert.deepEqual(feed.target, [{ item: "berry", count: 2 }]);
});

// Catches the list of a craftsman split too, whose ore comes from his candidates with all else.
test("in a measurement with the craftsman the list is brought out whole", async () => {
  const { asked } = await wholeOf();
  const [first] = await withMadeUp(() =>
    chunksOf(asked, { programIds: ["extBearer"], archetype: CRAFTSMAN }),
  );
  assert.deepEqual(first.args.takes, [
    [
      { item: "ore", count: 2 },
      { item: "berry", count: 2 },
    ],
  ]);
});

// decision: D-956 "Of what the runs of the extracted part bring out, the stock holds the materials of that part alone, up to the count the list asks."
test("the joined stock takes ore up to the count of the list, and a list that was not split keeps its stock", async () => {
  const stock = (chest) => ({
    runs: 3,
    complete: true,
    chest,
    chestPieces: [],
    mapId: null,
  });
  const untouched = stock({ stick: 1 });
  const [joined, kept] = joinStocks(
    {
      extractions: [
        { places: [0], input: { takes: [[{ item: "ore", count: 2 }]] } },
      ],
    },
    [stock({ berry: 4 }), untouched],
    [[{ ...stock({ ore: 5, berry: 7, stone: 1 }), runs: 4 }]],
  );
  assert.deepEqual(joined.chest, { berry: 4, ore: 2 });
  assert.equal(joined.runs, 7);
  assert.equal(kept, untouched);
});

// Catches a quick measurement that brings the ore out otherwise than the full one.
test("the quick measurement gives the maps of the full one where a program takes a thing of ore", async () => {
  const { result } = await wholeOf();
  const quick = await withMadeUp(() =>
    measureProgression({
      ...optionsOf({ mapIds: ["extOpen", "extLater"] }),
      quick: {
        keyOf: (name, args) => ({
          digest: JSON.stringify([name, { ...args, seeds: 0, takes: 0 }]),
        }),
        count: async (name, args, { played }) =>
          countChunk({ name, args, played }),
      },
    }),
  );
  assert.deepEqual(quick.maps, result.maps);
});
