// The staircase of the glow of Otulina: for an ellipse of W x H pixels of the scene and its core at
// 60 % of its radii, each pixel in where its centre lies inside the ellipse. Prints, for the rim and
// the core, the union of centred rectangles that draws each, and an ASCII picture of the result.
// Usage: node staircase.mjs <W> <H>
const [W, H] = process.argv.slice(2).map(Number);
const CORE = 0.6;

function rows(a, b) {
  const widths = [];
  for (let r = 0; r < H; r += 1) {
    const y = r + 0.5 - H / 2;
    let w = 0;
    for (let c = 0; c < W; c += 1) {
      const x = c + 0.5 - W / 2;
      if ((x / a) ** 2 + (y / b) ** 2 <= 1) w += 1;
    }
    widths.push(w);
  }
  return widths;
}

function rects(widths) {
  const distinct = [...new Set(widths.filter((w) => w > 0))].sort((p, q) => q - p);
  return distinct.map((w) => ({ w, h: widths.filter((v) => v >= w).length }));
}

const rim = rows(W / 2, H / 2);
const core = rows((CORE * W) / 2, (CORE * H) / 2);
console.log(`rim rows: ${rim.join(" ")}`);
console.log(`core rows: ${core.join(" ")}`);
console.log(`rim rects (w x h): ${rects(rim).map((r) => `${r.w}x${r.h}`).join(" ")}`);
console.log(`core rects (w x h): ${rects(core).map((r) => `${r.w}x${r.h}`).join(" ")}`);
for (let r = 0; r < H; r += 1) {
  let line = "";
  for (let c = 0; c < W; c += 1) {
    const inRow = (w) => Math.abs(c + 0.5 - W / 2) < w / 2;
    line += inRow(core[r]) ? "#" : inRow(rim[r]) ? "+" : ".";
  }
  console.log(line);
}
