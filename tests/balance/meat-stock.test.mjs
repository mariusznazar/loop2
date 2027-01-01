import assert from "node:assert/strict";
import { test } from "node:test";
import {
  rawNamedList,
  standingThings,
  withThings,
  wornFromStock,
} from "../../balance/character.mjs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { givenTo, makeFromStock, rawListOf } from "../../balance/craftwork.mjs";
import { makeState } from "../../balance/engine.mjs";
import { needsOf } from "../../balance/program-needs.mjs";
import {
  fedAttempts,
  stockFor,
  stockSteps,
  stocksFor,
} from "../../balance/stock.mjs";
import { REFERENCE_PROGRAMS, program } from "../sim/reference-programs.mjs";

// The meat of the stock of a list „Zabierz” (D-1352). By the data of the items a wolf's carcass is
// dressed into 3 pieces of meat and a bear's into 5, a portion of „pemikan” takes 2 pieces of meat and 3
// berries, and one of „gulasz” 2 pieces of meat and a mushroom. Wolves stand on Las — wataha and none on
// Las — głębiej, and both are measured with the cook.

const COOK = "cook";
const MAGE = "elementalMage";

/** `list` as its items and counts alone. */
const plain = (list) => list.map(({ item, count }) => ({ item, count }));

/** A candidate of the cook on `mapId` with the reference program `programId`. */
const byCook = (mapId, programId) => ({
  mapId,
  program: REFERENCE_PROGRAMS[programId],
  branches: needsOf(programId).branches,
  archetype: COOK,
  given: givenTo(mapId, COOK),
});
const PACK = byCook("forestPack", "forestPackCook");
const DEEP = byCook("forestDeep", "forestDeepSoup");

/** The first batch of chunks that the stocks of `takes` ask for. */
const firstChunks = (takes, candidates) =>
  stockSteps({ takes, candidates, practice: {} }).next().value;

// decision: D-1352 "Where the list that a stock is to bring out (D-477) asks for meat, itself or as an ingredient of a dish (D-1292), the meat counts as the carcasses of the one kind that gives the fewest pieces of it, by the numbers that the game's data give „Opraw”, rounded up, with no branch and no chance."
test("a list with meat asks for carcasses, the meat of all its entries counted together and rounded up", () => {
  const carcassesFor = (list) =>
    rawListOf(list).find(({ item }) => item === "wolfCarcass")?.count;
  assert.equal(carcassesFor([{ item: "meat", count: 3 }]), 1);
  assert.equal(carcassesFor([{ item: "meat", count: 4 }]), 2);
  // 2 portions of 2 pieces and 1 of 2 pieces are 6 pieces: 2 carcasses, not 2 and 1.
  const dishes = [
    { item: "pemmican", count: 2 },
    { item: "stew", count: 1 },
  ];
  assert.equal(carcassesFor(dishes), 2);
  assert.deepEqual(
    plain(
      rawNamedList(
        [
          { item: "pemmican", count: 2 },
          { item: "stick", count: 10 },
        ],
        [],
        "wastelandWreck",
        {},
        COOK,
      ),
    ),
    [
      { item: "wolfCarcass", count: 2 },
      { item: "berry", count: 6 },
      { item: "stick", count: 10 },
    ],
  );
});

