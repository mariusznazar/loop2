// Focused check of the stock of one map's programs (executor of slice 18). Removed after the report.
// Usage: node stockcheck.mjs <mapId> <seedFrom> <seedTo> <programId...>
import { measureProgression } from "../../balance/progression.mjs";
import { seedRange } from "../../balance/engine.mjs";

const [mapId, from, to, ...programIds] = process.argv.slice(2);
const started = Date.now();
const result = await measureProgression({
  mapIds: [mapId],
  seeds: seedRange(Number(from), Number(to)),
});
const picked = result.rows.filter(
  (row) => row.mapId === mapId && programIds.includes(row.programId),
);
const report = {
  map: mapId,
  seeds: `${from}-${to}`,
  seconds: (Date.now() - started) / 1000,
  maps: result.maps.map((m) => ({
    mapId: m.mapId,
    bestProgramId: m.bestProgramId,
    bestShare: m.bestShare,
    solvable: m.solvable,
    manualRuns: m.manualRuns,
    stockComplete: m.stockComplete,
    stockMapId: m.stockMapId,
  })),
  rows: picked.map((row) => ({
    programId: row.programId,
    solvedShare: row.solvedShare,
    solved: row.solved,
    runs: row.runs,
    enchanted: row.enchanted ?? null,
    stock: {
      runs: row.stock.runs,
      complete: row.stock.complete,
      mapId: row.stock.mapId,
      feederMapId: row.stock.feederMapId ?? null,
      chest: row.stock.chest,
    },
  })),
};
console.log(JSON.stringify(report, null, 1));
