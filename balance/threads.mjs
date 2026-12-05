// The threads of the balance instrument's modes `progression` and `check-map`: how many threads a
// measurement counts on, and the pool of worker threads that counts the independent pieces of it
// apart from the main thread (D-483): the stock of a program, the map runs of some of the seeds of a
// program measured on a map, and the earning loops of some of the seeds of a row of the map check. A
// program's row and a row of the map check are put together in the main thread from their pieces,
// the results in the order of the seeds, by the functions that put them together on one thread. Each
// worker holds its own copy of the game's modules, so the overlays of the command are laid in
// each worker before its first piece, in the order the command laid them in the main thread
// (glossary term overlay). A piece is counted by the same function in a worker as in the main
// thread, and its result is handed back as data, so the measurement gives the same result on any
// number of threads (invariant balance-instrument-threads). Nothing here writes a file or reads the
// clock: the free memory and the number of logical processors are given by the caller.

import { Worker } from "node:worker_threads";
import {
  CHECK_LOOP_SEEDS,
  CHECK_SWEEP_SEEDS,
  measureRow,
  rowOf,
  rowStart,
} from "./check-map.mjs";
import { runSeeds } from "./engine.mjs";
import { balanceRuns } from "./loop.mjs";
import {
  measureProgram,
  programRow,
  programStock,
  seedRunsOf,
} from "./progression.mjs";

/** The free memory a measurement leaves to the rest of the computer: 4 GB, counted as 4 × 1024³ bytes. */
export const MEMORY_RESERVE_BYTES = 4 * 1024 ** 3;
/** The memory one thread of a measurement is counted to take: 300 MB, counted as 300 × 1024² bytes. */
export const THREAD_BYTES = 300 * 1024 ** 2;
/** The reserve and the memory of a thread in words, as the warning and the help of the command give them. */
export const BUDGET_TEXT = `${MEMORY_RESERVE_BYTES / 1024 ** 3} GB, at ${THREAD_BYTES / 1024 ** 2} MB a thread`;

/** The pieces a worker counts, by name: each a function the measurement on one thread calls too. */
export const PIECES = { programStock, runSeeds, balanceRuns };
/** The seeds of the map runs a piece counts, at the most. */
export const RUN_SEEDS_PER_PIECE = 25;
/** The seeds of the earning loops of a row of the map check a piece counts, at the most. */
export const LOOP_SEEDS_PER_PIECE = 5;

/**
 * The threads a measurement counts on, from `jobs`, the number `--jobs` gives where it is given, the
 * computer's logical `processors`, as the operating system reports them, and its `freeBytes` at the start: `fits`, the threads the free memory holds
 * beyond the reserve at 300 MB a thread, none where it holds none; `threads`, the number given, or by
 * default the smaller of the processors less one and `fits`, at least one; and `overBudget`, whether a
 * number given goes beyond `fits`.
 */
export function threadPlan({ jobs, processors, freeBytes }) {
  const fits = Math.max(
    0,
    Math.floor((freeBytes - MEMORY_RESERVE_BYTES) / THREAD_BYTES),
  );
  const threads = jobs ?? Math.max(1, Math.min(processors - 1, fits));
  return { threads, fits, overBudget: jobs !== undefined && jobs > fits };
}

/** "N thread" or "N threads". */
function threadsText(count) {
  return `${count} thread${count === 1 ? "" : "s"}`;
}

/**
 * The lines a measurement writes on standard error about its threads: where the number given goes
 * beyond the memory budget, a warning of how many threads the budget holds and how many were given,
 * and then one line with the number of threads it counts on.
 */
export function threadLines(plan) {
  const warning = plan.overBudget
    ? [
        `balance: warning: --jobs ${plan.threads} is more than the memory budget holds, ${threadsText(plan.fits)} (the free memory at the start less ${BUDGET_TEXT})`,
      ]
    : [];
  return [...warning, `balance: counting on ${threadsText(plan.threads)}`];
}

/**
 * A pool of `threads` worker threads, each with the `overlays` laid: `run(name, args, first)` hands one
 * piece to the first free worker and gives a promise of its result, the pieces waiting in the order
 * they came, a piece marked `first` before every other waiting one, as the stock of a program, which
 * the pieces of its seeds wait for; `close()` ends every worker. A piece that throws rejects its promise with the error; a worker
 * that fails outside a piece rejects every piece not yet answered, and each later one.
 */
