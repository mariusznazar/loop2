// Lays every image of every played movement in each outfit with the view's own functions.
import { mkdirSync } from "node:fs";
import { readPicture, writePicture } from "../../../../.claude/skills/loop2-scene-art/image.mjs";
import { ARCHETYPE_FIGURES } from "../../../../dist/browser/sim/data/figures.js";
import { SCENE_MAGES } from "../../../../dist/browser/sim/data/scene.js";
import { figureLayers } from "../../../../dist/browser/view/scene-figure.js";
import { dressOf, readyFrame } from "../../../../dist/browser/view/worn-layers.js";
import { playedMovements } from "../../../../dist/browser/view/scene-movement.js";
import { MOVEMENTS, PLAYS } from "../../../../dist/browser/sim/data/movements.js";
import { THINGS } from "../../../../dist/browser/sim/data/held-things.js";
export const FULL = { head: "fiberCap", legs: "fiberLeggings", secondHand: "hideShield", back: "hideCarrier" };
export const OUTFITS = {
  start: null, cap: { head: "fiberCap" }, fiber: { torso: "fiberTunic" }, leather: { torso: "leatherTunic" },
  fur: { torso: "furTunic" }, legs: { legs: "fiberLeggings" }, shield: { secondHand: "hideShield" },
  carrier: { back: "hideCarrier" }, fullFiber: { ...FULL, torso: "fiberTunic" },
  fullLeather: { ...FULL, torso: "leatherTunic" }, fullFur: { ...FULL, torso: "furTunic" },
};
const cache = new Map();
const pic = (f) => { if (!cache.has(f)) cache.set(f, readPicture(`assets/sprites/${f}`)); return cache.get(f); };
export function lay(cells, W = 96, H = 80, ox = 16, oy = 16) {
  const data = new Uint8Array(W * H * 4); const owner = new Array(W * H).fill(null);
  for (const { picture, cell, x, y, turns, mirrored } of cells) {
    const { width: w, height: h, frames } = picture; const s = pic(picture.file);
    const L = (cell % frames) * w, T = Math.floor(cell / frames) * h;
    for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) {
      const at = ((T + r) * s.width + L + c) * 4; if (!s.data[at + 3]) continue;
      const mx = mirrored ? w - 1 - c : c;
      const [tx, ty] = [[mx, r], [r, w - 1 - mx], [w - 1 - mx, h - 1 - r], [h - 1 - r, mx]][turns];
      const X = x + tx + ox, Y = y + ty + oy; if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
      data.set(s.data.subarray(at, at + 4), (Y * W + X) * 4); owner[Y * W + X] = picture.file;
    }
  }
  return { width: W, height: H, data, owner };
}
export function posesOf(arch) {
  const fig = ARCHETYPE_FIGURES[arch]; const poses = [];
  for (const m of ["idle", "run", "death"]) for (let i = 0; i < SCENE_MAGES[arch][m].frames; i++)
    poses.push({ name: `${m} ${i}`, cells: (d) => readyFrame(d, SCENE_MAGES[arch][m].first + i, false) });
  const seen = new Set();
  for (const p of playedMovements(MOVEMENTS, PLAYS, THINGS)) p.movement.images.forEach((im, i) => {
    const key = JSON.stringify([im.parts, im.order]); if (seen.has(key)) return; seen.add(key);
    poses.push({ name: `${p.id} ${i}`, im, cells: (d) => figureLayers(fig, im, p.held, THINGS, "right", d) });
  });
  return poses;
}
if (process.argv[1].endsWith("sheet.mjs") && process.argv[2]) {
  mkdirSync(".runs/executor-23/out", { recursive: true });
  const S = 2, PER = +(process.argv[3] ?? 11);
  for (const arch of ["elementalMage", "craftsman"]) {
    const poses = posesOf(arch); console.log(arch, poses.length);
    console.log(poses.map((p, i) => `${Math.floor(i / PER)}.${i % PER} ${p.name}`).join(" | "));
    const W = 60, H = 64, cols = Object.keys(OUTFITS).length;
    for (let n = 0; n * PER < poses.length; n++) {
      const part = poses.slice(n * PER, n * PER + PER);
      const width = W * S * cols, height = H * S * part.length;
      const out = { width, height, data: new Uint8Array(width * height * 4) };
      part.forEach((p, r) => Object.values(OUTFITS).forEach((g, c) => {
        const f = lay(p.cells(dressOf(arch, g)));
        for (let y = 0; y < H * S; y++) for (let x = 0; x < W * S; x++) {
          const at = ((Math.floor(y / S) + 80 - H) * 96 + Math.floor(x / S) + 18) * 4;
          const px = f.data[at + 3] ? f.data.subarray(at, at + 4) : (r + c) % 2 ? [150, 165, 150, 255] : [165, 180, 165, 255];
          out.data.set(px, ((r * H * S + y) * width + c * W * S + x) * 4);
        }
      }));
      writePicture(`.runs/executor-23/out/${process.argv[2]}-${arch}-${n}.png`, out);
    }
  }
}
