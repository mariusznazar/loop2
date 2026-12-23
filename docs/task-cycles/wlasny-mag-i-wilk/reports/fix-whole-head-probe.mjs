// usage, from the root of the worktree: node <this file> LABEL SHEET FRAME OUT spec... : joins variants of one frame; a spec is JSON {part: [drawing,turns,dx,dy]}
import { join } from "node:path";
import { pathToFileURL } from "node:url";
const load = (p) => import(pathToFileURL(join(process.cwd(), p)).href);
const { writePicture, crop, opaqueBox } = await load(".claude/skills/loop2-scene-art/image.mjs");
const { readFigure } = await load("scripts/mage-materials.mjs");
const { joinFigure } = await load("scripts/mage-sprites.mjs");
const [label, name, n, out, ...specs] = process.argv.slice(2);
const figure = readFigure(`assets/sprite-sources/mage-${label}`);
const pics = specs.map((spec) => {
  const frame = structuredClone(figure.sheets[name][n - 1]);
  for (const [part, [drawing, turns = 0, dx = 0, dy = 0]] of Object.entries(JSON.parse(spec))) frame.parts[part] = { drawing, turns, shift: [dx, dy] };
  const one = (worn) => joinFigure({ ...figure, sheets: { [name]: [frame] } }, worn).sheets[name];
  frame.base = [frame.base[0], 44];
  const bottom = Math.max(...[ [], ["kaftan"]].map((w) => opaqueBox(one(w)).bottom));
  frame.base[1] += 64 - bottom;
  const s = one([]), b = opaqueBox(s);
  console.log(spec, "height", b.bottom - b.top, "width", b.right - b.left, "x", b.left, b.right - 1, "base", frame.base.join());
  return s;
});
const s = 6, w = 64 * pics.length, o = { width: w * s, height: 44 * s, data: new Uint8Array(w * 44 * s * s * 4) };
for (let y = 0; y < 44 * s; y++) for (let x = 0; x < w * s; x++) {
  const px = Math.floor(x / s), p = pics[Math.floor(px / 64)], q = ((Math.floor(y / s) + 20) * 64 + (px % 64)) * 4;
  o.data.set(p.data[q + 3] ? p.data.slice(q, q + 4) : px % 64 === 0 ? [60, 80, 80, 255] : [95, 127, 120, 255], (y * w * s + x) * 4);
}
writePicture(out, o);
