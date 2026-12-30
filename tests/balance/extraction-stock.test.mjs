import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { charactersOf } from "../../balance/counted-programs.mjs";
import {
  extractionSourcesOf,
  joinStocks,
  partedStocks,
} from "../../balance/extraction-stock.mjs";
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

// The ore of a stock brought out apart in the mode `progression` (D-477, D-956, D-982), for the mage and for
// a craftsman who brings it from home, on made-up maps laid by an
// overlay after the game's own and measured in the order of LADDER. Larder, a map of the mage, lays
// berries. Scree and Gully are maps of the craftsman: Scree lays all a pickaxe is made of, and Gully ore
// and berries, so that nobody chips the ore of Gully with what Gully lays, and its runs for the ore start
// with the stock brought out for it in its own measurement. Open and Later are maps of the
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

/** Gully's miner with a list that no map of the order can fill, so that the stock of Gully is never complete. */
const WANTING_MINER = {
  extMiner: {
    ...PROGRAMS.extMiner,
    tripPlan: {
      ...PROGRAMS.extMiner.tripPlan,
      take: [{ item: "moss", count: 1 }],
    },
  },
};

/** A map of the craftsman that lays no ore, so that its programs bring it from home. */
const FORGE = {
  extForge: {
    ...WARM_MAP,
    name: "Forge",
    resources: laying("berry"),
    solving: { streak: 10, backpackItem: { item: "whetstone", count: 1 } },
    measuredBy: CRAFTSMAN,
  },
};
/** A second such map, which takes its stocks from Forge among others. */
FORGE.extAnvil = { ...FORGE.extForge, name: "Anvil" };
/** The programs beyond `PROGRAMS`: Forge's smith, and a packer of the same list written for Gully. */
const FORGE_PROGRAMS = {
  extSmith: PROGRAMS.extBearer,
  extPacker: PROGRAMS.extBearer,
};
const FORGE_WRITTEN_FOR = {
  extSmith: ["extForge", CRAFTSMAN],
  extPacker: ["extGully", CRAFTSMAN],
};

