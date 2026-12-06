// Working probe of the executor of Slice 15: runs the balance instrument's own measurement functions
// with experimental reference programs and overlays, on worker threads. Not part of the product.
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
import { readFileSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { applyOverlay } from "../../balance/overlay.mjs";
import { measureProgression, measureProgram, renderProgression } from "../../balance/progression.mjs";
import { programLabels } from "../../balance/describe.mjs";
import { seedRange } from "../../balance/engine.mjs";
import { REFERENCE_PROGRAMS, REFERENCE_PROGRAM_NEEDS } from "../../tests/sim/reference-programs.mjs";

async function register(specFile) {
  if (!specFile) return {};
  const spec = await import(pathToFileURL(path.resolve(specFile)).href + "?v=" + Date.now());
  Object.assign(REFERENCE_PROGRAMS, spec.PROGRAMS ?? {});
  Object.assign(REFERENCE_PROGRAM_NEEDS, spec.NEEDS ?? {});
  return spec;
}

if (!isMainThread) {
  await register(workerData.specFile);
  let restore = null;
  parentPort.on("message", ({ id, measurement, overlay }) => {
    try {
      if (restore) { restore(); restore = null; }
      if (overlay) restore = applyOverlay(overlay);
      const result = measureProgram(measurement);
      parentPort.postMessage({ id, result });
    } catch (error) {
      parentPort.postMessage({ id, error: String(error.stack ?? error) });
    }
  });
} else {
  const [mode, ...rest] = process.argv.slice(2);
  const flags = {};
  for (let i = 0; i < rest.length; i += 2) flags[rest[i].slice(2)] = rest[i + 1];
  const spec = await register(flags.spec);
  const overlay = flags.overlay ? JSON.parse(readFileSync(flags.overlay, "utf8")) : null;
  const [from, to] = (flags.seeds ?? "1-100").split("-").map(Number);
  const seeds = seedRange(from, to);
  const threads = Number(flags.jobs ?? availableParallelism() - 1);
  const waiting = [];
  const idle = [];
  const pending = new Map();
  const workers = Array.from({ length: threads }, () => {
    const worker = new Worker(fileURLToPath(import.meta.url), { workerData: { specFile: flags.spec } });
    worker.on("message", ({ id, result, error }) => {
      const task = pending.get(id);
      pending.delete(id);
      idle.push(worker);
      if (error) task.reject(new Error(error));
      else task.resolve(result);
      dispatch();
    });
    worker.on("error", (error) => { console.error(error); process.exit(1); });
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
  const run = (measurement, over = overlay) =>
    new Promise((resolve, reject) => {
      waiting.push({ id: nextId++, measurement, overlay: over, resolve, reject });
      dispatch();
    });
  const line = (row) =>
    `${row.mapId.padEnd(15)} ${row.programId.padEnd(32)} ${String(row.solvedShare).padStart(5)}% med ${row.solveMedian ?? "-"} deaths ${JSON.stringify(row.deaths)} cap ${row.capped} stock runs ${row.stock.runs}${row.stock.complete ? "" : " INCOMPLETE " + JSON.stringify(row.stock.chest)} from ${row.stock.mapId}${row.stock.feederMapId ? " fed " + row.stock.feederMapId : ""}`;

  if (mode === "chain") {
    // The chain measurement of the maps named, capturing what each measured map starts from.
    const captured = [];
    const mapIds = (flags.maps ?? "slope,slopeRidge").split(",");
    if (overlay) applyOverlay(overlay);
    const programIds = Object.keys(REFERENCE_PROGRAMS).filter((id) => !flags.without?.split(",").includes(id));
    const started = Date.now();
    const result = await measureProgression({
      mapIds, seeds, programIds,
      runProgram: async (measurement) => {
        const out = await run(measurement);
        let entry = captured.find((c) => c.mapId === measurement.mapId && JSON.stringify(c.practiceIn) === JSON.stringify(measurement.practiceIn));
        if (!entry) captured.push((entry = { mapId: measurement.mapId, practiceIn: measurement.practiceIn, candidates: measurement.candidates, rows: [] }));
        entry.rows.push(out.row);
        return out;
      },
    });
    writeFileSync(flags.out + ".json", JSON.stringify({ captured, maps: result.maps }));
    const text = [renderProgression(result)];
    for (const c of captured) {
      const sorted = [...c.rows].sort((a, b) => b.solvedShare - a.solvedShare || (a.solveMedian ?? 1e9) - (b.solveMedian ?? 1e9));
      text.push(`\n== ${c.mapId} practice ${JSON.stringify(c.practiceIn)}`);
      text.push(...sorted.slice(0, Number(flags.top ?? 8)).map(line));
    }
    text.push(`\nseconds ${(Date.now() - started) / 1000}`);
    writeFileSync(flags.out + ".txt", text.join("\n"));
  } else if (mode === "jobs") {
    // Jobs of the spec: { map, program, at: index of a captured entry's key, overlay, label }.
    const { captured } = JSON.parse(readFileSync(flags.base, "utf8"));
    const labels = programLabels(REFERENCE_PROGRAMS);
    const results = await Promise.all(
      spec.JOBS.map(async (job) => {
        const at = captured.filter((c) => c.mapId === (job.like ?? job.map));
        const entry = at[job.index ?? 0];
        const { row, results } = await run({
          mapId: job.map, programId: job.program, practiceIn: entry.practiceIn,
          candidates: job.candidates ?? entry.candidates, seeds, labels, gear: job.gear ?? {},
        }, job.overlay ?? overlay);
        const solved = results.filter((r) => r.outcome === "solved");
        const mean = (key) => {
          const sum = {};
          for (const r of solved) for (const [k, v] of Object.entries(r[key] ?? {})) sum[k] = (sum[k] ?? 0) + v;
          for (const k of Object.keys(sum)) sum[k] = Math.round((sum[k] / solved.length) * 10) / 10;
          return JSON.stringify(sum);
        };
        return `${job.label ?? ""} ${line(row)}` + (flags.detail ? ` loot ${mean("loot")} backpack ${mean("backpack")} stockchest ${JSON.stringify(row.stock.chest)}` : "");
      }),
    );
    writeFileSync(flags.out, results.join("\n") + "\n");
  }
  await Promise.all(workers.map((w) => w.terminate()));
}
