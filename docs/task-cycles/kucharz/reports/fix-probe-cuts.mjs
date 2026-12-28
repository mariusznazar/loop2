const { readPicture, pixelAt } = await import("../../../../.claude/skills/loop2-scene-art/image.mjs");
const { readdirSync } = await import("node:fs");
const dir = new URL("../../../../assets/sprites/", import.meta.url);
const res = {};
for (const file of readdirSync(dir)) {
  const m = /^(mage|cook|craftsman)-(.+)\.png$/.exec(file);
  if (!m || m[2].endsWith("-parts")) continue;
  const p = readPicture(new URL(file, dir).pathname.slice(1));
  for (let at = 0; at < p.width * p.height; at++) {
    const x = at % p.width;
    if (!p.data[at * 4 + 3]) continue;
    const c = Math.floor(x / 64);
    const motion = c < 4 ? "idle" : c < 10 ? "run" : "death";
    for (const [way, left] of [["plain", x % 64], ["mirrored", 63 - (x % 64)]]) {
      const k = `${m[1]} ${motion} ${way}`;
      if (!(k in res) || left < res[k].left) res[k] = { left, layer: m[2], column: c };
    }
  }
}
for (const [k, v] of Object.entries(res).sort()) console.log(k, v.left, "cut at -14:", Math.max(0, 14 - v.left), v.layer, v.column);
