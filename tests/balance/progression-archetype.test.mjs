import assert from "node:assert/strict";
import { test } from "node:test";
import { parseArgs, runCommand } from "../../balance/cli.mjs";
import { buildSkills, runSeeds, seedRange } from "../../balance/engine.mjs";
import { takeFingerprint } from "../../balance/fingerprint.mjs";
import { countChunk } from "../../balance/threads.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import {
  measureProgression,
  programStocks,
  renderProgression,
  seedRunsOf,
  stockFor,
} from "../../balance/progression.mjs";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_ARCHETYPES,
  REFERENCE_PROGRAM_MAPS,
  always,
  craft,
  eat,
  explore,
  gather,
  itemAtLeast,
  itemBelow,
  program,
  satietyBelow,
  walkTo,
  wander,
} from "../sim/reference-programs.mjs";

// The mode `progression` where a map's data name the craftsman (D-438, D-448, D-982), on made-up warm
// maps laid by an overlay and measured in the order of LADDER. Larder holds sticks and berries. Meet,
// opened by Larder, holds the raw things of a club and names nobody, so the mage measures it; it opens
// Order, which names the craftsman and is solved by a club made there, so the craftsman measures Meet
// too. After and Order 2 stand behind Order: After, opened by Meet, is a map of the mage, and Order 2,
// opened by Order, names the craftsman. Order alone lays mushrooms.

const MAGE = "elementalMage";
const CRAFTSMAN = "craftsman";
const MADE_UP_MAP = {
  region: "Las",
  width: 4,
  height: 4,
  entrance: { col: 1, row: 1 },
  ambientTemperature: 36,
  stepMinutes: 5,
  solvingText: "bez utraty zdrowia",
  goalText: "Przetrwać.",
  completionText: "Rozwiązana",
};
const lays = (id) => ({ id, density: 1, stock: 12, renewMinutes: 30 });
const CLUB_MADE = { madeHere: { items: [{ item: "club", count: 1 }] } };
const MADE_UP_MAPS = {
  orderLarder: {
    ...MADE_UP_MAP,
    name: "Larder",
    resources: [lays("stick"), lays("berry")],
    solving: { streak: 10, backpackItem: { item: "berry", count: 3 } },
  },
  orderMeet: {
    ...MADE_UP_MAP,
    name: "Meet",
    width: 6,
    height: 6,
    resources: [
      lays("stick"),
      ...["stone", "fiber"].map((id) => ({ ...lays(id), density: 0.3 })),
    ],
    solving: { streak: 60, backpackItem: { item: "fiber", count: 3 } },
    opensAfter: "orderLarder",
  },
  orderClub: {
    ...MADE_UP_MAP,
    name: "Order",
    resources: [lays("mushroom")],
    solving: CLUB_MADE,
    opensAfter: "orderMeet",
    measuredBy: CRAFTSMAN,
  },
  orderAfter: {
    ...MADE_UP_MAP,
    name: "After",
    resources: [lays("berry")],
    solving: { streak: 30 },
    opensAfter: "orderMeet",
  },
  orderClub2: {
    ...MADE_UP_MAP,
    name: "Order 2",
    resources: [lays("berry")],
    solving: CLUB_MADE,
    opensAfter: "orderClub",
    measuredBy: CRAFTSMAN,
  },
};
const LADDER = Object.keys(MADE_UP_MAPS);
/** Maps of one stock attempt each, laid beside the others for the tests of the runs of a stock. */
const FED_MAPS = {
  orderPatch: {
    ...MADE_UP_MAP,
    name: "Patch",
    resources: [lays("mushroom")],
    solving: { streak: 10, backpackItem: { item: "mushroom", count: 1 } },
  },
  orderRopes: {
    ...MADE_UP_MAP,
    name: "Ropes",
    resources: [lays("fiber")],
    solving: { madeHere: { items: [{ item: "rope", count: 1 }] } },
  },
  orderFlint: {
    ...MADE_UP_MAP,
    name: "Flint",
    resources: [lays("stick")],
    solving: { madeHere: { items: [{ item: "flint", count: 1 }] } },
  },
};

const SEARCHING = [
  [always, explore],
  [always, wander],
];

