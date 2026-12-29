// Draws the cook's breastplate (variant 1) from the craftsman's palette and the cook's torso outline.
import { readPicture, writePicture, pixelAt, hex, crop, parseHex } from "../../.claude/skills/loop2-scene-art/image.mjs";

const PAL = { A: "#262a34", B: "#3c4353", C: "#596273", D: "#98a3b1", E: "#e3eaee", F: "#2b1a12", G: "#6b3a1e", H: "#d6a644" };
const out = { width: 192, height: 288, data: new Uint8Array(192 * 288 * 4) };
const put = (x, y, [r, g, b]) => out.data.set([r, g, b, 255], (y * 192 + x) * 4);
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

// Arms: the craftsman's shoulder plates fit, the two characters' arms sit in the same columns.
const craft = readPicture("assets/sprite-sources/craftsman/breastplate.png");
for (const row of [0, 5])
  for (let y = row * 48; y < (row + 1) * 48; y++)
    for (let x = 0; x < 192; x++) {
      const p = pixelAt(craft, x, y);
      if (p[3]) put(x, y, p);
    }

// Upright torso, from column 15, rows 19 to 33.
const upright = [
  ".....AAAAAAA.....",
  "..AAADEEEEEEAAA..",
  "AACCDDEEEEEEEEAA.",
  "ABCCCCCCCCCCCCBA.",
  "ACCDDDDDDEEEEEDA.",
  "ACDDDDDDDDEEEEDA.",
  ".ACDDDDDDDDEEDA..",
  ".ACCDDDDDDDDEDA..",
  ".ABCCDDDDDDDCBA..",
  ".FGGGGGGGGGHHGF..",
  ".ACCDDDACCDDDEA..",
  ".ACCDDDACDDDEEA..",
  "ACCDDDDACDDDEEDA.",
  "ABCCCCCAABCCCCDA.",
  "AAAAAAAAA.AAAAAA.",
];
// Leaning: the upper body goes forward over the same hips.
const lean = upright.map((row, i) => " ".repeat(i < 2 ? 3 : i < 10 ? 2 : 0).replaceAll(" ", ".") + row);
for (const [column, rows] of [ [0, upright], [1, lean] ])
  rows.forEach((row, y) => {
    [...row].forEach((k, x) => {
      if (k !== ".") put(column * 48 + 15 + x, 3 * 48 + 19 + y, rgb(PAL[k]));
    });
  });

// Stooped: the cook's leather tunic in the plate's colours, its diagonal belt kept.
const MAP = { "#3b1f12": "A", "#2b1a12": "F", "#4f3322": "G", "#d6a644": "H", "#94552a": "D", "#b9763e": "E", "#6b3a1e": "C", "#e2bd84": "E", "#d79a5c": "E" };
const tunic = crop(readPicture("assets/sprite-sources/cook/leather-tunic.png"), 96, 144, 48, 48, "tunic");
for (let y = 0; y < 48; y++)
  for (let x = 0; x < 48; x++) {
    const p = pixelAt(tunic, x, y);
    if (!p[3]) continue;
    const key = MAP[hex(p)];
    if (!key) throw new Error(`unmapped ${hex(p)}`);
    put(96 + x, 144 + y, rgb(PAL[key]));
  }
writePicture("assets/sprite-sources/cook/breastplate.png", out);
