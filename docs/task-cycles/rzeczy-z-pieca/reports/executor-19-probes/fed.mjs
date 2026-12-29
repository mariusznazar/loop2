import { STOCK_CHUNKS } from "../../balance/stock.mjs";
import * as S from "../../balance/stock.mjs";
import { measureProgression } from "../../balance/progression.mjs";
import { savedRecords } from "../../balance/lines.mjs";
import { takeFingerprint } from "../../balance/fingerprint.mjs";
import { withThreads } from "../../balance/threads.mjs";
import { seedRange } from "../../balance/engine.mjs";
const f = await takeFingerprint(); const got = [];
const keyOf = (name, args, ...r) => { if (args.entries?.some((e) => e.take.some((t) => t.item === "ore" && t.count === 12))) got.push(structuredClone(args)); return f.keyOf(name, args, ...r); };
await withThreads({ threads: 1, overlays: [] }, (m) => measureProgression({ mapIds: ["slopeForge"], tuningSeeds: seedRange(1, 100), atOnce: 1, quick: { count: m.count, keyOf, lastBest: {}, read: savedRecords(".runs/pomiary/saved of the main checkout") } }));
const show = (c) => JSON.stringify(Object.fromEntries(Object.entries(c).filter((e) => e[1])));
const done = new Set();
for (const a of got.filter((a) => ["slopeGully", "slopeGully2", "slopeFurnace", "slopeLong"].includes(a.candidate.mapId))) {
  if (done.has(a.candidate.mapId)) continue; done.add(a.candidate.mapId);
  const entries = [a.entries.find((e) => e.take.some((t) => t.item === "ore" && t.count === 12))];
  const o = { ...a, entries }; delete o.spared;
  for (const maxRuns of [100, 300]) { const [x] = STOCK_CHUNKS.fedAttempts({ ...o, maxRuns }); console.log(a.candidate.mapId, "max", maxRuns, "runs", x.runs, x.complete, show(x.chest)); }
}
