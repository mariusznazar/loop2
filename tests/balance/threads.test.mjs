import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { parseArgs, runCommand } from "../../balance/cli.mjs";
import { measureRow } from "../../balance/check-map.mjs";
import { buildSkills, seedRange } from "../../balance/engine.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import {
  measureProgression,
  renderProgression,
} from "../../balance/progression.mjs";
import {
  threadLines,
  threadPlan,
  withThreads,
} from "../../balance/threads.mjs";
import { REFERENCE_PROGRAMS } from "../sim/reference-programs.mjs";

// The threads of the modes progression and check-map of the balance instrument: how many they count
// on, the lines they write about them, and the result they give on one thread and on several, which
// is to be the same. The measurements here are small, a few maps, programs and seeds, so that the
// comparison stays in the gate. The command runs here as a process too, on the built game, for what
// only the process does: the lines about its threads, the computer it takes their default number from
// and the file of `--out` it writes.

const GIB = 1024 ** 3;
const MIB = 1024 ** 2;

const CLI = fileURLToPath(new URL("../../balance/cli.mjs", import.meta.url));

/** The command of the instrument with `args`, run as a process of Node.js with `nodeFlags`, ended well. */
function commandRun(args, nodeFlags = [], timeout = 60_000) {
  const result = spawnSync(process.execPath, [...nodeFlags, CLI, ...args], {
    encoding: "utf8",
    timeout,
  });
  assert.equal(result.error, undefined, "the command ended within its limit");
  assert.equal(result.status, 0, result.stderr);
  return result;
}

/**
 * The flags of Node.js under which a process sees a computer of that parallelism and that free memory
 * in place of this one's, so that what the command takes from the computer is known to the test.
 */
function computerOf({ processors, freeBytes }) {
  const code = [
    'import os from "node:os";',
    'import { syncBuiltinESMExports } from "node:module";',
    `os.availableParallelism = () => ${processors};`,
    `os.freemem = () => ${freeBytes};`,
    "syncBuiltinESMExports();",
  ].join(" ");
  return ["--import", `data:text/javascript,${encodeURIComponent(code)}`];
}

// decision: D-483 "The modes `progression` and `check-map` of the balance instrument count by default on as many threads as the smallest of three numbers"
test("by default a measurement counts on the smallest of the parallelism less one, the threads the free memory holds beyond 4 GB at 300 MB a thread and 8, and on one at least", () => {
  // 13 GB free: 9 GB beyond the reserve, 9216 MB, hold 30 threads of 300 MB; a parallelism of 20 leaves
  // 19, and the default stops at 8.
  assert.deepEqual(threadPlan({ processors: 20, freeBytes: 13 * GIB }), {
    threads: 8,
    fits: 30,
    overBudget: false,
  });
  // A parallelism of 9 leaves 8, and one of 10 leaves 9, which is one too many.
  assert.equal(threadPlan({ processors: 9, freeBytes: 13 * GIB }).threads, 8);
  assert.equal(threadPlan({ processors: 10, freeBytes: 13 * GIB }).threads, 8);
  // A parallelism of 6 leaves 5 threads, fewer than 8 and than the 30 the memory holds.
  assert.equal(threadPlan({ processors: 6, freeBytes: 13 * GIB }).threads, 5);
  // 1500 MB beyond the reserve hold 5 threads, fewer than 8 and than the 19 of a parallelism of 20.
  assert.equal(
    threadPlan({ processors: 20, freeBytes: 4 * GIB + 1500 * MIB }).threads,
    5,
  );
  // One thread of 300 MB more than the reserve holds exactly one; a byte less holds none.
  assert.equal(
    threadPlan({ processors: 20, freeBytes: 4 * GIB + 300 * MIB }).threads,
    1,
  );
  assert.equal(
    threadPlan({ processors: 20, freeBytes: 4 * GIB + 300 * MIB - 1 }).fits,
    0,
  );
  // No memory beyond the reserve, or a parallelism of one, still counts on one thread.
  assert.equal(threadPlan({ processors: 20, freeBytes: 3 * GIB }).threads, 1);
  assert.equal(threadPlan({ processors: 1, freeBytes: 13 * GIB }).threads, 1);
});

