// Each fault is put in a copy of the built game; the slice's new test must then fail.
import { cpSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
const root = "../..";
const muts = [
  ["none", null],
  ["drop key", "program-check.js", /return \{ \.\.\.condition, opposite: true \};/, "return condition;"],
  ["no kind refusal", "program-check.js", /if \(!\("directions" in CONDITIONS\[condition\.kind\]\)\)/, "if (false)"],
  ["no value refusal", "program-check.js", /if \(value\.opposite !== true\)/, "if (false)"],
  ["truthy value", "program-check.js", /if \(value\.opposite !== true\)/, "if (!value.opposite)"],
  ["reader drops key", "carried-programs.js", /opposite === undefined \? \{\} : \{ opposite \}/, "{}"],
];
for (const [name, file, from, to] of muts) {
  rmSync("copy", { recursive: true, force: true });
  mkdirSync("copy/tests/sim", { recursive: true });
  cpSync(`${root}/dist/browser/sim`, "copy/dist/browser/sim", { recursive: true });
  for (const f of ["condition-direction-check.test.mjs", "program-fixture.mjs"]) cpSync(`${root}/tests/sim/${f}`, `copy/tests/sim/${f}`);
  if (file) {
    const p = `copy/dist/browser/sim/${file}`; const s = readFileSync(p, "utf8"); const n = s.replace(from, to);
    if (n === s) { console.log(name, "NOT APPLIED"); continue; }
    writeFileSync(p, n);
  }
  const r = spawnSync(process.execPath, ["--test", "copy/tests/sim/condition-direction-check.test.mjs"], { encoding: "utf8" });
  console.log(name, "exit", r.status, (r.stdout.match(/^. (pass|fail) \d+/gm) ?? []).join(" ").replace(/[^\x20-\x7e]/g, ""));
}
