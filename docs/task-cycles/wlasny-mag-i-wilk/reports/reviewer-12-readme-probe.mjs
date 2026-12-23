// The README's sentence of each source against the files of the commit, read as the picture test reads
// them; run in the repository root, reads git objects only.
import { execFileSync } from "node:child_process";
const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 1e8 });
const readme = git("show", "5761feb9:README.md");
const point = readme.split("\n").find((line) => line.startsWith("2. The graphics in"));
const parts = point.split(/(?=The second pack is |The third is |Besides the packs, )/);
const named = parts.map((p) => new Set([...p.matchAll(/`(?:assets\/sprites\/)?([a-z0-9-]+\.png)`/g)].map((m) => m[1])));
const files = git("ls-tree", "--name-only", "5761feb9", "assets/sprites/").trim().split("\n").map((f) => f.split("/").pop());
console.log(parts.map((p) => p.slice(0, 60)));
for (const f of files.filter((f) => f.endsWith(".png"))) {
  const at = named.flatMap((s, i) => (s.has(f) ? [i] : []));
  if (at.length !== 1 || /^(mage|wolf)-/.test(f)) console.log(f, at);
}