function startPool(threads, overlays) {
  const waiting = [];
  const idle = [];
  const busy = new Map();
  let failure = null;
  let closing = false;
  const dispatch = () => {
    while (idle.length > 0 && waiting.length > 0) {
      const worker = idle.pop();
      const piece = waiting.shift();
      busy.set(worker, piece);
      worker.postMessage({ name: piece.name, args: piece.args });
    }
  };
  const fail = (error) => {
    failure ??= error;
    for (const piece of [...waiting, ...busy.values()]) piece.reject(failure);
    waiting.length = 0;
    busy.clear();
  };
  const workers = Array.from({ length: threads }, () => {
    const worker = new Worker(new URL("./worker.mjs", import.meta.url), {
      workerData: { overlays },
    });
    worker.on("message", ({ ok, result, error }) => {
      const piece = busy.get(worker);
      // A pool that has failed has already rejected every piece; a later answer has none to settle.
      if (piece === undefined) return;
      busy.delete(worker);
      idle.push(worker);
      if (ok) piece.resolve(result);
      else piece.reject(error);
      dispatch();
    });
    worker.on("error", fail);
    worker.on("exit", (code) => {
      if (!closing)
        fail(new Error(`balance: a measuring thread ended with code ${code}`));
    });
    idle.push(worker);
    return worker;
  });
  const run = (name, args, first = false) =>
    failure !== null
      ? Promise.reject(failure)
      : new Promise((resolve, reject) => {
          const piece = { name, args, resolve, reject };
          if (first) waiting.unshift(piece);
          else waiting.push(piece);
          dispatch();
        });
  const close = async () => {
    closing = true;
    await Promise.all(workers.map((worker) => worker.terminate()));
  };
  return { run, close };
}

/**
 * The results of the piece `name` for each seed of `seeds`, counted by `run` in pieces of at most `size`
 * seeds, each from `start`, and put together in the order of the seeds.
 */
async function inPieces(run, name, start, seeds, size) {
  const pieces = [];
  for (let from = 0; from < seeds.length; from += size)
    pieces.push(run(name, { ...start, seeds: seeds.slice(from, from + size) }));
  return (await Promise.all(pieces)).flat();
}

/**
 * What `measureProgram` gives, counted in pieces by `run`: the stock first, then the map runs of the
 * seeds, at most `sizes.runs` seeds a piece.
 */
async function measureProgramInPieces(run, sizes, measurement) {
  const stock =
    measurement.stock ?? (await run("programStock", measurement, true));
  const results = await inPieces(
    run,
    "runSeeds",
    seedRunsOf(measurement, stock),
    measurement.seeds,
    sizes.runs,
  );
  return programRow(measurement, stock, results);
}

/**
 * What `measureRow` gives, counted in pieces by `run`: the map runs of its sweep, at most `sizes.runs`
 * seeds a piece, and its earning loops, at most `sizes.loops` seeds a piece.
 */
async function measureRowInPieces(run, sizes, options) {
  const { sweepSeeds = CHECK_SWEEP_SEEDS, loopSeeds = CHECK_LOOP_SEEDS } =
    options;
  const start = rowStart(options);
  const [sweepResults, loopCounts] = await Promise.all([
    inPieces(run, "runSeeds", start.sweep, sweepSeeds, sizes.runs),
    inPieces(run, "balanceRuns", start.loop, loopSeeds, sizes.loops),
  ]);
  return rowOf(options, sweepResults, loopCounts);
}

/**
 * Runs `work` with the two measurements the modes count on threads, `measureProgram` and `measureRow`,
 * each giving a promise of what the function of that name gives for the same input. On one thread
 * they are those functions, counted in the calling thread as before the instrument counted on
 * threads; on more, each is counted in pieces by a pool of that many worker threads, each with the
 * `overlays` laid, which ends when `work` has ended, the pieces at most `sizes` seeds: `runs` of map
 * runs and `loops` of earning loops. Gives what `work` gives.
 */
export async function withThreads(
  {
    threads,
    overlays = [],
    sizes = { runs: RUN_SEEDS_PER_PIECE, loops: LOOP_SEEDS_PER_PIECE },
  },
  work,
) {
  if (threads <= 1)
    return work({
      measureProgram: async (measurement) => measureProgram(measurement),
      measureRow: async (options) => measureRow(options),
    });
  const pool = startPool(threads, overlays);
  try {
    return await work({
      measureProgram: (measurement) =>
        measureProgramInPieces(pool.run, sizes, measurement),
      measureRow: (options) => measureRowInPieces(pool.run, sizes, options),
    });
  } finally {
    await pool.close();
  }
}
