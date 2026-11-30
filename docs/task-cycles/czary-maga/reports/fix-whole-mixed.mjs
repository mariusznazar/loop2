// Lists the blocks of 2 x 2 screen pixels, from screen row 1, in which the glow changed some pixels and
// not others, or which hold more than one colour: node .runs/fix-whole/mixed.mjs <name>
import { readPicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
const name = process.argv[2];
const g = readPicture(`.runs/fix-whole/shots/${name}-glow.png`);
const b = readPicture(`.runs/fix-whole/shots/${name}-bare.png`);
const at = (p, x, y) => { const i = (y * p.width + x) * 4; return p.data.slice(i, i + 3).join(","); };
for (let sy = 0; sy < 152; sy++) for (let sx = 0; sx < 336; sx++) {
  const cells = [[0,0],[1,0],[0,1],[1,1]].map(([dx, dy]) => [2*sx+dx, 1+2*sy+dy]);
  const ch = cells.filter(([x, y]) => at(g, x, y) !== at(b, x, y)).length;
  const cs = new Set(cells.map(([x, y]) => at(g, x, y)));
  if (ch > 0 && (ch < 4 || cs.size > 1))
    console.log(`scene (${sx},${sy}) changed ${ch}/4 glow ${cells.map(([x,y])=>at(g,x,y)).join(" | ")} bare ${cells.map(([x,y])=>at(b,x,y)).join(" | ")}`);
}
