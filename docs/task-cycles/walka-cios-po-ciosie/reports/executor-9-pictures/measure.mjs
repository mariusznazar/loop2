import { SPELL_PICTURES } from "../../dist/browser/sim/data/fight-effects.js";
import { readPicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
const src = readPicture("assets/sprites/fight-spells.png");
const lin = (v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
const cell = (n) => { const m = new Set(); let l = 0; for (let y = 0; y < 40; y++) for (let x = 0; x < 48; x++) { const i = (y * src.width + n * 48 + x) * 4; if (src.data[i + 3]) { m.add(y * 48 + x); l += 0.2126 * lin(src.data[i]) + 0.7152 * lin(src.data[i + 1]) + 0.0722 * lin(src.data[i + 2]); } } return { m, light: l / m.size }; };
const iou = (a, b) => { const both = [...a].filter((v) => b.has(v)).length; return both / (a.size + b.size - both); };
const rows = Object.entries(SPELL_PICTURES);
for (const [id, r] of rows) console.log(id, ...["steady", "flash"].map((k) => k + " mean light " + r[k].images.map((i) => cell(i.cell).light.toFixed(2)).join(" ") + " px " + r[k].images.map((i) => cell(i.cell).m.size).join(" ")));
rows.forEach(([a, ra], i) => rows.slice(i + 1).forEach(([b, rb]) => console.log(a, b, "most shared silhouette", Math.max(...ra.steady.images.flatMap((x) => rb.steady.images.map((y) => iou(cell(x.cell).m, cell(y.cell).m)))).toFixed(2))));
