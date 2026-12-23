// Run from the worktree's root after a build: each pixel of a card the stage draws for a layer shows
// the pixel of the cell that scene-figure places there, for all four turns, mirrored and not.
import { Scene } from "three";
import { addThings } from "../../../../dist/browser/view/stage-things.js";

const W = 5, H = 3, frames = 3, cell = 2;
const picture = { file: "p.png", width: W, height: H, frames };
const pictures = new Map([ ["/sprites/p.png", { width: W, height: H }] ]);
let wrong = 0, checked = 0;
for (const turns of [0, 1, 2, 3])
  for (const mirrored of [false, true]) {
    const scene = new Scene();
    const stage = addThings(scene, { pictures, look: {} });
    const layers = [{ picture, cell, x: 0, y: 0, turns, mirrored }];
    stage.show({ things: [{ x: 0, y: 136, faces: "right", width: 8, height: 8, sink: 0, layers }], character: null, glow: null }, 1);
    let mesh;
    scene.traverse((o) => { if (o.isMesh) mesh = o; });
    const at = mesh.geometry.getAttribute("position");
    const uv = mesh.geometry.getAttribute("uv");
    const corner = (right, top) => {
      for (let i = 0; i < 4; i++)
        if (at.getX(i) * mesh.scale.x > 0 === right && at.getY(i) * mesh.scale.y > 0 === top)
          return [uv.getX(i), uv.getY(i)];
    };
    const [tl, tr, bl] = [corner(false, true), corner(true, true), corner(false, false)];
    // The forward rule of setCell in scene-figure.ts, written out again.
    for (let y = 0; y < H; y++)
      for (let px = 0; px < W; px++) {
        const x = mirrored ? W - 1 - px : px;
        const to = [[x, y], [y, W - 1 - x], [W - 1 - x, H - 1 - y], [H - 1 - y, x]][turns];
        const [cw, ch] = turns % 2 ? [H, W] : [W, H];
        const s = (to[0] + 0.5) / cw, t = (to[1] + 0.5) / ch;
        const u = tl[0] + s * (tr[0] - tl[0]) + t * (bl[0] - tl[0]);
        const v = tl[1] + s * (tr[1] - tl[1]) + t * (bl[1] - tl[1]);
        const got = [Math.floor(u * frames * W) - cell * W, Math.floor((1 - v) * H)];
        checked++;
        if (got[0] !== px || got[1] !== y) wrong++;
      }
  }
console.log({ checked, wrong });
