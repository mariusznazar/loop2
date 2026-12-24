// A worker thread of the balance instrument (D-483): it lays the overlays of the command on its own
// copy of the game's data, in the order given, and then counts each chunk of a measurement the main
// thread hands it by `countChunk`, the same function the main thread calls on one thread, under the watch
// over the maps where the chunk asks for it, and hands back its result as data, or the error it threw
// (invariant balance-instrument-threads). It writes no file and is started only by
// `balance/threads.mjs`.

import { parentPort, workerData } from "node:worker_threads";
import { applyOverlay } from "./overlay.mjs";
import { countChunk } from "./threads.mjs";

for (const overlay of workerData.overlays) applyOverlay(overlay);

parentPort.on("message", (chunk) => {
  let answer;
  try {
    answer = { ok: true, result: countChunk(chunk) };
  } catch (error) {
    answer = { ok: false, error };
  }
  parentPort.postMessage(answer);
});
