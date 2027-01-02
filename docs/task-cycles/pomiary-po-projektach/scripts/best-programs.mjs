// The best program of each map, read from the files of one full measurement by the rule of the skill
// `loop2-balance`: among the programs of the map's archetype written for it or for a map before it, the
// largest share, then the fewer median minutes, then the earlier place in the list.
// node best-programs.mjs <root of a built copy> <file of the full measurement>...
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const [, , rootArg, ...files] = process.argv;
const at = (p) => import(pathToFileURL(resolve(rootArg, p)).href);
const { REFERENCE_PROGRAMS } = await at("tests/sim/reference-programs.mjs");
const { MAPS } = await at("dist/browser/sim/data/maps.js");
const { countingOn } = await at("balance/counted-programs.mjs");
const { archetypeOf } = await at("balance/engine.mjs");
const ids = Object.keys(REFERENCE_PROGRAMS);
const mapOf = new Map(Object.keys(MAPS).map((id) => [MAPS[id].name, id]));
const rows = new Map();
for (const file of files)
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = /^\| (.+?) \| P(\d+) \| ([\d.]+) % \| (\S+) \|/.exec(line);
    if (!m) continue;
    const mapId = mapOf.get(m[1]);
    if (!mapId) throw new Error(`no map ${m[1]}`);
    if (!rows.has(mapId)) rows.set(mapId, []);
    const label = Number(m[2]);
    const median = m[4] === "—" ? Infinity : Number(m[4]);
    rows.get(mapId).push({ id: ids[label - 1], label, share: Number(m[3]), median });
  }
const best = {};
for (const mapId of Object.keys(MAPS)) {
  const counting = countingOn(mapId, ids, archetypeOf(mapId));
  const [first] = (rows.get(mapId) ?? [])
    .filter(({ id }) => counting.includes(id))
    .sort((a, b) => b.share - a.share || a.median - b.median || a.label - b.label);
  if (!first) throw new Error(`no row for ${mapId}`);
  best[mapId] = { programId: first.id, label: `P${first.label}`, share: first.share };
}
console.log(JSON.stringify(best, null, 1));
