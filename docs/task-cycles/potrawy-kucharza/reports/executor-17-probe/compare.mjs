// Compares a base sweep file with a new one, key by key. Reports the paths where they differ, and
// whether the difference is only dish keys (berrySoup, mossBrew) that hold 0 on the new side.
// usage: node compare.mjs <base.json> <new.json>
import { readFileSync } from "node:fs";

const DISHES = new Set(["berrySoup", "mossBrew"]);
const [basePath, newPath] = process.argv.slice(2);
const base = JSON.parse(readFileSync(basePath, "utf8"));
const next = JSON.parse(readFileSync(newPath, "utf8"));

const diffs = [];
const walk = (a, b, at) => {
  if (typeof a !== "object" || a === null || typeof b !== "object" || b === null) {
    if (a !== b) diffs.push({ at, base: a, next: b });
    return;
  }
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const key of keys) {
    const here = `${at}.${key}`;
    if (!(key in a)) {
      diffs.push({ at: here, base: "<absent>", next: b[key], dishKey: DISHES.has(key) && b[key] === 0 });
    } else if (!(key in b)) {
      diffs.push({ at: here, base: a[key], next: "<absent>" });
    } else walk(a[key], b[key], here);
  }
};
walk(base, next, "$");
const onlyDishZero = diffs.filter((d) => d.dishKey).length;
const other = diffs.filter((d) => !d.dishKey);
console.log(`differences=${diffs.length} dishZeroKeysAdded=${onlyDishZero} otherDifferences=${other.length}`);
for (const d of other.slice(0, 5)) console.log(JSON.stringify(d));
const firstDish = diffs.find((d) => d.dishKey);
if (firstDish) console.log(`first dish key: ${firstDish.at}`);
