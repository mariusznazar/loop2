// Reads each pair of shots (with the glow, and with the mage's ::before hidden) and reports, in the
// pixels of the scene's picture: whether each changed pixel of the screen lies in a block of k x k
// screen pixels (k = the scene's scale) that changed whole and holds one colour, whether every changed
// block lies inside the staircase the stylesheet draws, and how many pixels of the staircase did not
// change (those a figure, the badge or the frame covers). Usage, from the worktree root:
//   node .runs/fix-whole/analyse-grid.mjs <name> <scale> <box-left> <box-top> <width> <height> [ox oy]
// where the box is the glow's box in the scene's pixels, and ox, oy the screen pixels the shot's first
// block starts at.
import { readPicture } from "../../.claude/skills/loop2-scene-art/image.mjs";

const [name, scaleText, leftText, topText, wText, hText, oxText = "0", oyText = "0"] = process.argv.slice(2);
const [ox, oy] = [Number(oxText), Number(oyText)];
const [k, bx, by, W, H] = [scaleText, leftText, topText, wText, hText].map(Number);
const glow = readPicture(`.runs/fix-whole/shots/${name}-glow.png`);
const bare = readPicture(`.runs/fix-whole/shots/${name}-bare.png`);
const at = (p, x, y) => {
  const i = (y * p.width + x) * 4;
  return p.data.slice(i, i + 4).join(",");
};

function inside(W, H, half, c, r) {
  const x = c + 0.5 - W / 2;
  const y = r + 0.5 - H / 2;
  return (x / (half * W / 2)) ** 2 + (y / (half * H / 2)) ** 2 <= 1;
}

let mixedBlocks = 0;
let changedBlocks = 0;
let outside = 0;
let coveredInStair = 0;
let stair = 0;
const sw = Math.floor((glow.width - ox) / k);
const sh = Math.floor((glow.height - oy) / k);
for (let sy = 0; sy < sh; sy += 1)
  for (let sx = 0; sx < sw; sx += 1) {
    let changed = 0;
    const colours = new Set();
    for (let dy = 0; dy < k; dy += 1)
      for (let dx = 0; dx < k; dx += 1) {
        const x = ox + sx * k + dx;
        const y = oy + sy * k + dy;
        if (at(glow, x, y) !== at(bare, x, y)) changed += 1;
        colours.add(at(glow, x, y));
      }
    const c = sx - bx;
    const r = sy - by;
    const inStair = c >= 0 && r >= 0 && c < W && r < H && inside(W, H, 1, c, r);
    if (inStair) stair += 1;
    if (changed > 0 && changed < k * k) mixedBlocks += 1;
    if (changed > 0 && colours.size > 1) mixedBlocks += 1;
    if (changed > 0) changedBlocks += 1;
    if (changed > 0 && !inStair) outside += 1;
    if (changed === 0 && inStair) coveredInStair += 1;
  }
console.log(
  `${name} (offset ${ox},${oy}): scale ${k}, scene ${sw} x ${sh}; changed pixels of the scene ${changedBlocks}, ` +
    `of them not whole or not of one colour ${mixedBlocks}, outside the staircase ${outside}; ` +
    `staircase ${stair} pixels, unchanged in it ${coveredInStair}`,
);
