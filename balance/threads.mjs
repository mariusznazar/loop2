// The threads of the balance instrument's modes `progression` and `check-map`: how many threads a
// measurement counts on, and the pool of worker threads that counts the independent chunks of it
// apart from the main thread (D-483): the manual runs of one candidate for the stocks of all the
// programs of a map, a fed attempt, the map runs of some of the seeds of a
// program measured on a map, and the earning loops of some of the seeds of a row of the map check. A
// program's row, the stocks of a map and a row of the map check are put together in the main thread
// from their chunks, the results in the order of the seeds, by the functions that put them together on
// one thread. The chunks wait for a worker by rank, those the next maps wait for first. A
// chunk carries what it is counted from as data, the candidates of a stock with the passive branches
// their programs name and the map runs with the gear put on from their stock among it. Each
// worker holds its own copy of the game's modules, so the overlays of the command are laid in
// each worker before its first chunk, in the order the command laid them in the main thread
// (glossary term overlay). A chunk is counted by the same function in a worker as in the main
// thread, and its result is handed back as data, so the measurement gives the same result on any
// number of threads (invariant balance-instrument-threads). Nothing here writes a file or reads the
// clock: the free memory and the parallelism of the computer are given by the caller.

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
import { watched } from "./map-watch.mjs";
import {
  measureProgram,
  programRow,
  programStocks,
  programStocksInput,
  seedRunsOf,
} from "./progression.mjs";
import { STOCK_CHUNKS, stockSteps } from "./stock.mjs";

/** The free memory a measurement leaves to the rest of the computer: 4 GB, counted as 4 × 1024³ bytes. */
export const MEMORY_RESERVE_BYTES = 4 * 1024 ** 3;
/** The memory one thread of a measurement is counted to take: 300 MB, counted as 300 × 1024² bytes. */
export const THREAD_BYTES = 300 * 1024 ** 2;
/** The reserve and the memory of a thread in words, as the warning and the help of the command give them. */
export const BUDGET_TEXT = `${MEMORY_RESERVE_BYTES / 1024 ** 3} GB, at ${THREAD_BYTES / 1024 ** 2} MB a thread`;

/** The chunks a worker counts, by name: each a function the measurement on one thread calls too. */
export const CHUNKS = {
  ...STOCK_CHUNKS,
  runSeeds,
  balanceRuns,
};

/**
 * What the chunk `name` of `CHUNKS` gives for `args`; and where `played` names the maps its runs are made
 * on, `{ result, marked }`, counted under the watch over the others (`balance/map-watch.mjs`). A worker
 * counts by it as the calling thread does.
 */
export function countChunk({ name, args, played }) {
  const count = () => CHUNKS[name](args);
  return played === undefined ? count() : watched(played, count);
}

/** The seeds of the map runs a chunk counts, at the most. */
export const RUN_SEEDS_PER_CHUNK = 25;
/** The seeds of the earning loops of a row of the map check a chunk counts, at the most. */
export const LOOP_SEEDS_PER_CHUNK = 5;

/**
 * The threads a measurement counts on, from `jobs`, the number `--jobs` gives where it is given, the
 * computer's `processors`, the parallelism Node.js estimates for a program on it, and its `freeBytes` at the start: `fits`, the threads the free memory holds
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
 * The ranks of the chunks waiting for a worker, the lower first: the attempts of a stock, which the map
 * runs of its programs wait for; the map runs of a map, which the maps after it wait for; and the map
 * runs of a map measured with the character of the map that opens it, which no other map waits for.
 */
export const RANKS = { stock: 0, map: 1, opener: 2 };

/**
 * A pool of `threads` worker threads, each with the `overlays` laid: `run(name, args, rank, played)`
 * hands one chunk to the first free worker and gives a promise of what `countChunk` gives, the chunks
 * waiting by their rank of `RANKS`, a map's by default, and of one rank in the order they came; `close()` ends every worker. A
 * chunk that throws rejects its promise with the error; a worker that fails outside a chunk rejects
 * every chunk not yet answered, and each later one.
 */
