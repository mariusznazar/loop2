import assert from "node:assert/strict";
import { test } from "node:test";
import { buildSkills, seedRange, sweep } from "../../balance/engine.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import { standingThings, withThings } from "../../balance/character.mjs";
import { makeState } from "../../balance/engine.mjs";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import {
  measureProgram,
  measureProgression,
  programStocksInput,
  renderProgression,
  seedRunsOf,
  skillsFor,
} from "../../balance/progression.mjs";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_MAPS,
  REFERENCE_PROGRAM_NEEDS,
  always,
  eat,
  explore,
  forestSettledPatrol,
  gather,
  itemBelow,
  program,
  satietyBelow,
  walkTo,
  wander,
} from "../sim/reference-programs.mjs";

// The character the mode `progression` builds from what a reference program names (D-438): its passive
// branches, bought from its practice, and its gear, put on from the stock brought out of the maps
// before (D-477). The maps are made up, laid by an overlay apart from the game's maps, and warm, so a
// character dies of hunger alone. Workshop holds sticks, berries, stones and fibre, all that a club is
// made of, and is solved with a stick
// in the backpack, so the programs that gather none, the holder among them, solve no run of it.
// Cellar lays mushrooms alone and asks a streak longer than a character lives through without
// food: its program takes berries and brings a mushroom out. Field holds berries, and the programs
// measured there take from the chest. Late is Field opened by Zbocze, the game map on which the
// craftsman is met. The made-up maps stand after every map of the game, so the craftsman's things stand
// on them (D-438). A practice of gathering of 160 gives the three points of the three ranks of „Wprawne
// oko”, which raise the chance of gathering (D-379).

const MADE_UP_MAP = {
  region: "Las",
  width: 4,
  height: 4,
  entrance: { col: 1, row: 1 },
  ambientTemperature: 36,
  stepMinutes: 5,
  solving: { streak: 240 },
  solvingText: "bez utraty zdrowia",
  goalText: "Przetrwać.",
  completionText: "Rozwiązana",
};
const resource = (id) => ({ id, density: 1, stock: 12, renewMinutes: 30 });
const MAPS_LAID = {
  gearWorkshop: {
    ...MADE_UP_MAP,
    name: "Workshop",
    resources: ["stick", "berry", "stone", "fiber"].map(resource),
    solving: { streak: 240, backpackItem: { item: "stick", count: 1 } },
  },
  gearCellar: {
    ...MADE_UP_MAP,
    name: "Cellar",
    resources: [resource("mushroom")],
    solving: { streak: 320 },
  },
  gearField: { ...MADE_UP_MAP, name: "Field", resources: [resource("berry")] },
  gearLate: {
    ...MADE_UP_MAP,
    name: "Late",
    resources: [resource("berry")],
    opensAfter: "slope",
  },
};

