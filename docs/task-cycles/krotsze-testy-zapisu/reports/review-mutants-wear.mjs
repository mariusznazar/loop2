// Hand-made faults of heldKey and wearOf, each run on carried-team.test.mjs: node review-mutants-wear.mjs <directory>
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
const dir = process.argv[2], file = `${dir}/dist/browser/sim/carried-team.js`, text = readFileSync(file, "utf8");
for (const [from, to] of [
  ["if (!before || key === id)", "if (!before)"],
  ["if (!before || key === id)", "if (true)"],
  ['held("items", key, source);\n        if (weapon', 'held("items", key);\n        if (weapon'],
  ["keys.get(weapon) ?? weapon", "weapon"],
]) {
  if (text.split(from).length !== 2) { console.log("NOT FOUND ONCE", JSON.stringify(from)); continue; }
  writeFileSync(file, text.replace(from, () => to));
  const run = spawnSync(process.execPath, ["--test", "tests/sim/carried-team.test.mjs"], { cwd: dir, encoding: "utf8" });
  writeFileSync(file, text);
  console.log(run.status ? "DETECTED" : "NOT DETECTED", from.split("\n")[0], "->", to.split("\n")[0]);
}
