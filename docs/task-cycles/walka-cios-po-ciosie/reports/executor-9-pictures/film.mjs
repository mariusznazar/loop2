// Lays the pictures of the data on the scene beside the caster in its movement, one column per 50 ms.
// node film.mjs OUT SCALE GROUND CREATURE CHARACTER spells|flash|signs
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { MOVEMENTS } from "../../dist/browser/sim/data/movements.js";
import { SCENE_CREATURES, SCENE_FIGHT } from "../../dist/browser/sim/data/scene.js";
import { SPELL_PICTURES, EFFECT_SIGNS } from "../../dist/browser/sim/data/fight-effects.js";
import { FIGHT_PLAYS } from "../../dist/browser/sim/data/movements-fight.js";
import { figureLayers } from "../../dist/browser/view/scene-figure.js";
import { movementImage, movementLength } from "../../dist/browser/view/scene-movement.js";
import { opaqueBox, crop, readPicture, writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
const [out, scale, ground, creature, character, mode] = process.argv.slice(2);
const SCALE = Number(scale);
const cache = new Map();
const load = (f) => cache.get(f) ?? (cache.set(f, readPicture(`assets/sprites/${f}`)), cache.get(f));
const sheet = SCENE_CREATURES[creature].idle, sink = SCENE_FIGHT.sink[creature];
const box = opaqueBox(crop(load(sheet.file), 0, 0, sheet.width, sheet.height, sheet.file));
const scene = load(ground);
const [CW, CH, X0, Y0, LINE, MID] = [128, 80, 130, 66, 136, 162];
const creatureLeft = MID - 32 + 44 + 2;
const body = { x: creatureLeft + box.left, w: box.right - box.left, h: sheet.height - sink - box.top };
const frame = (draw) => {
  const data = crop(scene, X0, Y0, CW, CH, "scene").data.slice();
  const lay = ({ picture, cell, x, y, turns = 0, mirrored = false }) => {
    const src = load(picture.file), { width: w, height: h } = picture;
    for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) {
      const from = (py * src.width + cell * w + px) * 4;
      if (src.data[from + 3] === 0) continue;
      const mx = mirrored ? w - 1 - px : px;
      const [tx, ty] = [ [mx, py], [py, w - 1 - mx], [w - 1 - mx, h - 1 - py], [h - 1 - py, mx] ][turns];
      const dx = Math.round(x) + tx - X0, dy = Math.round(y) + ty - Y0;
      if (dx >= 0 && dy >= 0 && dx < CW && dy < CH) data.set(src.data.subarray(from, from + 4), (dy * CW + dx) * 4);
    }
  };
  draw(lay);
  return data;
};
const beast = (lay) => lay({ picture: sheet, cell: 0, x: creatureLeft, y: LINE + sink - sheet.height });
const figure = ARCHETYPE_FIGURES[character];
const caster = (lay, image) => figureLayers(figure, image, {}, {}, "right").forEach((l) => lay({ ...l, x: MID - 32 + l.x, y: LINE + figure.sink - 64 + l.y }));
const spellPoint = ({ forward, up }, p) => ({ x: MID + forward + p.way * (body.x + body.w / 2 - MID - forward), y: LINE - up - p.way * (p.up * body.h - up) });
const put = (lay, row, image, p) => lay({ picture: row.picture, cell: image.cell, x: p.x - row.anchor.x, y: p.y - row.anchor.y });
const rows = [];
if (mode === "signs")
  rows.push(...Object.values(EFFECT_SIGNS).map((row) => row.images.map((image) => frame((lay) => {
    beast(lay);
    put(lay, row, image, { x: body.x + image.place.along * body.w, y: LINE - image.place.up * body.h });
  }))));
else
  for (const [id, { castFrom, steady, flash }] of Object.entries(SPELL_PICTURES)) {
    const movement = MOVEMENTS[FIGHT_PLAYS[id].movements];
    const times = mode === "stills" ? [null] : [0, 1, 2, 3, 4, 5, 6, 7].map((n) => n * 50);
    rows.push(times.map((t) => frame((lay) => {
      beast(lay); caster(lay, movementImage(movement, t));
      const s = movementImage(steady, t); put(lay, steady, s, spellPoint(castFrom, s.place));
      const ft = t === null ? -1 : t - flash.startsAtMs;
      if (mode === "flash" && ft >= 0 && ft < movementLength(flash)) { const f = movementImage(flash, ft); put(lay, flash, f, spellPoint(castFrom, f.place)); }
    })));
  }
const cols = Math.max(...rows.map((r) => r.length)), [W, H] = [cols * CW, rows.length * CH];
const big = new Uint8Array(W * H * 4 * SCALE * SCALE);
for (let y = 0; y < H * SCALE; y++) for (let x = 0; x < W * SCALE; x++) {
  const sx = Math.floor(x / SCALE), sy = Math.floor(y / SCALE);
  const cell = rows[Math.floor(sy / CH)][Math.floor(sx / CW)];
  const at = ((sy % CH) * CW + (sx % CW)) * 4;
  big.set(cell ? cell.subarray(at, at + 4) : [40, 40, 40, 255], (y * W * SCALE + x) * 4);
}
writePicture(out, { width: W * SCALE, height: H * SCALE, data: big });
