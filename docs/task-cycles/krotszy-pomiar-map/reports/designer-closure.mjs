// Static import closure over the sources, to size the ways of the design. One-off.
import { readFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd().replaceAll("\\", "/");
const seen = new Map();
function go(file, from) {
  if (seen.has(file)) return;
  const text = readFileSync(file, "utf8").replace(
    /import type[\s\S]*?from\s*"[^"]*";/g,
    "",
  );
  seen.set(file, from);
  const imports = text.matchAll(
    /(?:^|\n)(?:import|export)\s([^;]*?)from\s*"(\.[^"]*)"/g,
  );
  for (const [, names, target] of imports) {
    if (/^\{\s*(type [^,}]*,?\s*)+\}\s*$/.test(names)) continue;
    let next = path.posix.join(path.posix.dirname(file), target);
    if (next.includes("/dist/browser/sim/"))
      next = next.replace("/dist/browser/sim/", "/src/browser/sim/");
    if (next.includes("/src/")) next = next.replace(/\.js$/, ".ts");
    go(next, file);
  }
}
for (const start of process.argv.slice(2)) go(`${root}/${start}`, "root");
const short = (file) => file.replace(`${root}/`, "");
const all = [...seen.keys()].map(short);
console.log(all.filter((file) => file.startsWith("src/")).sort().join("\n"));
console.log(all.filter((file) => !file.startsWith("src/")).sort().join(" "));
console.log("sim files", all.filter((file) => file.startsWith("src/")).length);