const PROGRAMS = {
  // Brings out berries and as many sticks as it gathers, so what it brings out turns on its chance.
  gearForager: program({
    bring: [
      ["stick", 40],
      ["berry", 5],
    ],
    groups: [
      {
        name: "Program",
        rules: [
          [satietyBelow(50), eat],
          [itemBelow("berry", 7), gather("berry")],
          [itemBelow("stick", 40), gather("stick")],
          [itemBelow("berry", 7), walkTo("berry")],
          [itemBelow("stick", 40), walkTo("stick")],
          [always, explore],
          [always, wander],
        ],
      },
    ],
  }),
  gearDigger: program({
    take: [["berry", 5]],
    bring: [["mushroom", 1]],
    groups: [
      {
        name: "Program",
        rules: [
          [satietyBelow(50), eat],
          [itemBelow("mushroom", 1), gather("mushroom")],
          [itemBelow("mushroom", 1), walkTo("mushroom")],
          [always, explore],
          [always, wander],
        ],
      },
    ],
  }),
  gearHolder: program({
    take: [
      ["club", 1],
      ["stick", 2],
    ],
    groups: [
      {
        name: "Program",
        rules: [
          [satietyBelow(50), eat],
          [itemBelow("berry", 3), gather("berry")],
          [always, explore],
          [always, wander],
        ],
      },
    ],
  }),
  // Sticks and a mushroom, so no one map completes its list.
  gearCollector: program({
    take: [
      ["stick", 4],
      ["mushroom", 1],
    ],
    groups: [{ name: "Program", rules: [[satietyBelow(50), eat]] }],
  }),
  gearSticks: program({
    take: [["stick", 8]],
    groups: [{ name: "Program", rules: [[satietyBelow(50), eat]] }],
  }),
  // Brings out the raw ingredients of a club, and berries.
  gearGatherer: program({
    bring: [
      ["stone", 1],
      ["stick", 2],
      ["fiber", 3],
      ["berry", 5],
    ],
    groups: [
      {
        name: "Program",
        rules: [
          [satietyBelow(50), eat],
          [itemBelow("stone", 1), gather("stone")],
          [itemBelow("stick", 2), gather("stick")],
          [itemBelow("fiber", 3), gather("fiber")],
          [itemBelow("berry", 7), gather("berry")],
          [itemBelow("stone", 1), walkTo("stone")],
          [itemBelow("stick", 2), walkTo("stick")],
          [itemBelow("fiber", 3), walkTo("fiber")],
          [itemBelow("berry", 7), walkTo("berry")],
          [always, explore],
          [always, wander],
        ],
      },
    ],
  }),
};
const PRACTICE = { smallItemGathering: 160 };
const SEEDS = seedRange(1, 2);

/**
 * Runs `work` with the made-up maps and programs laid, each program written for Workshop, and `needs`
 * named for them, and restores all of it once it has ended.
 */
async function withMadeUp(needs, work) {
  const restore = applyOverlay({ MAPS: MAPS_LAID });
  const named = { ...REFERENCE_PROGRAM_NEEDS };
  Object.assign(REFERENCE_PROGRAMS, PROGRAMS);
  Object.assign(REFERENCE_PROGRAM_NEEDS, needs);
  for (const id of Object.keys(PROGRAMS))
    REFERENCE_PROGRAM_MAPS[id] = "gearWorkshop";
  try {
    return await work();
  } finally {
    for (const id of Object.keys(PROGRAMS)) {
      delete REFERENCE_PROGRAMS[id];
      delete REFERENCE_PROGRAM_MAPS[id];
    }
    for (const id of Object.keys(needs)) delete REFERENCE_PROGRAM_NEEDS[id];
    Object.assign(REFERENCE_PROGRAM_NEEDS, named);
    restore();
  }
}

/**
 * The measurement of the last map of `ladder` with the programs `programIds`: the row of the program
 * `programId` there, with the results of its map runs.
 */
async function measuredOn({ ladder, programIds, programId, gear }) {
  const mapId = ladder.at(-1);
  let found;
  await measureProgression({
    mapIds: [mapId],
    ladder,
    seeds: SEEDS,
    programIds,
    practice: PRACTICE,
    gear,
    runProgram: async (measurement) => {
      const measured = measureProgram(measurement);
      if (measurement.mapId === mapId && measurement.programId === programId)
        found = measured;
      return measured;
    },
  });
  return found;
}

// Catches a program's named branches bought in another order than the branches' data, or bought before
// those that open an action. „Wprawne oko” costs 1, 1 and 1 and stands in the data before „Obchód”,
// which costs 3 (D-379): the three points of 160 practice all go to the first.
test("the branches a program names are bought in one pass with those that open its actions, in the order of the branches' data, as far as the practice reaches", () => {
  const skills = skillsFor(forestSettledPatrol, { smallItemGathering: 160 }, [
    "keenEye",
  ]);
  assert.deepEqual(skills.smallItemGathering.ranks, { keenEye: 3 });
});

