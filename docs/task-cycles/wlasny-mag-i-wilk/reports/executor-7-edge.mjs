// node docs/task-cycles/wlasny-mag-i-wilk/reports/executor-7-edge.mjs : every pixel of the finished sheets of mage 3
// that touches a clear one has the darkest shade of a material (spec 7); exit code 1 otherwise. The bottom row stands on the frame's edge.
import { hex, pixelAt, readPicture } from "../../../../.claude/skills/loop2-scene-art/image.mjs";
import { look } from "../../../mage-drafts/mage-3/drawing.mjs";
const edges = new Set(Object.values(look.colours).map((c) => c.shades[0]));
let all = 0, wrong = 0;
for (const v of ["3", "3-kaftan"]) for (const m of ["idle", "run", "bend", "death"]) {
  const p = readPicture(`assets/sprite-variants/characters/elementalMage/${v}/${m}.png`), full = (x, y) => x >= 0 && y >= 0 && x < p.width && y < 64 && pixelAt(p, x, y)[3] > 0;
  for (let y = 0; y < 64; y++) for (let x = 0; x < p.width; x++) if (full(x, y) && [ [1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => y + b < 64 && !full(x + a, y + b))) { all++; if (!edges.has(hex(pixelAt(p, x, y)))) { wrong++; console.log(v, m, x, y, hex(pixelAt(p, x, y))); } }
}
console.log(`edge pixels ${all}, not the darkest shade of a material ${wrong}`);
process.exitCode = wrong ? 1 : 0;
