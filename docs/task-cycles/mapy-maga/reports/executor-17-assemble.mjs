// Puts the tables of the mode progression of several runs split by --maps into one, in the order of
// the maps of the game's data, with the rows and the sentence parts as each run printed them.
// usage: node assemble.mjs <out> <run.md>...  (run from the worktree's root, with dist/ built)
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const { MAPS } = await import(
  pathToFileURL(resolve("dist/browser/sim/data/maps.js")).href
);
const names = Object.values(MAPS).map((map) => map.name);

const [out, ...files] = process.argv.slice(2);
const rows = new Map();
const openers = new Map();
const parts = new Map();
let rowsHeader;
let openersHeader;
let sentenceStart;

const put = (target, name, value, file) => {
  if (!names.includes(name)) throw new Error(`${file}: unknown map ${name}`);
  if (!target.has(name)) target.set(name, { file, values: [] });
  const entry = target.get(name);
  if (entry.file !== file) throw new Error(`${name} stands in two runs`);
  entry.values.push(value);
};

for (const file of files) {
  const blocks = readFileSync(file, "utf8").trim().split("\n\n");
  const tables = blocks.filter((block) => block.startsWith("| "));
  const sentence = blocks.find((block) => block.startsWith("Each map was"));
  if (tables.length !== 2 || !sentence)
    throw new Error(`${file}: expected two tables and a sentence`);
  const [first, second] = tables.map((table) => table.split("\n"));
  rowsHeader ??= first.slice(0, 2).join("\n");
  openersHeader ??= second.slice(0, 2).join("\n");
  if (rowsHeader !== first.slice(0, 2).join("\n"))
    throw new Error(`${file}: another header of the first table`);
  if (openersHeader !== second.slice(0, 2).join("\n"))
    throw new Error(`${file}: another header of the second table`);
  for (const line of first.slice(2)) put(rows, line.split(" | ")[0].slice(2), line, file);
  for (const line of second.slice(2)) put(openers, line.split(" | ")[0].slice(2), line, file);
  const marker = "solved maps (";
  const found = sentence.indexOf(marker);
  if (found < 0) throw new Error(`${file}: no list of stocks in the sentence`);
  const open = found + marker.length - 1;
  sentenceStart ??= sentence.slice(0, open);
  const inner = sentence.slice(open + 1, sentence.lastIndexOf(")"));
  for (const part of inner.split("; "))
    put(parts, part.slice(0, part.indexOf(": ")), part, file);
}

const ordered = (target) => {
  const missing = names.filter((name) => !target.has(name));
  if (missing.length > 0) throw new Error(`missing maps: ${missing.join(", ")}`);
  return names.flatMap((name) => target.get(name).values);
};

const text = [
  [rowsHeader, ...ordered(rows)].join("\n"),
  `${sentenceStart}(${ordered(parts).join("; ")}).`,
  [openersHeader, ...ordered(openers)].join("\n"),
].join("\n\n");
writeFileSync(out, `${text}\n`);
console.log(`rows ${ordered(rows).length} maps ${ordered(openers).length}`);
