import { readPicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
const lum = (c) => c.map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const [outline, fill, ...files] = process.argv.slice(2); const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const o = lum(hex(outline)), f = lum(hex(fill));
for (const file of files) { const p = readPicture(file); let n = 0, a = 0, worst = 99, both = 0;
  for (let y = 0; y < p.height; y++) for (let x = 0; x < p.width; x++) { if (Math.min(x, y, p.width - 1 - x, p.height - 1 - y) >= 16) continue; const l = lum([...p.data.subarray((y * p.width + x) * 4, (y * p.width + x) * 4 + 3)]); n++; const r = ratio(o, l), m = Math.max(r, ratio(f, l)); if (r >= 3) a++; if (m >= 3) both++; worst = Math.min(worst, m); }
  console.log(file, "outline", (100 * a / n).toFixed(1), "either", (100 * both / n).toFixed(1), "worst", worst.toFixed(2)); }
