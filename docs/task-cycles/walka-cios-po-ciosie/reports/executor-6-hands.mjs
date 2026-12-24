// Renders each character holding each weapon in six arm positions, to look at faces.
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { THINGS } from "../../dist/browser/sim/data/held-things.js";
import { figureLayers } from "../../dist/browser/view/scene-figure.js";
import { readPicture, writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";

const POSES = [ ["straight", 0], ["slanted", 0], ["straight", 1], ["slanted", 1], ["straight", 2], ["slanted", 2] ];
const [CW, CH, SCALE] = [64, 72, 5];
const cache = new Map();
const load = (f) => cache.get(f) ?? (cache.set(f, readPicture(`assets/sprites/${f}`)), cache.get(f));

for (const [name, figure] of Object.entries(ARCHETYPE_FIGURES)) {
  const ids = Object.keys(THINGS);
  const [W, H] = [CW * POSES.length, CH * ids.length];
  const data = new Uint8Array(W * H * 4).fill(255);
  for (let i = 0; i < W * H; i++) data.set([214, 224, 235, 255], i * 4);
  ids.forEach((id, row) =>
    POSES.forEach(([drawing, turns], col) => {
      const image = {
        parts: {
          torso: { drawing: "upright" }, head: { drawing: "level" },
          nearArm: { drawing, turns }, farArm: { drawing: "straight" },
          nearLeg: { drawing: "straight" }, farLeg: { drawing: "straight" },
        },
        things: { near: { drawing, turns } },
      };
      for (const layer of figureLayers(figure, image, { near: id }, THINGS, "right")) {
        const { picture, cell, x, y, turns: t, mirrored } = layer;
        const { width: w, height: h } = picture;
        const src = load(picture.file);
        for (let py = 0; py < h; py++)
          for (let px = 0; px < w; px++) {
            const at = (py * src.width + cell * w + px) * 4;
            if (src.data[at + 3] === 0) continue;
            const mx = mirrored ? w - 1 - px : px;
            const [tx, ty] = [ [mx, py], [py, w - 1 - mx], [w - 1 - mx, h - 1 - py], [h - 1 - py, mx] ][t];
            const [dx, dy] = [col * CW + x + tx + 0, row * CH + y + ty + 6];
            if (dx < 0 || dy < 0 || dx >= W || dy >= H) continue;
            data.set(src.data.subarray(at, at + 4), (dy * W + dx) * 4);
          }
      }
    }),
  );
  const big = new Uint8Array(W * H * 4 * SCALE * SCALE);
  for (let y = 0; y < H * SCALE; y++)
    for (let x = 0; x < W * SCALE; x++) {
      const from = (Math.floor(y / SCALE) * W + Math.floor(x / SCALE)) * 4;
      big.set(data.subarray(from, from + 4), (y * W * SCALE + x) * 4);
    }
  writePicture(`.runs/executor-6/hands-${name}.png`, { width: W * SCALE, height: H * SCALE, data: big });
}
