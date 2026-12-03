// Names every row of a map that differs between an earlier table file of the mode progression and a
// new one: the rows of the first table (map and label), of the second table (map) and the parts of
// the sentence on the stocks. usage: node compare.mjs <earlier.md> <new.md> <out.txt>
import { readFileSync, writeFileSync } from "node:fs";

const [earlier, next, out] = process.argv.slice(2);
const read = (file) => {
  const blocks = readFileSync(file, "utf8").replaceAll("\r\n", "\n").trim().split("\n\n");
  const tables = blocks.filter((block) => block.startsWith("| ")).map((b) => b.split("\n").slice(2));
  const keyed = new Map();
  tables.forEach((rows, index) => {
    for (const line of rows) {
      const cells = line.split(" | ");
      const name = cells[0].slice(2);
      const key = index === 1 ? `second ${name}` : `table${index + 1} ${name} ${cells[1]}`;
      keyed.set(key, line);
    }
  });
  const sentence = blocks.find((block) => block.startsWith("Each map was measured with the practice"));
  if (sentence) {
    const inner = sentence.slice(sentence.indexOf("solved maps (") + 13, sentence.lastIndexOf(")"));
    for (const part of inner.split("; ")) keyed.set(`stock ${part.slice(0, part.indexOf(": "))}`, part);
  }
  for (const block of blocks.filter((b) => b.startsWith("Each map of the last table")))
    keyed.set("sentence of the comparison", block);
  return keyed;
};
const a = read(earlier);
const b = read(next);
const lines = [];
let same = 0;
for (const [key, line] of b) {
  if (!a.has(key)) continue;
  if (a.get(key) === line) same += 1;
  else lines.push(`CHANGED ${key}\n  was ${a.get(key)}\n  now ${line}`);
}
for (const key of b.keys()) if (!a.has(key)) lines.push(`ONLY NEW ${key}: ${b.get(key)}`);
const maps = new Set([...b.keys()].filter((k) => k.startsWith("second ")).map((k) => k.slice(7)));
for (const key of a.keys())
  if (!b.has(key) && [...maps].some((m) => key.includes(m))) lines.push(`ONLY EARLIER ${key}`);
writeFileSync(out, `${lines.join("\n")}\nunchanged entries: ${same}; changed or one-sided: ${lines.length}\n`);
console.log(`unchanged: ${same}; changed or one-sided: ${lines.length}`);
