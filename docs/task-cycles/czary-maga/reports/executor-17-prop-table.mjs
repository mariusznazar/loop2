// For each prop the mage stands at: each colour of the prop's sprite, one pixel of it inside the glow, the colour
// there without the glow and with it, and the ratio between the two. Both shots are of the built game.
import { readPicture, hex } from "../../.claude/skills/loop2-scene-art/image.mjs";
import { contrast } from "../../.claude/skills/loop2-scene-art/colour.mjs";
const SETS = [
  ["stick", 42, "assets/sprites/sticks.png", 80, 119],
  ["berry", 224, "assets/sprites/berry-bush.png", 252, 95],
  ["moss", 32, "assets/sprites/moss.png", 40, 119],
  ["fire", 80, "assets/sprites/fire.png", 124, 100],
];
const rgb = (p, x, y) => { const i = (y * p.width + x) * 4; return [p.data[i], p.data[i + 1], p.data[i + 2]]; };
const lines = [];
for (const size of [672, 336]) {
  const k = size / 336;
  for (const [mode, mageAt, sprite, ox, oy] of SETS) {
    const sp = readPicture(sprite);
    const g = readPicture(`.runs/executor-17/shots/${mode}-${size}-glow.png`);
    const b = readPicture(`.runs/executor-17/shots/${mode}-${size}-bare.png`);
    const cx = mageAt + 32.5, cy = 120;
    // every opaque pixel of the sprite inside the glow and outside the figure's box, grouped by the sprite's colour
    const groups = new Map();
    for (let y = 0; y < sp.height; y++) for (let x = 0; x < sp.width; x++) {
      const i = (y * sp.width + x) * 4; if (sp.data[i + 3] !== 255) continue;
      const sx = ox + x, sy = oy + y;
      const d = Math.hypot((sx + 0.5 - cx) / 26, (sy + 0.5 - cy) / 28);
      if (d >= 1) continue;
      if (sx >= mageAt + 20 && sx <= mageAt + 45 && sy >= 104) continue;
      const c = "#" + [0, 1, 2].map((q) => sp.data[i + q].toString(16).padStart(2, "0")).join("");
      const px = Math.floor((sx + 0.5) * k), py = Math.floor((sy + 0.5) * k);
      const cb = rgb(b, px, py), cg = rgb(g, px, py);
      const band = d < 0.6 ? "core" : "rim";
      const key = `${c} ${band}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push({ r: contrast(cb, cg), cb, cg, sx, sy });
    }
    for (const [key, list] of [...groups].sort()) {
      const med = list.sort((a, c) => a.r - c.r)[Math.floor(list.length / 2)];
      lines.push(`${size} ${mode.padEnd(5)} sprite colour ${key.padEnd(13)} ${String(list.length).padStart(3)} px: without glow ${hex(med.cb)}, with glow ${hex(med.cg)}, ratio ${med.r.toFixed(2)}:1 (range ${list[0].r.toFixed(2)}..${list[list.length - 1].r.toFixed(2)})`);
    }
  }
}
console.log(lines.join("\n"));
