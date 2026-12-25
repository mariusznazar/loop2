// Kept from slice 8. Run from the repository root as a copy at .runs/<dir>/cover.mjs, so that its imports resolve.
// Bare leg the start clothes hide and the leggings leave bare; hat-only pixels; the head above the cap.
import { readFigure } from "../../scripts/mage-materials.mjs";
for (const c of ["mage", "craftsman"]) {
  const f = readFigure(`assets/sprite-sources/${c}`);
  const on = (p, x, y) => p.data[(y * p.width + x) * 4 + 3] !== 0;
  for (const part of ["farLeg", "nearLeg", "head"]) for (const [d, { layers: l }] of f.drawings.get(part)) {
    const worn = part === "head" ? l["fiber-cap"] : l["fiber-leggings"]; let bare = 0, above = 0, n = 0, lone = 0;
    for (let x = 0; x < 48; x++) { let top = false; for (let y = 0; y < 48; y++) { const w = on(worn, x, y); n += w; if (w) { top = true; if (![[1,0],[-1,0],[0,1],[0,-1]].some(([a, b]) => on(worn, x + a, y + b))) lone++; } if (on(l.start, x, y) && on(l.body, x, y) && !w) bare++; if (on(l.body, x, y) && !top) above++; } }
    console.log(c, part, d, "filled", n, "body the start hides and the item does not", bare, "body above it in its column", above, "lone", lone);
  }
}
