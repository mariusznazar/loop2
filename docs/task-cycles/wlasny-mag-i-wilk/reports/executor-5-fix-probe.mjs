// From the worktree's root: node docs/task-cycles/wlasny-mag-i-wilk/reports/executor-5-fix-probe.mjs
// Counts, on the committed materials, what decision 2 asks for as room: rows of each leg seen in the standing frame, space round
// the bare head and behind the bare torso, shifts, frame counts, colours, and the share of pixels equal to today's mage.
import { readFigure } from "../../../../scripts/mage-materials.mjs";
import { joinFigure } from "../../../../scripts/mage-sprites.mjs";
import { opaqueBox, pixelAt, readPicture } from "../../../../.claude/skills/loop2-scene-art/image.mjs";
const dir = "assets/sprite-sources/mage-1", OUTLINE = "21,22,29";
let bad = 0;
const say = (ok, text) => { if (!ok) bad++; console.log(ok ? "ok   " : "FAULT", text); };
const box = (p) => opaqueBox(p);
for (const worn of [ [], ["kaftan"]]) for (const leg of ["nearLeg", "farLeg"]) {
  const figure = readFigure(dir), mark = leg === "nearLeg" ? 250 : 251;
  for (const { layers } of figure.drawings.get(leg).values()) for (const p of Object.values(layers)) for (let i = 0; i < p.data.length; i += 4) if (p.data[i + 3]) p.data.set([mark, 0, mark], i);
  const sheet = joinFigure(figure, worn).sheets.idle;
  for (let f = 0; f < sheet.width / 64; f++) {
  const rows = new Set();
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (String(pixelAt(sheet, f * 64 + x, y)) === `${mark},0,${mark},255`) rows.add(y);
  say(rows.size >= 5, `${leg} standing frame ${f + 1}, worn [${worn}]: ${rows.size} rows seen, ${Math.min(...rows)}-${Math.max(...rows)}`); }
}
const figure = readFigure(dir);
for (const [name, d] of figure.drawings.get("head")) { const b = box(d.layers.body); say(Math.min(b.left, b.top, 48 - b.right, 48 - b.bottom) >= 4, `head ${name}: space left ${b.left}, top ${b.top}, right ${48 - b.right}, bottom ${48 - b.bottom}`); }
for (const [name, d] of figure.drawings.get("torso")) say(box(d.layers.body).left >= 8, `torso ${name}: space behind ${box(d.layers.body).left}`);
for (const [part, drawings] of figure.drawings) console.log("     ", part, [...drawings.keys()].join(" "));
const used = new Set(Object.values(figure.sheets).flat().flatMap((f) => Object.entries(f.parts).map(([p, m]) => `${p} ${m.drawing}`)));
console.log("      unused by the four sheets:", [...figure.drawings].flatMap(([p, d]) => [...d.keys()].map((n) => `${p} ${n}`)).filter((k) => !used.has(k)).join(", ") || "none");
say(String(Object.values(figure.sheets).map((f) => f.length)) === "4,6,4,6", "frame counts 4, 6, 4, 6");
for (const label of ["1", "1-kaftan"]) for (const name of ["idle", "run", "bend", "death"]) {
  const p = readPicture(`assets/sprite-variants/characters/elementalMage/${label}/${name}.png`), old = readPicture(`assets/sprites/mage-${name}.png`);
  let edge = 0, wrong = 0, same = 0, seen = 0; const colours = new Set();
  const full = (x, y, f) => x >= 0 && x < 64 && y >= 0 && y < 64 && pixelAt(p, f * 64 + x, y)[3] > 0;
  for (let f = 0; f < p.width / 64; f++) for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
    if (!full(x, y, f)) continue;
    seen++; const c = pixelAt(p, f * 64 + x, y); colours.add(String(c)); if (String(c) === String(pixelAt(old, f * 64 + x, y))) same++;
    if ([ [1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => y + b < 64 && !full(x + a, y + b, f))) { edge++; if (String(c.slice(0, 3)) !== OUTLINE) wrong++; }
  }
  say(wrong === 0 && same === 0, `${label} ${name}: ${edge} edge pixels, ${wrong} not in the outline colour; ${colours.size} colours; ${same} of ${seen} pixels equal to today's mage`);
}
process.exitCode = bad ? 1 : 0;
