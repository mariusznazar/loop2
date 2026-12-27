import assert from "node:assert/strict";
import { test } from "node:test";
import { gearOnMap, rawNamedList } from "../../balance/character.mjs";
import { isOfOre } from "../../balance/ore-things.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import {
  measureProgram,
  measureProgression,
  programStocks,
  programStocksBy,
  seedRunsOf,
} from "../../balance/progression.mjs";
import { countChunk } from "../../balance/threads.mjs";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_ARCHETYPES,
  REFERENCE_PROGRAM_MAPS,
  REFERENCE_PROGRAM_NEEDS,
  always,
  craft,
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

// The mark of a map on which things of ore do not count, as the balance instrument obeys it (D-438,
// D-982), on made-up maps laid by an overlay after the game's own. Open and Shut are one map but for the
// mark, and are solved with a whetstone in the backpack alone. In the overlay a club is made of ore, so
// that a thing of ore can be worn and enchanted. No mage extracts, so for the way round over a map of the
// mage a bandage, which a mage makes of the moss of Mossy and brings out, carries the mark of a material
// taken by extraction.

const CRAFTSMAN = "craftsman";
const MAGE = "elementalMage";
const MARK = { withoutOreThings: true };
const laying = (...ids) =>
  ids.map((id) => ({ id, density: 1, stock: 12, renewMinutes: 30 }));
const HOLDING = {
  ...WARM_MAP,
  resources: laying("berry"),
  solving: { streak: 10, backpackItem: { item: "whetstone", count: 1 } },
};
const OVERLAY = {
  ITEMS: { club: { recipe: { uses: [{ item: "ore", count: 1 }] } } },
  MAPS: {
    oreSource: {
      ...WARM_MAP,
      name: "Source",
      resources: laying("berry"),
      solving: { streak: 60 },
    },
    oreMossy: {
      ...WARM_MAP,
      name: "Mossy",
      resources: laying("berry", "moss"),
      solving: { streak: 240 },
    },
    oreOpen: { ...HOLDING, name: "Open" },
    oreShut: { ...HOLDING, ...MARK, name: "Shut" },
  },
};

const RULES = [
  [satietyBelow(50), eat],
  [always, explore],
  [always, wander],
];
const PROGRAMS = {
  // Takes a thing of ore, and wears one enchanted.
  oreBearer: program({
    take: [
      ["whetstone", 1],
      ["berry", 2],
    ],
    groups: [{ name: "Program", rules: RULES }],
  }),
  oreNone: program({
    take: [["berry", 2]],
    groups: [{ name: "Program", rules: RULES }],
  }),
  // Makes a bandage of moss and brings it out with berries.
  oreBinder: program({
    bring: [
      ["bandage", 1],
      ["berry", 5],
    ],
    groups: [
      {
        name: "Program",
        rules: [
          [satietyBelow(50), eat],
          [itemBelow("bandage", 1), craft("bandage")],
          [itemBelow("berry", 7), gather("berry")],
          [itemBelow("moss", 4), gather("moss")],
          [itemBelow("moss", 4), walkTo("moss")],
          [always, explore],
          [always, wander],
        ],
      },
    ],
  }),
  oreTaker: program({
    take: [
      ["bandage", 1],
      ["berry", 2],
    ],
    groups: [{ name: "Program", rules: RULES }],
  }),
};
const NEEDS = {
  oreBearer: { gear: ["club"], enchanted: { club: "flame" } },
};

/** Runs `work` with the made-up maps, items and programs laid, and restores all of it once it has ended. */
async function withMadeUp(work, { overlay = {} } = {}) {
  const restores = [applyOverlay(OVERLAY), applyOverlay(overlay)];
  Object.assign(REFERENCE_PROGRAMS, PROGRAMS);
  Object.assign(REFERENCE_PROGRAM_NEEDS, NEEDS);
  for (const id of Object.keys(PROGRAMS)) {
    REFERENCE_PROGRAM_MAPS[id] = "oreSource";
    REFERENCE_PROGRAM_ARCHETYPES[id] = MAGE;
  }
  try {
    return await work();
  } finally {
    for (const id of Object.keys(PROGRAMS)) {
      delete REFERENCE_PROGRAMS[id];
      delete REFERENCE_PROGRAM_MAPS[id];
      delete REFERENCE_PROGRAM_ARCHETYPES[id];
      delete REFERENCE_PROGRAM_NEEDS[id];
    }
    for (const restore of restores.reverse()) restore();
  }
}

/** A stock written by hand that holds all the bearer names, made and as ingredients, and more ore. */
const STOCK = {
  runs: 1,
  complete: true,
  chest: { ore: 4, whetstone: 1, wolfFang: 1, berry: 5, stick: 3 },
  chestPieces: [pieceOfKind("whetstone")],
  mapId: "oreSource",
};

