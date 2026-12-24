// Each new row of the wolf as its images laid beside each other, moved as the row moves them.
import { CREATURE_MOVEMENTS } from "../../dist/browser/sim/data/creature-movements.js";
import { readPicture, writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
const rows = ["bite", "biteHeldOff", "dodge", "hurt", "lostTurn", "threat", "balanceLost"];
const scale = 3, cw = 80, ch = 40;
const files = {};
const out = { width: cw * 4 * scale, height: ch * rows.length * scale };
const px = Buffer.alloc(out.width * out.height * 4);
for (let i = 0; i < px.length; i += 4) px.set([186, 200, 230, 255], i);
const colours = new Set(), known = new Set();
const pic = (s) => (files[s] ??= readPicture(`assets/sprites/wolf-${s}.png`));
console.log(Object.keys(pic("idle")));
const data = (p) => p.data ?? p.pixels ?? p.rgba;
for (const s of ["idle", "run", "bite", "death", "poses"]) { const d = data(pic(s));
  for (let i = 0; i < d.length; i += 4) if (d[i + 3]) (s === "poses" ? colours : known).add([d[i], d[i + 1], d[i + 2] ].join());
  else if (s === "poses" && d[i + 3] !== 0) throw 1; }
console.log("colours of the poses", colours.size, "not in the other sheets", [...colours].filter((c) => !known.has(c)));
rows.forEach((id, r) => CREATURE_MOVEMENTS.wolf[id].images.forEach(({ sheet, frame, shift }, n) => {
  const p = pic(sheet), d = data(p);
  for (let y = 0; y < 32; y++) for (let x = 0; x < 64; x++) {
    const i = (y * p.width + frame * 64 + x) * 4; if (!d[i + 3]) continue;
    const X = n * cw + 10 + x - (shift?.forward ?? 0), Y = r * ch + 6 + y - (shift?.up ?? 0);
    for (let a = 0; a < scale; a++) for (let b = 0; b < scale; b++) px.set(d.subarray(i, i + 4), ((Y * scale + b) * out.width + X * scale + a) * 4);
  }
}));
const key = pic("idle").data ? "data" : pic("idle").pixels ? "pixels" : "rgba";
writePicture(".runs/executor-4/strip.png", { ...out, [key]: px });
