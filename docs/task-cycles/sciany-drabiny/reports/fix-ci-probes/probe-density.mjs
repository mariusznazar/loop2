import { runOnce } from "../../balance/engine.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { forestBest } from "../../tests/sim/reference-programs.mjs";
const res = MAPS.forest.resources.map((r) => (r.id === "berry" ? { ...r, density: 0.5 } : r));
const restore = applyOverlay({ MAPS: { forest: { resources: res } } });
let r;
try { r = runOnce({ mapId: "forest", program: forestBest, seed: 1 }); } finally { restore(); }
console.log("seed 1 at the old density 0.5:", r.outcome, r.cause ?? "-", r.minute);
console.log("berry density in the data now:", MAPS.forest.resources.find((x) => x.id === "berry").density);
