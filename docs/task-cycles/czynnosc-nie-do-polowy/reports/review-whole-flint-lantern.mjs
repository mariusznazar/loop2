// Scratch: breaks the camp landing so that a flint lighting falls through to the lantern's case.
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
const file = "dist/browser/sim/camp-landing.js";
const before = readFileSync(file, "utf8");
const from = /(case "flintCampfire":)\s*return \{\s*landed: asOnMap\(\),\s*campfireMinutes: CAMP\.lightMinutes,?\s*\};/;
if (!from.test(before)) throw new Error("no match");
try {
  writeFileSync(file, before.replace(from, "$1"));
  const files = readdirSync("tests/sim").filter((f) => /^(camp|saved-game-camp|waited|cooking).*\.test\.mjs$/.test(f)).map((f) => "tests/sim/" + f);
  const r = spawnSync("node", ["--test", "--test-concurrency=2", ...files], { encoding: "utf8" });
  console.log("exit with the break", r.status, files.length, "files", r.stdout.match(/ℹ (pass|fail) \d+/g));
} finally {
  writeFileSync(file, before);
}