// Catches the branches a program names not bought for its measured runs, and a rank given beyond the
// points of the practice. Each rank of „Szybki posiłek” costs 1, and 40 practice of eating gives 2
// points, so two ranks of its three (D-379).
// decision: D-438 "The character that the balance instrument builds for a map from what those maps gave also holds the passive branches, those that open no action, that its reference program names, bought from its practice as far as the practice goes."
test("a passive branch a program names is bought for its map runs from the practice, and no rank beyond its points", async () => {
  const practice = { ...PRACTICE, eating: 40 };
  const measured = await withMadeUp(
    { gearHolder: { branches: ["quickMeal"] } },
    async () => {
      let found;
      await measureProgression({
        mapIds: ["gearField"],
        ladder: ["gearField"],
        seeds: SEEDS,
        programIds: ["gearHolder"],
        practice,
        runProgram: async (measurement) => {
          found = measureProgram(measurement);
          return found;
        },
      });
      const withRanks = (quickMeal) =>
        sweep({
          mapId: "gearField",
          program: PROGRAMS.gearHolder,
          seeds: SEEDS,
          skills: buildSkills({ practice, ranks: { quickMeal } }),
        }).results;
      return {
        results: found.results,
        none: withRanks(0),
        two: withRanks(2),
        three: withRanks(3),
      };
    },
  );
  assert.notDeepEqual(measured.two, measured.none, "precondition");
  assert.notDeepEqual(measured.two, measured.three, "precondition");
  assert.deepEqual(measured.results, measured.two);
});

/** The holder wears a club. */
const CLUB_WORN = { gearHolder: { gear: ["club"] } };

// The holder's list is served from the raw stock of Workshop, from which the craftsman's club is made.
const MADE = {
  ladder: ["gearWorkshop", "gearField"],
  programIds: ["gearGatherer", "gearHolder"],
  programId: "gearHolder",
  gear: { mainHand: "stick", torso: "leatherTunic" },
};

// Catches a stock brought out without a piece of the gear beside the take list, the things not opened
// into their raw ingredients, the gear not made or not put on, and the take list served before the
// gear.
// decision: D-438 "That character wears the gear the program names, put on from the stock brought out of those maps, with no piece added that the stock lacks."
// decision: D-477 "Where a reference program names gear (D-438), the list that its stock brings out holds, besides its list „Zabierz”, one piece of each item of that gear."
test("the gear a program names is brought out with its take list, made from that stock and put on, and the take list is served from what stays", async () => {
  const { row, results } = await withMadeUp(CLUB_WORN, () => measuredOn(MADE));
  // Two clubs ask two stones, two sticks and two ropes of three fibres, and the list two sticks more.
  assert.deepEqual(
    [row.stock.chest.stone, row.stock.chest.stick, row.stock.chest.fiber],
    [2, 4, 6],
  );
  assert.equal(row.stock.runs, 2);
  assert.equal(row.stock.complete, true);
  const club = { kind: "club", numbers: { damage: 12, blows: 20 }, wear: 0 };
  assert.equal(results.length, SEEDS.length);
  for (const result of results) {
    assert.equal(result.gear.mainHand, "club");
    assert.deepEqual(result.gearPieces.mainHand, club);
    assert.equal(result.taken.club, 1);
    assert.equal(result.taken.stick, 2);
    assert.deepEqual(result.takenPieces, [club]);
  }
});

// Catches a piece added that the stock lacks, and a slot of a missing item emptied. No map brings out
// a fur tunic or a poultice.
// decision: D-438 "That character wears the gear the program names, put on from the stock brought out of those maps, with no piece added that the stock lacks."
test("an item of the gear the stock lacks is left out, and its slot stays as the caller's gear gives it", async () => {
  const { row, results } = await withMadeUp(
    { gearHolder: { gear: ["club", "furTunic", "poultice"] } },
    () => measuredOn(MADE),
  );
  assert.equal(row.stock.complete, false);
  assert.equal(results.length, SEEDS.length);
  for (const result of results) {
    assert.equal(result.gear.mainHand, "club", "the item the stock holds");
    assert.equal(result.gear.torso, "leatherTunic");
    assert.deepEqual(
      [result.gear.pocket1, result.gear.pocket2, result.gear.pocket3],
      [null, null, null],
    );
  }
});

