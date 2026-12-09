// Probe of the fix: run the changed view tests on the built head, then with `showProgram` of a run
// panel no longer going through `asPlayed`, and report the failing cases of each run.
// Usage, from the head worktree: node ../probe.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const FILE = "dist/browser/view/program-panel.js";
const TESTS = [
  "tests/view/program-panel.test.mjs",
  "tests/view/run-screen.test.mjs",
  "tests/view/account-screen.test.mjs",
  "tests/view/rule-signs.test.mjs",
];
const CASES = [
  { name: "head as built", from: null, to: null },
  {
    name: "showProgram without asPlayed",
    from: 'mode !== "run" ? saved : asPlayed(state, saved)',
    to: 'mode !== "run" ? saved : saved',
  },
];

const original = readFileSync(FILE, "utf8");
const lines = [];
try {
  for (const each of CASES) {
    if (each.from !== null && !original.includes(each.from)) {
      lines.push(`${each.name}: target not found`);
      continue;
    }
    writeFileSync(
      FILE,
      each.from === null ? original : original.replace(each.from, each.to),
      "utf8",
    );
    const run = spawnSync(process.execPath, ["--test", ...TESTS], {
      encoding: "utf8",
    });
    const out = `${run.stdout}${run.stderr}`;
    const pass = /ℹ pass (\d+)/.exec(out)?.[1] ?? "?";
    const fail = /ℹ fail (\d+)/.exec(out)?.[1] ?? "?";
    const failed = [...out.matchAll(/^✖ (.+?) \(\d/gm)].map((m) => m[1]);
    lines.push(`${each.name}: exit ${run.status}, pass ${pass}, fail ${fail}`);
    for (const name of [...new Set(failed)]) lines.push(`  - ${name}`);
  }
} finally {
  writeFileSync(FILE, original, "utf8");
}
writeFileSync("../probe-result.txt", lines.join("\n") + "\n", "utf8");
console.log("done");
