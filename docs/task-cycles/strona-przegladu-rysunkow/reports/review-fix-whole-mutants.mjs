import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const file = "scripts/png-check.mjs";
const text = readFileSync(file, "utf8");
const found = [...text.matchAll(/refuse\(\s*[`"]([^`"]*)[`"]\s*,?\s*\)/g)];
for (const m of found) {
  writeFileSync(file, text.slice(0, m.index) + "void 0" + text.slice(m.index + m[0].length));
  const r = spawnSync(process.execPath, ["--test", "tests/png-check.test.mjs"], { encoding: "utf8" });
  console.log(r.status === 0 ? "SURVIVES" : "caught  ", m[1]);
}
writeFileSync(file, text);