const STICKS_HELD = {
  ladder: ["gearWorkshop", "gearField"],
  programIds: ["gearForager", "gearSticks"],
  programId: "gearSticks",
};
const KEEN = { gearForager: { branches: ["keenEye"] } };

// Catches the stock runs of a candidate made without the branches its best program names.
test("the stock runs of a candidate buy the branches its best program names", async () => {
  const chest = async (needs) => {
    const { row } = await withMadeUp(needs, () => measuredOn(STICKS_HELD));
    assert.equal(row.stock.complete, true, "precondition");
    return row.stock.chest;
  };
  assert.notDeepEqual(await chest(KEEN), await chest({}));
});

// Catches the runs of a supplier in a fed attempt made without the branches its best program names.
test("the runs of a supplier in a fed attempt buy the branches its best program names", async () => {
  const stockWith = async (needs) => {
    const { row } = await withMadeUp(needs, () =>
      measuredOn({
        ladder: ["gearWorkshop", "gearCellar", "gearField"],
        programIds: ["gearForager", "gearDigger", "gearCollector"],
        programId: "gearCollector",
      }),
    );
    return row.stock;
  };
  const plain = await stockWith({});
  assert.equal(plain.feederMapId, "gearWorkshop", "precondition");
  assert.equal(plain.chest.mushroom, 1, "precondition");
  assert.notDeepEqual((await stockWith(KEEN)).chest, plain.chest);
});

const WORN_CLUB = { kind: "club", numbers: { damage: 13, blows: 24 }, wear: 3 };
const SPARE_CLUB = {
  kind: "club",
  numbers: { damage: 11, blows: 19 },
  wear: 0,
};

/** The map runs of the holder on Field from a stock written by hand, with the `gear` of the caller. */
function holderRuns(chest, gear) {
  return measureProgram({
    mapId: "gearField",
    programId: "gearHolder",
    practiceIn: {},
    candidates: [],
    seeds: [1],
    labels: { gearHolder: "P99" },
    gear,
    stock: {
      runs: 1,
      complete: false,
      chest,
      chestPieces: [WORN_CLUB, SPARE_CLUB],
      mapId: "gearWorkshop",
    },
  }).results;
}

// Catches an item of a pocket put over a filled pocket or out of the list's order, a missing item
// taking a pocket, and a piece worn without its numbers and wear or other than the first.
test("the gear goes on in the order named, an item of a pocket into the next empty pocket, and the piece that came first with its numbers and wear", async () => {
  const needs = {
    gearHolder: { gear: ["poultice", "stoneHatchet", "bandage", "club"] },
  };
  const [result] = await withMadeUp(needs, () =>
    holderRuns(
      { club: 2, bandage: 1, poultice: 1, stick: 2 },
      { pocket1: "bandage" },
    ),
  );
  assert.deepEqual(
    [result.gear.pocket1, result.gear.pocket2, result.gear.pocket3],
    ["bandage", "poultice", "bandage"],
  );
  assert.equal(result.gear.mainHand, "club");
  assert.deepEqual(result.gearPieces.mainHand, WORN_CLUB);
  assert.deepEqual(result.takenPieces, [SPARE_CLUB]);
});

// Catches a pocket of the caller's gear given up for an item of the program where none is empty.
test("an item of a pocket stays in the chest where the caller's gear leaves no pocket empty", async () => {
  const filled = { pocket1: "bandage", pocket2: "bandage", pocket3: "bandage" };
  const [result] = await withMadeUp(
    { gearHolder: { gear: ["poultice"] } },
    () => holderRuns({ club: 2, poultice: 1, stick: 2 }, filled),
  );
  assert.deepEqual(
    [result.gear.pocket1, result.gear.pocket2, result.gear.pocket3],
    ["bandage", "bandage", "bandage"],
  );
});

