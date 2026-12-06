// Probe: what the best program of one candidate brings out in its first runs, for a take list.
import { readFileSync } from "node:fs";
import { stockFor } from "../../balance/progression.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
const [file, mapId, list, ...overlays] = process.argv.slice(2);
for (const o of overlays) applyOverlay(JSON.parse(readFileSync(o, "utf8")));
const { measurement } = JSON.parse(readFileSync(file, "utf8"));
const candidate = measurement.candidates.find((c) => c.mapId === mapId);
const take = list.split(",").map((p) => { const [item, count] = p.split("="); return { item, count: Number(count) }; });
for (const maxRuns of [3, 5, 10, 100]) {
  const s = stockFor({ take, candidates: [{ ...candidate, feed: null }], practice: measurement.practiceIn, maxRuns });
  console.log(maxRuns, JSON.stringify({ complete: s.complete, runs: s.runs, chest: s.chest }));
}
