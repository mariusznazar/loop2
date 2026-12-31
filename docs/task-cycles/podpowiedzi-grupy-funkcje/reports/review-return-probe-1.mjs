import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const A = "copy/dist/browser/sim/program-advice.js";
const P = "copy/dist/browser/view/program-panel.js";
const T = ["sim/program-advice", "sim/hints", "view/program-advice-words", "view/tutorial-program-advice", "view/program-panel-advice", "view/tutorial-shared-condition"];
const cases = [
  ["baseline", A, "", ""],
  ["actions ignored in the same rules", A, `(sameData(one.condition, other.condition) &&\n        sameData(one.action, other.action))`, `(sameData(one.condition, other.condition))`],
  ["long group: last from the top", A, "program.groups.find((each)", "program.groups.findLast((each)"],
  ["same rules: last group first", A, "of program.groups) {", "of [...program.groups].reverse()) {"],
  ["group conditions must agree", A, "each !== group && standsIn", "each !== group && sameData(each.condition, group.condition) && standsIn"],
  ["closing of a group's editing not reported", P, "        editingStands,\n", "        editingStands: editingStands && followed.ruleId !== null,\n"],
  ["same rules raised with no closing", "copy/dist/browser/view/tutorial-shared.js", "if (report.closed === true && !stays) {", "if ((report.closed === true || (report.sameRules && !held)) && !stays) {"],
];
for (const [name, file, from, to] of cases) {
  const old = readFileSync(file, "utf8");
  const lf = old.replaceAll("\r\n", "\n");
  if (from && !lf.includes(from)) { console.log("NO MATCH", name); continue; }
  writeFileSync(file, from ? lf.replace(from, () => to) : old);
  const r = spawnSync(process.execPath, ["--test", "--test-concurrency=2", "--test-reporter=tap", ...T.map((t) => `tests/${t}.test.mjs`)], { cwd: "copy", encoding: "utf8" });
  writeFileSync(file, old);
  console.log(`${name}: exit ${r.status}`);
  for (const l of r.stdout.split("\n")) if (/not ok|^# (tests|pass|fail)/.test(l)) console.log("  ", l.trim());
}