/**
 * The first map run of the holder on `mapId` from a stock written by hand that holds `chest`, brought
 * out for the list of `listMapId`, where given.
 */
function runFromRaw(mapId, chest, listMapId) {
  return measureProgram({
    mapId,
    programId: "gearHolder",
    practiceIn: {},
    candidates: [],
    seeds: [1],
    labels: { gearHolder: "P99" },
    listMapId,
    stock: {
      runs: 1,
      complete: true,
      chest,
      chestPieces: [],
      mapId: "gearWorkshop",
    },
  }).results[0];
}

const TUNIC_WORN = { gearHolder: { gear: ["leatherTunic"] } };

// Catches a craftsman's thing not made for a map after the meeting map, made on the meeting map or
// where an ingredient lacks, and made for a map while the stock was brought out for an earlier one.
// decision: D-477 "Where a program names in its gear or its list „Zabierz” a thing that the craftsman alone makes, the stock brings out its ingredients in its place, by the recipes, down to things of another make, and the instrument makes it from them, none where one lacks; its piece takes the middle of each interval of its kind (D-472), with no branch and no chance."
// decision: D-982 "In a measurement with the mage, on the map where the craftsman is met and on those before it, a thing that the craftsman alone makes leaves the gear and the list of a program"
// decision: D-438 "What the maps before a map gave holds also the pieces that a character of an archetype met on one of those maps makes from what they gave, so the balance instrument measures a map with such pieces in its stock beside what those maps brought out."
test("a leather tunic is made of two wolf hides for a map after the meeting map, and on the meeting map, short of a hide or with the stock of the meeting map its slot stays empty", async () => {
  await withMadeUp(TUNIC_WORN, () => {
    const made = runFromRaw("gearField", { wolfHide: 2 });
    assert.equal(made.gear.torso, "leatherTunic");
    assert.deepEqual(
      made.gearPieces.torso.numbers,
      pieceOfKind("leatherTunic").numbers,
    );
    assert.equal(runFromRaw("slope", { wolfHide: 2 }).gear.torso, null);
    assert.equal(runFromRaw("gearField", { wolfHide: 1 }).gear.torso, null);
    assert.equal(
      runFromRaw("gearField", { wolfHide: 2 }, "slope").gear.torso,
      null,
    );
  });
});

// Catches a stock that aims at a craftsman's thing and not at its raw ingredients, and one that
// gathers for it on the meeting map.
test("the list a stock is gathered for holds the raw ingredients of the things, and none of them on the meeting map", async () => {
  const [after, meeting] = await withMadeUp(TUNIC_WORN, () =>
    ["gearField", "slope"].map(
      (mapId) =>
        programStocksInput({
          programIds: ["gearHolder"],
          mapId,
          practiceIn: {},
          candidates: [],
        }).takes[0],
    ),
  );
  // The list asks a club and two sticks, and the gear a leather tunic.
  assert.deepEqual(after, [
    { item: "stone", count: 1 },
    { item: "stick", count: 3 },
    { item: "fiber", count: 3 },
    { item: "wolfHide", count: 2 },
  ]);
  assert.deepEqual(meeting, [{ item: "stick", count: 2 }]);
});

// Catches a comparison with the opener made with the things, where the opener is the meeting map and
// its stock holds their ingredients.
// decision: D-448 "A map is harder than the map that opens it: measured with one character on both maps — the one the balance instrument's mode `progression` builds for the map that opens it, from what the maps before that one gave — the best reference program solves a smaller share of its map runs than of those of the map that opens it."
test("a map measured with the character of an opener that is the meeting map goes without the craftsman's things, which its own measurement wears", async () => {
  const worn = { own: [], opener: [] };
  await withMadeUp(CLUB_WORN, () =>
    measureProgression({
      mapIds: ["gearLate"],
      ladder: ["gearWorkshop", "slope", "gearLate"],
      seeds: [1],
      programIds: ["gearGatherer", "gearHolder", "emptyProgram"],
      practice: PRACTICE,
      runProgram: async (measurement) => {
        const measured = measureProgram(measurement);
        if (
          measurement.mapId === "gearLate" &&
          measurement.programId === "gearHolder"
        )
          worn[measurement.withOpener ? "opener" : "own"].push(
            measured.results[0].gear.mainHand,
          );
        return measured;
      },
    }),
  );
  assert.deepEqual(worn, { own: ["club"], opener: [null] });
});