// decision: D-483 "The flag `--jobs N` of either mode sets exactly N threads, above the default number too, and where N is more than the threads the memory budget holds, the mode counts on N threads and writes on standard error a warning of how many threads the budget holds and how many were given."
test("--jobs sets the number of threads exactly, above the default and the memory budget too, and only a number above the budget is marked so", () => {
  // 8 GB free hold 13 threads, and a parallelism of 20 leaves 19.
  assert.deepEqual(
    threadPlan({ jobs: 15, processors: 20, freeBytes: 8 * GIB }),
    {
      threads: 15,
      fits: 13,
      overBudget: true,
    },
  );
  assert.deepEqual(
    threadPlan({ jobs: 25, processors: 20, freeBytes: 13 * GIB }),
    {
      threads: 25,
      fits: 30,
      overBudget: false,
    },
  );
  assert.deepEqual(
    threadPlan({ jobs: 13, processors: 20, freeBytes: 8 * GIB }),
    {
      threads: 13,
      fits: 13,
      overBudget: false,
    },
  );
  assert.deepEqual(
    threadPlan({ jobs: 1, processors: 20, freeBytes: 3 * GIB }),
    {
      threads: 1,
      fits: 0,
      overBudget: true,
    },
  );
});

// decision: D-483 "Each of the two modes writes on standard error one line with the number of threads it counts on."
test("a measurement names the threads it counts on in one line, after a warning that names the budget and the number given where that number goes beyond it", () => {
  assert.deepEqual(threadLines({ threads: 19, fits: 30, overBudget: false }), [
    "balance: counting on 19 threads",
  ]);
  assert.deepEqual(threadLines({ threads: 1, fits: 30, overBudget: false }), [
    "balance: counting on 1 thread",
  ]);
  assert.deepEqual(threadLines({ threads: 15, fits: 13, overBudget: true }), [
    "balance: warning: --jobs 15 is more than the memory budget holds, 13 threads (the free memory at the start less 4 GB, at 300 MB a thread)",
    "balance: counting on 15 threads",
  ]);
});

// The command line as a process, so that standard error and standard output are read apart.
// decision: D-483 "Each of the two modes writes on standard error one line with the number of threads it counts on."
test("the command writes on standard error the line of the threads it counts on, and on standard output the result alone, the one it gives on one thread", async () => {
  const flags = ["--maps", "forestEdge", "--seeds", "1-2"];
  const result = commandRun([
    "progression",
    ...flags,
    "--programs",
    "forestBest,emptyProgram",
    "--jobs",
    "2",
  ]);
  const lines = result.stderr.trimEnd().split("\n");
  // The quick measurement writes its two lines of fingerprints after the line of the threads. A warning
  // stands before that line only where the free memory holds fewer than two threads.
  const counting = lines.length - 3;
  assert.equal(lines[counting], "balance: counting on 2 threads");
  for (const line of lines.slice(0, counting))
    assert.match(line, /^balance: warning: --jobs 2 is more than/);
  const { printed } = await runCommand(
    "progression",
    parseArgs([
      "progression",
      ...flags,
      "--programs",
      "forestBest,emptyProgram",
    ]).options,
  );
  assert.equal(result.stdout, printed);
});

// decision: D-483 "The modes `progression` and `check-map` of the balance instrument count by default on as many threads as the smallest of three numbers"
test("without --jobs the command counts on the number of threads that the parallelism and the free memory of the computer give", () => {
  const computers = [
    // A parallelism of 4 leaves 3 threads, and 13 GB free hold 30.
    { processors: 4, freeBytes: 13 * GIB, threads: 3 },
    // A parallelism of 20 leaves 19 threads, and 600 MB beyond the reserve hold 2.
    { processors: 20, freeBytes: 4 * GIB + 600 * MIB, threads: 2 },
  ];
  for (const { threads, ...computer } of computers) {
    // Enough runs that the threads have all started before the command ends them.
    const { stderr } = commandRun(
      [
        "progression",
        "--maps",
        "forestEdge",
        "--seeds",
        "1-200",
        "--programs",
        "forestBest,emptyProgram",
      ],
      computerOf(computer),
    );
    assert.equal(
      stderr.split("\n")[0],
      `balance: counting on ${threads} threads`,
    );
  }
});

// decision: D-483 "The flag `--jobs N` of either mode sets exactly N threads, above the default number too, and where N is more than the threads the memory budget holds, the mode counts on N threads and writes on standard error a warning of how many threads the budget holds and how many were given."
// decision: D-483 "Each of the two modes writes on standard error one line with the number of threads it counts on."
test("check-map writes on standard error the warning for a --jobs above the memory budget and then the line of its threads", () => {
  const { stderr } = commandRun(
    [
      "check-map",
      "--overlay",
      fileURLToPath(
        new URL("../../balance/overlays/example.json", import.meta.url),
      ),
      "--programs",
      "emptyProgram",
      "--jobs",
      "2",
    ],
    // 300 MB beyond the reserve hold one thread.
    computerOf({ processors: 20, freeBytes: 4 * GIB + 300 * MIB }),
    // check-map takes no flag that lessens its runs, so it needs more than the other commands.
    120_000,
  );
  const lines = stderr.trimEnd().split("\n");
  assert.equal(lines.length, 2, stderr);
  assert.match(
    lines[0],
    /^balance: warning: --jobs 2 is more than the memory budget holds, 1 thread /,
  );
  assert.equal(lines[1], "balance: counting on 2 threads");
});

