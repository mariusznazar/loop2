import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const A = "copy/dist/browser/sim/program-advice.js";
const P = "copy/dist/browser/view/program-panel.js";
const T = ["sim/program-advice", "sim/hints", "view/program-advice-words", "view/tutorial-program-advice", "view/program-panel-advice", "view/tutorial-shared-condition"];
const cases = [
 [
  "second place: last fitting group of the program",
  "copy/dist/browser/sim/program-advice.js",
  "program.groups.findIndex((each) => each !== group",
  "program.groups.findLastIndex((each) => each !== group"
 ],
 [
  "second place: a group before a program",
  "copy/dist/browser/sim/program-advice.js",
  "if (saved !== undefined)\n",
  "if (saved !== undefined && !program.groups.some((each) => each !== group && standsIn(group, each.rules)))\n"
 ],
 [
  "a use of a function not refused",
  "copy/dist/browser/sim/program-advice.js",
  "|| makeRefusal(group) !== null",
  ""
 ],
 [
  "a shown hint not passed over",
  "copy/dist/browser/view/tutorial-shared.js",
  "advice !== null && !isShown(kind)",
  "advice !== null"
 ],
 [
  "order long group before same rules",
  "copy/dist/browser/view/tutorial-shared.js",
  "\"sameRules\",\n    \"longGroup\",",
  "\"longGroup\",\n    \"sameRules\","
 ],
 [
  "editing of a group closed, no hint, checked against a rule",
  "copy/dist/browser/view/program-panel.js",
  "        editingStands,\n",
  "        editingStands: editingStands && followed.ruleId === null,\n"
 ]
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