// Catches the things of a candidate made where it stands on the meeting map or before it, and its
// gear left in the chest.
test("a candidate goes with the things of its gear made from the chest where it stands after the meeting map, and without them on the meeting map", () => {
  const restore = applyOverlay({ MAPS: MAPS_LAID });
  try {
    const goes = (mapId) => {
      const named = { mapId, program: PROGRAMS.gearSticks, gear: ["club"] };
      return withThings(
        makeState({ chest: { stone: 1, stick: 1, fiber: 3 } }),
        {
          ...named,
          standing: standingThings(named),
        },
      ).team;
    };
    assert.equal(goes("gearField").characters[0].gear.mainHand, "club");
    assert.equal(goes("gearField").chest.pieces.fiber, 0);
    assert.equal(goes("slope").characters[0].gear.mainHand, null);
    assert.equal(goes("slope").chest.pieces.fiber, 3);
  } finally {
    restore();
  }
});

/** The holder wears a club with „płomyk”. */
const FLAME_CLUB = {
  gearHolder: { gear: ["club"], enchanted: { club: "flame" } },
};
/** Stone, stick and fibre for the two clubs the holder's gear and list name, and two more sticks. */
const CLUB_STOCK = { stone: 2, stick: 4, fiber: 6 };
const PLAIN_CLUB = {
  kind: "club",
  numbers: { damage: 12, blows: 20 },
  wear: 0,
};
const FLAMED_CLUB = {
  ...PLAIN_CLUB,
  enchantment: { kind: "flame", value: 4 },
};

// Catches an enchantment not put in, put into the list's piece too, and a fang not used up or used twice.
// decision: D-794 "Each enchantment uses up 1 wolf's fang of the stock, so the stock brings the fang out beside the ingredients of the thing, and where the stock lacks it the program goes with the same piece unenchanted."
test("a club made from the stock is enchanted for one fang, and without a fang is worn as made", async () => {
  await withMadeUp(FLAME_CLUB, () => {
    const made = runFromRaw("gearField", { ...CLUB_STOCK, wolfFang: 2 });
    assert.deepEqual(made.gearPieces.mainHand, FLAMED_CLUB);
    assert.deepEqual(made.takenPieces, [PLAIN_CLUB]);
    const runs = seedRunsOf(
      { mapId: "gearField", programId: "gearHolder", practiceIn: {} },
      { chest: { ...CLUB_STOCK, wolfFang: 2 }, chestPieces: [] },
    );
    assert.equal(runs.chest.wolfFang, 1);
    const plain = runFromRaw("gearField", CLUB_STOCK);
    assert.deepEqual(plain.gearPieces.mainHand, PLAIN_CLUB);
  });
});

// Catches a fang spent on the caller's own piece where the stock gave none of the named one.
test("a club the stock did not make, given by the caller, is not enchanted", async () => {
  await withMadeUp(FLAME_CLUB, () => {
    const runs = seedRunsOf(
      {
        mapId: "gearField",
        programId: "gearHolder",
        practiceIn: {},
        gear: { mainHand: "club" },
      },
      { chest: { wolfFang: 1 }, chestPieces: [] },
    );
    assert.equal(runs.gearPieces.mainHand.enchantment, undefined);
    assert.equal(runs.chest.wolfFang, 1);
  });
});