/** The one map run of the bearer on `mapId` from that stock. */
function bearerOn(mapId) {
  return measureProgram({
    mapId,
    programId: "oreBearer",
    practiceIn: {},
    seeds: [1],
    labels: { oreBearer: "P99" },
    gear: {},
    stock: STOCK,
  });
}

test("a thing is of ore where its recipe holds a material taken by extraction, itself or through another piece", () => {
  assert.deepEqual(
    ["ore", "whetstone", "pickaxe", "club", "stone", "berry"].map(isOfOre),
    [true, true, false, false, false, false],
  );
  // A pickaxe is made of a cord, and here a cord is made of ore.
  const restore = applyOverlay({
    ITEMS: { rope: { recipe: { uses: [{ item: "ore", count: 1 }] } } },
  });
  try {
    assert.equal(isOfOre("pickaxe"), true);
  } finally {
    restore();
  }
});

// Catches a thing of ore left to the program on a marked map, or taken from it on another one.
// decision: D-982 "On a map whose data say that things of ore do not count on it (D-438), whatever archetype measures it, every material taken by extraction alone and every thing made from one, directly or through other things, leaves the gear and the list of a program, with its enchantment and before any ingredient takes its place, and it leaves the chest that the stock brought out, so that no map of the mage before it brings such a thing round."
test("a mage's program gets its things of ore from the stock on a map without the mark, and none of them on one with it", async () => {
  const [open, shut] = await withMadeUp(() =>
    ["oreOpen", "oreShut"].map(bearerOn),
  );
  const [held] = open.results;
  assert.equal(held.gear.mainHand, "club");
  assert.equal(held.gearPieces.mainHand.enchantment.kind, "flame");
  assert.equal(held.taken.whetstone, 1);
  assert.equal(held.outcome, "solved");
  const [bare] = shut.results;
  assert.equal(bare.gear.mainHand, null);
  assert.equal(bare.taken.whetstone ?? 0, 0);
  assert.deepEqual(bare.takenPieces, []);
  assert.equal(bare.taken.berry, 2, "what is no thing of ore is taken");
  assert.notEqual(bare.outcome, "solved");
  assert.equal(shut.row.enchanted, undefined);
});

// Catches an ingredient or a fang asked for a thing that was to leave the list first.
test("on a marked map the stock is asked for no thing of ore, none of its ingredients and no fang for it, whoever measures the map", () =>
  withMadeUp(() => {
    const { take } = PROGRAMS.oreBearer.tripPlan;
    const { gear, enchanted } = NEEDS.oreBearer;
    const asked = (mapId, archetype) =>
      rawNamedList(take, gear, mapId, enchanted, archetype);
    for (const archetype of [MAGE, CRAFTSMAN]) {
      const open = asked("oreOpen", archetype).map(({ item }) => item);
      assert.ok(open.includes("ore") && open.includes("wolfFang"));
      assert.deepEqual(asked("oreShut", archetype), [
        { item: "berry", count: 2 },
      ]);
      assert.deepEqual(gearOnMap(gear, "oreShut", archetype), []);
    }
  }));

// Catches a filter that asks who measures the map, and a piece left in the chest beside its count.
test("on a marked map the chest holds no thing of ore, neither counted nor as a piece, whoever measures the map", () =>
  withMadeUp(() => {
    for (const archetype of [MAGE, CRAFTSMAN]) {
      const start = (mapId) =>
        seedRunsOf(
          {
            mapId,
            archetype,
            programId: "oreNone",
            practiceIn: {},
            gear: {},
          },
          STOCK,
        );
      assert.equal(start("oreOpen").chest.ore, 4);
      assert.equal(start("oreOpen").chestPieces.length, 1);
      const { chest, chestPieces } = start("oreShut");
      assert.deepEqual(chest, { wolfFang: 1, berry: 5, stick: 3 });
      assert.deepEqual(chestPieces, []);
    }
  }));

