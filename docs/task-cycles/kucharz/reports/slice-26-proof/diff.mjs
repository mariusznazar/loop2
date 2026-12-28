// Lists every path at which the two sides of the sweeps differ, with how many files and one example.
import { readFileSync, readdirSync } from "node:fs";

const found = new Map();
function walk(a, b, path, file) {
  if (JSON.stringify(a) === JSON.stringify(b)) return;
  if (a && b && typeof a === "object" && typeof b === "object") {
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)]))
      walk(a[key], b[key], `${path}.${/^\d+$/.test(key) ? "#" : key}`, file);
    return;
  }
  const entry = found.get(path) ?? { files: new Set(), count: 0, example: [a, b, file] };
  entry.files.add(file);
  entry.count += 1;
  found.set(path, entry);
}
for (const file of readdirSync("base/sweep"))
  walk(
    JSON.parse(readFileSync(`base/sweep/${file}`, "utf8")),
    JSON.parse(readFileSync(`new/sweep/${file}`, "utf8")),
    "",
    file,
  );
for (const [path, { files, count, example }] of found)
  console.log(path, "files", files.size, "values", count, "base/new", JSON.stringify(example));
if (found.size === 0) console.log("parsed contents equal");
