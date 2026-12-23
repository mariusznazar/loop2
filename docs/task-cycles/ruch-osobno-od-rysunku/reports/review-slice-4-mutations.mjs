import { readFileSync as r, writeFileSync as w } from "node:fs";
import { spawnSync } from "node:child_process";
const F = "m/dist/browser/sim/data/figures.js", V = "m/dist/browser/view/scene-figure.js";
const run = (name) => {
  const o = spawnSync(process.execPath, ["--test", "--test-reporter=tap", "m/tests/view/scene-figure.test.mjs"], { encoding: "utf8" }).stdout;
  console.log("== " + name + "\n  " + (o.match(/^not ok.*$/gm)?.map((l) => l.slice(0, 120)).join("\n  ") ?? "all pass") + "\n  " + o.match(/^# pass.*$/m));
};
const mut = (name, file, after, from, to) => {
  const s = r(file, "utf8"); const i = after ? s.indexOf(after) : 0; const n = s.slice(0, i) + s.slice(i).replace(from, to);
  if (i < 0 || n === s) throw new Error("no change: " + name);
  w(file, n); run(name); w(file, s);
};
run("base");
mut("craftsman hand of slanted one px back", F, "CRAFTSMAN_ARM_POINTS", "x: 35, y: 33", "x: 34, y: 33");
mut("craftsman sink 1", F, "craftsman: {", "sink: 0", "sink: 1");
mut("craftsman upright box 62", F, "craftsman: {", "bottom: 63", "bottom: 62");
mut("thing not mirrored with figure", V, null, "mirrored: mirrored !== facesLeft", "mirrored: mirrored");
mut("left facing layers one px aside for the thing", V, null, "x: facesLeft ? figure.frame.width - width - (x + forward)", "x: facesLeft ? figure.frame.width - width - (x + forward) - (picture.width === 4 ? 1 : 0)");
mut("craftsman lacks bent far arm", F, "craftsman: {", "slanted: {", "gone: {");