// Catches the list and the gear filtered while the chest that a map of the mage filled is not.
// decision: D-982 "On a map whose data say that things of ore do not count on it (D-438), whatever archetype measures it, every material taken by extraction alone and every thing made from one, directly or through other things, leaves the gear and the list of a program, with its enchantment and before any ingredient takes its place, and it leaves the chest that the stock brought out, so that no map of the mage before it brings such a thing round."
test("a thing of ore that a map of the mage before the marked one brings out does not reach the program there", async () => {
  const measured = await withMadeUp(
    async () => {
      let found;
      await measureProgression({
        mapIds: ["oreShut"],
        ladder: ["oreMossy", "oreShut"],
        seeds: [1, 2],
        programIds: ["oreBinder", "oreTaker"],
        runProgram: async (measurement) => {
          const result = measureProgram(measurement);
          if (
            measurement.mapId === "oreShut" &&
            measurement.programId === "oreTaker"
          )
            found = result;
          return result;
        },
      });
      return found;
    },
    { overlay: { ITEMS: { bandage: { extraction: ITEMS.ore.extraction } } } },
  );
  assert.ok(measured.row.stock.chest.bandage > 0, "precondition");
  for (const { taken } of measured.results) {
    assert.equal(taken.bandage ?? 0, 0);
    assert.equal(taken.berry, 2);
  }
});

// Catches a marked map that is run for the stock of a later one with a thing of ore its program takes.
test("a marked map that stands before the measured one is run for its stock by a program that takes no thing of ore", async () => {
  const takenOn = (map) =>
    withMadeUp(
      async () => {
        const taken = {};
        await measureProgression({
          mapIds: ["oreOpen"],
          ladder: ["oreSource", "oreOpen"],
          seeds: [1],
          programIds: ["oreBearer"],
          runStocks: async (measurement) => {
            for (const { mapId, program: run } of measurement.candidates)
              taken[mapId] = run.tripPlan.take;
            return programStocks(measurement);
          },
        });
        return taken.oreSource;
      },
      { overlay: { MAPS: { oreSource: map } } },
    );
  const berries = { item: "berry", count: 2 };
  assert.deepEqual(await takenOn({}), [
    { item: "whetstone", count: 1 },
    berries,
  ]);
  assert.deepEqual(await takenOn(MARK), [berries]);
});

/**
 * The comparison of Shut's twin with its opener, Open's twin, each with the mark where `opener` and
 * `opened` say so, from the stock written by hand, by the full measurement and by the quick one, which
 * agree, and the map runs asked of the full one, by map.
 */
async function comparedWith({ opener, opened, programIds = ["oreBearer"] }) {
  const maps = {
    orePlayed: { ...HOLDING, ...(opener && MARK), name: "Played" },
    oreAfter: {
      ...HOLDING,
      ...(opened && MARK),
      name: "After",
      opensAfter: "orePlayed",
    },
  };
  return withMadeUp(
    async () => {
      const options = {
        mapIds: ["oreAfter"],
        ladder: ["oreSource", "orePlayed", "oreAfter"],
        seeds: [1, 2, 3],
        programIds,
      };
      const played = [];
      const full = await measureProgression({
        ...options,
        runStocks: (measurement) =>
          programStocksBy(measurement, async (name, { takes }) =>
            takes.map(() => STOCK),
          ),
        runProgram: async (measurement) => {
          played.push(measurement.mapId);
          return measureProgram(measurement);
        },
      });
      const quick = await measureProgression({
        ...options,
        quick: {
          keyOf: (name, args) => ({
            digest: JSON.stringify([name, { ...args, seeds: 0, takes: 0 }]),
          }),
          count: async (name, args, { played: ofChunk }) =>
            name === "runSeeds"
              ? countChunk({ name, args, played: ofChunk })
              : { result: args.takes.map(() => STOCK), marked: true },
        },
      });
      assert.deepEqual(quick.maps, full.maps);
      const [{ openerBestShare, withOpenerShare }] = full.maps;
      return {
        shares: [openerBestShare, withOpenerShare],
        openerRuns: played.filter((mapId) => mapId === "orePlayed").length,
      };
    },
    { overlay: { MAPS: maps } },
  );
}

// Each map is solved with a whetstone alone, so a share of 0 is that of a character that went without it.
// decision: D-982 "Where the instrument compares a map with the map that opens it (D-448) and either of the two says so, these things leave the program and the chest on both, and the stock is not brought out anew."
test("a map is compared with its opener without things of ore on both where either of them has the mark", async () => {
  const shares = async (marks) => (await comparedWith(marks)).shares;
  assert.deepEqual(await shares({}), [100, 100]);
  assert.deepEqual(await shares({ opened: true }), [0, 0]);
  assert.deepEqual(await shares({ opener: true }), [0, 0]);
  assert.deepEqual(await shares({ opener: true, opened: true }), [0, 0]);
});

// Catches the opener played again where its result cannot differ, which adds to the counts of today.
test("the opener is played again for a marked map only where a program that counts there names a thing of ore", async () => {
  const runs = async (programIds) =>
    (await comparedWith({ opened: true, programIds })).openerRuns;
  assert.equal(await runs(["oreBearer"]), 2);
  assert.equal(await runs(["oreNone"]), 1);
});
