// Rows of each leg seen in every idle frame, as committed and with frames 2 and 3 breathing by shifts
// of the head and arms instead of a lower torso. Argument: the root of a tree of commit 2244c2fe.
import { pathToFileURL } from "node:url";
const root = pathToFileURL(process.argv[2] + "/").href;
const { readFigure } = await import(root + "scripts/mage-materials.mjs");
const { joinFigure } = await import(root + "scripts/mage-sprites.mjs");
const TROUSERS = ["60,63,85", "90,95,124"];
for (const fixed of [false, true]) for (const worn of [ [], ["kaftan"]]) for (const leg of ["nearLeg", "farLeg"]) {
  const figure = readFigure(process.argv[2] + "/assets/sprite-sources/mage-1");
  for (const { layers } of figure.drawings.get(leg).values()) for (const p of Object.values(layers))
    for (let i = 0; i < p.data.length; i += 4) if (p.data[i + 3])
      p.data.set([250, TROUSERS.includes(p.data.slice(i, i + 3).join()) ? 1 : 0, 250], i);
  if (fixed) for (const n of [1, 2]) { const f = figure.sheets.idle[n]; f.base = [32, 56];
    f.parts.nearLeg.shift = f.parts.farLeg.shift = [0, 0];
    f.parts.nearArm.shift = f.parts.farArm.shift = [0, 1]; f.parts.head.shift = [0, n - 1]; }
  const s = joinFigure(figure, worn).sheets.idle, out = [];
  for (let f = 0; f < 4; f++) { let rows = 0, colour = 0; for (let y = 0; y < 64; y++) { let any = false;
    for (let x = 0; x < 64; x++) { const i = (y * s.width + f * 64 + x) * 4; if (s.data[i] === 250 && s.data[i + 2] === 250) { any = true; colour += s.data[i + 1]; } } rows += any; }
    out.push(`${rows} rows (${colour} trouser px)`); }
  console.log(fixed ? "shifts instead:" : "committed:", worn[0] ?? "plain", leg, out.join(", "));
}
