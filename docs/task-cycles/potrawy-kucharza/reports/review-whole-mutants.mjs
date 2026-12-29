import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { globSync } from "node:fs";
const M = "dist/browser/sim/camp-minutes.js", C="dist/browser/sim/cooking.js", P="dist/browser/sim/camp-pick.js";
const files = globSync("tests/sim/{camp-*,cooking-*,campfire*,dish-*,waited-things,waiting-loop*,saved-game-dish}.test.mjs");
const cases = [
 ["camp: pot on embers leaves the try", M, '(action.kind === "cookDish" || action.kind === "cookPot") &&', 'action.kind === "cookDish" &&'],
 ["camp: a cooking on a burning fire uses the try", M, 'store.campfireMinutes <= 0;', 'true;'],
 ["camp: any action with the fire out uses the try", M, '(action.kind === "cookDish" || action.kind === "cookPot") &&', 'true &&'],
 ["map: any action with the fire out uses the try", C, 'if (action.kind !== "cookDish" && action.kind !== "cookPot")\n        return run.campfires;\n', ''],
 ["map: pot on embers leaves the try", C, 'if (action.kind !== "cookDish" && action.kind !== "cookPot")', 'if (action.kind !== "cookDish")'],
];
for (const [name, file, from, to] of [["baseline", M, "", ""], ...cases]) {
  const old = readFileSync(file, "utf8");
  if (from && old.split(from).length !== 2) { console.log(name, "PATTERN", old.split(from).length); continue; }
  writeFileSync(file, from ? old.replace(from, to) : old);
  const r = spawnSync("node", ["--test", "--test-concurrency=2", ...files], { encoding: "utf8", maxBuffer: 1e9 });
  writeFileSync(file, old);
  console.log(name, "exit", r.status, (r.stdout.match(/^ℹ (tests|fail) \d+/gm) ?? []).join(" "), [...new Set(r.stdout.match(/^✖ .*/gm) ?? [])].slice(0, 3).join(" | ").slice(0, 300));
}
