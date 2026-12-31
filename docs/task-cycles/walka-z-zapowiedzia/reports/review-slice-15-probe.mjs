// Where the sign of a move stands against each creature, and whether a place above the stars would do.
// Run from the root of a built checkout of 86d73760f: node <this file>
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const load = (path) => import(pathToFileURL(resolve(path)).href);
const { CREATURE_BOXES } = await load("dist/browser/sim/data/creature-movements.js");
const { EFFECT_SIGNS, MOVE_SIGNS } = await load("dist/browser/sim/data/fight-effects.js");
const { SCENE } = await load("dist/browser/sim/data/scene.js");
const { decodePng } = await load("tests/view/png-pixels.mjs");

const png = decodePng("fight-signs.png");
const cell = (index) => {
  const out = [];
  for (let y = 0; y < 16; y += 1)
    for (let x = 0; x < 28; x += 1)
      if (png.pixels[y][index * 28 + x][3] > 0) out.push([x, y]);
  return out;
};

const covered = (sign, box, place) => {
  const found = [];
  for (const image of sign.images) {
    const at = place ?? image.place;
    const x = Math.round(box.left + at.along * (box.right - box.left));
    const up = Math.round(at.up * (box.bottom - box.top));
    for (const [column, line] of cell(image.cell))
      found.push([x - sign.anchor.x + column, -up - sign.anchor.y + line]);
  }
  return found;
};
const range = (points, i) => [Math.min(...points.map((p) => p[i])), Math.max(...points.map((p) => p[i]))];

for (const [creature, box] of Object.entries(CREATURE_BOXES)) {
  console.log(creature, "box columns", box.left, box.right - 1);
  for (const [label, place] of [["as committed", null], ["above the stars 0.2/1.55", { along: 0.2, up: 1.55 }]])
    for (const [kind, sign] of Object.entries(MOVE_SIGNS)) {
      const own = covered(sign, box, place);
      const keys = new Set(own.map(String));
      const overlaps = Object.entries(EFFECT_SIGNS)
        .filter(([, other]) => covered(other, box).some((p) => keys.has(String(p))))
        .map(([name]) => name);
      const [x0, x1] = range(own, 0);
      const [y0] = range(own, 1);
      const inBox = own.filter(([x]) => x >= box.left && x < box.right).length;
      console.log(" ", label, kind, `columns ${x0}..${x1}`, `pixels over the box's columns ${inBox}/${own.length}`,
        `top line on screen ${SCENE.groundLine + y0}`, `overlaps [${overlaps}]`);
    }
}
