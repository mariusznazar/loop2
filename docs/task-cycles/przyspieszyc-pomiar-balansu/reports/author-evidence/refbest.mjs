// Reads, from a progression text, the best program of each map among those that count on it, and the
// sentence's manual runs, beside the best programs of a dumped chain.
import { readFileSync } from "node:fs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { REFERENCE_PROGRAMS } from "../../tests/sim/reference-programs.mjs";
import { countsOn } from "../../balance/progression.mjs";
const [textFile, dumpFile] = process.argv.slice(2);
const ids = Object.keys(REFERENCE_PROGRAMS);
const nameToId = Object.fromEntries(Object.entries(MAPS).map(([id, m]) => [m.name, id]));
const rows = readFileSync(textFile, "utf8").split("\n").filter((l) => /^\| [^-M]/.test(l) && /\| P\d+ \|/.test(l)).map((l) => l.split(" | "));
const best = {};
for (const cells of rows) {
  const mapId = nameToId[cells[0].slice(2)];
  const programId = ids[Number(cells[1].slice(1)) - 1];
  const share = Number(cells[2].replace(" %", ""));
  const minutes = cells[3] === "—" ? Infinity : Number(cells[3]);
  if (!countsOn(programId, mapId)) continue;
  const b = best[mapId];
  if (!b || share > b.share || (share === b.share && minutes < b.minutes)) best[mapId] = { programId, share, minutes };
}
const chain = dumpFile ? JSON.parse(readFileSync(dumpFile, "utf8")).dump.sort((a, b) => b.candidates.length - a.candidates.length)[0].candidates : [];
for (const [mapId, b] of Object.entries(best)) {
  const c = chain.find((x) => x.mapId === mapId);
  console.log(mapId.padEnd(16), b.programId.padEnd(26), String(b.share).padEnd(6), c ? (c.best === b.programId ? "same" : `DIFF chain: ${c.best}`) : "");
}
