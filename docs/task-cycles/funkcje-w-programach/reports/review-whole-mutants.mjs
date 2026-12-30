import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const D = "dist/browser/sim/";
const tests = ["sim/program-functions","sim/program-functions-reading","sim/function-acts","sim/function-copy","sim/function-fed","sim/saved-game-functions","sim/carried-functions","view/function-rows","view/function-editing","view/function-make","view/function-list","view/function-save-lines","view/function-words"].map((t)=>`tests/${t}.test.mjs`);
const cases = [
 ["program-functions.js", 'if (typeof mark === "boolean")', 'if (true)', "markHolds always truthy for lists"],
 ["program-functions.js", '? mark.parts.every(holds)', '? mark.parts.some(holds)', "all read as any"],
 ["program-functions.js", '?.user === user)', '?.user !== undefined)', "every use's rules"],
 ["function-acts.js", 'group.rules.some(({ action }) => isFunctionUse(action))', 'group.rules.every(({ action }) => isFunctionUse(action))', "mixed group"],
 ["function-copy.js", 'Math.max(functions[at]', 'Math.min(functions[at]', "nextRuleId of saved function"],
 ["function-copy.js", 'baseFunctions: copy.baseFunctions ?? []', 'baseFunctions: []', "base lost when a function is made"],
];
for (const [f, a, b, name] of cases) {
  const p = D + f, src = readFileSync(p, "utf8");
  if (!src.includes(a)) { console.log("NOT FOUND", name); continue; }
  writeFileSync(p, src.replace(a, b));
  try {
    const r = spawnSync(process.execPath, ["--test", "--test-concurrency=2", ...tests], { encoding: "utf8" });
    console.log(name, "->", r.status === 0 ? "SURVIVED" : "caught", (r.stdout.match(/^✖ .*$/gm) ?? []).slice(0, 2).join(" | "));
  } finally { writeFileSync(p, src); }
}