// Catches „ciepło” not put into clothing.
test("a leather tunic made from the stock is enchanted with 60 minutes of warmth", async () => {
  const needs = {
    gearHolder: {
      gear: ["leatherTunic"],
      enchanted: { leatherTunic: "warmth" },
    },
  };
  await withMadeUp(needs, () => {
    const made = runFromRaw("gearField", { wolfHide: 2, wolfFang: 1 });
    assert.deepEqual(made.gearPieces.torso.enchantment, {
      kind: "warmth",
      value: 60,
    });
  });
});

// Catches a stock that does not aim at the fang, one that counts the fang of a fang knife's recipe
// as that of its enchantment, and a fang gathered for where the things do not stand.
// decision: D-794 "On a map where the things of the craftsman leave the gear and the list (D-982), the enchantment and its fang leave with them."
test("the list a stock is gathered for holds one fang for each enchantment beside the fang of a recipe, and none on the meeting map", async () => {
  const takes = (needs, mapId) =>
    withMadeUp(needs, () =>
      programStocksInput({
        programIds: ["gearHolder"],
        mapId,
        practiceIn: {},
        candidates: [],
      }).takes.at(0),
    );
  assert.deepEqual(await takes(FLAME_CLUB, "gearField"), [
    { item: "stone", count: 2 },
    { item: "stick", count: 4 },
    { item: "fiber", count: 6 },
    { item: "wolfFang", count: 1 },
  ]);
  const knife = {
    gearHolder: { gear: ["fangKnife"], enchanted: { fangKnife: "flame" } },
  };
  assert.deepEqual(await takes(knife, "gearField"), [
    { item: "stone", count: 1 },
    { item: "stick", count: 3 },
    { item: "fiber", count: 3 },
    { item: "wolfFang", count: 2 },
  ]);
  assert.deepEqual(await takes(FLAME_CLUB, "slope"), [
    { item: "stick", count: 2 },
  ]);
  await withMadeUp(FLAME_CLUB, () => {
    const meeting = runFromRaw("slope", { wolfFang: 1 });
    assert.equal(meeting.gear.mainHand, null);
  });
  await withMadeUp(knife, () => {
    const oneFang = runFromRaw("gearField", { wolfFang: 1 });
    assert.equal(oneFang.gear.mainHand, "fangKnife");
    assert.equal(oneFang.gearPieces.mainHand.enchantment, undefined);
  });
});

// Catches a candidate of a fed attempt going with its thing unenchanted, or spending a fang on it at
// each of its runs.
test("a candidate that goes with its things enchants them from the chest once", () => {
  const restore = applyOverlay({ MAPS: MAPS_LAID });
  try {
    const named = {
      mapId: "gearField",
      program: PROGRAMS.gearSticks,
      gear: ["club"],
      enchanted: { club: "flame" },
    };
    const candidate = { ...named, standing: standingThings(named) };
    const goes = withThings(
      makeState({ chest: { stone: 1, stick: 1, fiber: 3, wolfFang: 2 } }),
      candidate,
    );
    const { gearPieces } = goes.team.characters[0];
    assert.deepEqual(gearPieces.mainHand, FLAMED_CLUB);
    assert.equal(goes.team.chest.pieces.wolfFang, 1);
    assert.equal(
      withThings(goes, candidate).team.chest.pieces.wolfFang,
      1,
      "the next run",
    );
  } finally {
    restore();
  }
});

// Catches a thing worn with no fang reported as enchanted, and the report silent on what was.
test("the report names the thing worn enchanted, and none where the stock lacked the fang", async () => {
  const stock = (chest) => ({
    runs: 1,
    complete: true,
    chest,
    chestPieces: [],
    mapId: "gearWorkshop",
  });
  const measure = (chest) =>
    withMadeUp(FLAME_CLUB, () =>
      measureProgram({
        mapId: "gearField",
        programId: "gearHolder",
        practiceIn: {},
        candidates: [],
        seeds: [1],
        labels: { gearHolder: "P99" },
        stock: stock(chest),
      }),
    );
  const flamed = await measure({ ...CLUB_STOCK, wolfFang: 1 });
  assert.deepEqual(flamed.row.enchanted, { club: "flame" });
  const plain = await measure(CLUB_STOCK);
  assert.equal(plain.row.enchanted, undefined);
  const text = (row) =>
    renderProgression({ seeds: [1], rows: [row], maps: [] });
  assert.ok(text(flamed.row).includes("P99: tłuk (flame)"), text(flamed.row));
  assert.ok(!text(plain.row).includes("tłuk"), text(plain.row));
});

