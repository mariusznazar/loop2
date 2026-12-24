// Probes of the layout rules on the slice's own layouts, and what lies under the feet and the props.
import {
  SCENE_KINDS,
  SCENE_LAYOUTS,
} from "../../dist/browser/sim/data/scene-landscape.js";
import {
  SCENE,
  SCENE_PROPS,
  SCENE_FIRE,
} from "../../dist/browser/sim/data/scene.js";
import { markRow } from "../../dist/browser/view/scene-depth.js";
import { layoutFaults, landscapeFaults } from "../../tests/view/layout-rules.mjs";
import { decodePng } from "../../tests/view/png-pixels.mjs";

const mine = Object.entries(SCENE_LAYOUTS).filter(([, l]) =>
  ["lair", "deadZone"].includes(l.kind),
);
console.log("faults of the data", landscapeFaults(SCENE_KINDS, SCENE_LAYOUTS).length);
for (const [key, layout] of mine) {
  const kind = SCENE_KINDS[layout.kind];
  const probes = {
    asIs: layout,
    nearThing: { ...layout, things: layout.things.map((t, i) => (i ? t : { ...t, y: 122 })) },
    plaqueInSky: { ...layout, plaques: { ...layout.plaques, left: { x: 2, y: 2 } } },
    outside: { ...layout, things: layout.things.map((t, i) => (i ? t : { ...t, x: 5 })) },
  };
  for (const [name, probe] of Object.entries(probes))
    console.log(key, name, [...new Set(layoutFaults(probe, kind).map((f) => f.rule))].join(",") || "none");
  // Marks under the feet: the columns whose darkest colours (gaps) lie on lines 133 to 136.
  for (const mark of layout.marks) {
    const pixels = decodePng(mark.picture.file).pixels;
    const dark = (x, line) => {
      if (line < mark.far || line >= mark.near) return false;
      const { middle, width, down } = markRow(mark, line);
      const a = (x + 0.5 - (middle - width / 2)) / width;
      if (a < 0 || a >= 1) return false;
      let c = Math.floor(a * mark.picture.width);
      if (mark.mirrored) c = mark.picture.width - 1 - c;
      const p = pixels[Math.floor(down * mark.picture.height)][c];
      return p[3] >= 128 && p[0] + p[1] + p[2] < 150;
    };
    for (let y = Math.floor(mark.far); y < 138 && y < mark.near; y++) {
      const xs = [];
      for (let x = 0; x < SCENE.width; x++) if (dark(x, y + 0.5)) xs.push(x);
      if (xs.length) console.log("  dark", mark.picture.file, "line", y, xs.length, "columns", xs[0], xs.at(-1));
    }
  }
}
for (const [id, s] of Object.entries({ ...SCENE_PROPS, fire: SCENE_FIRE }))
  console.log(id, s.place.x, s.place.x + s.picture.width, "foot", s.place.y, "mageAt", s.mageAt);
