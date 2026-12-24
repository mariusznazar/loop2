import { cpSync, readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const root = new URL("../../", import.meta.url).pathname.slice(1), here = root + ".runs/review-g1/";
const variants = {
  head: null,
  "99": ["if (!judged(group, rule, reach, skills, mapId))", "if (false)"],
  "122-any-item-condition": ['condition.kind === "itemBelow" && condition.item === item', '"item" in condition && condition.item === item'],
  "122-atLeast-instead": ['condition.kind === "itemBelow" && condition.item === item', '(condition.kind === "itemBelow" || condition.kind === "itemAtLeast") && condition.item === item'],
  "373": ["lacks.all.every(", "lacks.all.some("],
};
for (const [name, change] of Object.entries(variants)) for (const rev of ["now", "before"]) {
  const dir = `${here}${name}-${rev}/`;
  cpSync(root + "dist", dir + "dist", { recursive: true }); cpSync(root + "tests/sim", dir + "tests/sim", { recursive: true });
  cpSync(root + "package.json", dir + "package.json");
  if (rev === "before") writeFileSync(dir + "tests/sim/rule-faults.test.mjs", spawnSync("git", ["-C", root, "show", "de25cf8a:tests/sim/rule-faults.test.mjs"]).stdout);
  if (change) { const f = dir + "dist/browser/sim/rule-faults.js", s = readFileSync(f, "utf8"); if (s.split(change[0]).length !== 2) throw new Error(name); writeFileSync(f, s.replace(...change)); }
  const r = spawnSync("node", ["--test", "--test-reporter=tap", "tests/sim/rule-faults.test.mjs"], { cwd: dir, encoding: "utf8" });
  console.log(name, rev, "exit", r.status, [...new Set(r.stdout.match(/not ok \d+ - .*/g) ?? [])].map((x) => x.replace(/not ok \d+ - /, "")).join(" | "));
}