/** A program that gets each item of `goals` up to its count, in their order, walking to it where `walks`. */
function getting(goals, { take, bring, walks = true } = {}) {
  return program({
    take,
    bring,
    groups: [
      {
        name: "Program",
        rules: [
          [satietyBelow(50), eat],
          ...goals.map(([item, count]) => [
            itemBelow(item, count),
            gather(item),
          ]),
          ...(walks
            ? goals.map(([item, count]) => [
                itemBelow(item, count),
                walkTo(item),
              ])
            : []),
          ...SEARCHING,
        ],
      },
    ],
  });
}
const CLUB_LIST = [
  ["stone", 1],
  ["stick", 1],
  ["rope", 1],
];
/** Makes a club of what it takes in, and picks mushrooms up once it has it. */
const clubMaker = (bring) =>
  program({
    take: CLUB_LIST,
    bring,
    groups: [
      { name: "Program", rules: [[itemBelow("club", 1), craft("club")]] },
    ],
  });
const MEET_GOALS = [
  ["stone", 1],
  ["stick", 2],
  ["fiber", 3],
];

const PROGRAMS = {
  orderLarderProgram: getting(
    [
      ["stick", 2],
      ["berry", 3],
    ],
    {
      bring: [
        ["stick", 2],
        ["berry", 3],
      ],
    },
  ),
  orderMageMeet: getting(
    [
      ["stick", 4],
      ["fiber", 3],
    ],
    { bring: [["fiber", 3]] },
  ),
  // Takes the mushrooms that only Order lays.
  orderMushrooms: getting([["berry", 1]], {
    take: [
      ["mushroom", 1],
      ["stick", 1],
    ],
  }),
  // Gathers all a club needs, but walks to nothing, so it dies of hunger on some of the seeds.
  orderCraftsmanMeet: getting(MEET_GOALS, { bring: MEET_GOALS, walks: false }),
  orderClubMaker: clubMaker([["mushroom", 1]]),
};
const WRITTEN_FOR = {
  orderLarderProgram: ["orderLarder", MAGE],
  orderMageMeet: ["orderMeet", MAGE],
  orderMushrooms: ["orderAfter", MAGE],
  orderCraftsmanMeet: ["orderMeet", CRAFTSMAN],
  orderClubMaker: ["orderClub", CRAFTSMAN],
};
const SEEDS = seedRange(1, 24);
const optionsOf = (given = {}) => ({
  mapIds: LADDER,
  ladder: LADDER,
  seeds: SEEDS,
  programIds: Object.keys(PROGRAMS),
  ...given,
});

/** Runs `work` with the made-up maps and programs in place, and takes them away once it has ended. */
async function withMadeUp(work, maps = {}) {
  const restore = applyOverlay({ MAPS: { ...MADE_UP_MAPS, ...maps } });
  Object.assign(REFERENCE_PROGRAMS, PROGRAMS);
  for (const [id, [mapId, archetype]] of Object.entries(WRITTEN_FOR)) {
    REFERENCE_PROGRAM_MAPS[id] = mapId;
    REFERENCE_PROGRAM_ARCHETYPES[id] = archetype;
  }
  try {
    return await work();
  } finally {
    for (const id of Object.keys(PROGRAMS)) {
      delete REFERENCE_PROGRAMS[id];
      delete REFERENCE_PROGRAM_MAPS[id];
      delete REFERENCE_PROGRAM_ARCHETYPES[id];
    }
    restore();
  }
}

/** The full measurement of every map, made once, with what each measurement asked its stocks from. */
let fullResult;
function fullMeasurement() {
  fullResult ??= withMadeUp(async () => {
    const asked = [];
    const result = await measureProgression(
      optionsOf({
        runStocks: async (measurement) => {
          asked.push(measurement);
          return programStocks(measurement);
        },
      }),
    );
    return {
      result,
      of: (mapId) => result.maps.find((map) => map.mapId === mapId),
      stocksOf: (mapId, archetype) =>
        asked.find(
          (each) => each.mapId === mapId && each.archetype === archetype,
        ),
    };
  });
  return fullResult;
}

const medianOf = (numbers) => {
  const sorted = [...numbers].sort((a, b) => a - b);
  const middle = sorted.length / 2;
  return Number.isInteger(middle)
    ? Math.round((sorted[middle - 1] + sorted[middle]) / 2)
    : sorted[Math.floor(middle)];
};

