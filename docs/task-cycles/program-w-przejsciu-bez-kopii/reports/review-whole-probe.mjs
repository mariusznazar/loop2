// Probe: apply one mutation at a time to the built program panel of the head worktree, run the
// panel's tests and report how many fail. Restores the built file after each mutation.
// Usage, from the head worktree: node ../probe.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const FILE = "dist/browser/view/program-panel.js";
const TESTS = [
  "tests/view/program-panel.test.mjs",
  "tests/view/account-screen.test.mjs",
  "tests/view/rule-signs.test.mjs",
  "tests/view/run-screen.test.mjs",
];
const MUTATIONS = [
  {
    name: "nextShown without asPlayed (the played program can come back as saved)",
    from: "return asPlayed(state, programById(state.programs, shown.programId) ? shown : first);",
    to: "return programById(state.programs, shown.programId) ? shown : first;",
  },
  {
    name: "list without the filter (the played program stands twice)",
    from: ".filter((saved) => saved.id !== run?.copy.programId)",
    to: ".filter(() => true)",
  },
  {
    name: "canSwitchTo without the test of the copy's program",
    from: "run.copy.programId !== shown.programId &&",
    to: "true &&",
  },
  {
    name: "the mark of unsaved changes dropped from the list",
    from: 'const mark = copyHasUnsavedChanges(state) ? UNSAVED_MARK : "";',
    to: 'const mark = "";',
  },
];

const original = readFileSync(FILE, "utf8");
const lines = [];
try {
  for (const mutation of MUTATIONS) {
    if (!original.includes(mutation.from)) {
      lines.push(`${mutation.name}: target not found`);
      continue;
    }
    writeFileSync(FILE, original.replace(mutation.from, mutation.to), "utf8");
    const run = spawnSync(process.execPath, ["--test", ...TESTS], {
      encoding: "utf8",
    });
    const out = `${run.stdout}${run.stderr}`;
    const fail = /ℹ fail (\d+)/.exec(out)?.[1] ?? "?";
    const failed = [...out.matchAll(/^✖ (.+?) \(\d/gm)].map((m) => m[1]);
    lines.push(`${mutation.name}: exit ${run.status}, failing ${fail}`);
    for (const name of [...new Set(failed)]) lines.push(`  - ${name}`);
  }
} finally {
  writeFileSync(FILE, original, "utf8");
}
writeFileSync("../probe-result.txt", lines.join("\n") + "\n", "utf8");
console.log("done");
