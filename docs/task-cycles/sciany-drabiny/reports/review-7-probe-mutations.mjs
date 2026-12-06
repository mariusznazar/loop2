// Review probe of Slice 7: each mutation of the built load is applied in turn to the built file of
// the worktree given as argv[2], the saved game test runs, and the names of the failing cases go to
// the log given as argv[3]. The built file is restored after each run.
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const root = process.argv[2];
const logPath = process.argv[3];
const built = join(root, "dist/browser/sim/saved-game.js");
const original = readFileSync(built, "utf8");

const MUTATIONS = {
  "no height refusal of the run's backpack": [
    "if (backpackCount(carriedCounts) > height)\n        refuse();",
    "",
  ],
  "height of the run from carrying capacity alone": [
    "const height = backpackCap({ traits: carrying, gear: held });",
    "const height = carrying.carryingCapacity;",
  ],
  "fitsSlot skipped on the slot back": [
    "if (!fitsSlot(item, slot))\n            refuse();",
    'if (slot !== "back" && !fitsSlot(item, slot))\n            refuse();',
  ],
  "hideCarrier fits every slot": [
    "if (!fitsSlot(item, slot))\n            refuse();",
    'if (item !== "hideCarrier" && !fitsSlot(item, slot))\n            refuse();',
  ],
};

const lines = [];
for (const [name, [from, to]] of Object.entries(MUTATIONS)) {
  const normalized = original.replace(/\r\n/g, "\n");
  if (!normalized.includes(from)) {
    lines.push(`## ${name}: pattern not found`);
    continue;
  }
  writeFileSync(built, normalized.replace(from, to), "utf8");
  const run = spawnSync(
    process.execPath,
    ["scripts/test-node-file.mjs", "tests/sim/saved-game.test.mjs"],
    { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 },
  );
  writeFileSync(built, original, "utf8");
  const failing = run.stdout
    .split("\n")
    .filter((line) => !/^\s*✔/.test(line))
    .slice(0, 400);
  lines.push(`## ${name}: exit ${run.status}`);
  lines.push(...failing);
}
writeFileSync(built, original, "utf8");
writeFileSync(logPath, lines.join("\n") + "\n", "utf8");
console.log("done");
