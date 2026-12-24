import fs from "node:fs";
import { figureLayers } from "../../dist/browser/view/scene-figure.js";
import { ARCHETYPE_FIGURES, THINGS } from "../../dist/browser/sim/data/figures.js";
import { BRANCH_MOVEMENTS as M } from "../../dist/browser/sim/data/movements-branches.js";
const out = [];
for (const [who, f] of Object.entries(ARCHETYPE_FIGURES)) for (const [name, m] of Object.entries(M)) m.images.forEach((im, i) =>
  out.push({ who, name, i, ground: f.frame.height - f.sink, frame: f.frame, layers: figureLayers(f, im, Object.fromEntries(Object.entries(m.holds).filter(([, t]) => t)), THINGS, "right") }));
fs.writeFileSync(new URL("layers.json", import.meta.url), JSON.stringify(out));
console.log(out.length, out.filter((o) => !o.layers).length, JSON.stringify(out[0].layers[0]));
