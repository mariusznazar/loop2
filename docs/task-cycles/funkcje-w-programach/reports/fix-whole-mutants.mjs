import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const D = "dist/browser/";
const cases = [
  ["sim/program-functions.js", 'if (typeof mark === "boolean")', "if (true)", "sim/program-functions-reading"],
  ["sim/program-functions.js", "? mark.parts.every(holds)", "? mark.parts.some(holds)", "sim/program-functions-reading"],
  ["sim/function-acts.js", "group.rules.some(({ action }) => isFunctionUse(action))", "group.rules.every(({ action }) => isFunctionUse(action))", "sim/function-acts"],
  ["sim/function-copy.js", "Math.max(functions[at]", "Math.min(functions[at]", "sim/function-copy"],
  ["sim/function-copy.js", "baseFunctions: copy.baseFunctions ?? []", "baseFunctions: []", "sim/function-copy"],
  ["sim/carried-outings.js", "held === undefined ? undefined : programs.nextFunctionId", "undefined", "sim/carried-functions"],
  ["view/programs-entry.js", "nearest?.focus();", "", "view/function-list"],
  ["view/rule-panel.js", '? "Funkcja" : "Program"', '? "Program" : "Program"', "view/function-list"],
];
for (const [file, from, to, test] of cases) {
  const path = D + file;
  const source = readFileSync(path, "utf8");
  if (!source.includes(from)) {
    console.log("NOT FOUND", file, from);
    continue;
  }
  writeFileSync(path, source.replace(from, to));
  try {
    const run = spawnSync(process.execPath, ["--test", "--test-concurrency=2", `tests/${test}.test.mjs`], { encoding: "utf8" });
    console.log(file, from, "-> exit", run.status, (run.stdout.match(/^✖ .*$/m) ?? [""])[0]);
  } finally {
    writeFileSync(path, source);
  }
}