// decision: D-429 "The instrument prints each result, or writes it to the file that a flag of its command names, and writes no file into the repository of its own accord"
test("a command run with --out writes its result to the named file on disk and prints none of it", () => {
  const directory = mkdtempSync(path.join(tmpdir(), "balance-out-"));
  try {
    const target = path.join(directory, "result.json");
    const { stdout } = commandRun([
      "sweep",
      "--map",
      "forest",
      "--program",
      "forestBest",
      "--seeds",
      "7",
      "--out",
      target,
    ]);
    assert.equal(stdout, "");
    assert.ok(existsSync(target), "the named file is on disk");
    const written = JSON.parse(readFileSync(target, "utf8"));
    assert.equal(written.header.command, "sweep");
    assert.deepEqual(
      written.results.map((row) => row.seed),
      [7],
    );
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("--jobs is a whole number of 1 or more, taken by progression and check-map alone", () => {
  assert.equal(parseArgs(["progression", "--jobs", "15"]).options.jobs, 15);
  assert.equal(
    parseArgs(["check-map", "--overlay", "a.json", "--jobs", "1"]).options.jobs,
    1,
  );
  assert.equal(parseArgs(["progression"]).options.jobs, undefined);
  for (const value of ["0", "-2", "2.5", "two", ""])
    assert.throws(
      () => parseArgs(["progression", "--jobs", value]),
      /--jobs/,
      value,
    );
  assert.throws(
    () =>
      parseArgs(["sweep", "--map", "forest", "--program", "x", "--jobs", "2"]),
    /--jobs is no flag of sweep/,
  );
});

/** Chunks of two seeds at the most, so that a small measurement is cut into several and put together. */
const SMALL = { runs: 2, loops: 2 };

/** A small progression: three maps of the game, one of them compared as a wall, few seeds. */
const PROGRESSION = {
  mapIds: ["forestDeep"],
  seeds: seedRange(1, 4),
  programIds: [
    "forestBest",
    "forestLoopWithStock",
    "emptyProgram",
    "forestDeepSettledPatrol",
    "forestDeepBest",
  ],
  thingProgramId: "forestDeepSettledPatrol",
};

/** The progression measured on `threads` threads, the stocks and each program of a map counted by the pool. */
function progressionOn(threads) {
  return withThreads({ threads, overlays: [], sizes: SMALL }, (measure) =>
    measureProgression({
      ...PROGRESSION,
      runProgram: measure.measureProgram,
      runStocks: measure.programStocks,
    }),
  );
}

// Catches a result or a stock put back in another place than its program's, a chunk measured with other
// data in a worker, and a map or its comparisons measured otherwise when the programs and the attempts of
// their stocks are counted side by side.
// invariant: balance-instrument-threads
test("the progression gives the same result on one thread and on three, its comparison of a wall included", async () => {
  const one = await progressionOn(1);
  const three = await progressionOn(3);
  assert.deepEqual(
    one.maps.map((map) => map.mapId),
    ["forestDeep"],
    "precondition",
  );
  assert.equal(one.comparisons.length, 1, "precondition: a wall's comparison");
  assert.ok(
    new Set(one.rows.map((row) => row.solvedShare)).size > 1,
    "precondition: the programs' rows differ, so a row in another place shows",
  );
  assert.ok(
    one.rows.some((row) => row.stock.runs > 0),
    "precondition: a stock is brought out by manual runs",
  );
  assert.deepEqual(three, one);
  assert.equal(renderProgression(three), renderProgression(one));
});

// invariant: balance-instrument-threads
test("the progression command prints the same text on one thread and on two", async () => {
  const given = parseArgs([
    "progression",
    "--maps",
    "forest",
    "--seeds",
    "1-3",
    "--programs",
    "forestBest,forestLoopWithStock,emptyProgram",
  ]).options;
  for (const full of [false, true]) {
    const measure = (threads) =>
      runCommand("progression", { ...given, full, threads });
    const one = await measure(1);
    const two = await measure(2);
    assert.ok(one.printed.startsWith("| Map |"), "precondition: a table");
    assert.equal(two.printed, one.printed, `full: ${full}`);
  }
});

/** Two made-up maps of an overlay, copies of Skraj lasu and Las in other air, so that their rows differ. */
const OVERLAY = {
  MAPS: {
    threadsEdge: {
      ...MAPS.forestEdge,
      name: "Skraj próby",
      ambientTemperature: -11,
    },
    threadsForest: {
      ...MAPS.forest,
      name: "Las próby",
      ambientTemperature: -6,
    },
  },
};

/** The rows of the map check of the overlay's maps, on `threads` threads, each with the overlay laid. */
function rowsOn(threads) {
  const skills = buildSkills();
  return withThreads(
    { threads, overlays: [OVERLAY], sizes: SMALL },
    (measure) =>
      Promise.all(
        ["threadsEdge", "threadsForest"].flatMap((mapId) =>
          ["forestBest", "forestLoopWithStock"].map((programId, index) =>
            measure.measureRow({
              mapId,
              programLabel: `P${index + 1}`,
              program: REFERENCE_PROGRAMS[programId],
              skills,
              sweepSeeds: seedRange(1, 7),
              loopSeeds: seedRange(1, 5),
              hours: 2,
            }),
          ),
        ),
      ),
  );
}

// Catches a worker that does not lay the overlays of the command, a row put back in another place than
// its map's and program's, and a worker that measures with other data than the main thread.
// invariant: balance-instrument-threads
test("the map check gives the same rows on one thread and on three, each worker with the overlay laid", async () => {
  const restore = applyOverlay(OVERLAY);
  try {
    const one = await rowsOn(1);
    const three = await rowsOn(3);
    assert.deepEqual(
      one.map((row) => row.mapName),
      ["Skraj próby", "Skraj próby", "Las próby", "Las próby"],
      "precondition",
    );
    assert.ok(
      new Set(one.map((row) => row.solveMedian)).size === 4,
      "precondition: the rows differ, so a row in another place shows",
    );
    assert.deepEqual(three, one);
  } finally {
    restore();
  }
});

// Catches a worker that leaves out an overlay of the command, or lays the overlays in another order:
// the second changes the air of the map the first adds, so either way gives the first one's row.
const FIRST_OVERLAY = {
  MAPS: {
    threadsSample: {
      ...MAPS.forestEdge,
      name: "Próba",
      solving: { streak: 120 },
    },
  },
};
const SECOND_OVERLAY = { MAPS: { threadsSample: { ambientTemperature: -15 } } };

// invariant: balance-instrument-threads
test("the check-map command gives the same table on one thread and on two with two overlays, the second changing a number of the map the first adds", async () => {
  const restoreFirst = applyOverlay(FIRST_OVERLAY);
  const row = () =>
    measureRow({
      mapId: "threadsSample",
      programLabel: "P1",
      program: REFERENCE_PROGRAMS.forestBest,
      sweepSeeds: seedRange(1, 20),
      loopSeeds: seedRange(1, 2),
      hours: 2,
    });
  const firstAlone = row();
  const restoreSecond = applyOverlay(SECOND_OVERLAY);
  const both = row();
  restoreSecond();
  restoreFirst();
  assert.notDeepEqual(
    both,
    firstAlone,
    "precondition: the second overlay changes the row of the map",
  );
  const directory = mkdtempSync(path.join(tmpdir(), "balance-threads-"));
  try {
    const files = [
      path.join(directory, "first.json"),
      path.join(directory, "second.json"),
    ];
    writeFileSync(files[0], JSON.stringify(FIRST_OVERLAY));
    writeFileSync(files[1], JSON.stringify(SECOND_OVERLAY));
    const tableOn = async (threads) =>
      (
        await runCommand("check-map", {
          ...parseArgs([
            "check-map",
            "--overlay",
            files.join(","),
            "--programs",
            "forestBest",
          ]).options,
          threads,
        })
      ).printed;
    assert.equal(await tableOn(2), await tableOn(1));
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("an error a chunk throws in a worker rejects the measurement with that error", async () => {
  await assert.rejects(
    withThreads({ threads: 2, overlays: [] }, (measure) =>
      measure.measureRow({
        mapId: "noSuchMap",
        programLabel: "P1",
        program: REFERENCE_PROGRAMS.forestBest,
        skills: buildSkills(),
        sweepSeeds: seedRange(1, 2),
        loopSeeds: seedRange(1, 2),
        hours: 1,
      }),
    ),
    /noSuchMap/,
  );
});
