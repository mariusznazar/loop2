// Working probe of the executor of Slice 17: measures named reference programs on one map with a
// character captured by lab.mjs (--capture), under overlay variants laid in each worker thread per
// task. Not part of the product.
// node jobs.mjs --base captured.json --programs a,b --variants "name=f1,f2;name2=f3" --seeds 1-500 --out file
import { Worker, isMainThread, parentPort } from "node:worker_threads";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { applyOverlay } from "../../balance/overlay.mjs";
import { measureProgram } from "../../balance/progression.mjs";
import { seedRange } from "../../balance/engine.mjs";

function mergedOverlay(files) {
  const out = {};
  for (const file of files) {
    const overlay = JSON.parse(readFileSync(file, "utf8"));
    for (const [table, value] of Object.entries(overlay)) {
      out[table] ??= {};
      for (const [key, entry] of Object.entries(value))
        out[table][key] = { ...(out[table][key] ?? {}), ...entry };
    }
  }
  return out;
}

if (!isMainThread) {
  parentPort.on("message", ({ id, measurement, overlay }) => {
    let restore = null;
    try {
      if (overlay) restore = applyOverlay(overlay);
      const { row } = measureProgram(measurement);
      parentPort.postMessage({ id, row });
    } catch (error) {
      parentPort.postMessage({ id, error: String(error.stack ?? error) });
    } finally {
      if (restore) restore();
    }
  });
} else {
  const args = process.argv.slice(2);
  const flags = {};
  for (let i = 0; i < args.length; i += 2) flags[args[i].slice(2)] = args[i + 1];
  const base = JSON.parse(readFileSync(flags.base, "utf8"));
  const [from, to] = (flags.seeds ?? "1-100").split("-").map(Number);
  const seeds = seedRange(from, to);
  const variants = flags.variants.split(";").map((v) => {
    const [name, files] = v.split("=");
    return { name, overlay: mergedOverlay([...(base.overlays ?? []), ...(files ? files.split(",") : [])]) };
  });
  const programs = flags.programs.split(",");
  const threads = Number(flags.jobs ?? 18);
  const waiting = [];
  const idle = [];
  const pending = new Map();
  const workers = Array.from({ length: threads }, () => {
    const worker = new Worker(fileURLToPath(import.meta.url));
    worker.on("message", ({ id, row, error }) => {
      const task = pending.get(id);
      pending.delete(id);
      idle.push(worker);
      if (error) task.reject(new Error(error));
      else task.resolve(row);
      dispatch();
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
      worker.postMessage({ id: task.id, measurement: task.measurement, overlay: task.overlay });
    }
  }
  const run = (measurement, overlay) =>
    new Promise((resolve, reject) => {
      waiting.push({ id: nextId++, measurement, overlay, resolve, reject });
      dispatch();
    });
  const lines = await Promise.all(
    variants.flatMap((variant) =>
      programs.map(async (programId) => {
        const row = await run({ ...base.measurement, programId, seeds }, variant.overlay);
        return `${variant.name.padEnd(14)} ${programId.padEnd(24)} ${String(row.solvedShare).padStart(5)}% med ${row.solveMedian ?? "-"} deaths ${JSON.stringify(Object.fromEntries(Object.entries(row.deaths).map(([k, v]) => [k, v.n])))} cap ${row.capped} stock ${row.stock.runs}${row.stock.complete ? "" : " INCOMPLETE"} ${row.stock.mapId}${row.stock.feederMapId ? " fed " + row.stock.feederMapId : ""}`;
      }),
    ),
  );
  writeFileSync(flags.out, lines.join("\n") + "\n");
  console.log(lines.join("\n"));
  await Promise.all(workers.map((w) => w.terminate()));
}