/** What the first solving of a map pays a new character of `archetype` by `programId`, and its share. */
function firstOn(mapId, programId, archetype) {
  const results = runSeeds({
    mapId,
    archetype,
    program: PROGRAMS[programId],
    seeds: SEEDS,
    skills: buildSkills({}, archetype),
  });
  const solved = results.filter(({ outcome }) => outcome === "solved");
  const ids = new Set(solved.flatMap(({ practice }) => Object.keys(practice)));
  const paid = [...ids].map((id) => [
    id,
    medianOf(solved.map(({ practice }) => practice[id] ?? 0)),
  ]);
  return {
    paid: Object.fromEntries(paid.filter(([, value]) => value > 0)),
    share: Math.round((solved.length / SEEDS.length) * 1000) / 10,
  };
}

/** What one start gives of `practice`, summed skill by skill. */
function summed(...practices) {
  const sum = {};
  for (const practice of practices)
    for (const [id, value] of Object.entries(practice))
      sum[id] = (sum[id] ?? 0) + value;
  return sum;
}

const sourcesOf = ({ candidates }) =>
  candidates.map(({ mapId, archetype }) => [mapId, archetype]);
const candidateOn = ({ candidates }, mapId) =>
  candidates.find((each) => each.mapId === mapId);

// Catches the craftsman's best program or share taken for the mage's conditions of a map, one choice
// made over the programs of both, and a program played by a character it is not written for.
// decision: D-448 "A map measured with more than one archetype has a best reference program for each of them, the best of the runs of a character of that archetype alone."
// decision: D-448 "The conditions a map itself has to meet are checked with a character of the archetype its data name, of the mage where they name none, also where another archetype measures it too."
// decision: D-427 "Beside each program the file names also the archetype it is written for, and the balance instrument counts the program only for a character of that archetype."
test("a map that opens a map of the craftsman is measured with both, each with its own best program, and its own conditions are the mage's", async () => {
  const { result, of, stocksOf } = await fullMeasurement();
  const mage = await withMadeUp(() =>
    firstOn("orderMeet", "orderMageMeet", MAGE),
  );
  const craftsman = await withMadeUp(() =>
    firstOn("orderMeet", "orderCraftsmanMeet", CRAFTSMAN),
  );
  assert.notEqual(mage.share, craftsman.share, "precondition");
  assert.equal(of("orderMeet").archetype, MAGE);
  assert.equal(of("orderMeet").bestProgramId, "orderMageMeet");
  assert.equal(of("orderMeet").bestShare, mage.share);
  assert.equal(
    candidateOn(stocksOf("orderClub", CRAFTSMAN), "orderMeet").program,
    PROGRAMS.orderCraftsmanMeet,
  );
  assert.equal(of("orderClub").bestProgramId, "orderClubMaker");
  assert.equal(of("orderClub").bestShare, 100, "the mage makes no club");
  for (const { mapId, programId } of result.rows)
    assert.equal(
      WRITTEN_FOR[programId][1],
      of(mapId).archetype,
      `${programId} on ${mapId}`,
    );
});

// Catches the opener's share taken from the mage, and the practice or the stock of another character
// than the one that measured the opener.
// decision: D-448 "Where a map's data name another archetype than the mage as the one that measures it, the one character on both maps is of that archetype, with the practice and the stock D-438 gives it."
test("a map of the craftsman is compared with its opener by the craftsman on both, and a map of the mage behind the same opener by the mage", async () => {
  const { of } = await fullMeasurement();
  await withMadeUp(() => {
    const { share } = firstOn("orderMeet", "orderCraftsmanMeet", CRAFTSMAN);
    assert.equal(of("orderClub").openerBestShare, share);
  });
  // No map before Meet gives a stone, so the character of Meet has nothing to make the club of.
  assert.equal(of("orderClub").withOpenerShare, 0);
  assert.equal(of("orderAfter").openerBestShare, of("orderMeet").bestShare);
  // The craftsman of Order has what a club is made of from Meet, and with it solves Order 2 too.
  assert.equal(of("orderClub2").openerBestShare, 100);
  assert.equal(of("orderClub2").withOpenerShare, 100);
  assert.equal(of("orderClub2").harder, false);
});

