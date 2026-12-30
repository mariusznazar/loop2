import { journeyTile } from "./dist/browser/sim/journey-tiles.js";
let all = 0; const N = 20000;
for (let s = 0; s < N; s++) { const seed = (s * 2654435761) >>> 0, an = ((s * 0.6180339887) % 1) * 2 * Math.PI, l = new Set();
for (let k = 0; k <= 26; k++) { const x = k * Math.cos(an), y = k * Math.sin(an), r = Math.round(y / (Math.sqrt(3) / 2)); l.add(journeyTile(seed, { q: Math.round(x - r / 2), r }).land); }
if (l.size === 3) all++; } console.log(all / N * 100);