// Catches meat left raw in the list, so that no run fills it, and a carcass crowding out the other things
// of the list. The cook has the practice of a solved Las — głębiej, and a map of the mage supplies the
// sticks and the berries his program takes, as in a measurement.
// decision: D-1352 "A stock run of a candidate that is measured with the cook, and whose map has a creature that leaves such a carcass and does not suppress the dressing (D-120), brings that carcass out beside what the list „Wynieś” of its program names, and the instrument dresses the carcasses of the stock into meat before it cooks a dish."
test("a list with pemmican is filled whole by the cook's runs of a map with wolves, and the character starts with the pemmican", () => {
  const take = [
    { item: "pemmican", count: 2 },
    { item: "stick", count: 10 },
    { item: "wolfHide", count: 2 },
  ];
  const supplier = {
    mapId: "forestEdge",
    program: REFERENCE_PROGRAMS.forestBest,
    practice: {},
  };
  const practice = {
    campfireCrafting: 7,
    oneHandedCombat: 18,
    dodging: 26,
    kicking: 24,
    eating: 8,
    smallItemGathering: 26,
  };
  const target = [
    { item: "stick", count: 10 },
    { item: "berry", count: 4 },
  ];
  const stock = stockFor({
    take: rawNamedList(take, [], "wastelandWreck", {}, COOK),
    candidates: [
      supplier,
      { ...PACK, practice, feed: { ...supplier, target } },
    ],
    practice: {},
    maxRuns: 30,
  });
  assert.equal(stock.complete, true);
  assert.equal(stock.mapId, "forestPack");
  assert.ok(stock.chest.wolfCarcass >= 2);
  const { chest } = wornFromStock(
    stock,
    { list: take, gear: [], mapId: "wastelandWreck", archetype: COOK },
    {},
  );
  assert.equal(chest.pemmican, 2);
  assert.ok(chest.stick >= 10);
  assert.ok(chest.wolfHide >= 2);
});

// Catches meat given with no beaten animal behind it.
test("a candidate with no creature that leaves a carcass, and one measured with the mage, give no meat", () => {
  const take = rawListOf([{ item: "pemmican", count: 1 }]);
  const byMage = { ...PACK, archetype: MAGE, given: [] };
  for (const candidate of [DEEP, byMage]) {
    const { complete, chest } = stockFor({
      take,
      candidates: [candidate],
      practice: {},
      maxRuns: 10,
    });
    assert.equal(complete, false);
    assert.equal(chest.wolfCarcass ?? 0, 0);
    assert.equal(chest.meat ?? 0, 0);
    const [{ args }] = firstChunks([take], [candidate]);
    assert.deepEqual(args.candidate.program, candidate.program);
  }
});

// Catches the instrument counting on a carcass on a map where the game lets nobody dress it.
// decision: D-1352 "A stock run of a candidate that is measured with the cook, and whose map has a creature that leaves such a carcass and does not suppress the dressing (D-120), brings that carcass out beside what the list „Wynieś” of its program names, and the instrument dresses the carcasses of the stock into meat before it cooks a dish."
test("on a map that suppresses the dressing, the cook's runs bring out no carcass", () => {
  const take = rawListOf([{ item: "meat", count: 3 }]);
  const programOnPack = () =>
    firstChunks([take], [PACK])[0].args.candidate.program;
  assert.notDeepEqual(programOnPack(), PACK.program);
  const { forestPack } = MAPS;
  MAPS.forestPack = { ...forestPack, suppresses: ["dressing"] };
  try {
    assert.deepEqual(programOnPack(), PACK.program);
  } finally {
    MAPS.forestPack = forestPack;
  }
});

// Catches the runs of a list with no meat changed by the rule, also where another list beside it asks for
// meat and where a program takes a carcass itself. The start of a chunk is what its runs depend on.
// decision: D-1352 "Save for the supplier of a fed attempt, a list that asks for no meat in either way is brought out as if this rule did not stand."
test("a list with no meat keeps its runs and its stock, alone and beside a list with meat", () => {
  const soups = rawListOf([{ item: "berrySoup", count: 3 }]);
  const carcass = rawListOf([{ item: "wolfCarcass", count: 1 }]);
  const meat = rawListOf([{ item: "pemmican", count: 1 }]);
  assert.deepEqual(soups, [{ item: "berry", count: 9 }]);
  assert.deepEqual(carcass, [{ item: "wolfCarcass", count: 1 }]);
  const unchanged = {
    name: "stockAttempts",
    args: {
      practice: {},
      gear: {},
      maxRuns: 100,
      takes: [soups, carcass],
      candidate: PACK,
    },
  };
  assert.deepEqual(firstChunks([soups, carcass], [PACK]), [unchanged]);
  assert.deepEqual(firstChunks([soups, meat, carcass], [PACK])[0], unchanged);
  const options = { candidates: [DEEP, PACK], practice: {}, maxRuns: 20 };
  const alone = stockFor({ take: soups, ...options });
  const beside = stocksFor({ takes: [meat, soups], ...options });
  assert.equal(JSON.stringify(beside[1]), JSON.stringify(alone));
});

