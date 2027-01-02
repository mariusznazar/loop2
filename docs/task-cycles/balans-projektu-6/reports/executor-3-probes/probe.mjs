// usage: node probe.mjs '{"map","opener":bool,"list"?,"overlay":{},"programs":[..]|"all","seeds":500,"scale":[...] }'
// Replays printed starts of the quick measurement with trial numbers laid on the maps in memory.
import { readFileSync } from "node:fs";
import { applyOverlay } from "../../balance/overlay.mjs";
import { runSeeds, seedRange } from "../../balance/engine.mjs";
const spec = JSON.parse(readFileSync(process.argv[2], "utf8"));
const modulePath = spec.module ?? "../../tests/sim/reference-programs.mjs";
const mod = await import(modulePath);
const PROGRAMS = { ...mod.REFERENCE_PROGRAMS };
if (spec.extra) Object.assign(PROGRAMS, (await import(spec.extra)).default);
const starts = readFileSync(new URL("./starts.jsonl", import.meta.url), "utf8").trim().split("\n").map((l) => JSON.parse(l));
for (const job of spec.jobs) {
  const rows = starts.filter((r) => r.mapId === job.map && r.withOpener === job.opener && (!job.archetype || r.archetype === job.archetype) && (!job.list || r.listMapId === job.list) && (!job.programs || job.programs.includes(r.programId)));
  for (const overlay of job.overlays ?? [{}]) {
    const restore = applyOverlay(overlay);
    const out = [];
    for (const r of rows) for (const as of job.as ?? [r.programId]) {
      const P = PROGRAMS[as]; const chest = job.fill ? { ...r.start.chest, ...Object.fromEntries(P.tripPlan.take.filter((t) => t.item !== "lantern").map((t) => [t.item, t.count])) } : r.start.chest; const res = runSeeds({ ...r.start, chest, program: P, seeds: seedRange(job.from ?? 1, job.to ?? 500) });
      const c = {};
      for (const x of res) { const k = x.outcome === "death" ? x.cause : x.outcome; c[k] = (c[k] ?? 0) + 1; }
      out.push([c.solved ?? 0, as, c, r.archetype, r.start.capMinutes]);
    }
    restore();
    out.sort((a, b) => b[0] - a[0]);
    console.log(job.map, job.opener ? "opener-char" : "own-char", JSON.stringify(overlay.MAPS ?? overlay), out.slice(0, job.top ?? 4).map((o) => `${o[1]} ${o[0]} ${JSON.stringify(o[2])}`).join(" | "));
  }
}
