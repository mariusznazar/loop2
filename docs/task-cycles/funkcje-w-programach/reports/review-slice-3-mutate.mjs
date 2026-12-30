import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const D = "dist/browser/sim/";
const M = [
  ["baseline", "program-check.js", "", ""],
  ["kind check gone", "program-check.js", "used === undefined || used.kind !== programKind", "used === undefined"],
  ["bound gone", "program-check.js", "id >= COMPOSED_NUMBER_BOUND", "false"],
  ["bound off by one", "program-check.js", "id >= COMPOSED_NUMBER_BOUND", "id > COMPOSED_NUMBER_BOUND"],
  ["using rule's number not checked", "program-check.js", "[ruleId, ...used", "[...used"],
  ["use of fitsCamp gone", "camp-programs.js", "isFunctionUse(action) ||", ""],
  ["bracket lost", "program-functions.js", 'condition.connective === "all"', "true"],
  ["condition of the use lost", "program-functions.js", "joinedWithUse(rule.condition, own.condition)", "own.condition"],
  ["cache ignores functions", "program-functions.js", "last && last.functions === functions", "last"],
  ["copy takes every function", "program-functions.js", "used.has(id)", "true"],
  ["function checked with functions of no kind", "program-check.js", "contentOf(checkStoredProgram(asProgram(value), programKind))", "contentOf(checkStoredProgram(asProgram(value)))"],
  ["setProgram outside a run without functions", "game.js", 'edited.program, "map", functions)', 'edited.program, "map")'],
  ["end reconciles unexpanded", "game.js", "expandedProgram(owner.program, state.functions)", "owner.program"],
];
for (const [name, file, from, to] of M) {
  const src = readFileSync(D + file, "utf8");
  if (!src.includes(from)) { console.log(name, "NOT APPLIED"); continue; }
  writeFileSync(D + file, src.replace(from, to));
  const r = spawnSync("node", ["--test", "--test-reporter=tap", "tests/sim/program-functions.test.mjs"], { encoding: "utf8" });
  writeFileSync(D + file, src);
  console.log(name, "exit", r.status, (r.stdout.match(/^\s*not ok .*/gm) ?? []).slice(0, 3).join(" | "));
}
