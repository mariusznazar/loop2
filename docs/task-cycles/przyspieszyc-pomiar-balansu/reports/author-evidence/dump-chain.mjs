// Runs a progression on the default threads and writes its text and, for the maps named, what their
// character was built from: the practice, each candidate's best program and feed, and each program's stock.
import { writeFileSync } from "node:fs";
import { availableParallelism, freemem } from "node:os";
import { measureProgression, renderProgression } from "../../balance/progression.mjs";
import { threadPlan, withThreads } from "../../balance/threads.mjs";
import { parseSeeds } from "../../balance/cli.mjs";
import { REFERENCE_PROGRAMS } from "../../tests/sim/reference-programs.mjs";
const [mapArg, seedsArg, tuningArg, outBase, dumpArg] = process.argv.slice(2);
const dumpMaps = dumpArg.split(",");
const idOf = (program) => Object.keys(REFERENCE_PROGRAMS).find((id) => REFERENCE_PROGRAMS[id] === program) ?? "(copy)";
const nameOf = (program) => Object.keys(REFERENCE_PROGRAMS).find((id) => JSON.stringify(REFERENCE_PROGRAMS[id]) === JSON.stringify(program));
const dump = [];
const t0 = performance.now();
const { threads } = threadPlan({ processors: availableParallelism(), freeBytes: freemem() });
const result = await withThreads({ threads }, (measure) =>
  measureProgression({
    mapIds: mapArg.split(","),
    seeds: parseSeeds(seedsArg),
    tuningSeeds: tuningArg === "-" ? undefined : parseSeeds(tuningArg),
    runProgram: measure.measureProgram,
    runStocks: async (m) => {
      const stocks = await measure.programStocks(m);
      const mapId = dumpMaps.find((id) => m.candidates.length === 0 ? false : true) && null;
      dump.push({
        candidates: m.candidates.map((c) => ({ mapId: c.mapId, best: nameOf(c.program), feed: c.feed && { mapId: c.feed.mapId, best: nameOf(c.feed.program), target: c.feed.target } })),
        practiceIn: m.practiceIn,
        stocks: Object.fromEntries(m.programIds.map((id, at) => [id, { runs: stocks[at].runs, complete: stocks[at].complete, mapId: stocks[at].mapId, feederMapId: stocks[at].feederMapId ?? null, chest: stocks[at].chest }])),
      });
      return stocks;
    },
  }),
);
const seconds = ((performance.now() - t0) / 1000).toFixed(0);
writeFileSync(`${outBase}.md`, renderProgression(result));
writeFileSync(`${outBase}.json`, JSON.stringify({ seconds, threads, maps: result.maps, dump }, null, 1));
console.log(`done ${seconds}s on ${threads} threads`);
