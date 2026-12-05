// The threads of the balance instrument's modes `progression` and `check-map`: how many threads a
// measurement counts on, and the pool of worker threads that counts the independent pieces of it,
// one program measured on one map or one row of the map check, apart from the main thread (D-483).
// Each worker holds its own copy of the game's modules, so the overlays of the command are laid in
// each worker before its first piece, in the order the command laid them in the main thread
// (glossary term overlay). A piece is counted by the same function in a worker as in the main
// thread, and its result is handed back as data, so the measurement gives the same result on any
// number of threads (invariant balance-instrument-threads). Nothing here writes a file or reads the
// clock: the free memory and the number of cores are given by the caller.

import { Worker } from "node:worker_threads";
import { measureRow } from "./check-map.mjs";
import { measureProgram } from "./progression.mjs";

/** The free memory a measurement leaves to the rest of the computer: 4 GB, counted as 4 × 1024³ bytes. */
export const MEMORY_RESERVE_BYTES = 4 * 1024 ** 3;
/** The memory one thread of a measurement is counted to take: 300 MB, counted as 300 × 1024² bytes. */
export const THREAD_BYTES = 300 * 1024 ** 2;

/** The pieces a worker counts, by name: each the function the main thread calls for it on one thread. */
export const PIECES = { measureProgram, measureRow };

/**
 * The threads a measurement counts on, from `jobs`, the number `--jobs` gives where it is given, the
 * computer's `cores` and its `freeBytes` at the start: `fits`, the threads the free memory holds
 * beyond the reserve at 300 MB a thread, none where it holds none; `threads`, the number given, or by
 * default the smaller of the cores less one and `fits`, at least one; and `overBudget`, whether a
 * number given goes beyond `fits`.
 */
export function threadPlan({ jobs, cores, freeBytes }) {
  const fits = Math.max(
    0,
    Math.floor((freeBytes - MEMORY_RESERVE_BYTES) / THREAD_BYTES),
  );
  const threads = jobs ?? Math.max(1, Math.min(cores - 1, fits));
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
        `balance: warning: --jobs ${plan.threads} is more than the memory budget holds, ${threadsText(plan.fits)} (the free memory at the start less 4 GB, 300 MB a thread)`,
      ]
    : [];
  return [...warning, `balance: counting on ${threadsText(plan.threads)}`];
}

/**
 * A pool of `threads` worker threads, each with the `overlays` laid: `run(name, args)` hands one piece
 * to the first free worker and gives a promise of its result, the pieces waiting in the order they
 * came; `close()` ends every worker. A piece that throws rejects its promise with the error; a worker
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
  const run = (name, args) =>
    failure !== null
      ? Promise.reject(failure)
      : new Promise((resolve, reject) => {
          waiting.push({ name, args, resolve, reject });
          dispatch();
        });
  const close = async () => {
    closing = true;
    await Promise.all(workers.map((worker) => worker.terminate()));
  };
  return { run, close };
}

/** Counts one piece in the calling thread, as the instrument counted it before it counted on threads. */
async function runHere(name, args) {
  return PIECES[name](args);
}

/**
 * Runs `work` with `run(name, args)`, which counts one piece of the measurement by the function of
 * `PIECES` that `name` names: on one thread in the calling thread, and on more in a pool of that
 * many worker threads, each with the `overlays` laid, which ends when `work` has ended. Gives what
 * `work` gives.
 */
export async function withThreads({ threads, overlays = [] }, work) {
  if (threads <= 1) return work(runHere);
  const pool = startPool(threads, overlays);
  try {
    return await work(pool.run);
  } finally {
    await pool.close();
  }
}
