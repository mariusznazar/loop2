// The far arm's four drawings and the torso's three, with the new item laid as the game lays it,
// and the colour and alpha counts of each new material.
import { readFileSync } from "node:fs";
import { readPicture, writePicture, coloursOf } from "../../../../.claude/skills/loop2-scene-art/image.mjs";
const K = 8;
for (const c of ["mage", "craftsman"]) {
  const d = `../../../../assets/sprite-sources/${c}/`;
  const { cells } = JSON.parse(readFileSync(d + "parts.json"));
  const pics = Object.fromEntries(["body", "start", "hide-shield", "hide-carrier"].map((n) => [n, readPicture(d + n + ".png")]));
  for (const [part, layers, item] of [["farArm", ["hide-shield", "body", "start"], "hide-shield"], ["torso", ["body", "start", "hide-carrier"], "hide-carrier"]]) {
    const list = cells.filter((x) => x.part === part);
    const W = list.length * 48 * K, H = 48 * K;
    const data = Buffer.alloc(W * H * 4);
    list.forEach((cell, n) => {
      const [cx, cy] = cell.at;
      for (let y = 0; y < 48 * K; y++)
        for (let x = 0; x < 48 * K; x++) {
          const sx = Math.floor(x / K), sy = Math.floor(y / K);
          let px = x === 0 ? [255, 0, 0, 255] : [214, 224, 232, 255];
          for (const name of layers) {
            const p = pics[name], i = ((cy * 48 + sy) * p.width + cx * 48 + sx) * 4;
            if (p.data[i + 3]) px = [...p.data.subarray(i, i + 3), 255];
          }
          for (const [key, at] of Object.entries(cell.points))
            if (at[0] === sx && at[1] === sy && x % K > 2 && x % K < 6 && y % K > 2 && y % K < 6) px = key === "hand" ? [0, 255, 0, 255] : [255, 0, 255, 255];
          data.set(px, (y * W + n * 48 * K + x) * 4);
        }
    });
    writePicture(`${c}-${part}.png`, { width: W, height: H, data });
    console.log(c, item, list.map((x) => x.drawing).join(","));
  }
  for (const n of ["hide-shield", "hide-carrier"]) {
    const alphas = new Set();
    for (let i = 3; i < pics[n].data.length; i += 4) alphas.add(pics[n].data[i]);
    console.log(c, n, "alphas", [...alphas], "colours", [...coloursOf(pics[n])].length ?? coloursOf(pics[n]).size);
  }
}
