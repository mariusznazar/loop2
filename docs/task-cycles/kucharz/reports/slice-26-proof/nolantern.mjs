// Compares each pair of sweep files after dropping every `lantern` key whose value is 0 from the new
// side, then as text: identical text means the added zero counts are the only difference.
import { readFileSync, readdirSync } from "node:fs";

const drop = (key, value) => (key === "lantern" && value === 0 ? undefined : value);
let equal = 0;
const files = readdirSync("out/base/sweep");
let solved = 0;
for (const file of files) {
  const base = readFileSync(`out/base/sweep/${file}`, "utf8");
  const next = readFileSync(`out/new/sweep/${file}`, "utf8");
  const layout = (text) => JSON.stringify(JSON.parse(text, drop), null, 2);
  if (layout(base) === layout(next)) equal += 1;
  solved += JSON.parse(base).summary.solved;
}
console.log(`${equal} of ${files.length} equal; solved runs on the base side: ${solved}`);