// Catches the practice of the other character counted, that of a map of the craftsman paid to the mage,
// and the runs of a candidate made with the practice of the measured character in place of its own.
// decision: D-438 "The character that measures a map has its practice only from those maps before it that were measured with a character of the same archetype."
test("each character has its practice only from the maps before that its archetype measured, and a candidate runs with that of its own", async () => {
  const { of, stocksOf } = await fullMeasurement();
  const meet = await withMadeUp(() =>
    firstOn("orderMeet", "orderCraftsmanMeet", CRAFTSMAN),
  );
  const paid = (mapId) => of(mapId).practicePaid;
  assert.notDeepEqual(meet.paid, paid("orderMeet"), "precondition");
  assert.ok(paid("orderClub").weaponCrafting > 0, "precondition");
  assert.deepEqual(stocksOf("orderMeet", CRAFTSMAN).practiceIn, {});
  assert.deepEqual(of("orderClub").practiceIn, meet.paid);
  assert.deepEqual(
    of("orderClub2").practiceIn,
    summed(meet.paid, paid("orderClub")),
  );
  const ofMage = summed(paid("orderLarder"), paid("orderMeet"));
  assert.deepEqual(of("orderAfter").practiceIn, ofMage);
  const order = stocksOf("orderClub", CRAFTSMAN);
  assert.deepEqual(candidateOn(order, "orderLarder").practice, ofMage);
  assert.deepEqual(candidateOn(order, "orderMeet").practice, meet.paid);
});

// Catches the stock of Order reaching After, a map left out of the craftsman's candidates, and a map
// both measure run by the mage for the craftsman or the other way.
// decision: D-982 "A map measured only with characters of other archetypes than the mage is neither a candidate map nor a supplier for a map measured with the mage (D-438). A candidate or a supplier measured with the archetype of the measured map's character runs with a character of that archetype and the best program for it, and any other with the archetype it is measured with."
// decision: D-438 "The stock of a map measured only with characters of other archetypes than the mage does not count for a map measured with the mage."
// decision: D-477 "The candidate maps of a measured map are the maps that stand before it in the order of the rows of the game maps' data and that can be solved (D-438), save those D-982 leaves out."
test("the stock of the craftsman comes from every map before, run by the craftsman where he measures it, and that of the mage from no map of the craftsman alone", async () => {
  const { of, result, stocksOf } = await fullMeasurement();
  assert.equal(of("orderClub").solvable, true, "precondition");
  assert.deepEqual(sourcesOf(stocksOf("orderAfter", MAGE)), [
    ["orderLarder", MAGE],
    ["orderMeet", MAGE],
  ]);
  const mushrooms = result.rows.find(
    ({ mapId, programId }) =>
      mapId === "orderAfter" && programId === "orderMushrooms",
  );
  assert.equal(mushrooms.stock.complete, false);
  assert.equal(mushrooms.stock.chest.mushroom ?? 0, 0);
  assert.deepEqual(sourcesOf(stocksOf("orderClub2", CRAFTSMAN)), [
    ["orderLarder", MAGE],
    ["orderMeet", CRAFTSMAN],
    ["orderClub", CRAFTSMAN],
    ["orderAfter", MAGE],
  ]);
  const { feed } = candidateOn(stocksOf("orderClub2", CRAFTSMAN), "orderClub");
  assert.deepEqual([feed.mapId, feed.archetype], ["orderMeet", CRAFTSMAN]);
});

/** The quick measurement of the made-up maps, with the chunks it asked for. */
async function quickMeasurement(given = {}) {
  const { keyOf } = await takeFingerprint();
  const asked = [];
  const result = await measureProgression({
    ...optionsOf(given),
    quick: {
      keyOf,
      count: async (name, args, { played }) => {
        asked.push({ name, args });
        return countChunk({ name, args, played });
      },
    },
  });
  return { result, asked, keyOf };
}

