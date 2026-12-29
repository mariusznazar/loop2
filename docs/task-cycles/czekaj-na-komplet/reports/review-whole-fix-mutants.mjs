// Breaks one place of the built files at a time and runs the tests named; run from a built worktree.
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const S = "dist/browser/sim/", V = "dist/browser/view/";
const M = [
  ["tile text", V + "send-lines.js", /( · czeka na komplet)(?=["`'])/, "", ["view/send-lines"]],
  ["enterActive ignores missing", V + "send-lines.js", " && missing === null", "", ["view/send-lines", "view/send-card-waiting"]],
  ["window parts not observed", V + "end-window.js", /for \(const part of still\)\s*observer\?\.observe\(part\);/, "", ["view/end-window"]],
  ["largest seed refused", S + "saved-game.js", "number > 0xffffffff", "number >= 0xffffffff", ["sim/carried-waiting-loop"]],
  ["negative moment taken", S + "carried-closing.js", /(finite\(ownField\(waiting, "sinceMs"\)), 0\)/, "$1)", ["sim/carried-waiting-loop"]],
  ["send ignores the set", S + "game.js", "waitsForWholeSet(chosen.program", "false && waitsForWholeSet(chosen.program", ["sim/whole-take"]],
  ["restart ignores the set", S + "game.js", "waitsForWholeSet(run.copy.program", "false && waitsForWholeSet(run.copy.program", ["sim/whole-take"]],
  ["textKeys gives symbols", S + "document-checks.js", '.filter((key) => typeof key === "string")', "", ["sim/document-checks"]],
  ["stopped line tells the wait", V + "away-report.js", /return `pętla stanęła\$\{after\}/, "return `${line.waited ? 'x' : ''}pętla stanęła${after}", ["view/waiting-report"]],
  ["set-off not saved", V + "state-store.js", ' || kind === "loopSetOff"', "", ["view/state-store"]],
];
for (const [name, file, from, to, tests] of M) {
  const old = readFileSync(file, "utf8"), next = old.replace(from, to);
  if (next === old) { console.log("NOMATCH", name); continue; }
  writeFileSync(file, next);
  const r = spawnSync("node", ["--test", "--test-concurrency=2", ...tests.map((t) => `tests/${t}.test.mjs`)]);
  writeFileSync(file, old);
  console.log(r.status === 0 ? "SURVIVED" : "killed", name);
}
