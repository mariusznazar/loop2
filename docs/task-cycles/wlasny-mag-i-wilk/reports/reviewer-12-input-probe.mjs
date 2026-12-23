// Crafted input at `assets/sprite-variants/`, read by the commit's own reader.
// node reviewer-12-input-probe.mjs <copy of the commit> <directory with the wolf's four sheets>
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
const [copy, wolf] = process.argv.slice(2).map((p) => resolve(p));
const load = (name) => import(pathToFileURL(join(copy, "scripts", name)).href);
const { readDrawingVariants } = await load("drawing-variants.mjs");
const { checkPng } = await load("png-check.mjs");
for (const m of ["idle", "run", "bite", "death"]) checkPng(readFileSync(join(wolf, `${m}.png`)), m);
console.log("four committed sheets pass checkPng");
const known = {
  characters: {}, creatures: { wolf: ["idle", "run", "bite", "death"] },
  things: { campfire: ["full", "low"], dust: ["picture"] }, props: [], landscapes: {},
};
const root = join(copy, "assets/sprite-variants");
console.log("committed directory:", readDrawingVariants(root, known).length, "variants");
const good = readFileSync(join(wolf, "idle.png"));
const cases = {
  "plain variant": (d) => {},
  "bytes after the end": (d) => writeFileSync(join(d, "idle.png"), Buffer.concat([good, Buffer.from("<script>")])),
  "cut file": (d) => writeFileSync(join(d, "idle.png"), good.subarray(0, 200)),
  "text as png": (d) => writeFileSync(join(d, "idle.png"), "<svg onload=alert(1)>"),
  "html beside": (d) => writeFileSync(join(d, "x.html"), "x"),
  "frames of 1e9": (d) => writeFileSync(join(d, "variant.json"), '{"frames":{"idle":1000000000}}'),
  "__proto__ in frames": (d) => writeFileSync(join(d, "variant.json"), '{"frames":{"idle":1,"__proto__":2}}'),
  "sink below the frame": (d) => writeFileSync(join(d, "variant.json"), '{"frames":{"idle":1},"sink":99}'),
};
for (const [name, spoil] of Object.entries(cases)) {
  const d = join(root, "creatures/wolf/9");
  mkdirSync(d, { recursive: true });
  writeFileSync(join(d, "idle.png"), good);
  writeFileSync(join(d, "variant.json"), '{"frames":{"idle":1}}');
  spoil(d);
  try { console.log(name, "-> taken,", readDrawingVariants(root, known).length); }
  catch (e) { console.log(name, "-> refused:", e.message.replace(copy, "").slice(0, 150)); }
  rmSync(join(root, "creatures"), { recursive: true });
}
