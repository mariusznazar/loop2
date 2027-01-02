// usage: node scan.mjs <map> <list> <cooldown> <from> <to> <below> <out> <program,..> [overlay json of other maps]
// The first step of chancePerMinute (0.001 each) at which the best of the programs solves fewer than <below>.
import { readFileSync, appendFileSync } from "node:fs";
import { applyOverlay } from "../../balance/overlay.mjs";
import { runSeeds, seedRange } from "../../balance/engine.mjs";
import { REFERENCE_PROGRAMS as P } from "../../tests/sim/reference-programs.mjs";
const [, , map, list, cd, from, to, below, out, ids, other = "{}"] = process.argv;
const rows = readFileSync(new URL("./starts.jsonl", import.meta.url), "utf8").trim().split("\n").map((l) => JSON.parse(l)).filter((r) => r.mapId === map && r.listMapId === list && r.withOpener && ids.split(",").includes(r.programId));
for (let c = Number(from); c <= Number(to); c++) {
  applyOverlay({ MAPS: { ...JSON.parse(other), [map]: { attackers: [{ id: "wolf", chancePerMinute: c / 1000, cooldownMinutes: Number(cd) }] } } });
  const got = rows.map((r) => [runSeeds({ ...r.start, program: P[r.programId], seeds: seedRange(1, 500) }).filter((x) => x.outcome === "solved").length, r.programId]).sort((a, b) => b[0] - a[0]);
  appendFileSync(out, `${map} ${c / 1000}/${cd}: ${got.map((g) => g.join(" ")).join(", ")}\n`);
  if (got[0][0] < Number(below)) { appendFileSync(out, "FOUND\n"); break; }
}
