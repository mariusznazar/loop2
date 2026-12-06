// Working probe of the executor of Slice 17: runs the balance instrument's own progression
// measurement on worker threads with overlays laid on the game's data in every thread, and lists,
// beside the instrument's tables, the best rows of each measurement of a map (its own character and
// its opener's). Not part of the product. Adapted from the lab of Slice 15.
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { applyOverlay } from "../../balance/overlay.mjs";
import { measureProgression, measureProgram, renderProgression, programStock, seedRunsOf } from "../../balance/progression.mjs";
import { runOnce } from "../../balance/engine.mjs";
import { seedRange } from "../../balance/engine.mjs";

function mergedOverlay(files) {
  // Later files win, table by table and map by map (shallow at the level of a map's keys).
  const out = {};
  for (const file of files) {
    const overlay = JSON.parse(readFileSync(file, "utf8"));
    for (const [table, value] of Object.entries(overlay)) {
      if (table === "description") continue;
      out[table] ??= {};
      for (const [key, entry] of Object.entries(value))
        out[table][key] = { ...(out[table][key] ?? {}), ...entry };
    }
  }
  return out;
}

if (!isMainThread) {
  if (workerData.overlay) applyOverlay(workerData.overlay);
  parentPort.on("message", ({ id, measurement }) => {
    try {
      parentPort.postMessage({ id, result: measureProgram(measurement) });
    } catch (error) {
      parentPort.postMessage({ id, error: String(error.stack ?? error) });
    }
  });
} else {
  const args = process.argv.slice(2);
  const flags = { overlay: [] };
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i].slice(2);
    if (key === "overlay") flags.overlay.push(...args[i + 1].split(",").filter(Boolean));
    else flags[key] = args[i + 1];
  }
  const overlay = flags.overlay.length ? mergedOverlay(flags.overlay) : null;
  if (overlay) applyOverlay(overlay);
  const [from, to] = (flags.seeds ?? "1-100").split("-").map(Number);
  const seeds = seedRange(from, to);
  const threads = Number(flags.jobs ?? 18);
  const waiting = [];
  const idle = [];
  const pending = new Map();
  const workers = Array.from({ length: threads }, () => {
    const worker = new Worker(fileURLToPath(import.meta.url), { workerData: { overlay } });
    worker.on("message", ({ id, result, error }) => {
      const task = pending.get(id);
      pending.delete(id);
      idle.push(worker);
      if (error) task.reject(new Error(error));
      else task.resolve(result);
      dispatch();
    });
    worker.on("error", (error) => {
      console.error(error);
      process.exit(1);
    });
    idle.push(worker);
    return worker;
  });
  let nextId = 0;
  function dispatch() {
    while (idle.length && waiting.length) {
      const worker = idle.pop();
      const task = waiting.shift();
      pending.set(task.id, task);
      worker.postMessage({ id: task.id, measurement: task.measurement });
    }
  }
  const run = (measurement) =>
    new Promise((resolve, reject) => {
      waiting.push({ id: nextId++, measurement, resolve, reject });
      dispatch();
    });
  const line = (row) =>
    `${row.programLabel.padEnd(4)} ${row.programId.padEnd(32)} ${String(row.solvedShare).padStart(5)}% med ${row.solveMedian ?? "-"} deaths ${JSON.stringify(row.deaths)} cap ${row.capped} stock ${row.stock.runs}${row.stock.complete ? "" : " INCOMPLETE"} from ${row.stock.mapId}${row.stock.feederMapId ? " fed " + row.stock.feederMapId : ""}`;
  const captured = [];
  const wanted = new Map();
  const started = Date.now();
  const result = await measureProgression({
    mapIds: flags.maps ? flags.maps.split(",") : undefined,
    ladder: flags.ladder ? flags.ladder.split(",") : undefined,
    seeds,
    runProgram: async (measurement) => {
      if (flags.capture && measurement.mapId === flags.capture.split(":")[0]) {
        const kind = measurement.stock ? "opener" : "own";
        const file = `${flags.out}.${kind}.capture.json`;
        writeFileSync(file, JSON.stringify({ overlays: flags.overlay, measurement: { ...measurement, stock: undefined, programId: undefined, seeds: undefined } }));
      }
      const targets = { forestClearcut: "forestClearcutMaker", wastelandDen: "wastelandDenGust", slopeRidge: "slopeRidgeTunic", forestLair: "forestLairClub" };
      if (targets[measurement.mapId] === measurement.programId && !measurement.stock) wanted.set(measurement.mapId, measurement);
      const out = await run(measurement);
      const key = `${measurement.mapId} ${measurement.stock ? "with the opener's character" : "own"} ${JSON.stringify(measurement.practiceIn)}`;
      let entry = captured.find((c) => c.key === key);
      if (!entry) captured.push((entry = { key, rows: [] }));
      entry.rows.push(out.row);
      return out;
    },
  });
  const text = [renderProgression(result)];
  for (const map of result.maps)
    text.push(`\n${map.mapId}: best ${map.bestLabel} ${map.bestShare}%, practice paid ${JSON.stringify(map.practicePaid)}, stock ${map.manualRuns} from ${map.stockMapId}`);
  for (const c of captured) {
    const sorted = [...c.rows].sort((a, b) => b.solvedShare - a.solvedShare || (a.solveMedian ?? 1e9) - (b.solveMedian ?? 1e9));
    text.push(`\n== ${c.key}`);
    text.push(...sorted.slice(0, Number(flags.top ?? 10)).map(line));
  }
  const picked = {};
  for (const [mapId, measurement] of wanted) {
    const stock = programStock(measurement);
    const inputs = seedRunsOf(measurement, stock);
    const solved = [];
    for (const seed of seeds) {
      const r = runOnce({ ...inputs, seed });
      if (r.outcome === "solved") solved.push({ seed, minute: r.minute });
    }
    picked[mapId] = { programId: measurement.programId, practiceIn: measurement.practiceIn, stockRuns: stock.runs, stockComplete: stock.complete, solved: solved.slice(0, 10), solvedCount: solved.length };
    writeFileSync(`${flags.out}.${mapId}.inputs.json`, JSON.stringify({ mapId, programId: measurement.programId, inputs, solved }));
  }
  text.push(JSON.stringify(picked, null, 1));
  text.push(`\nseconds ${(Date.now() - started) / 1000}`);
  writeFileSync(flags.out, text.join("\n") + "\n");
  console.log(`done ${(Date.now() - started) / 1000}s`);
  await Promise.all(workers.map((w) => w.terminate()));
}
