// Probe of correction 1: prints the order in which the progression measurement measures maps in a run
// that names Las - jar with a thing program, to hold the sentence of the balance skill against the code.
// It adds one line of output to `measureMap` and `comparisonOf` while the module loads; no file changes.
// Run from the worktree's root after a build: node .runs/correction-1/order-probe.mjs
import { registerHooks } from "node:module";

const MARKS = [
  ["const practiceIn = sumPractice([", 'process.stdout.write(`measure ${mapId}\\n`);\n'],
  ["const chain = prerequisitesOf(mapId).map((id) => measured.get(id).summary);", 'process.stdout.write(`comparison of ${mapId}\\n`);\n'],
];

registerHooks({
  load(url, context, nextLoad) {
    const loaded = nextLoad(url, context);
    if (!url.endsWith("/balance/progression.mjs")) return loaded;
    let source = loaded.source.toString();
    for (const [anchor, line] of MARKS) {
      if (!source.includes(anchor)) throw new Error(`no anchor ${anchor}`);
      source = source.replace(anchor, line + anchor);
    }
    return { ...loaded, source };
  },
});

const { measureProgression } = await import("../../balance/progression.mjs");
const result = measureProgression({
  mapIds: ["forestRavine"],
  seeds: [1],
  programIds: ["forestNaive", "ravineClub"],
  thingProgramId: "ravineClub",
});
process.stdout.write(`rows of: ${[...new Set(result.rows.map((row) => row.mapId))].join(" ")}\n`);
