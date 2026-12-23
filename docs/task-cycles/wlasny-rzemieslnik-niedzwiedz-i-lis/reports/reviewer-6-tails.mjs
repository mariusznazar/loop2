// node reviewer-6-tails.mjs <root of the pictures>: per frame, the longest vertical run of visible pixels on the
// rightmost column (a rounded or pointed tail tip gives a short one) and the clear holes of 1-3 pixels inside the figure
import { readPicture } from "../../../../.claude/skills/loop2-scene-art/image.mjs";
const V = `${process.argv[2]}/assets/sprite-variants/creatures`;
for (const id of ["fox/1", "fox/2", "fox/3", "wolf/3"]) for (const m of ["idle", "run", "bite", "death"]) {
  const p = readPicture(`${V}/${id}/${m}.png`), out = [];
  for (let k = 0; k < p.width / 64; k++) {
    const on = (x, y) => x >= 0 && x < 64 && y >= 0 && y < p.height && p.data[(y * p.width + k * 64 + x) * 4 + 3] > 0;
    let right = 63; const any = (x) => { for (let y = 0; y < p.height; y++) if (on(x, y)) return true; return false; };
    while (!any(right)) right--;
    let run = 0, best = 0; for (let y = 0; y <= p.height; y++) { run = on(right, y) ? run + 1 : 0; best = Math.max(best, run); }
    const seen = new Set(), holes = [];
    for (let y = 0; y < p.height; y++) for (let x = 0; x < 64; x++) {
      if (on(x, y) || seen.has(y * 64 + x)) continue;
      const q = [ [x, y] ]; seen.add(y * 64 + x); let open = false;
      for (const [a, b] of q) for (const [c, d] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = a + c, Y = b + d; if (X < 0 || X > 63 || Y < 0 || Y >= p.height) { open = true; continue; } if (!on(X, Y) && !seen.has(Y * 64 + X)) { seen.add(Y * 64 + X); q.push([X, Y]); } }
      if (!open && q.length < 4) holes.push(`${q[0]}(${q.length})`);
    }
    out.push(`f${k}: right col ${right} run ${best} holes ${holes.join(" ") || "-"}`);
  }
  console.log(id, m, "|", out.join(" | "));
}
