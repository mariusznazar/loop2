// Lists, for one pair, the first result rows (by seed) where a dish key appears on the new side.
import { readFileSync } from "node:fs";
const DISHES = ["berrySoup", "mossBrew"];
const [basePath, newPath] = process.argv.slice(2);
const base = JSON.parse(readFileSync(basePath, "utf8"));
const next = JSON.parse(readFileSync(newPath, "utf8"));
let rowsWithDish = 0;
let first = null;
base.results.forEach((row, i) => {
  const nrow = next.results[i];
  const dishKeys = JSON.stringify(nrow).match(/"(berrySoup|mossBrew)"/g) ?? [];
  const baseHas = JSON.stringify(row).match(/"(berrySoup|mossBrew)"/g) ?? [];
  if (dishKeys.length !== baseHas.length) {
    rowsWithDish++;
    if (first === null) first = { index: i, seed: row.seed, dishKeysNew: dishKeys.length, dishKeysBase: baseHas.length };
  }
});
console.log(JSON.stringify({ rowsWithDish, rows: base.results.length, first, seedsSame: base.results.every((r, i) => r.seed === next.results[i].seed) }));