// Catches the quick measurement playing or choosing by other programs than the full one, a chunk with
// no archetype in it, whose saved result would stand for the other character's, and a result that no
// record may hold since its count reads the maps before the one it plays.
// decision: D-980 "The mode `progression` of the balance instrument makes a quick measurement unless its command asks for a full one, and the best program of each map, its share of solved map runs and what the measurement says of each condition a map has to meet (D-438, D-448, D-488) are the same in both."
// decision: D-981 "The balance instrument takes a saved result in place of counting only where the result has the same fingerprint, a digest of what it was counted from, as the count it replaces: of the code of the game that a map run loads, the code of the instrument, the game's data, the program, the seeds and the starting character."
test("the quick measurement agrees with the full one, and each chunk it counts holds the archetype of its character, which makes another start", async () => {
  const { result: full } = await fullMeasurement();
  await withMadeUp(async () => {
    const { result, asked, keyOf } = await quickMeasurement();
    assert.deepEqual(result.maps, full.maps);
    assert.deepEqual(result.others, full.others);
    const under = (each) => renderProgression(each).split("\n\n").slice(1);
    assert.deepEqual(under(result), under(full));
    assert.equal(result.numbers.runs.unsaved, 0);
    assert.equal(result.numbers.attempts.unsaved, 0);
    assert.equal(result.bestPrograms.orderMeet, "orderMageMeet");
    const kinds = new Set();
    for (const { name, args } of asked) {
      const { archetype } = name === "runSeeds" ? args : args.candidate;
      kinds.add(`${name} ${archetype}`);
      const other = archetype === MAGE ? CRAFTSMAN : MAGE;
      const changed =
        name === "runSeeds"
          ? { ...args, archetype: other }
          : { ...args, candidate: { ...args.candidate, archetype: other } };
      assert.notEqual(keyOf(name, args).digest, keyOf(name, changed).digest);
    }
    for (const name of ["runSeeds", "stockAttempts"])
      for (const archetype of [MAGE, CRAFTSMAN])
        assert.ok(kinds.has(`${name} ${archetype}`), `${name} ${archetype}`);
  });
});

test("the fingerprint of the game changes with the archetype a program is written for", () =>
  withMadeUp(async () => {
    const { gameOf } = await takeFingerprint();
    const choice = { programIds: ["orderMageMeet"] };
    const before = gameOf(choice).digest;
    REFERENCE_PROGRAM_ARCHETYPES.orderMageMeet = CRAFTSMAN;
    assert.notEqual(before, undefined);
    assert.notEqual(gameOf(choice).digest, before);
  }));

test("one line names the maps the craftsman measured, with his share where the tables show the mage's, and stands only where there is one", async () => {
  const { result } = await fullMeasurement();
  const lineOf = (each) =>
    renderProgression(each)
      .split("\n")
      .filter((line) => line.startsWith("Measured with"));
  const [line, ...more] = lineOf(result);
  assert.deepEqual(more, []);
  const { share } = await withMadeUp(() =>
    firstOn("orderMeet", "orderCraftsmanMeet", CRAFTSMAN),
  );
  assert.match(line, /craftsman: Meet \(.*\), Order, Order 2\.$/);
  assert.ok(line.includes(`${share} %`), line);
  assert.doesNotMatch(line, /Larder|After/);
  const mages = await withMadeUp(() =>
    measureProgression(optionsOf({ mapIds: ["orderAfter"] })),
  );
  assert.deepEqual(lineOf(mages), []);
});

// Catches the craftsman measuring a map only where it opens one of his, so that a program written for
// him there before any such map stands in the data is never measured.
test("a craftsman's program written for a map has him measure it beside the mage, though it opens no map of his", () =>
  withMadeUp(async () => {
    const { others, maps } = await measureProgression(
      optionsOf({
        mapIds: ["orderMeet"],
        ladder: ["orderLarder", "orderMeet"],
      }),
    );
    assert.equal(maps[0].archetype, MAGE);
    assert.deepEqual(
      others.map(({ mapId, archetype, beside }) => [mapId, archetype, beside]),
      [["orderMeet", CRAFTSMAN, true]],
    );
  }));

const OF_MAGE = ["orderLarderProgram", "orderMageMeet", "orderMushrooms"];

test("programs of the mage alone measure the maps of the mage, and are refused for a map of the craftsman before any measurement", () =>
  withMadeUp(async () => {
    const mages = { programIds: OF_MAGE, mapIds: ["orderMeet", "orderAfter"] };
    const { maps, others } = await measureProgression(optionsOf(mages));
    assert.equal(maps.length, 2);
    assert.deepEqual(others, []);
    // No map run can be made from these seeds, so a measurement that began would end in another error.
    const refused = { ...mages, mapIds: ["orderClub"], seeds: null };
    await assert.rejects(
      measureProgression(optionsOf(refused)),
      /no program measured counts on orderMeet.*craftsman/,
    );
  }));

