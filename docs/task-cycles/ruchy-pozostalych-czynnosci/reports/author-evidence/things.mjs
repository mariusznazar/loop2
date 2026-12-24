// Draws the held things: each is authored as it is seen after `seen` quarter turns, and turned back.
import { writeFileSync } from "node:fs";
import { writePicture, parseHex } from "../../.claude/skills/loop2-scene-art/image.mjs";

const C = {
  k: "#3a2416", w: "#6b4226", W: "#99673a", L: "#c99a5e",
  m: "#262a34", n: "#596273", N: "#98a3b1", S: "#e3eaee",
  g: "#6e4a1c", G: "#a97830", Y: "#d6a644", y: "#f2d070",
  c: "#5e4a36", C: "#a08866", D: "#d3c09c", E: "#f3e8cf",
  s: "#34373f", t: "#6a6f7b", T: "#979da8", U: "#c4c9cf",
  r: "#8a2a12", R: "#d8501c", o: "#f5962a", O: "#ffd257", H: "#fff2b0",
  a: "#b8702a", A: "#f0b050", b: "#ffdf8e", B: "#fff7d8",
  d: "#1f5a48", e: "#4fbf86", f: "#a9f0bd", F: "#f2fff0",
  u: "#4b4a24", v: "#8a8040", V: "#c2b364",
  p: "#3d4f2c", P: "#6d8a48", q: "#9cb96a",
  i: "#5a1c24", I: "#a8323e",
};

const rows = (text) => text.trim().split("\n").map((r) => r.trim());
const grid = (text, x, y) => {
  const cells = new Map();
  rows(text).forEach((row, j) =>
    [...row].forEach((ch, i) => ch !== "." && cells.set(`${i},${j}`, ch)));
  return { cells, grip: { x, y } };
};
/** Joins grids at offsets; the later one lies on top. */
const join = (grip, ...parts) => {
  const cells = new Map();
  for (const [{ cells: from }, dx, dy] of parts)
    for (const [at, ch] of from) {
      const [x, y] = at.split(",").map(Number);
      cells.set(`${x + dx},${y + dy}`, ch);
    }
  return { cells, grip };
};
/** A bar down (dx 0) or down and to the right (dx 1), its columns given from the left. */
const bar = (cols, len, diagonal = false, marks = {}) => {
  const cells = new Map();
  for (let i = 0; i < len; i++) {
    const use = marks[i] ?? cols;
    [...use].forEach((ch, j) => {
      const end = i === 0 || i === len - 1;
      const key = end ? cols[0] : ch;
      if (!diagonal) return cells.set(`${j},${i}`, key);
      const x = i + j;
      const y = i + (use.length - 1 - j);
      cells.set(`${x},${y}`, key);
      if (j < use.length - 1) cells.set(`${x + 1},${y}`, key);
    });
  }
  return { cells, grip: { x: 0, y: 0 } };
};
const turn = ({ cells, grip }, turns) => {
  const one = ([x, y]) => [y, -x];
  const by = (p) => { for (let i = 0; i < turns; i++) p = one(p); return p; };
  const out = new Map();
  for (const [at, ch] of cells) out.set(by(at.split(",").map(Number)).join(","), ch);
  const [x, y] = by([grip.x, grip.y]);
  return { cells: out, grip: { x, y } };
};
const boxOf = ({ cells }) => {
  const pts = [...cells.keys()].map((k) => k.split(",").map(Number));
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return { l: Math.min(...xs), t: Math.min(...ys), r: Math.max(...xs), b: Math.max(...ys) };
};

export const THINGS = await (await import("./drawn.mjs")).drawn({ grid, join, bar });

const table = [];
for (const [id, { file, seen = 0, straight, slanted, slantedSeen = 0 }] of Object.entries(THINGS)) {
  const cells = [turn(straight, (4 - seen) % 4)];
  if (slanted) cells.push(turn(slanted, (4 - slantedSeen) % 4));
  const boxes = cells.map(boxOf);
  const width = Math.max(...boxes.map((b) => b.r - b.l + 1));
  const height = Math.max(...boxes.map((b) => b.b - b.t + 1));
  const data = new Uint8Array(width * cells.length * height * 4);
  const grips = [];
  cells.forEach((cell, n) => {
    const { l, t } = boxes[n];
    for (const [at, ch] of cell.cells) {
      const [x, y] = at.split(",").map(Number);
      if (!C[ch]) throw new Error(`${id}: no colour ${ch}`);
      const o = ((y - t) * width * cells.length + (x - l) + n * width) * 4;
      data.set([...parseHex(C[ch]), 255], o);
    }
    const grip = { x: cell.grip.x - l, y: cell.grip.y - t };
    if (!cell.cells.has(`${cell.grip.x},${cell.grip.y}`)) throw new Error(`${id}: grip empty in ${n}`);
    grips.push(grip);
  });
  writePicture(`assets/sprites/${file}`, { width: width * cells.length, height, data });
  table.push({ id, file, width, height, frames: cells.length, grips });
}
writeFileSync(".runs/author/things.json", JSON.stringify(table, null, 1));
const doc = {
};
writeFileSync(".runs/author/things.ts.txt", table.map(({ id, file, width, height, frames, grips }) =>
  `  ${id}: {\n    picture: { file: "${file}", width: ${width}, height: ${height}, frames: ${frames} },\n` +
  `    straight: { cell: 0, grip: { x: ${grips[0].x}, y: ${grips[0].y} } },\n` +
  `    slanted: { cell: ${frames - 1}, grip: { x: ${grips[frames - 1].x}, y: ${grips[frames - 1].y} } },\n  },\n`).join(""));
console.log(table.length, "things");
