// Probe of the review: "Napraw" holds the hammer and the block of "Wytworz" under new identifiers.
// Usage: node <this file> <a built checkout of the head>. It edits the checkout's dist and puts it back.
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const root = process.argv[2];
const edits = [
  ["movements-doings.js", 'near: "cordBall", far: "cordedHandle"', 'near: "hammerCopy", far: "blockCopy"'],
  ["figures.js", "{ ...DOING_THINGS }", "{ ...DOING_THINGS, hammerCopy: DOING_THINGS.hammer, blockCopy: DOING_THINGS.woodBlock }"],
].map(([name, from, to]) => {
  const path = join(root, "dist/browser/sim/data", name);
  const before = readFileSync(path, "utf8");
  const after = before.replace(from, to);
  if (after === before) throw new Error(`not applied: ${name}`);
  return { path, before, after };
});
for (const { path, after } of edits) writeFileSync(path, after);
const run = spawnSync(process.execPath, ["--test", "tests/view/doing-movements.test.mjs", "tests/view/scene-figure.test.mjs"], { cwd: root, encoding: "utf8" });
for (const { path, before } of edits) writeFileSync(path, before);
console.log(`exit ${run.status}`);
console.log(run.stdout.split("\n").filter((line) => /(pass|fail) \d/.test(line)).join("\n").replace(/[^\x20-\x7e\n]/g, ""));
