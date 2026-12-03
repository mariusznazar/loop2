// Runs the whole progression measurement of the tree given as the first argument, every map and every
// reference program on its default seeds, and writes the result as JSON, the two new fields of a map's
// summary left out so that two trees compare, and the printed text beside it.
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [tree, out] = process.argv.slice(2);
const mode = await import(pathToFileURL(resolve(tree, "balance/progression.mjs")).href);
const started = process.hrtime.bigint();
const result = mode.measureProgression();
const maps = result.maps.map((map) => {
  const kept = { ...map };
  delete kept.stockMapId;
  delete kept.stockChest;
  return kept;
});
writeFileSync(`${out}.json`, `${JSON.stringify({ ...result, maps }, null, 1)}\n`);
writeFileSync(`${out}.md`, mode.renderProgression(result));
const fed = result.rows.filter((row) => row.stock.feederMapId !== undefined);
console.log(`done in ${Number((process.hrtime.bigint() - started) / 1000000000n)} s, rows ${result.rows.length}, rows with a fed stock ${fed.length}`);
