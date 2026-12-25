import { readFileSync, cpSync, mkdirSync, readdirSync } from "node:fs";
import { readPicture, crop, writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
import { makePictures, joinFigure, joinLayerFrames } from "../../scripts/mage-sprites.mjs";
import { readFigure } from "../../scripts/mage-materials.mjs";

const lay = (w, h, list) => {
  const out = new Uint8Array(w * h * 4);
  for (const d of list)
    for (let a = 0; a < d.length; a += 4) if (d[a + 3]) out.set(d.subarray(a, a + 4), a);
  return out;
};
const diff = (a, b) => {
  let n = 0;
  for (let i = 0; i < a.length; i += 4)
    if (a[i + 3] !== b[i + 3] || (a[i + 3] && [0, 1, 2].some((k) => a[i + k] !== b[i + k]))) n++;
  return n;
};
for (const c of ["mage", "craftsman"]) {
  const figure = readFigure(`assets/sprite-sources/${c}`);
  // undressed vs base 8f9d9abf, and dressed (tunic) vs joinFigure
  for (const [label, names] of [
    ["undressed", ["body", "start-legs", "start-torso", "start-head"]],
    ["tunic", ["body", "start-legs", "fiber-tunic", "start-head"]],
  ]) {
    const layers = names.map((l) => readPicture(`assets/sprites/${c}-${l}.png`));
    const joined = joinFigure(figure, names).sheets;
    let col = 0;
    for (const sheet of ["idle", "run", "death"]) {
      const want = label === "undressed" ? readPicture(`.runs/review-slice-3/base/${c}-${sheet}.png`) : joined[sheet];
      let n = 0;
      for (let f = 0; f < want.width / 64; f++, col++) {
        const stack = [];
        for (let d = 0; d < 6; d++) for (const l of layers) stack.push(crop(l, col * 64, d * 64, 64, 64, c).data);
        n += diff(lay(64, 64, stack), crop(want, f * 64, 0, 64, 64, c).data);
      }
      console.log(c, label, sheet, want.width / 64, "differing", n);
    }
    console.log(c, "columns", col, layers[0].width / 64, layers[0].height);
  }
  const base = readPicture(`.runs/review-slice-3/base/${c}-parts.png`);
  const parts = ["body", "start-legs", "start-torso", "start-head"].map((l) => readPicture(`assets/sprites/${c}-${l}-parts.png`));
  console.log(c, "parts", base.width, parts[0].width, "differing", diff(lay(base.width, base.height, parts.map((p) => p.data)), base.data));
}
// chunks of the committed pictures
const types = new Set();
for (const f of readdirSync("assets/sprites").filter((f) => /^(mage|craftsman)-/.test(f))) {
  const b = readFileSync(`assets/sprites/${f}`);
  let at = 8;
  while (at < b.length) {
    const len = b.readUInt32BE(at);
    types.add(b.toString("latin1", at + 4, at + 8));
    at += 12 + len;
  }
  if (at !== b.length) console.log("trailing bytes", f);
}
console.log("chunk types", [...types].join(" "));

// crafted input: a worn layer whose name is a picture name the script already uses
const root = ".runs/review-slice-3/crafted";
const dir = `${root}/assets/sprite-sources/mage`;
cpSync("assets/sprite-sources/mage", dir, { recursive: true });
const { writeFileSync } = await import("node:fs");
for (const name of ["bend", "../x"]) {
  const split = JSON.parse(readFileSync("assets/sprite-sources/mage/parts.json", "utf8"));
  split.gear.worn = ["fiber-tunic", name];
  writeFileSync(`${dir}/parts.json`, JSON.stringify(split));
  if (name === "bend") cpSync(`${dir}/fiber-tunic.png`, `${dir}/bend.png`);
  try {
    const { written } = makePictures(root, "mage");
    const b = readPicture(`${root}/assets/sprites/mage-bend.png`);
    console.log(name, "accepted; written", written.length, "mage-bend.png is", b.width, "x", b.height);
  } catch (e) {
    console.log(name, "refused:", e.message.split(":").slice(-2).join(":"));
  }
}
