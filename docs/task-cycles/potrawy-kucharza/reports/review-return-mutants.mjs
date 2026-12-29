// Runs the given tests on a copy of dist with one mutant at a time.
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const root = process.argv[2];
const M = {
  none: null,
  "M1 an event dishReplaced when the time of a dish has passed": ["dist/browser/sim/run.js",
    '        kind: "pieceBroke",\n        minute,\n        item,\n    }));\n    // Nature energy',
    '        kind: "pieceBroke",\n        minute,\n        item,\n    }));\n    if (run.dish !== null && dish === null)\n        worn.push({ kind: "dishReplaced", minute, item: run.dish.item });\n    // Nature energy'],
  "M2 a reset that takes the characters drops every rule cookPot": ["dist/browser/sim/reset-scope.js",
    "    let run = state.run;\n",
    "    if (scope.characters)\n        programs = programs.map((p) => ({ ...p, program: { ...p.program, groups: p.program.groups.map((g) => ({ ...g, rules: g.rules.filter((r) => r.action.kind !== 'cookPot') })) } }));\n    let run = state.run;\n"],
  "M3 the check of a stored camp program refuses dishBelow": ["dist/browser/sim/camp-programs.js",
    'return "gone" in condition || programTakesCondition("camp", condition.kind);',
    'return "gone" in condition || (condition.kind !== "dishBelow" && programTakesCondition("camp", condition.kind));'],
  "M4 the check of a stored camp program refuses cookPot": ["dist/browser/sim/camp-programs.js",
    '("gone" in action || programMayHold("camp", action))',
    '("gone" in action || (action.kind !== "cookPot" && programMayHold("camp", action)))'],
};
const SETS = {
  M1: ["sim/dish-effect", "sim/saved-game-dish", "sim/camp-return", "sim/cooking-run", "view/chronicle-dish", "view/body-row-dish"],
  M2: ["sim/reset-scope", "sim/camp-programs", "sim/camp-return", "sim/fault-marks-kept", "sim/made-here-leaves", "sim/waiting-loop", "sim/camp-cooking-pick", "view/camp-cooking-pick"],
  M3: ["sim/saved-game", "sim/camp-programs"],
};
SETS.M4 = SETS.M3;
SETS.no = [...new Set(Object.values(SETS).flat())];
for (const [name, m] of Object.entries(M)) {
  const files = SETS[name.slice(0, 2)].map((f) => `tests/${f}.test.mjs`);
  let old;
  if (m) {
    old = readFileSync(`${root}/${m[0]}`, "utf8");
    const lf = old.replaceAll("\r\n", "\n");
    if (lf.split(m[1]).length !== 2) throw new Error("no single match: " + name);
    writeFileSync(`${root}/${m[0]}`, lf.replace(m[1], () => m[2]));
  }
  const r = spawnSync("node", ["--test", "--test-concurrency=2", "--test-reporter=tap", ...files], { cwd: root, encoding: "utf8", maxBuffer: 1e9 });
  if (m) writeFileSync(`${root}/${m[0]}`, old);
  const bad = r.stdout.split("\n").filter((l) => /^\s*not ok/.test(l));
  console.log(`== ${name}: exit ${r.status}, ${(r.stdout.match(/^# pass .*/m) ?? [""])[0]}, ${(r.stdout.match(/^# fail .*/m) ?? [""])[0]}\n${bad.join("\n")}`);
}