// Catches a program of the mage in the craftsman's row without the thing, and candidates that part from
// those of the check.
// decision: D-468 "In the comparison of a wall by the balance instrument, both rows — the best reference program without the thing the wall asks for and the program with it — are measured with the character that the check built for the wall, on the seeds of the check, and take the stock of their program by the same function as the check, from the same candidates, the maps before the wall in the order of the rows of the game maps' data that can be solved (D-438) and that D-982 takes as candidates for the wall's character, each with its best program."
test("a wall of the craftsman is compared by his programs with the stock his candidates give, and a wall of the mage leaves the maps of the craftsman out", () =>
  withMadeUp(async () => {
    const compared = async (mapId, thingProgramId) => {
      const given = { mapIds: [mapId], thingProgramId };
      const full = await measureProgression(optionsOf(given));
      const { result } = await quickMeasurement(given);
      assert.deepEqual(result.comparisons, full.comparisons);
      const [{ candidates, rows }] = full.comparisons;
      return { candidates, programs: rows.map(({ programId }) => programId) };
    };
    assert.deepEqual(await compared("orderClub", "orderClubMaker"), {
      candidates: ["orderLarder", "orderMeet"],
      programs: ["orderCraftsmanMeet", "orderClubMaker"],
    });
    const { candidates } = await compared("orderAfter", "orderMushrooms");
    assert.deepEqual(candidates, ["orderLarder", "orderMeet"]);
  }));

test("a thing program written for another archetype than the one that measures the wall is refused, by the measurement and by the command", () =>
  withMadeUp(async () => {
    const given = { mapIds: ["orderClub"], thingProgramId: "orderMageMeet" };
    await assert.rejects(
      measureProgression(optionsOf({ ...given, seeds: null })),
      /orderMageMeet.*craftsman.*orderClub/,
    );
    const words = "--maps orderClub --thing-program orderMageMeet".split(" ");
    const { options } = parseArgs(["progression", ...words]);
    await assert.rejects(
      runCommand("progression", options),
      /--thing-program: orderMageMeet.*craftsman.*orderClub/,
    );
  }));

// The two attempts below cross the archetypes, each making what the other cannot, so a run made by the
// character of the other source leaves the list short.
// decision: D-982 "A candidate or a supplier measured with the archetype of the measured map's character runs with a character of that archetype and the best program for it, and any other with the archetype it is measured with."
test("in a fed attempt the candidate and its supplier each run by the character of their own archetype over one chest", () =>
  withMadeUp(() => {
    const listOf = (...pairs) =>
      pairs.map(([item, count]) => ({ item, count }));
    const doing = (rules, plan) =>
      program({ ...plan, groups: [{ name: "Program", rules }] });
    const raw = [
      ["stone", 1],
      ["stick", 1],
      ["fiber", 3],
    ];
    const byMage = stockFor({
      take: listOf(["club", 2]),
      practice: {},
      maxRuns: 30,
      candidates: [
        {
          mapId: "orderClub",
          archetype: CRAFTSMAN,
          program: doing(
            [
              [itemBelow("rope", 1), craft("rope")],
              [itemBelow("club", 1), craft("club")],
            ],
            { take: raw, bring: [["club", 1]] },
          ),
          feed: {
            mapId: "orderMeet",
            archetype: MAGE,
            program: getting(raw, { bring: raw }),
            target: listOf(...raw),
          },
        },
      ],
    });
    assert.equal(byMage.feederMapId, "orderMeet");
    assert.equal(byMage.complete, true);

    const byCraftsman = stockFor({
      take: listOf(["mushroom", 1], ["rope", 2]),
      practice: {},
      maxRuns: 30,
      candidates: [
        {
          mapId: "orderPatch",
          archetype: MAGE,
          program: doing(
            [[itemAtLeast("rope", 1), gather("mushroom")], ...SEARCHING],
            {
              take: [["rope", 1]],
              bring: [["mushroom", 1]],
            },
          ),
          feed: {
            mapId: "orderRopes",
            archetype: CRAFTSMAN,
            program: doing(
              [
                [itemAtLeast("fiber", 3), craft("rope")],
                [always, gather("fiber")],
                ...SEARCHING,
              ],
              { bring: [["rope", 1]] },
            ),
            target: listOf(["rope", 1]),
          },
        },
      ],
    });
    assert.equal(byCraftsman.feederMapId, "orderRopes");
    assert.equal(byCraftsman.complete, true);
  }, FED_MAPS));

