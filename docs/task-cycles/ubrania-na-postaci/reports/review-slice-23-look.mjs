// Probe of review 23. Run from .runs/review-slice-23/: ./wt is a built checkout of 449fc87e, ./old-*.png the
// craftsman-leather-tunic pictures of fcf257eb. Writes before/after pairs and prints the silhouette tops.
import { readPicture, writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
const base = "./wt/dist/browser/";
const { ARCHETYPE_FIGURES } = await import(base + "sim/data/figures.js");
const { SCENE_MAGES } = await import(base + "sim/data/scene.js");
const { figureLayers } = await import(base + "view/scene-figure.js");
const { dressOf, readyFrame } = await import(base + "view/worn-layers.js");
const { playedMovements } = await import(base + "view/scene-movement.js");
const { MOVEMENTS, PLAYS } = await import(base + "sim/data/movements.js");
const { THINGS } = await import(base + "sim/data/held-things.js");
const cache = new Map();
const pic = (f, old) => { const k = (old && f.includes("leather") ? "old-" : "wt/assets/sprites/") + f; if (!cache.has(k)) cache.set(k, readPicture(k)); return cache.get(k); };
function lay(cells, old) {
  const W = 96, H = 80; const data = new Uint8Array(W * H * 4);
  for (const { picture, cell, x, y, turns, mirrored } of cells) {
    const { width: w, height: h, frames } = picture; const s = pic(picture.file, old);
    const L = (cell % frames) * w, T = Math.floor(cell / frames) * h;
    for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) {
      const at = ((T + r) * s.width + L + c) * 4; if (!s.data[at + 3]) continue;
      const mx = mirrored ? w - 1 - c : c;
      const [tx, ty] = [[mx, r], [r, w - 1 - mx], [w - 1 - mx, h - 1 - r], [h - 1 - r, mx]][turns];
      const X = x + tx + 16, Y = y + ty + 16; if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
      data.set(s.data.subarray(at, at + 4), (Y * W + X) * 4);
    }
  }
  return data;
}
const fig = ARCHETYPE_FIGURES.craftsman; const dress = dressOf("craftsman", { torso: "leatherTunic" });
const poses = [];
for (const m of ["idle", "run", "death"]) for (let i = 0; i < SCENE_MAGES.craftsman[m].frames; i++)
  poses.push({ name: `${m} ${i}`, cells: readyFrame(dress, SCENE_MAGES.craftsman[m].first + i, false) });
const seen = new Set();
for (const p of playedMovements(MOVEMENTS, PLAYS, THINGS)) p.movement.images.forEach((im, i) => {
  const key = JSON.stringify([im.parts, im.order]); if (seen.has(key)) return; seen.add(key);
  poses.push({ name: `${p.id} ${i}`, cells: figureLayers(fig, im, p.held, THINGS, "right", dress) });
});
const changed = poses.map((p) => { const a = lay(p.cells, true), b = lay(p.cells, false); let n = 0; for (let i = 0; i < a.length; i += 4) if ([0,1,2,3].some((k) => a[i+k] !== b[i+k])) n++; return { ...p, a, b, n }; });
console.log("poses", poses.length, "changed", changed.filter((p) => p.n).length, "max px", Math.max(...changed.map((p) => p.n)));
const S = 12, CW = 48, CH = 48, PAIRS = 2;
const pick = changed.filter((p) => ["death 6", "death 7", "run 2", "idle 0"].includes(p.name));
for (let page = 0; page * 24 < pick.length; page++) {
  const part = pick.slice(page * 24, page * 24 + 24);
  const width = CW * 2 * PAIRS * S, height = CH * S * Math.ceil(part.length / PAIRS); const data = new Uint8Array(width * height * 4);
  part.forEach((p, n) => [p.a, p.b].forEach((img, side) => {
    for (let y = 0; y < CH * S; y++) for (let x = 0; x < CW * S; x++) {
      const at = ((Math.floor(y / S) + 32) * 96 + Math.floor(x / S) + 24) * 4;
      const px = img[at + 3] ? img.subarray(at, at + 4) : side ? [190, 215, 190, 255] : [215, 215, 225, 255];
      data.set(px, ((Math.floor(n / PAIRS) * CH * S + y) * width + ((n % PAIRS) * 2 + side) * CW * S + x) * 4);
    }
  }));
  writePicture(`zoom-${page}.png`, { width, height, data });
  console.log(page, part.map((p) => `${p.name}(${p.n})`).join(" | "));
}
// Top opaque row of each column, before and after, in the lying frames.
for (const p of changed.filter((q) => ["death 6", "death 7"].includes(q.name))) for (const [n, img] of [["before", p.a], ["after", p.b]]) {
  const tops = []; for (let x = 0; x < 96; x++) for (let y = 0; y < 80; y++) if (img[(y * 96 + x) * 4 + 3]) { tops.push(`${x}:${y}`); break; }
  console.log(p.name, n, tops.join(" "));
}
