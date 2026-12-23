// Composes the craftsman by the game's own code from craftsman-parts.png and compares with main's sheets;
// measures each trial image's extent in the frame. Run from the repository root, after a build;
// the optional argument is the compiled trial-movement.js.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const u = (p) => pathToFileURL(process.cwd() + "/" + p).href;
const { ARCHETYPE_FIGURES } = await import(u("dist/browser/sim/data/figures.js"));
const { figureLayers } = await import(u("dist/browser/view/scene-figure.js"));
const { readPicture } = await import(u(".claude/skills/loop2-scene-art/image.mjs"));
const cache = {};
const pic = (f) => (cache[f] ??= readPicture("assets/sprites/" + f));
const compose = (fig, image, faces = "right") => {
  const out = new Map();
  for (const l of figureLayers(fig, image, {}, {}, faces)) {
    const p = pic(l.picture.file), w = l.picture.width, h = l.picture.height;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * p.width + l.cell * w + x) * 4;
      if (!p.data[i + 3]) continue;
      let X = l.mirrored ? w - 1 - x : x, Y = y, s = w;
      for (let t = 0; t < l.turns; t++) [X, Y] = [Y, s - 1 - X];
      out.set(`${l.x + X},${l.y + Y}`, [...p.data.subarray(i, i + 4)].join());
    }
  }
  return out;
};
const mage = ARCHETYPE_FIGURES.craftsman;
const frames = JSON.parse(readFileSync("assets/sprite-sources/craftsman/frames.json", "utf8"));
for (const [sheet, list] of Object.entries(frames)) list.forEach((f, n) => {
  if (Object.values(f.parts).some((m) => m.shift?.some(Boolean))) return console.log(sheet, n + 1, "has part shifts, not comparable");
  const got = compose(mage, { parts: f.parts, ...(f.order ? { order: f.order } : {}) });
  const p = pic(`craftsman-${sheet}.png`), want = new Map();
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
    const i = (y * p.width + n * 64 + x) * 4;
    if (p.data[i + 3]) want.set(`${x},${y}`, [...p.data.subarray(i, i + 4)].join());
  }
  let best = [1e9];
  for (let dx = -12; dx <= 12; dx++) for (let dy = -12; dy <= 12; dy++) {
    let d = 0;
    for (const [k, c] of got) { const [x, y] = k.split(",").map(Number); if (want.get(`${x + dx},${y + dy}`) !== c) d++; }
    d += Math.abs(want.size - got.size);
    if (d < best[0]) best = [d, dx, dy];
  }
  console.log(sheet, n + 1, "differing", best[0], "of", want.size, "at offset", best.slice(1).join());
});
if (process.argv[2]) {
  const { TRIAL } = await import(pathToFileURL(process.argv[2]).href);
  TRIAL.movement.images.forEach((im, n) => {
    for (const [name, fig] of Object.entries(ARCHETYPE_FIGURES)) {
      const bare = { ...im, things: undefined };
      const c = [...compose(fig, bare).keys()].map((k) => k.split(",").map(Number));
      const mirror = compose(fig, bare, "left");
      const xs = c.map((p) => p[0]), ys = c.map((p) => p[1]);
      console.log("trial", n, name, "x", Math.min(...xs), Math.max(...xs), "y", Math.min(...ys), Math.max(...ys), "mirrored equal", c.every(([x, y]) => mirror.has(`${63 - x},${y}`)));
    }
  });
}