// Catches a program that names fewer carcasses than the list asks left with its own count, and its
// other entries changed.
test("the runs bring out as many carcasses as the list asks beside what the program names", () => {
  const bringOf = (bring, count) => {
    const named = program({ bring, groups: [] });
    const take = rawListOf([{ item: "meat", count }]);
    const [{ args }] = firstChunks([take], [{ ...PACK, program: named }]);
    return args.candidate.program.tripPlan.bring;
  };
  const stick = { item: "stick", count: 5 };
  const carcasses = (count) => ({ item: "wolfCarcass", count });
  assert.deepEqual(bringOf([["stick", 5]], 7), [stick, carcasses(3)]);
  const both = [
    ["wolfCarcass", 1],
    ["stick", 5],
  ];
  assert.deepEqual(bringOf(both, 7), [carcasses(3), stick]);
  assert.deepEqual(bringOf(both, 3), [carcasses(1), stick]);
});

// Catches a supplier that never brings the carcasses its candidate's dish is made of, so the fill ends
// short, and one that brings them where the target asks for none or where its runs win none to dress.
// decision: D-1352 "The runs of the supplier of a fed attempt (D-477) bring such carcasses out by the same rule for the meat of the list, and beside them for the meat that the program of its candidate takes on its own list „Zabierz”, itself or as an ingredient of a dish, up to the fill target, whatever the list that the stock is to bring out asks for."
test("the supplier of a fed attempt brings out the carcasses of the dish its candidate takes", () => {
  const take = [{ item: "moss", count: 1 }];
  const fedWith = (named, target, supplier = PACK) => {
    const steps = stockSteps({
      takes: [take],
      practice: {},
      candidates: [
        {
          ...PACK,
          program: program({ take: named, groups: [] }),
          feed: { ...supplier, target },
        },
      ],
    });
    steps.next();
    const nothing = { runs: 100, complete: false, chest: {}, chestPieces: [] };
    const [{ name, args }] = steps.next([[nothing]]).value;
    assert.equal(name, "fedAttempts", "precondition: no stock is whole");
    return args.candidate.feed.program.tripPlan.bring.filter(
      ({ item }) => item === "wolfCarcass",
    );
  };
  const target = [{ item: "wolfCarcass", count: 2 }];
  assert.deepEqual(fedWith([["pemmican", 2]], target), target);
  assert.deepEqual(fedWith([["wolfCarcass", 2]], target), []);
  assert.deepEqual(fedWith([["pemmican", 2]], []), []);
  // The mage dresses no carcass, and no creature of Las — głębiej leaves one.
  const byMage = { ...PACK, archetype: MAGE };
  assert.deepEqual(fedWith([["pemmican", 2]], target, byMage), []);
  assert.deepEqual(fedWith([["pemmican", 2]], target, DEEP), []);
});

