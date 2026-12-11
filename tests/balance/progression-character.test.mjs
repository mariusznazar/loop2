import assert from "node:assert/strict";
import { test } from "node:test";
import { buildSkills, seedRange, sweep } from "../../balance/engine.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import {
  measureProgram,
  measureProgression,
  skillsFor,
} from "../../balance/progression.mjs";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_MAPS,
  REFERENCE_PROGRAM_NEEDS,
  always,
  craft,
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
// character dies of hunger alone. Workshop holds all that a club is made of and is solved with a club
// in the backpack: its program makes one in each map run and brings it out. Cellar lays mushrooms
// alone and asks a streak longer than a character lives through without food: its program takes
// berries and brings a mushroom out. Field holds berries, and the programs measured there take from
// the chest. The practice of toolmaking, 5, gives the one point of „Mocne wiązanie”, which adds 5
// blows to a club at its making (D-379).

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
    solving: { streak: 240, backpackItem: { item: "club", count: 1 } },
  },
  gearCellar: {
    ...MADE_UP_MAP,
    name: "Cellar",
    resources: [resource("mushroom")],
    solving: { streak: 320 },
  },
  gearField: { ...MADE_UP_MAP, name: "Field", resources: [resource("berry")] },
};

const PROGRAMS = {
  gearMaker: program({
    bring: [
      ["club", 1],
      ["berry", 5],
      ["stick", 4],
    ],
    groups: [
      { name: "Jedzenie", rules: [[satietyBelow(50), eat]] },
      {
        name: "Narzędzia",
        when: itemBelow("club", 1),
        rules: [
          [always, craft("club")],
          [itemBelow("rope", 1), craft("rope")],
          [itemBelow("stone", 1), gather("stone")],
          [itemBelow("stick", 1), gather("stick")],
          [itemBelow("fiber", 3), gather("fiber")],
          [itemBelow("stone", 1), walkTo("stone")],
          [itemBelow("stick", 1), walkTo("stick")],
          [itemBelow("fiber", 3), walkTo("fiber")],
        ],
      },
      {
        name: "Zapasy",
        rules: [
          [itemBelow("berry", 7), gather("berry")],
          [itemBelow("stick", 4), gather("stick")],
          [itemBelow("berry", 7), walkTo("berry")],
          [itemBelow("stick", 4), walkTo("stick")],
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
  // As `gearHolder`, and it asks for a mushroom beside the club, so no one map completes its list.
  gearCollector: program({
    take: [
      ["club", 1],
      ["mushroom", 1],
    ],
    groups: [{ name: "Program", rules: [[satietyBelow(50), eat]] }],
  }),
};
const PRACTICE = { toolmaking: 5 };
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

const WORN = {
  ladder: ["gearWorkshop", "gearField"],
  programIds: ["gearMaker", "gearHolder"],
  programId: "gearHolder",
  gear: { mainHand: "stick", torso: "leatherTunic" },
};
/** The holder wears a club. */
const CLUB_WORN = { gearHolder: { gear: ["club"] } };

// Catches a stock brought out without a piece of the gear beside the take list, the gear not put on, a
// piece other than the first put on or one without its numbers, and the take list served before the
// gear.
// decision: D-438 "That character wears the gear the program names, put on from the stock brought out of those maps, with no piece added that the stock lacks."
// decision: D-477 "Where a reference program names gear (D-438), the list that its stock brings out holds, besides its list „Zabierz”, one piece of each item of that gear."
test("the gear a program names is brought out with its take list and put on from that stock, and the take list is served from what stays", async () => {
  const { row, results } = await withMadeUp(CLUB_WORN, () => measuredOn(WORN));
  // The take list asks one club and the gear another, and a run of Workshop brings out one.
  assert.equal(row.stock.chest.club, 2);
  assert.equal(row.stock.runs, 2);
  assert.equal(row.stock.complete, true);
  const [first, second] = row.stock.chestPieces;
  assert.notDeepEqual(first.numbers, second.numbers, "precondition");
  assert.equal(results.length, SEEDS.length);
  for (const result of results) {
    assert.equal(result.gear.mainHand, "club");
    assert.deepEqual(result.gearPieces.mainHand, first);
    assert.equal(result.taken.club, 1);
    assert.equal(result.taken.stick, 2);
    assert.deepEqual(result.takenPieces, [second]);
  }
});

// Catches a piece added that the stock lacks, and a slot of a missing item emptied. No map brings out
// a fur tunic or a poultice.
// decision: D-438 "That character wears the gear the program names, put on from the stock brought out of those maps, with no piece added that the stock lacks."
test("an item of the gear the stock lacks is left out, and its slot stays as the caller's gear gives it", async () => {
  const { row, results } = await withMadeUp(
    { gearHolder: { gear: ["club", "furTunic", "poultice"] } },
    () => measuredOn(WORN),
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

// Catches the stock runs of a candidate made without the branches its best program names.
test("the stock runs of a candidate buy the branches its best program names", async () => {
  const clubs = async (needs) => {
    const { row } = await withMadeUp(needs, () => measuredOn(WORN));
    return row.stock.chestPieces.map((piece) => piece.numbers.blows);
  };
  const plain = await clubs(CLUB_WORN);
  assert.equal(plain.length, 2, "precondition");
  const bound = await clubs({
    ...CLUB_WORN,
    gearMaker: { branches: ["strongBinding"] },
  });
  assert.deepEqual(
    bound,
    plain.map((blows) => blows + 5),
  );
});

// Catches the runs of a supplier in a fed attempt made without the branches its best program names.
test("the runs of a supplier in a fed attempt buy the branches its best program names", async () => {
  const stockWith = async (needs) => {
    const { row } = await withMadeUp(needs, () =>
      measuredOn({
        ladder: ["gearWorkshop", "gearCellar", "gearField"],
        programIds: ["gearMaker", "gearDigger", "gearCollector"],
        programId: "gearCollector",
      }),
    );
    return row.stock;
  };
  const plain = await stockWith({});
  assert.equal(plain.feederMapId, "gearWorkshop", "precondition");
  assert.equal(plain.chest.club, 1, "precondition");
  assert.equal(plain.chest.mushroom, 1, "precondition");
  const bound = await stockWith({
    gearMaker: { branches: ["strongBinding"] },
  });
  assert.equal(
    bound.chestPieces[0].numbers.blows,
    plain.chestPieces[0].numbers.blows + 5,
  );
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

test("needs of no reference program, of a branch or an item the data lack, and of gear its slots cannot hold are refused before any measurement", async () => {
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
