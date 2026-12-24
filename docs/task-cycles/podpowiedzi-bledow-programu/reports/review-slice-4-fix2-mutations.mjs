import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { spawn } from "node:child_process";
const at = "";
const M = {
  control: null,
  "outing character not checked against the team": ["if (!characters.has(character))\n        refuse();\n    return { map", "return { map"],
  "outing map not checked against the data": ["map: oneOf(read.map, MAPS), character", "map: read.map, character"],
};
const work = Object.entries(M).map(([name, m], i) => ({ name, m, root: at + ".runs/review-slice-4/c" + i }));
const one = async ({ name, m, root }) => {
  mkdirSync(root + "/dist/browser", { recursive: true });
  cpSync(at + "dist/browser/sim", root + "/dist/browser/sim", { recursive: true });
  cpSync(at + "tests/sim", root + "/tests/sim", { recursive: true });
  cpSync(at + "package.json", root + "/package.json");
  const file = root + "/dist/browser/sim/saved-game.js";
  const text = readFileSync(file, "utf8").replaceAll("\r\n", "\n");
  if (m && text.split(m[0]).length !== 2) return console.log("NOT APPLIED", name);
  if (m) writeFileSync(file, text.replace(m[0], () => m[1]));
  let out = "";
  const code = await new Promise((done) => { const p = spawn("node", ["--test", "--test-reporter=tap", "--test-name-pattern=no map run and no faults", root + "/tests/sim/saved-game.test.mjs"]); p.stdout.on("data", (d) => (out += d)); p.on("close", done); });
  console.log(name, "| exit", code, "|", (out.match(/^not ok .*|^ *error: [\s\S]{0,160}|^\# (pass|fail).*/gm) ?? []).join(" ; ").slice(0, 200));
};
const next = async () => { while (work.length) await one(work.shift()); };
await Promise.all([next(), next(), next()]);
console.log("ALL DONE");