// Catches the carcass named twice on the supplier's list „Wynieś”, which the game refuses, where both the
// measured list and the dish its candidate takes ask for meat.
// decision: D-1352 "The runs of the supplier of a fed attempt (D-477) bring such carcasses out by the same rule for the meat of the list, and beside them for the meat that the program of its candidate takes on its own list „Zabierz”, itself or as an ingredient of a dish, up to the fill target, whatever the list that the stock is to bring out asks for."
test("the supplier of a fed attempt goes out where the list and its candidate's dish both ask for meat", () => {
  const take = rawListOf([{ item: "pemmican", count: 1 }]);
  const steps = stockSteps({
    takes: [take],
    practice: {},
    maxRuns: 1,
    candidates: [
      {
        ...byCook("wastelandWreck", "wastelandWreckPemmican"),
        feed: { ...PACK, target: [{ item: "wolfCarcass", count: 2 }] },
      },
    ],
  });
  steps.next();
  const nothing = { runs: 1, complete: false, chest: {}, chestPieces: [] };
  const [{ name, args }] = steps.next([[nothing]]).value;
  assert.equal(name, "fedAttempts", "precondition: no stock is whole");
  const [attempt] = fedAttempts(args);
  assert.equal(attempt.feederMapId, "forestPack");
  assert.ok(attempt.runs >= 1);
  // One carcass for the list and two for the fill target, added together (D-952).
  assert.deepEqual(
    args.candidate.feed.program.tripPlan.bring.filter(
      ({ item }) => item === "wolfCarcass",
    ),
    [{ item: "wolfCarcass", count: 3 }],
  );
});

// Catches meat made without a carcass used up, more carcasses dressed than the dish needs, and the bear's
// carcass dressed as the wolf's.
test("the carcasses of a stock are dressed into the meat its dishes need, one at a time", () => {
  const made = (chest, list) =>
    makeFromStock({ chest, chestPieces: [] }, list).chest;
  const pemmican = (count) => [{ item: "pemmican", count }];
  assert.deepEqual(made({ wolfCarcass: 3, berry: 6 }, pemmican(2)), {
    wolfCarcass: 1,
    berry: 0,
    meat: 2,
    pemmican: 2,
  });
  assert.deepEqual(made({ bearCarcass: 1, berry: 6 }, pemmican(2)), {
    bearCarcass: 0,
    berry: 0,
    meat: 1,
    pemmican: 2,
  });
  assert.deepEqual(made({ wolfCarcass: 1, berry: 6 }, pemmican(2)), {
    wolfCarcass: 0,
    berry: 3,
    meat: 1,
    pemmican: 1,
  });
  assert.deepEqual(made({ berry: 6 }, pemmican(2)), { berry: 6 });
});

test("the meat a list asks for itself is dressed up to its count, that of a dish beside it counted once", () => {
  const meat = (count) => ({ item: "meat", count });
  const made = (chest, list) =>
    makeFromStock({ chest, chestPieces: [] }, list).chest;
  assert.deepEqual(made({ wolfCarcass: 3 }, [meat(4)]), {
    wolfCarcass: 1,
    meat: 6,
  });
  // 1 portion takes 2 of the 3 pieces of one carcass, and the piece left is the one the list asks.
  assert.deepEqual(
    made({ wolfCarcass: 2, berry: 3 }, [
      meat(1),
      { item: "pemmican", count: 1 },
    ]),
    { wolfCarcass: 1, berry: 0, meat: 1, pemmican: 1 },
  );
  assert.deepEqual(made({ wolfCarcass: 2 }, []), { wolfCarcass: 2 });
});

// Catches the runs of a fed attempt that go without the meat or the dish their own program takes.
test("a candidate of a fed attempt goes with the meat and the pemmican made of the carcasses in its chest", () => {
  const candidate = {
    mapId: "wastelandWreck",
    program: program({
      take: [
        ["pemmican", 1],
        ["meat", 1],
      ],
      groups: [],
    }),
    gear: [],
    archetype: COOK,
  };
  const state = makeState({
    chest: { wolfCarcass: 2, berry: 3 },
    chestPieces: [],
    archetype: COOK,
  });
  const { pieces } = withThings(state, {
    ...candidate,
    standing: standingThings(candidate),
  }).team.chest;
  assert.deepEqual(pieces, { wolfCarcass: 1, berry: 0, meat: 1, pemmican: 1 });
});