// Catches a candidate of the craftsman sent without the stone D-438 gives him, and a given stone that
// no run used left in the chest as if a run had brought it out.
// decision: D-438 "Where it measures a map with a character of that archetype itself, the pieces that character makes from what the maps before gave count there too, though the archetype is met on that map or on a later one; and where no map before the measured one lays stone, that character enters it with one stone for its flint."
test("the craftsman enters each run of a candidate with the stone he is given, and a stone he does not carry in is no stock", () =>
  withMadeUp(() => {
    const stockOf = (item, take, given) =>
      stockFor({
        take: [{ item, count: 2 }],
        practice: {},
        maxRuns: 5,
        candidates: [
          {
            mapId: "orderFlint",
            archetype: CRAFTSMAN,
            given,
            program: program({
              take,
              bring: [["flint", 1]],
              groups: [
                {
                  name: "Program",
                  rules: [
                    [itemBelow("stick", 1), gather("stick")],
                    [itemBelow("flint", 1), craft("flint")],
                    ...SEARCHING,
                  ],
                },
              ],
            }),
          },
        ],
      });
    const stone = [{ item: "stone", count: 1 }];
    const made = stockOf("flint", [["stone", 1]], stone);
    assert.equal(made.complete, true);
    assert.equal(made.runs, 2);
    assert.equal(made.chest.stone ?? 0, 0);
    assert.equal(stockOf("flint", [["stone", 1]], []).complete, false);
    const left = stockOf("stone", [], stone);
    assert.equal(left.complete, false);
    assert.equal(left.chest.stone ?? 0, 0);
  }, FED_MAPS));

// Zbocze is the first map of the data that lays stone, so there the craftsman is given his, and his
// lists ask for one stone fewer. On the map it opens he is the same character, with the same stock.
// decision: D-448 "Where a map's data name another archetype than the mage as the one that measures it, the one character on both maps is of that archetype, with the practice and the stock D-438 gives it."
test("the stone the craftsman of an opener is given goes with him to the map compared with it", () =>
  withMadeUp(async () => {
    const start = (measurement) =>
      seedRunsOf(
        {
          mapId: "orderClub",
          archetype: CRAFTSMAN,
          programId: "orderCraftsmanMeet",
          practiceIn: {},
          gear: {},
          ...measurement,
        },
        { chest: {}, chestPieces: [] },
      ).chest.stone ?? 0;
    assert.equal(start({ mapId: "slope" }), 1);
    assert.equal(start({ listMapId: "slope" }), 1);
    assert.equal(start({}), 0, "the maps before Order lay stone");
  }));

// Catches a candidate of the craftsman with no stone, though he was measured on its map with one.
// decision: D-982 "A candidate or a supplier measured with the archetype of the measured map's character runs with a character of that archetype and the best program for it, and any other with the archetype it is measured with."
test("a candidate of the craftsman on a map before every stone comes with the stone he is given, and one behind a stone without it", async () => {
  const givenOn = (firstMapId, maps) =>
    withMadeUp(async () => {
      REFERENCE_PROGRAM_MAPS.orderCraftsmanMeet = firstMapId;
      let candidates;
      await measureProgression(
        optionsOf({
          mapIds: ["orderFlint"],
          ladder: [firstMapId, "orderFlint"],
          seeds: [1, 2],
          runStocks: async (measurement) => {
            if (measurement.mapId === "orderFlint")
              ({ candidates } = measurement);
            return programStocks(measurement);
          },
        }),
      );
      return candidates.map(({ mapId, given }) => [mapId, given]);
    }, maps);
  const easy = { measuredBy: CRAFTSMAN, solving: { streak: 5 } };
  const flint = { ...FED_MAPS.orderFlint, measuredBy: CRAFTSMAN };
  assert.deepEqual(
    await givenOn("forestEdge", {
      forestEdge: { ...MADE_UP_MAPS.orderLarder, ...easy },
      orderFlint: flint,
    }),
    [["forestEdge", [{ item: "stone", count: 1 }]]],
  );
  assert.deepEqual(
    await givenOn("orderPatch", {
      orderPatch: { ...FED_MAPS.orderPatch, ...easy },
      orderFlint: flint,
    }),
    [["orderPatch", []]],
  );
});