/** Runs `work` with the made-up maps and programs laid, and takes them away once it has ended. */
async function withMadeUp(work, maps = {}, programs = {}) {
  const restore = applyOverlay({
    MAPS: { ...OVERLAY.MAPS, ...FORGE, ...maps },
  });
  Object.assign(REFERENCE_PROGRAMS, PROGRAMS, FORGE_PROGRAMS, programs);
  REFERENCE_PROGRAM_NEEDS.extMiner = { gear: ["pickaxe"] };
  const writtenFor = { ...WRITTEN_FOR, ...FORGE_WRITTEN_FOR };
  for (const [id, [mapId, archetype]] of Object.entries(writtenFor)) {
    REFERENCE_PROGRAM_MAPS[id] = mapId;
    REFERENCE_PROGRAM_ARCHETYPES[id] = archetype;
  }
  try {
    return await work();
  } finally {
    delete REFERENCE_PROGRAM_NEEDS.extMiner;
    for (const id of Object.keys(writtenFor)) {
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

/** The candidate for the ore that the measurement of Open was given. */
function sourceIn(asked) {
  const { extractionSources } = asked.find(({ mapId }) => mapId === "extOpen");
  assert.equal(extractionSources.length, 1, "precondition: Gully alone");
  return extractionSources[0];
}

let withoutSupplier;
/** Open with Scree measured by the mage too, so that the supplier of Gully falls away, made once. */
function fullWithoutSupplier() {
  const { measuredBy, ...scree } = OVERLAY.MAPS.extScree;
  assert.equal(measuredBy, CRAFTSMAN, "precondition");
  withoutSupplier ??= withMadeUp(() => fullOf(), { extScree: scree });
  return withoutSupplier;
}

let wanting;
/** Open where the stock of Gully is not complete, made once. */
function fullOfWanting() {
  wanting ??= withMadeUp(() => fullOf(), {}, WANTING_MINER);
  return wanting;
}

/** The stock of `count` pieces of ore for the mage from `sources`, in at most `maxRuns` runs for the ore. */
function oreStock(sources, count, maxRuns = 100) {
  const [stock] = partedStocks({
    takes: [[{ item: "ore", count }]],
    candidates: [],
    extractionSources: sources,
    practice: {},
    gear: {},
    maxRuns,
  });
  return stock;
}

// Catches ore runs that start with an empty chest, supplies that reach the mage, and runs left uncounted.
// decision: D-956 "Each run of such a map for the ore starts anew with the stock brought out for that map in its own measurement, beside what the run gets as above, where that stock was complete, and nothing of these supplies enters the stock of the measured character."
// decision: D-956 "The report says how many of the runs went into the supplies."
test("a run for ore that brings none from an empty chest brings it with the supplies of its map, which the mage never holds and the report counts", async () => {
  const { asked, on, result } = await fullWithoutSupplier();
  const source = sourceIn(asked);
  const ore = [{ item: "ore", count: 2 }];
  const [bare] = await withMadeUp(() =>
    STOCK_CHUNKS.stockAttempts({
      candidate: source,
      takes: [ore],
      practice: source.practice,
      gear: {},
      maxRuns: 100,
    }),
  );
  assert.equal(bare.chest.ore ?? 0, 0, "precondition: no ore from nothing");
  const { row } = on("extOpen", "extBearer");
  const twin = on("extOpen", "extTwin").row.stock;
  const own = on("extGully", "extMiner").row.stock;
  assert.equal(own.complete, true, "precondition");
  assert.ok(own.runs > 0, "precondition: the supplies take runs");
  assert.equal(row.stock.complete, true);
  assert.deepEqual(row.stock.chest, { ...twin.chest, ore: 2 });
  assert.deepEqual(row.stock.chestPieces, twin.chestPieces);
  const { supplyRuns } = row.stock.parts.extracted;
  const oreRuns = row.stock.runs - twin.runs - supplyRuns;
  assert.ok(oreRuns >= 1);
  assert.equal(supplyRuns, oreRuns * own.runs);
  assert.ok(
    renderProgression(result).includes(
      `Open: ${row.stock.runs} manual runs, the materials taken by extraction from Gully, ${supplyRuns} of the runs for the supplies its runs started with, and the rest from Larder`,
    ),
  );
});

// Catches supplies counted once for all the runs, and a bound that the runs of the supplies use up.
// decision: D-956 "The bound of stock runs (D-477) holds the runs for the ore alone, while the runs of the extracted part are counted as the runs for the ore times one more than the runs that stock took, since it is brought out anew before each of them."
test("the supplies are counted before each run for the ore, and the bound holds the runs for the ore alone", async () => {
  const { asked } = await fullWithoutSupplier();
  const source = sourceIn(asked);
  const costly = { ...source, supplies: { ...source.supplies, runs: 7 } };
  await withMadeUp(() => {
    const cut = oreStock([costly], 40, 3);
    assert.equal(cut.complete, false);
    // Three runs, each with the seven before it.
    assert.equal(cut.runs, 24);
    assert.equal(cut.parts.extracted.supplyRuns, 21);
    // One run brings out at most two pieces.
    const six = oreStock([costly], 6);
    assert.equal(six.complete, true);
    assert.deepEqual(six.chest, { ore: 6 });
    assert.ok(six.runs >= 24, `${six.runs} runs`);
    assert.equal(six.runs % 8, 0);
  });
});

// Catches ore of the supplies that a run carries in and out again counted as ore it brought.
test("ore that a run carries in from its supplies never comes to the mage", async () => {
  const { asked } = await fullWithoutSupplier();
  const source = sourceIn(asked);
  const { program: miner, supplies } = source;
  const carrier = {
    ...source,
    program: {
      ...miner,
      tripPlan: { ...miner.tripPlan, take: [{ item: "ore", count: 1 }] },
    },
    supplies: {
      ...supplies,
      list: [...supplies.list, { item: "ore", count: 1 }],
    },
  };
  await withMadeUp(() => {
    // The miner chips until it holds two pieces. The first run finds no ore to carry in and brings two;
    // the second carries one of those in, chips one, and brings two out: three in all.
    assert.deepEqual(oreStock([carrier], 4, 2).chest, { ore: 3 });
  });
});

// Catches supplies whose runs do not weigh in the choice between two maps of ore.
test("of a map with supplies and one with a supplier the stock is the one with fewer runs, those of the supplies counted", async () => {
  const fed = sourceIn((await fullOfWanting()).asked);
  const supplied = sourceIn((await fullWithoutSupplier()).asked);
  const at = (runs) => ({
    ...supplied,
    supplies: { ...supplied.supplies, runs },
  });
  await withMadeUp(() => {
    const viaSupplier = oreStock([fed], 2);
    assert.equal(viaSupplier.complete, true, "precondition");
    assert.ok(viaSupplier.runs < 1000, "precondition");
    assert.deepEqual(oreStock([fed, at(1000)], 2), viaSupplier);
    assert.equal(oreStock([fed, at(0)], 2).parts.extracted.supplyRuns, 0);
  });
});

// Catches a source with no supplier or with the mage's program, and a number of runs of one part alone.
// decision: D-956 "The stock is complete where both parts are, its number of runs is the sum of the runs of the two, and the report of the measurement names the maps of both."
test("where the stock of the craftsman's map was not complete, the ore comes from it fed by the supplier of its own measurement, and the runs and the maps of both parts are reported", async () => {
  // decision: D-956 "Their runs are those of a character of that archetype, with the best program for it and with its practice."
  const { asked, on, result } = await fullOfWanting();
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
  const source = sourceIn(asked);
  assert.equal(source.supplies, undefined);
  assert.equal(source.archetype, CRAFTSMAN);
  assert.equal(source.program, WANTING_MINER.extMiner);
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

// Catches the maps before measured for the ore of the cook, who measures Las — rozstaje and has a program
// of his on Las — głębiej: neither map lays ore.
test("the ore of the game's maps is asked of the craftsman's measurements alone, and of none of the cook's", async () => {
  const ladder = Object.keys(MAPS);
  const programIds = Object.keys(REFERENCE_PROGRAMS);
  const asked = [];
  await extractionSourcesOf({
    mapId: ladder.at(-1),
    archetype: CRAFTSMAN,
    takes: [[{ item: "ore", count: 1 }]],
    programIds,
    characters: charactersOf({ ladder, programIds }),
    takenBefore: async (mapId, archetype) => {
      asked.push(archetype);
      return {};
    },
    candidatesOf: () => [],
  });
  assert.ok(
    Object.values(REFERENCE_PROGRAM_ARCHETYPES).includes("cook"),
    "precondition: a program of the cook is among those measured",
  );
  assert.deepEqual(asked, [CRAFTSMAN]);
});

// Catches ore of a map measured with the cook alone brought to a craftsman or to the mage, straight from
// that map or through it as the supplier of another map of the cook.
// decision: D-982 "A map measured with the cook alone is neither a candidate map nor a supplier for a map measured with another archetype, that of the craftsman included."
test("a map measured with the cook alone gives its ore and its supplies to a measurement with the cook alone", async () => {
  const cooks = (name) => ({
    ...WARM_MAP,
    name,
    resources: laying("ore"),
    solving: { streak: 60 },
    measuredBy: "cook",
  });
  const maps = { extPantry: cooks("Pantry"), extStall: cooks("Stall") };
  const written = {
    extForager: ["extPantry", "cook"],
    // A program of the craftsman on Stall, which is so not measured with the cook alone.
    extHawker: ["extStall", CRAFTSMAN],
  };
  const programs = {
    extForager: PROGRAMS.extTwin,
    extHawker: PROGRAMS.extTwin,
  };
  const fromPantry = { mapId: "extPantry", archetype: "cook" };
  const candidates = [
    { mapId: "extPantry", archetype: "cook", feed: null },
    { mapId: "extStall", archetype: "cook", feed: fromPantry },
  ];
  await withMadeUp(
    async () => {
      for (const [id, [mapId, archetype]] of Object.entries(written)) {
        REFERENCE_PROGRAM_MAPS[id] = mapId;
        REFERENCE_PROGRAM_ARCHETYPES[id] = archetype;
      }
      try {
        const ladder = [...LADDER, "extPantry", "extStall", "extForge"];
        const programIds = [
          ...Object.keys(PROGRAMS),
          "extForager",
          "extHawker",
        ];
        const offered = async (archetype) => {
          const found = await extractionSourcesOf({
            mapId: "extForge",
            archetype,
            takes: [[{ item: "ore", count: 1 }]],
            programIds,
            characters: charactersOf({ ladder, programIds }),
            takenBefore: async () => ({
              before: candidates.map(({ mapId }) => ({
                mapId,
                stockComplete: false,
                manualRuns: 0,
              })),
            }),
            candidatesOf: () => candidates,
          });
          return found.map(({ mapId, feed }) => [mapId, feed?.mapId ?? null]);
        };
        for (const archetype of [MAGE, CRAFTSMAN])
          assert.deepEqual(await offered(archetype), [["extStall", null]]);
        assert.deepEqual(await offered("cook"), [
          ["extPantry", null],
          ["extStall", "extPantry"],
        ]);
      } finally {
        for (const id of Object.keys(written)) {
          delete REFERENCE_PROGRAMS[id];
          delete REFERENCE_PROGRAM_MAPS[id];
          delete REFERENCE_PROGRAM_ARCHETYPES[id];
        }
      }
    },
    maps,
    programs,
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
test("a map of ore whose supplier the mage measures too goes without it, and gives no ore where its own stock was not complete", async () => {
  const { measuredBy, ...scree } = OVERLAY.MAPS.extScree;
  assert.equal(measuredBy, CRAFTSMAN, "precondition");
  const { asked, on } = await withMadeUp(
    () => fullOf(),
    { extScree: scree },
    WANTING_MINER,
  );
  const source = sourceIn(asked);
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
      `${row.programLabel} ${row.stock.runs} manual runs, the materials taken by extraction from Gully, ${row.stock.parts.extracted.supplyRuns} of the runs for the supplies its runs started with, and the rest from Larder`,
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

// Catches the list split for a craftsman who finds the ore on the map his program is written for, and
// one kept whole for a craftsman who brings it from home, also when the measured map is another.
// decision: D-956 "In a measurement with the craftsman the instrument does so only for the list of a program written for a map that lays none of the materials of its extracted part at a density above 0, on whatever map that list is brought out, and every other list is brought out as D-477 alone gives."
test("a craftsman's list is brought out whole where his program's map lays its ore, and without the ore where it lays none", async () => {
  const { asked } = await wholeOf();
  const [whole, parted] = await withMadeUp(async () => [
    await chunksOf(asked, { programIds: ["extPacker"], archetype: CRAFTSMAN }),
    await chunksOf(asked, {
      programIds: ["extSmith"],
      archetype: CRAFTSMAN,
      mapId: "extGully",
    }),
  ]);
  assert.deepEqual(whole[0].args.takes, [
    [
      { item: "ore", count: 2 },
      { item: "berry", count: 2 },
    ],
  ]);
  assert.deepEqual(parted[0].args.takes, [[{ item: "berry", count: 2 }]]);
});

// Catches a craftsman who goes to his map without the ore its program brings from home.
// decision: D-956 "Each run of such a map for the ore starts anew with the stock brought out for that map in its own measurement, beside what the run gets as above, where that stock was complete, and nothing of these supplies enters the stock of the measured character."
test("a craftsman on a map that lays no ore gets the ore of his list from an earlier map of ore", async () => {
  const { asked, on } = await withMadeUp(() =>
    fullOf({
      mapIds: ["extForge", "extAnvil"],
      ladder: [...LADDER, "extForge", "extAnvil"],
      programIds: ["extPicker", "extQuarry", "extMiner", "extSmith"],
    }),
  );
  const { row, results } = on("extForge", "extSmith");
  assert.equal(row.stock.complete, true);
  assert.equal(row.stock.chest.ore, 2);
  assert.equal(row.stock.parts.extracted.mapId, "extGully");
  for (const { taken } of results) assert.equal(taken.whetstone, 1);
  // What a fill brings Forge's chest to, for a later map, leaves out the ore no supplier of it brings.
  const { candidates } = asked.find(({ mapId }) => mapId === "extAnvil");
  const { feed } = candidates.find(({ mapId }) => mapId === "extForge");
  assert.deepEqual(feed.target, [{ item: "berry", count: 2 }]);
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
