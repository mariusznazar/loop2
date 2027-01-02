// Self time of a CPU profile by function and by file: node profile-parts.mjs <file.cpuprofile> [root to cut off]
import { readFileSync } from "node:fs";
const profile = JSON.parse(readFileSync(process.argv[2], "utf8"));
const nodes = new Map(profile.nodes.map((n) => [n.id, n]));
const parent = new Map();
for (const n of profile.nodes) for (const c of n.children ?? []) parent.set(c, n.id);
const self = new Map();
profile.samples.forEach((id, i) => self.set(id, (self.get(id) ?? 0) + profile.timeDeltas[i]));
const nameOf = (n) => `${n.callFrame.functionName || "(anonymous)"} ${n.callFrame.url.split("/").slice(-2).join("/")}:${n.callFrame.lineNumber + 1}`;
const own = new Map(), withCalled = new Map();
let total = 0;
for (const [id, us] of self) {
  const names = [];
  for (let at = id; at !== undefined; at = parent.get(at)) names.push(nameOf(nodes.get(at)));
  if (!names.some((n) => n.startsWith("catchUp "))) continue;
  total += us;
  own.set(names[0], (own.get(names[0]) ?? 0) + us);
  for (const n of new Set(names)) withCalled.set(n, (withCalled.get(n) ?? 0) + us);
}
const show = (title, m, top) => {
  console.log(title);
  for (const [n, us] of [...m].sort((a, b) => b[1] - a[1]).slice(0, top)) console.log(`  ${((us / total) * 100).toFixed(1)} %  ${n}`);
};
console.log(`inside catchUp: ${(total / 1000).toFixed(0)} ms`);
show("own time", own, 15);
show("with what it calls", withCalled, 35);
