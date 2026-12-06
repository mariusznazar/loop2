// Working probe of correction 1, part B: reads the output of `progression` (its first and second
// tables) and prints, per map, the best share, the best program among those that count on the map,
// whether it can be solved, its opener, the opener's best share, the share with the opener's
// character, the verdict and the margin in seeds. Not part of the product.
// node summary.mjs <progression output> <number of seeds>
import { readFileSync } from "node:fs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { countsOn } from "../../balance/progression.mjs";
import { REFERENCE_PROGRAMS } from "../../tests/sim/reference-programs.mjs";

const [file, seedCount] = process.argv.slice(2);
const seeds = Number(seedCount);
const text = readFileSync(file, "utf8");
const ids = Object.keys(REFERENCE_PROGRAMS);
const idOf = (label) => ids[Number(label.slice(1)) - 1];
const mapIdOf = Object.fromEntries(
  Object.entries(MAPS).map(([id, map]) => [map.name, id]),
);
const cells = (line) => line.slice(1, -1).split(" | ").map((c) => c.trim());
const lines = text.split("\n").filter((l) => l.startsWith("| ") && !l.startsWith("| ---"));
const rows = [];
const verdicts = [];
for (const line of lines) {
  const c = cells(line);
  if (c[0] === "Map") continue;
  if (/^P\d+$/.test(c[1]) && c.length === 6)
    rows.push({ map: c[0], label: c[1], share: parseFloat(c[2]), median: c[3] === "—" ? Infinity : Number(c[3]) });
  else if (c.length === 7) verdicts.push(c);
}
const out = ["| Map | Best share | Best program | Can be solved | Opener | Opener's best share | With the opener's character | Harder | Margin in seeds |", "| --- | --- | --- | --- | --- | --- | --- | --- | --- |"];
for (const v of verdicts) {
  const mapId = mapIdOf[v[0]];
  const counting = rows.filter((r) => r.map === v[0] && countsOn(idOf(r.label), mapId));
  const best = counting.reduce((b, r) => (r.share > b.share || (r.share === b.share && r.median < b.median) ? r : b), counting[0]);
  const opener = parseFloat(v[4]);
  const withOpener = parseFloat(v[5]);
  const margin = Number.isNaN(opener) ? "—" : Math.round(((opener - withOpener) * seeds) / 100);
  out.push(`| ${v[0]} | ${v[1]} | ${best.label} ${idOf(best.label)} | ${v[2]} | ${v[3]} | ${v[4]} | ${v[5]} | ${v[6]} | ${margin} |`);
}
console.log(out.join("\n"));
