// A worker thread of the balance instrument (D-483): it lays the overlays of the command on its own
// copy of the game's data, in the order given, and then counts each chunk of a measurement the main
// thread hands it by the function of `CHUNKS` the chunk names, the same function the main thread
// calls on one thread, and hands back its result as data, or the error it threw (invariant
// balance-instrument-threads). It writes no file and is started only by `balance/threads.mjs`.

import { parentPort, workerData } from "node:worker_threads";
import { applyOverlay } from "./overlay.mjs";
import { CHUNKS } from "./threads.mjs";

for (const overlay of workerData.overlays) applyOverlay(overlay);

parentPort.on("message", ({ name, args }) => {
  let answer;
  try {
    answer = { ok: true, result: CHUNKS[name](args) };
  } catch (error) {
    answer = { ok: false, error };
  }
  parentPort.postMessage(answer);
});
