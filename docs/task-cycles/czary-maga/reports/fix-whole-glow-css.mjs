// Prints the mask layers of the glow of Otulina for an ellipse of W x H pixels of the scene: the core's
// centred rectangles, then the layer that brings the rim to its share, then the rim's rectangles.
// Usage: node glow-css.mjs <W> <H>
const [W, H] = process.argv.slice(2).map(Number);
const CORE = 0.6;

function widths(a, b) {
  const out = [];
  for (let r = 0; r < H; r += 1) {
    const y = r + 0.5 - H / 2;
    let w = 0;
    for (let c = 0; c < W; c += 1) {
      const x = c + 0.5 - W / 2;
      if ((x / a) ** 2 + (y / b) ** 2 <= 1) w += 1;
    }
    out.push(w);
  }
  return out;
}

function rects(rows) {
  const distinct = [...new Set(rows.filter((w) => w > 0))].sort((p, q) => q - p);
  return distinct.map((w) => ({ w, h: rows.filter((v) => v >= w).length }));
}

const layer = ({ w, h }) =>
  `    var(--glow-solid) center / calc(100% * ${w} / ${W}) calc(100% * ${h} / ${H}) no-repeat`;
const core = rects(widths((CORE * W) / 2, (CORE * H) / 2));
const rim = rects(widths(W / 2, H / 2));
const lines = [
  ...core.map(layer),
  "    var(--glow-rim-share) intersect",
  ...rim.map(layer),
];
console.log(`  mask:\n${lines.join(",\n")};`);
