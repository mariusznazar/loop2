// Breaks one value of SCENE_PROPS at a time in the BUILT game of a working copy (argv 2, never the
// reviewed worktree) and says whether the tests of the scene notice.
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const root = process.argv[2];
const file = `${root}/dist/browser/sim/data/scene.js`;
const source = readFileSync(file, "utf8");
const within = (id, from, to) => {
  const at = source.indexOf(`    ${id}: {`, source.indexOf("SCENE_PROPS = {"));
  const hit = source.indexOf(from, at);
  if (at < 0 || hit < 0 || hit - at > 260) throw new Error(`${id}: ${from}`);
  return source.slice(0, hit) + to + source.slice(hit + from.length);
};
const flip = (id, now) => within(id, `mageFaces: "${now}"`, `mageFaces: "${now === "right" ? "left" : "right"}"`);
const mutants = {
  "stick faces away": flip("stick", "right"),
  "berry faces away": flip("berry", "right"),
  "moss faces away": flip("moss", "left"),
  "fiber faces away": flip("fiber", "left"),
  "stone faces away": flip("stone", "right"),
  "mushroom faces away": flip("mushroom", "left"),
  "herb faces away": flip("herb", "right"),
  "herb with the mushroom's file": within("herb", "herb.png", "mushrooms.png"),
  "stone onto the sticks": within("stone", "x: 104", "x: 95"),
  "fiber in the frost": within("fiber", "x: 17", "x: 15"),
  "herb over the bush": within("herb", "x: 233", "x: 238"),
  "mushroom at the line 137": within("mushroom", "y: 132", "y: 137"),
};
const tests = ["props", "picture", "timeline", "timeline-effects", "pictures", "landscape"].map((n) => `tests/view/scene-${n}.test.mjs`);
try {
  for (const [name, text] of Object.entries(mutants)) {
    writeFileSync(file, text);
    const run = spawnSync(process.execPath, ["--test", "--test-concurrency=3", ...tests], { cwd: root, encoding: "utf8" });
    console.log(`${run.status === 0 ? "NOT NOTICED" : "caught     "} ${name}`);
  }
} finally {
  writeFileSync(file, source);
}
