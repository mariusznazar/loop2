// Raises each price of each branch by 1 in turn and lists which tests whose body cites D-379 fail.
// Run: node mutate-prices.mjs <copy of the built checkout>
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
const root = path.resolve(process.argv[2]);
const file = path.join(root, "dist/browser/sim/data/skills.js");
const original = readFileSync(file, "utf8");
const files = spawnSync("git", ["grep", "-l", "decision: D-379 ", "HEAD", "--", "tests"], { encoding: "utf8", cwd: path.resolve(root, "../../..") })
  .stdout.trim().split("\n").map((f) => f.replace(/^HEAD:/, ""));
const cited = new Set();
for (const f of files) {
  let name = "";
  for (const line of readFileSync(path.join(root, f), "utf8").split("\n")) {
    const begun = line.match(/^\s*test\("(.*)", (async )?\(/);
    if (begun) name = JSON.parse(`"${begun[1]}"`);
    if (line.includes("decision: D-379 ")) cited.add(name);
  }
}
console.log("files", files.length, "tests cited", cited.size);
const failing = () => {
  const { stdout } = spawnSync(process.execPath, ["--test", "--test-concurrency=2", "--test-reporter=tap", ...files], { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });
  return [...stdout.matchAll(/^\s*not ok \d+ - (.*)$/gm)].map((m) => m[1].replace(/\\#/g, "#"));
};
const say = [];
try {
  console.log("unmutated failing", failing().length);
  for (const found of original.matchAll(/costs: \[([\d, ]+)\]/g)) {
    const id = [...original.slice(0, found.index).matchAll(/^    (\w+): \{$/gm)].at(-1)[1];
    const costs = found[1].split(", ").map(Number);
    costs.forEach((cost, rank) => {
      const next = costs.map((c, i) => (i === rank ? c + 1 : c)).join(", ");
      writeFileSync(file, original.slice(0, found.index) + `costs: [${next}]` + original.slice(found.index + found[0].length));
      const names = failing();
      const held = names.filter((n) => cited.has(n));
      say.push(`${held.length ? "held " : "OPEN "} ${id} [${costs}] rank ${rank + 1}: cited ${held.length}, all failing ${names.length}`);
      writeFileSync(path.join(root, "../prices.txt"), say.join("\n"));
    });
  }
} finally { writeFileSync(file, original); }
console.log("done", say.length);
