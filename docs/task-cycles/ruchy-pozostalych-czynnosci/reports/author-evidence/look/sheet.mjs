// node sheet.mjs <right|left> <still?> ids... : draws every image of each movement on both characters
import { buildSync } from "esbuild";
import { readPicture, writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
import { writeFileSync } from "node:fs";
writeFileSync(".runs/author/entry.ts", `export * from "../../src/browser/sim/data/movements.js";export * from "../../src/browser/sim/data/figures.js";export * from "../../src/browser/view/scene-movement.js";export * from "../../src/browser/view/scene-figure.js";export * from "../../src/browser/sim/data/actions.js";export * from "../../src/browser/sim/data/scene.js";`);
buildSync({ entryPoints: [".runs/author/entry.ts"], bundle: true, format: "esm", outfile: ".runs/author/game.mjs", platform: "neutral" });
export const G = await import("./game.mjs");
const files = new Map();
const pic = (f) => files.get(f) ?? files.set(f, readPicture(`assets/sprites/${f}`)).get(f);
export const canvas = (width, height, [r, g, b]) => {
  const data = new Uint8Array(width * height * 4);
  for (let i = 0; i < data.length; i += 4) data.set([r, g, b, 255], i);
  return { width, height, data };
};
export const cellPixels = (p, cell, turns = 0, mirrored = false) => {
  const src = pic(p.file), { width: w, height: h } = p, out = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const o = (y * src.width + x + cell * w) * 4;
    if (src.data[o + 3] === 0) continue;
    const mx = mirrored ? w - 1 - x : x;
    const [tx, ty] = [[mx, y], [y, w - 1 - mx], [w - 1 - mx, h - 1 - y], [h - 1 - y, mx]][turns];
    out.push([tx, ty, src.data[o], src.data[o + 1], src.data[o + 2]]);
  }
  return out;
};
export const put = (c, px, x0, y0, s) => {
  for (const [x, y, r, g, b] of px) for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) {
    const X = (x0 + x) * s + i, Y = (y0 + y) * s + j;
    if (X >= 0 && Y >= 0 && X < c.width && Y < c.height) c.data.set([r, g, b, 255], (Y * c.width + X) * 4);
  }
};
export const drawFigure = (c, figure, img, held, faces, x, y, s) => {
  for (const l of G.figureLayers(figure, img, held, G.THINGS, faces))
    put(c, cellPixels(l.picture, l.cell, l.turns, l.mirrored), x + l.x, y + l.y, s);
};
export const choice = (kind, target = null, phase = "place") => G.chooseMovement(G.MOVEMENTS, G.PLAYS, { kind, target }, phase, () => false);
if (process.argv[1].endsWith("sheet.mjs")) {
  const [faces, ...ids] = process.argv.slice(2);
  const s = +(process.env.S ?? 3), W = 72, H = 58;
  const c = canvas(W * 5 * 2 * s, H * ids.length * s, [214, 224, 236]);
  ids.forEach((id, row) => {
    const [kind, target] = id.split(":");
    const { movement, held } = choice(kind, target ?? null);
    Object.values(G.ARCHETYPE_FIGURES).forEach((f, a) => movement.images.forEach((img, i) =>
      drawFigure(c, f, img, held, faces, (a * 5 + i) * W + 2, row * H - 8, s)));
  });
  writePicture(".runs/author/sheet.png", c);
}
