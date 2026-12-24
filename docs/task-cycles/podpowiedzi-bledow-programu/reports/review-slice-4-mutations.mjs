import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const root = ".runs/review-slice-4/copy";
const file = root + "/dist/browser/sim/saved-game.js";
const source = readFileSync(file, "utf8");
const M = {
  "control, unchanged": ["", ""],
  "rule outside the counts admitted": ["counts === null || !Object.hasOwn(counts, rule)", "counts === null"],
  "counting entry after the run admitted": ["(waitedMs < FAULT_WAIT_MS && !running)", "false"],
  "above 15000 admitted": ["waitedMs > FAULT_WAIT_MS ||", "false ||"],
  "outing with no entry admitted": ["!held || !ended", "!ended"],
  "outing during a run admitted": ["!held || !ended", "!held"],
  "outing null with an entry and no run going on admitted": [": held && !running", ": false"],
  "outing's character not checked": ["if (!characters.has(character))\n        refuse();\n    return { map", "return { map"],
  "THE FIX: outing admitted with no map run": ["!held || !ended", "!held || running"],
};
try {
  for (const [name, [from, to]] of Object.entries(M)) {
    const text = source.replaceAll("\r\n", "\n");
    if (from && text.split(from).length !== 2) { console.log("NOT APPLIED", name); continue; }
    writeFileSync(file, from ? text.replace(from, () => to) : text);
    const r = spawnSync("node", ["--test", "--test-reporter=tap", root + "/tests/sim/saved-game.test.mjs"], { encoding: "utf8" });
    console.log(name, "| exit", r.status, "|", (r.stdout.match(/^not ok .*/gm) ?? []).join(" ; ").slice(0, 200), "|", (r.stdout.match(/error: .*/) ?? [""])[0].slice(0, 160));
  }
} finally { writeFileSync(file, source); }
