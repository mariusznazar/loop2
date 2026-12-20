// Compares two probe outputs; account ids are replaced, as each run makes its own.
// Usage: node compare.mjs base.json head.json summary.txt
import { readFileSync, writeFileSync } from "node:fs";

const norm = (s) => s.replace(/"id":"[^"]+"/g, '"id":"ID"');
const read = (f) => JSON.parse(readFileSync(f, "utf8"));
const a = read(process.argv[2]);
const b = read(process.argv[3]);
const lines = [];
let differ = 0;
for (let i = 0; i < Math.max(a.length, b.length); i++) {
  const x = a[i];
  const y = b[i];
  const sx = JSON.stringify({ ...x, body: norm(x.body ?? "") });
  const sy = JSON.stringify({ ...y, body: norm(y.body ?? "") });
  if (sx !== sy) {
    differ++;
    lines.push(`DIFF base ${sx}`, `DIFF head ${sy}`);
  }
}
const counts = {};
for (const y of b) {
  const k = `${y.method} ${y.path} ${y.status} ${norm(y.body ?? "").slice(0, 70)} cookie=${y.setCookie}`;
  counts[k] = (counts[k] ?? 0) + 1;
}
for (const [k, v] of Object.entries(counts)) lines.push(`${v}x ${k}`);
lines.unshift(`requests ${a.length}/${b.length}, differing ${differ}`);
writeFileSync(process.argv[4], lines.join("\n") + "\n");
console.log(`differing ${differ} of ${b.length}`);
