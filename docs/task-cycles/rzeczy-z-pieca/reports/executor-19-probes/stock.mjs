// What the instrument gives the program of slopeForge: the saved results of the short check are read, none is written.
import { writeFileSync } from "node:fs";
import { measureProgression } from "../../balance/progression.mjs";
import { savedRecords } from "../../balance/lines.mjs";
import { takeFingerprint } from "../../balance/fingerprint.mjs";
import { withThreads } from "../../balance/threads.mjs";
import { seedRange } from "../../balance/engine.mjs";
import { REFERENCE_PROGRAMS as P } from "../../tests/sim/reference-programs.mjs";
const f = await takeFingerprint();
const label = (p) => Object.keys(P).find((id) => JSON.stringify(P[id]) === JSON.stringify(p));
const seen = [];
const keyOf = (name, args, ...rest) => { if (name === "runSeeds") seen.push({ id: label(args.program), ...args, program: undefined });
  if (name === "fedAttempts") seen.push({ fed: args.candidate.mapId, by: label(args.candidate.program), feed: args.candidate.feed?.mapId, feedBy: label(args.candidate.feed?.program), target: args.candidate.feed?.target, entries: args.entries }); return f.keyOf(name, args, ...rest); };
const [,, map] = process.argv;
const r = await withThreads({ threads: 1, overlays: [] }, (m) => measureProgression({ mapIds: [map], seeds: undefined, tuningSeeds: seedRange(1, 100), atOnce: 1, quick: { count: m.count, keyOf, lastBest: {}, read: savedRecords(".runs/pomiary/saved of the main checkout") } }));
writeFileSync(`.runs/executor-19/stock-${map}.json`, JSON.stringify({ rows: r.rows, maps: r.maps, numbers: r.numbers, seen }, null, 1));
console.log(JSON.stringify(r.numbers));
