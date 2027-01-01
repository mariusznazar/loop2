import assert from "node:assert/strict";
import { test } from "node:test";
import { seedRange } from "../../balance/engine.mjs";
import { takeFingerprint } from "../../balance/fingerprint.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import {
  RANKS,
  measureProgression,
  programRow,
  renderProgression,
} from "../../balance/progression.mjs";
import { withThreads } from "../../balance/threads.mjs";
import {
  REFERENCE_PROGRAMS,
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

// The quick measurement of the mode `progression` (D-980) against the full one, on made-up maps laid by
// an overlay apart from the game's maps, in the order of LADDER. All but Dead are warm, so a character
// dies of hunger alone. Larder holds sticks and berries. Quarry, opened by Larder, lays stone and asks a
// longer streak than a character lives through without food, so its program, which takes berries, brings
// a stock out only when Larder feeds it. Hill, opened by Quarry, asks four stones in the backpack: two
// programs solve it on every seed, the one listed later in fewer minutes. Dead, opened by Hill, is too
// cold for any program. Wall, opened by Hill, is a wider Larder with few berries and a longer streak,
// which its best program solves on some of the seeds; the program written for it, the thing program,
// takes stone and berries and solves none.

const STICKS = { id: "stick", density: 1, stock: 12, renewMinutes: 30 };
const BERRIES = { id: "berry", density: 1, stock: 8, renewMinutes: 40 };
const STONES = { id: "stone", density: 1, stock: 12, renewMinutes: 30 };
const MADE_UP_MAPS = {
  quickLarder: {
    ...WARM_MAP,
    name: "Larder",
    resources: [STICKS, BERRIES],
    solving: { streak: 10, backpackItem: { item: "berry", count: 5 } },
  },
  quickQuarry: {
    ...WARM_MAP,
    name: "Quarry",
    resources: [STONES, STICKS],
    solving: { streak: 320 },
    opensAfter: "quickLarder",
  },
  quickHill: {
    ...WARM_MAP,
    name: "Hill",
    width: 3,
    height: 3,
    resources: [STONES],
    solving: { streak: 10, backpackItem: { item: "stone", count: 4 } },
    opensAfter: "quickQuarry",
  },
  quickDead: {
    ...WARM_MAP,
    name: "Dead",
    ambientTemperature: -40,
    resources: [],
    solving: { streak: 480 },
    opensAfter: "quickHill",
  },
  quickWall: {
    ...WARM_MAP,
    name: "Wall",
    width: 5,
    height: 5,
    resources: [STICKS, { ...BERRIES, density: 0.1 }],
    solving: { streak: 480 },
    opensAfter: "quickHill",
  },
};
const LADDER = Object.keys(MADE_UP_MAPS);

/** A program that gets each item of `goals` up to its count, in their order, and eats when hungry. */
function getting(goals, { take = [], bring = [] } = {}) {
  return program({
    take,
    bring,
    groups: [
      {
        name: "Program",
        rules: [
          [satietyBelow(50), eat],
          ...goals.flatMap(([item, count]) => [
            [itemBelow(item, count), gather(item)],
            [itemBelow(item, count), walkTo(item)],
          ]),
          [always, explore],
          [always, wander],
        ],
      },
    ],
  });
}

const PROGRAMS = {
  // Solves nothing: it does nothing at all.
  quickIdle: program({ groups: [{ name: "Program", rules: [] }] }),
  quickLarderProgram: getting(
    [
      ["stick", 3],
      ["berry", 5],
    ],
    {
      bring: [
        ["berry", 5],
        ["stick", 3],
      ],
    },
  ),
  // Draws with the next one on Hill: it gathers the same stones, but only once it has eaten a berry.
  quickSlowStones: program({
    take: [["berry", 5]],
    groups: [
      {
        name: "Program",
        rules: [
          [satietyBelow(50), eat],
          [itemBelow("berry", 5), gather("stone")],
          [itemBelow("berry", 5), walkTo("stone")],
          [always, explore],
          [always, wander],
        ],
      },
    ],
  }),
  quickQuarryProgram: getting([["stone", 4]], {
    take: [["berry", 5]],
    bring: [["stone", 2]],
  }),
  quickWallProgram: program({
    take: [
      ["stone", 2],
      ["berry", 5],
    ],
    groups: [{ name: "Program", rules: [[satietyBelow(50), eat]] }],
  }),
};
const WRITTEN_FOR = {
  quickIdle: "quickLarder",
  quickLarderProgram: "quickLarder",
  quickSlowStones: "quickHill",
  quickQuarryProgram: "quickQuarry",
  quickWallProgram: "quickWall",
};
const SEEDS = seedRange(1, 24);

/** The options of a measurement of the made-up maps, those of `given` put over them. */
const optionsOf = (given = {}) => ({
  mapIds: LADDER,
  ladder: LADDER,
  seeds: SEEDS,
  programIds: Object.keys(PROGRAMS),
  ...given,
});
const WALLS = { thingProgramId: "quickWallProgram" };

/**
 * Runs `work` with the made-up maps and programs in place, a changed map, program or need of `changed`
 * in place of its own, and takes them all away once it has ended.
 */
async function withMadeUp({ maps = {}, programs = {}, needs = {} }, work) {
  const overlay = { MAPS: { ...MADE_UP_MAPS, ...maps } };
  const restore = applyOverlay(overlay);
  Object.assign(REFERENCE_PROGRAMS, PROGRAMS, programs);
  Object.assign(REFERENCE_PROGRAM_MAPS, WRITTEN_FOR);
  Object.assign(REFERENCE_PROGRAM_NEEDS, needs);
  try {
    return await work(overlay);
  } finally {
    for (const id of Object.keys(PROGRAMS)) {
      delete REFERENCE_PROGRAMS[id];
      delete REFERENCE_PROGRAM_MAPS[id];
      delete REFERENCE_PROGRAM_NEEDS[id];
    }
    restore();
  }
}

/** The full measurements of the maps and programs as they stand, by their options, each made once. */
const fullResults = new Map();
async function fullMeasurement(given, changed) {
  const measured = () =>
    withMadeUp(changed ?? {}, () => measureProgression(optionsOf(given)));
  if (changed !== undefined) return measured();
  const key = JSON.stringify(given ?? {});
  if (!fullResults.has(key)) fullResults.set(key, await measured());
  return fullResults.get(key);
}

/**
 * The quick measurement on `threads` threads, with its records in `records`, a Map by file name, and the
 * chunks it asked to be counted, `asked`, each `{ name, args, rank }`; `before`, given a chunk, may throw.
 */
function quickMeasurement(
  given,
  { records, threads = 1, lastBest, before = () => {}, ...changed } = {},
) {
  return withMadeUp(changed, async (overlay) => {
    const { keyOf } = await takeFingerprint();
    const asked = [];
    const result = await withThreads(
      { threads, overlays: [overlay] },
      ({ count }) =>
        measureProgression({
          ...optionsOf(given),
          atOnce: threads,
          quick: {
            keyOf,
            count: async (name, args, request) => {
              before({ name, args });
              asked.push({ name, args, rank: request.rank });
              return count(name, args, request);
            },
            lastBest,
            ...(records && {
              read: (file) => records.get(file),
              write: (file, text) => records.set(file, text),
            }),
          },
        }),
    );
    return { result, asked };
  });
}

/** The result as it stands under the first table, whose rows are apart in the two measurements. */
const underFirstTable = (result) =>
  renderProgression(result).split("\n\n").slice(1);

/** Asserts that the quick result says all the full one does, and of its rows the best of each map. */
function assertSameButFirstTable(quick, full, message) {
  assert.deepEqual(quick.maps, full.maps, message);
  assert.deepEqual(quick.comparisons, full.comparisons, message);
  assert.deepEqual(quick.seeds, full.seeds, message);
  assert.deepEqual(
    quick.rows,
    full.maps.map(({ mapId, bestProgramId }) =>
      full.rows.find(
        (row) => row.mapId === mapId && row.programId === bestProgramId,
      ),
    ),
    message,
  );
  assert.deepEqual(underFirstTable(quick), underFirstTable(full), message);
}

// Catches a program stopped though it could still draw, the best one chosen by the order of the answers,
// a thing program or the best one without it cut short, a map nobody solves left half counted, and a
// program written after the opener left without the stock of the opener's list.
// decision: D-980 "On each map the quick measurement plays the reference programs that count there (D-438), and in the comparison of a wall the program with the thing too (D-468), and it stops a program only once that program, were it to solve every seed left, could no longer match the share of the best of the programs it is chosen among."
// decision: D-980 "The first table of the quick measurement shows of each map its best program alone."
// decision: D-980 "The mode `progression` of the balance instrument makes a quick measurement unless its command asks for a full one, and the best program of each map, its share of solved map runs and what the measurement says of each condition a map has to meet (D-438, D-448, D-488) are the same in both."
// invariant: balance-instrument-threads
test("the quick measurement gives what the full one does under its first table, and there the best program's row, on one thread and on three", async () => {
  const alone = {
    mapIds: ["quickWall"],
    ladder: LADDER.filter((mapId) => mapId !== "quickDead"),
  };
  const cases = {
    "every map as a wall with its thing": WALLS,
    "one program held out of the row without the thing": {
      ...alone,
      ...WALLS,
      holderProgramIds: ["quickLarderProgram"],
    },
    "one map and no thing": alone,
    "tuning seeds": { ...alone, ...WALLS, tuningSeeds: seedRange(30, 43) },
  };
  for (const [name, given] of Object.entries(cases)) {
    const full = await fullMeasurement(given);
    for (const threads of [1, 3]) {
      const { result } = await quickMeasurement(given, { threads });
      assertSameButFirstTable(result, full, `${name}, ${threads} threads`);
    }
  }
  const full = await fullMeasurement(WALLS);
  const rowsOf = (mapId) => full.rows.filter((row) => row.mapId === mapId);
  const draw = rowsOf("quickHill").filter((row) => row.solvedShare === 100);
  assert.deepEqual(
    draw.map(({ programId }) => programId),
    ["quickSlowStones", "quickQuarryProgram"],
    "precondition: two programs draw on the share",
  );
  assert.ok(draw[0].solveMedian > draw[1].solveMedian, "precondition");
  assert.ok(
    rowsOf("quickDead").every((row) => row.solved === 0),
    "precondition: nobody solves Dead",
  );
  assert.equal(
    full.comparisons.find(({ mapId }) => mapId === "quickWall").rows[1].stock
      .feederMapId,
    "quickLarder",
    "precondition: a stock is brought out by a fed attempt",
  );
});

/**
 * A full measurement narrowed to its maps, as the command `--full --maps` makes it, on `threads` threads:
 * `result`, the map runs of the maps counted whole, `whole`, each `{ mapId, programId, seeds }`, the
 * chunks of the other maps, `asked`, and the names of the saved results read or written, `saved`.
 */
function narrowedMeasurement(given, threads) {
  return withMadeUp({}, async (overlay) => {
    const { keyOf } = await takeFingerprint();
    const whole = [];
    const asked = [];
    const saved = [];
    const result = await withThreads(
      { threads, overlays: [overlay] },
      ({ count, measureProgram, programStocks }) =>
        measureProgression({
          ...optionsOf(given),
          atOnce: threads,
          runProgram: (measurement) => {
            const { mapId, programId, seeds } = measurement;
            whole.push({ mapId, programId, seeds: seeds.length });
            return measureProgram(measurement);
          },
          runStocks: programStocks,
          quick: {
            namedWhole: true,
            keyOf,
            count: (name, args, request) => {
              asked.push({ name, args, rank: request.rank });
              return count(name, args, request);
            },
            read: (file) => void saved.push(file),
            write: (file) => saved.push(file),
          },
        }),
    );
    return { result, whole, asked, saved };
  });
}

/** How many seeds of map runs the chunks `asked` hold, by map and program, those of `left` maps left out. */
function runsAsked(asked, left) {
  const counts = {};
  for (const { name, args, rank } of asked) {
    if (name !== "runSeeds" || rank !== RANKS.map || left.includes(args.mapId))
      continue;
    const programId = Object.keys(PROGRAMS).find(
      (id) => PROGRAMS[id] === args.program,
    );
    const key = `${args.mapId} ${programId ?? JSON.stringify(args.program)}`;
    counts[key] = (counts[key] ?? 0) + args.seeds.length;
  }
  return counts;
}

// Catches a narrowed measurement that counts the maps before the named ones whole, one that stops a
// program on a named map, one that gives another result than the full one, and one that takes or saves a
// saved result.
// decision: D-980 "Where the command of a full measurement names maps, those maps alone are played so, and every other map it measures, one that opens a named map included, is counted as in the quick measurement."
// decision: D-980 "A map counted either way takes no saved result and saves none."
// invariant: balance-instrument-threads
test("a full measurement narrowed to maps gives what the one that counts every map whole does, and plays on the maps before them what the quick one plays", async () => {
  const cases = {
    "a wall with its thing, its opener not named": {
      mapIds: ["quickWall"],
      ...WALLS,
    },
    "a named map that opens another named one": {
      mapIds: ["quickHill", "quickWall"],
    },
  };
  for (const [name, given] of Object.entries(cases)) {
    const full = await fullMeasurement(given);
    for (const threads of [1, 3]) {
      const message = `${name}, ${threads} threads`;
      const { result, whole, asked, saved } = await narrowedMeasurement(
        given,
        threads,
      );
      for (const field of ["seeds", "rows", "maps", "comparisons", "others"])
        assert.deepEqual(result[field], full[field], `${message}: ${field}`);
      assert.equal(renderProgression(result), renderProgression(full), message);
      assert.deepEqual(saved, [], message);
      assert.deepEqual(
        [...new Set(whole.map(({ mapId }) => mapId))].sort(),
        [...given.mapIds].sort(),
        message,
      );
      for (const mapId of given.mapIds)
        for (const programId of Object.keys(PROGRAMS))
          assert.ok(
            whole.some(
              (run) =>
                run.mapId === mapId &&
                run.programId === programId &&
                run.seeds === SEEDS.length,
            ),
            `${message}: ${programId} on ${mapId}`,
          );
      for (const { args } of asked.filter(({ rank }) => rank === RANKS.map))
        assert.ok(!given.mapIds.includes(args.mapId), `${message}: named map`);
      if (threads === 1) {
        const quick = await quickMeasurement(given);
        assert.deepEqual(
          runsAsked(asked, given.mapIds),
          runsAsked(quick.asked, given.mapIds),
          message,
        );
      }
    }
  }
});

// Catches a quick measurement that saves nothing, and one that plays a program where it does not count.
// decision: D-980 "On each map the quick measurement plays the reference programs that count there (D-438), and in the comparison of a wall the program with the thing too (D-468), and it stops a program only once that program, were it to solve every seed left, could no longer match the share of the best of the programs it is chosen among."
test("on a map the quick measurement plays the programs that count there alone, and counts one that can no longer match on some of the seeds only", async () => {
  const { asked } = await quickMeasurement({ mapIds: ["quickQuarry"] });
  const countedOn = (programId) =>
    asked
      .filter(
        ({ rank, args }) =>
          rank === RANKS.map &&
          args.mapId === "quickQuarry" &&
          args.program === PROGRAMS[programId],
      )
      .flatMap(({ args }) => args.seeds).length;
  assert.equal(countedOn("quickQuarryProgram"), SEEDS.length);
  for (const programId of ["quickIdle", "quickLarderProgram"]) {
    assert.ok(countedOn(programId) > 0, programId);
    assert.ok(countedOn(programId) < SEEDS.length, programId);
  }
  for (const programId of ["quickSlowStones", "quickWallProgram"])
    assert.equal(countedOn(programId), 0, programId);
});

// The outcomes are made up here, since no program fails on one seed of 1500 by its rules: with 1500
// seeds one more failure is no less of a share, 99.9 % both, and the one that fails twice is the faster.
test("of two programs whose shares round alike on more than 1000 seeds the faster is the best in both measurements, though it solves a seed fewer", async () => {
  const seeds = seedRange(1, 1500);
  const outcomeOf = (named, seed) => {
    const [fails, minute] =
      named === PROGRAMS.quickSlowStones
        ? [[1500], 200]
        : [[1, 700, 1500].slice(0, 2), 100];
    return fails.includes(seed)
      ? { outcome: "death", minute: 50, cause: "hunger", practice: {} }
      : { outcome: "solved", minute, cause: null, practice: {} };
  };
  const given = optionsOf({
    mapIds: ["quickLarder"],
    seeds,
    programIds: ["quickSlowStones", "quickLarderProgram"],
  });
  const [full, quick] = await withMadeUp({}, async () => [
    await measureProgression({
      ...given,
      runProgram: async (measurement) =>
        programRow(
          measurement,
          measurement.stock,
          measurement.seeds.map((seed) =>
            outcomeOf(REFERENCE_PROGRAMS[measurement.programId], seed),
          ),
        ),
    }),
    await measureProgression({
      ...given,
      quick: {
        keyOf: () => ({ reason: "the outcomes are made up" }),
        count: async (name, args) =>
          args.seeds.map((seed) => outcomeOf(args.program, seed)),
      },
    }),
  ]);
  assert.deepEqual(
    full.rows.map(({ solved, solvedShare }) => [solved, solvedShare]),
    [
      [1499, 99.9],
      [1498, 99.9],
    ],
    "precondition",
  );
  assert.equal(quick.maps[0].bestProgramId, "quickLarderProgram");
  assertSameButFirstTable(quick, full);
});

test("the line of the enchanted things names the rows of the first and of the third table, each once", () => {
  const row = (programLabel, enchanted) => ({
    mapId: "quickWall",
    mapName: "Wall",
    programId: programLabel,
    programLabel,
    solvedShare: 50,
    solveMedian: 10,
    deaths: {},
    capped: 0,
    stock: { runs: 0, complete: true, mapId: null },
    ...(enchanted && { enchanted }),
  });
  const without = row("P1", { club: "flame" });
  const thing = row("P2", { club: "flame" });
  const text = renderProgression({
    seeds: [1],
    rows: [structuredClone(thing)],
    maps: [],
    comparisons: [
      {
        mapName: "Wall",
        candidates: [],
        candidateNames: [],
        holderLabels: [],
        rows: [without, thing],
      },
    ],
  });
  const [line] = text.match(/^Worn enchanted: .*$/m);
  assert.equal(line.match(/P1/g).length, 1, line);
  assert.equal(line.match(/P2/g).length, 1, line);
});

/** What the chunks asked count, one entry each: the chunk and the map it plays, and of map runs the program. */
function kindsOf(asked) {
  const nameOf = (content) =>
    Object.keys(PROGRAMS).find(
      (id) =>
        JSON.stringify(PROGRAMS[id].groups) === JSON.stringify(content.groups),
    ) ?? "changed";
  const kinds = asked.map(({ name, args }) =>
    name === "runSeeds"
      ? `runs of ${nameOf(args.program)} on ${args.mapId}`
      : `${name} on ${args.candidate.mapId}`,
  );
  return [...new Set(kinds)].sort();
}

/** The numbers of what was counted, in the runs and in the attempts. */
const countedIn = ({ numbers }) => [
  numbers.runs.counted,
  numbers.attempts.counted,
];

test("over the records of a finished measurement a second one counts nothing and gives the same result, on few threads and then on many", async () => {
  const records = new Map();
  const first = await quickMeasurement(WALLS, { records, threads: 2 });
  assert.ok(countedIn(first.result).every((counted) => counted > 0));
  assert.equal(first.result.numbers.runs.unsaved, 0);
  for (const threads of [1, 3]) {
    const { result, asked } = await quickMeasurement(WALLS, {
      records,
      threads,
    });
    assert.deepEqual(asked, [], `${threads} threads`);
    assert.deepEqual(countedIn(result), [0, 0]);
    assertSameButFirstTable(result, await fullMeasurement(WALLS));
  }
});

test("a measurement stopped midway has handed over the lines of the maps it was done with", async () => {
  const given = { mapIds: ["quickWall"] };
  const records = new Map();
  await assert.rejects(
    quickMeasurement(given, {
      records,
      before: ({ name, args }) => {
        if (name === "runSeeds" && args.mapId === "quickWall")
          throw new Error("stopped");
      },
    }),
    /stopped/,
  );
  const { asked } = await quickMeasurement(given, { records });
  assert.ok(asked.length > 0);
  for (const { name, args } of asked.filter(
    (chunk) => chunk.name === "runSeeds",
  ))
    assert.equal(args.mapId, "quickWall", name);
});

test("a line that a comparison with the opener adds to is handed over again, with what both asked for", async () => {
  // With tuning seeds the comparison counts Larder on them, on the line of the runs of Larder itself.
  const given = {
    mapIds: ["quickQuarry"],
    programIds: ["quickLarderProgram"],
    tuningSeeds: seedRange(30, 31),
  };
  const records = new Map();
  await quickMeasurement(given, { records });
  assert.ok(records.size > 0);
  const again = await quickMeasurement(given, { records });
  assert.deepEqual(again.asked, []);
});

// Each change is one number, and the lists of what is to be counted follow from who uses it.
// decision: D-981 "The balance instrument takes a saved result in place of counting only where the result has the same fingerprint, a digest of what it was counted from, as the count it replaces: of the code of the game that a map run loads, the code of the instrument, the game's data, the program, the seeds and the starting character."
test("a second measurement counts the lines that use one changed number of a map, a program or the starting character, and no other", async () => {
  const records = new Map();
  await quickMeasurement({}, { records });
  const after = async (changed, given = {}) => {
    const { result, asked } = await quickMeasurement(given, {
      records: new Map(records),
      ...changed,
    });
    return { result, kinds: kindsOf(asked) };
  };
  const { quickWall, quickHill } = MADE_UP_MAPS;

  // No map stands after Wall, so its own runs alone use its numbers.
  const wall = await after({
    maps: { quickWall: { ...quickWall, ambientTemperature: 35 } },
  });
  assert.ok(wall.kinds.length > 0);
  for (const kind of wall.kinds)
    assert.match(kind, /^runs of .* on quickWall$/);

  // Hill asks a longer streak, so its first solving pays more practice: the maps after it are counted
  // with another character, and those before it are not.
  const longer = {
    maps: {
      quickHill: {
        ...quickHill,
        solving: { ...quickHill.solving, streak: 120 },
      },
    },
  };
  const hill = await after(longer);
  assertSameButFirstTable(hill.result, await fullMeasurement({}, longer));
  for (const mapId of ["quickHill", "quickDead", "quickWall"])
    assert.ok(
      hill.kinds.some(
        (kind) => kind.startsWith("runs") && kind.endsWith(mapId),
      ),
      mapId,
    );
  for (const kind of hill.kinds)
    assert.doesNotMatch(kind, /^runs .* on quick(Larder|Quarry)$/);

  // The idle program is the best of Dead alone, which cannot be solved, so no map after uses it.
  const idle = await after({
    programs: {
      quickIdle: program({
        groups: [{ name: "Program", rules: [[satietyBelow(1), eat]] }],
      }),
    },
  });
  assert.ok(idle.kinds.length > 0);
  for (const kind of idle.kinds) assert.match(kind, /^runs of changed on /);

  const practice = { smallItemGathering: 1 };
  const character = await after({}, { practice });
  assert.equal(character.result.numbers.runs.taken, 0);
  assert.equal(character.result.numbers.attempts.taken, 0);
});

test("a changed program of a supplier, or changed gear of a candidate, leaves the candidate's runs from an empty chest in use", async () => {
  const records = new Map();
  const given = { mapIds: ["quickWall"] };
  await quickMeasurement(given, { records });
  const { quickLarderProgram } = PROGRAMS;
  const { groups, tripPlan } = quickLarderProgram;
  const [group] = groups;
  // A rule that never fires, so the supplier brings out and is paid what it was.
  const supplier = {
    ...quickLarderProgram,
    tripPlan,
    groups: [
      {
        ...group,
        rules: [
          { id: 99, condition: satietyBelow(0), action: eat },
          ...group.rules,
        ],
      },
    ],
    nextRuleId: 100,
  };
  const changedProgram = await quickMeasurement(given, {
    records: new Map(records),
    programs: { quickLarderProgram: supplier },
  });
  const kinds = kindsOf(changedProgram.asked);
  assert.ok(kinds.includes("fedAttempts on quickQuarry"), kinds.join());
  assert.ok(kinds.includes("stockAttempts on quickLarder"), kinds.join());
  assert.ok(!kinds.includes("stockAttempts on quickQuarry"), kinds.join());

  // The gear is one more item of the list of the program that names it, so its own list is new.
  const changedGear = await quickMeasurement(given, {
    records: new Map(records),
    needs: { quickQuarryProgram: { gear: ["hideCarrier"] } },
  });
  const chunks = changedGear.asked.filter(({ name }) => name !== "runSeeds");
  assert.ok(
    chunks.some(({ name }) => name === "fedAttempts"),
    "precondition: the fed attempts of the candidate are counted anew",
  );
  const thingList = JSON.stringify(PROGRAMS.quickWallProgram.tripPlan.take);
  for (const { name, args } of chunks.filter(
    (chunk) => chunk.name === "stockAttempts",
  ))
    assert.ok(
      !args.takes.some((take) => JSON.stringify(take) === thingList),
      `${name} on ${args.candidate.mapId}`,
    );
});

test("the best program of the last measurement of a map plays first, and one that does not play there is passed over; the result is the same", async () => {
  const plain = await quickMeasurement();
  const { bestPrograms } = plain.result;
  assert.deepEqual(
    bestPrograms,
    Object.fromEntries(
      plain.result.maps.map(({ mapId, bestProgramId }) => [
        mapId,
        bestProgramId,
      ]),
    ),
  );
  /** The first of the runs asked for the map itself, not for its comparison with its opener. */
  const firstOn = (asked, mapId) =>
    kindsOf(
      asked
        .filter(({ rank, args }) => rank === RANKS.map && args.mapId === mapId)
        .slice(0, 1),
    );
  const runs = (programId, mapId) => [`runs of ${programId} on ${mapId}`];
  // Quarry has a program written for it, and Dead none, so there the best of Hill, its opener, plays.
  assert.equal(bestPrograms.quickHill, "quickQuarryProgram", "precondition");
  for (const mapId of ["quickQuarry", "quickDead"])
    assert.deepEqual(
      firstOn(plain.asked, mapId),
      runs("quickQuarryProgram", mapId),
    );
  const given = { mapIds: ["quickHill"] };
  const { asked, result } = await quickMeasurement(given, {
    lastBest: {
      quickLarder: "noSuchProgram",
      quickQuarry: "quickWallProgram",
      quickHill: "quickIdle",
    },
  });
  assertSameButFirstTable(result, await fullMeasurement(given));
  assert.deepEqual(
    firstOn(asked, "quickQuarry"),
    runs("quickQuarryProgram", "quickQuarry"),
  );
  assert.deepEqual(firstOn(asked, "quickHill"), runs("quickIdle", "quickHill"));
});