// Catches an enchantment put in where the program names none. The club of the program of Las —
// matecznik is made of a stone, a stick and three fibres.
test("a standing program that names no enchantment keeps its fang and wears its club as made", () => {
  const runs = seedRunsOf(
    { mapId: "forestLair", programId: "forestLairClub", practiceIn: {} },
    { chest: { stone: 1, stick: 1, fiber: 3, wolfFang: 1 }, chestPieces: [] },
  );
  assert.deepEqual(runs.gearPieces.mainHand, PLAIN_CLUB);
  assert.equal(runs.chest.wolfFang, 1);
});

// Catches a new program that the instrument measures on the wrong map, or without the enchantment its
// needs name, so the enchanted thing never reaches its map run.
test("the two programs that wear an enchanted thing name their map, their branches, their gear and their enchantment", () => {
  assert.equal(REFERENCE_PROGRAM_MAPS.forestLairFlameClub, "forestLair");
  assert.deepEqual(REFERENCE_PROGRAM_NEEDS.forestLairFlameClub, {
    branches: ["secondSkin", "strongerSpark"],
    gear: ["club", "bandage", "bandage", "bandage"],
    enchanted: { club: "flame" },
  });
  assert.equal(REFERENCE_PROGRAM_MAPS.slopeRidgeWarmTunic, "slopeRidge");
  assert.deepEqual(REFERENCE_PROGRAM_NEEDS.slopeRidgeWarmTunic, {
    branches: ["strongerSpark"],
    gear: ["leatherTunic"],
    enchanted: { leatherTunic: "warmth" },
  });
});

test("needs of no reference program, of a branch or an item the data lack, and of gear its slots cannot hold, and an enchantment the instrument cannot put in are refused before any measurement", async () => {
  const refused = [
    [{ noSuchProgram: {} }, /no reference program noSuchProgram/],
    [{ gearHolder: { branches: ["noSuchBranch"] } }, /no branch noSuchBranch/],
    [{ gearHolder: { gear: ["noSuchItem"] } }, /no item noSuchItem/],
    [{ gearHolder: { gear: ["moss"] } }, /no slot .* moss/],
    [{ gearHolder: { gear: ["stick", "club"] } }, /no slot .* club/],
    [
      {
        gearHolder: { gear: ["bandage", "bandage", "bandage", "poultice"] },
      },
      /no slot .* poultice/,
    ],
    [
      { gearHolder: { gear: ["club"], enchanted: { fangKnife: "flame" } } },
      /gearHolder enchants fangKnife, which is not in its gear/,
    ],
    [
      { gearHolder: { enchanted: { club: "flame" } } },
      /gearHolder enchants club, which is not in its gear/,
    ],
    [
      { gearHolder: { gear: ["club"], enchanted: { club: "ember" } } },
      /cannot put ember into club/,
    ],
    [
      { gearHolder: { gear: ["club"], enchanted: { club: "warmth" } } },
      /cannot put warmth into club/,
    ],
    [
      {
        gearHolder: {
          gear: ["leatherTunic"],
          enchanted: { leatherTunic: "noSuchPower" },
        },
      },
      /cannot put noSuchPower into leatherTunic/,
    ],
  ];
  for (const [needs, pattern] of refused)
    await withMadeUp(needs, () =>
      assert.rejects(
        // No map run can be made from these seeds, so a measurement that began would end in another error.
        () =>
          measureProgression({
            mapIds: ["forest"],
            seeds: null,
            programIds: ["forestBest"],
          }),
        pattern,
        JSON.stringify(needs),
      ),
    );
});
