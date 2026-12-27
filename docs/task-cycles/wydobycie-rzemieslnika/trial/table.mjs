// The table of the suite `key`: `node <this file> <log of compare.mjs>...`, from the lines it printed.
import { readFileSync } from "node:fs";
const cols = ["s3", "s4", "s5", "s6", "s7", "wb", "wb7", "s3wm", "wm", "wm7", "rvst-", "rvst+", "np", "npsp", "s6sp"];
const rows = new Map();
for (const line of process.argv.slice(2).flatMap((file) => readFileSync(file, "utf8").split("\n"))) {
  const [setting, name, seeds, share] = line.split(" | ");
  if (!cols.includes(name)) continue;
  const row = `${setting} (${seeds})`;
  rows.set(row, { ...rows.get(row), [name]: parseFloat(share) });
}
console.log(["setting".padEnd(28), ...cols.map((c) => c.padStart(5))].join(" "));
for (const [row, of] of rows) console.log([row.padEnd(28), ...cols.map((c) => String(of[c] ?? "-").padStart(5))].join(" "));