function startPool(threads, overlays) {
  const waiting = Object.values(RANKS).map(() => []);
  const idle = [];
  const busy = new Map();
  let failure = null;
  let closing = false;
  const dispatch = () => {
    for (;;) {
      const queue = waiting.find((chunks) => chunks.length > 0);
      if (idle.length === 0 || queue === undefined) return;
      const worker = idle.pop();
      const chunk = queue.shift();
      busy.set(worker, chunk);
      worker.postMessage(chunk.message);
    }
  };
  const fail = (error) => {
    failure ??= error;
    for (const chunk of [...waiting.flat(), ...busy.values()])
      chunk.reject(failure);
    for (const queue of waiting) queue.length = 0;
    busy.clear();
  };
  const workers = Array.from({ length: threads }, () => {
    const worker = new Worker(new URL("./worker.mjs", import.meta.url), {
      workerData: { overlays },
    });
    worker.on("message", ({ ok, result, error }) => {
      const chunk = busy.get(worker);
      // A pool that has failed has already rejected every chunk; a later answer has none to settle.
      if (chunk === undefined) return;
      busy.delete(worker);
      idle.push(worker);
      if (ok) chunk.resolve(result);
      else chunk.reject(error);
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
  const run = (name, args, rank = RANKS.map, played = undefined) =>
    failure !== null
      ? Promise.reject(failure)
      : new Promise((resolve, reject) => {
          waiting[rank].push({
            message: { name, args, played },
            resolve,
            reject,
          });
          dispatch();
        });
  const close = async () => {
    closing = true;
    await Promise.all(workers.map((worker) => worker.terminate()));
  };
  return { run, close };
}

/**
 * The results of the chunk `name` for each seed of `seeds`, counted by `run` in chunks of at most `size`
 * seeds, each from `start` and of the `rank` given, and put together in the order of the seeds.
 */
async function inChunks(run, name, start, seeds, size, rank = RANKS.map) {
  const chunks = [];
  for (let from = 0; from < seeds.length; from += size)
    chunks.push(
      run(name, { ...start, seeds: seeds.slice(from, from + size) }, rank),
    );
  return (await Promise.all(chunks)).flat();
}

/**
 * What `measureProgram` gives for a measurement that holds its `stock`, as every measurement of the
 * mode does, counted in chunks by `run`: the map runs of the seeds, at most `sizes.runs` seeds a chunk,
 * those of a measurement with the character of the map that opens the measured map, marked
 * `withOpener`, after those of the maps the next maps wait for.
 */
async function measureProgramInChunks(run, sizes, measurement) {
  const { stock } = measurement;
  const results = await inChunks(
    run,
    "runSeeds",
    seedRunsOf(measurement, stock),
    measurement.seeds,
    sizes.runs,
    measurement.withOpener ? RANKS.opener : RANKS.map,
  );
  return programRow(measurement, stock, results);
}

/**
 * What `programStocks` gives, counted in chunks by `run`: each batch of chunks that `stockSteps` asks
 * for, side by side and before the map runs that wait for them, its results handed back in their order.
 */
async function programStocksInChunks(run, measurement) {
  const steps = stockSteps(programStocksInput(measurement));
  let step = steps.next();
  while (!step.done)
    step = steps.next(
      await Promise.all(
        step.value.map(({ name, args }) => run(name, args, RANKS.stock)),
      ),
    );
  return step.value;
}

/**
 * What `measureRow` gives, counted in chunks by `run`: the map runs of its sweep, at most `sizes.runs`
 * seeds a chunk, and its earning loops, at most `sizes.loops` seeds a chunk.
 */
async function measureRowInChunks(run, sizes, options) {
  const { sweepSeeds = CHECK_SWEEP_SEEDS, loopSeeds = CHECK_LOOP_SEEDS } =
    options;
  const start = rowStart(options);
  const [sweepResults, loopCounts] = await Promise.all([
    inChunks(run, "runSeeds", start.sweep, sweepSeeds, sizes.runs),
    inChunks(run, "balanceRuns", start.loop, loopSeeds, sizes.loops),
  ]);
  return rowOf(options, sweepResults, loopCounts);
}

/**
 * Runs `work` with the measurements the modes count on threads, `measureProgram`, `programStocks` and
 * `measureRow`, each giving a promise of what the function of that name gives for the same input, but
 * for one case: on more than one thread, `measureProgram` takes the stock of a measurement only from
 * the measurement's `stock`, as every measurement of the mode `progression` holds one, and for a
 * measurement without it gives no row but a rejected promise, where the function of that name brings
 * the stock out itself. On one thread they are those functions, counted in the calling thread as before
 * the instrument counted on threads; on more, each is counted in chunks by a pool of that many worker
 * threads, each with the `overlays` laid, which ends when `work` has ended, the chunks at most `sizes`
 * seeds: `runs` of map runs and `loops` of earning loops. Gives what `work` gives.
 *
 * Beside them `work` is given `count(name, args, { rank, played })`, a promise of what `countChunk` gives
 * for one chunk, counted in the calling thread on one thread and else by the pool, waiting there by its
 * `rank`. The three measurements do not go through the watch.
 */
export async function withThreads(
  {
    threads,
    overlays = [],
    sizes = { runs: RUN_SEEDS_PER_CHUNK, loops: LOOP_SEEDS_PER_CHUNK },
  },
  work,
) {
  if (threads <= 1)
    return work({
      count: async (name, args, { played } = {}) =>
        countChunk({ name, args, played }),
      measureProgram: async (measurement) => measureProgram(measurement),
      programStocks: async (measurement) => programStocks(measurement),
      measureRow: async (options) => measureRow(options),
    });
  const pool = startPool(threads, overlays);
  try {
    return await work({
      count: (name, args, { rank, played } = {}) =>
        pool.run(name, args, rank, played),
      measureProgram: (measurement) =>
        measureProgramInChunks(pool.run, sizes, measurement),
      programStocks: (measurement) =>
        programStocksInChunks(pool.run, measurement),
      measureRow: (options) => measureRowInChunks(pool.run, sizes, options),
    });
  } finally {
    await pool.close();
  }
}
