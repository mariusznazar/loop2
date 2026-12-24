// Draws the six variants as grids of letters from nothing; no picture is read.
import { writeFileSync, mkdirSync } from "node:fs";
const OUT = ".runs/correction-author/plants/";
mkdirSync(OUT, { recursive: true });
class Pen {
  constructor(w, h) { this.w = w; this.h = h; this.g = Array.from({ length: h }, () => Array(w).fill(".")); }
  dot(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.g[y][x] = c; }
  // a curve through p0, bent by p1, to p2; `shade` gives the letter at t from 0 to 1
  blade([x0, y0], [x1, y1], [x2, y2], shade) {
    for (let i = 0; i <= 60; i++) { const t = i / 60, u = 1 - t;
      this.dot(u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2, typeof shade === "string" ? shade : shade(t)); }
  }
  stamp(x, y, rows) { rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== "." && c !== " ") this.dot(x + i, y + j, c); })); }
  outline(c, skip = () => false) {
    const add = [];
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (this.g[y][x] === ".")
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = this.g[y + b]?.[x + a]; if (n && n !== "." && !skip(n, x, y)) { add.push([x, y]); break; } }
    for (const [x, y] of add) this.g[y][x] = c;
  }
  save(name, colours) {
    const rows = this.g.map((r) => r.join(""));
    const used = Object.entries(colours).filter(([k]) => rows.some((r) => r.includes(k)));
    writeFileSync(OUT + name + ".txt", used.map(([k, v]) => `${k} ${v}`).join("\n") + "\n---\n" + rows.join("\n") + "\n");
  }
}
const straw = { A: "#33291c", B: "#705a38", C: "#a58c57", D: "#cdb77f", E: "#e6d6a8" };
const s3 = (a, b, c) => (t) => (t < 0.35 ? a : t < 0.75 ? b : c);
{ // fibre 1: a tussock whose thin blades arch over to both sides
  const p = new Pen(20, 19);
  p.blade([8, 17], [4, 7], [1, 12], s3("B", "C", "C"));
  p.blade([12, 17], [16, 6], [18, 13], s3("B", "C", "C"));
  p.blade([9, 17], [6, 3], [2, 6], s3("B", "C", "D"));
  p.blade([11, 17], [13, 2], [17, 6], s3("B", "C", "D"));
  p.blade([7, 17], [3, 13], [1, 16], s3("B", "C", "D"));
  p.blade([13, 17], [16, 13], [18, 17], s3("B", "C", "C"));
  p.blade([10, 17], [9, 5], [6, 1], s3("C", "D", "E"));
  p.blade([10, 17], [11, 7], [12, 2], s3("C", "D", "D"));
  p.blade([9, 17], [7, 9], [5, 9], s3("C", "D", "E"));
  p.blade([11, 17], [13, 9], [15, 10], s3("C", "D", "E"));
  p.blade([10, 17], [10, 12], [9, 8], s3("D", "E", "E"));
  p.blade([7, 17], [10, 17], [13, 17], "B");
  p.outline("A"); p.save("fiber-1", straw);
}
{ // fibre 2: thin upright stalks with small seed heads, one snapped
  const p = new Pen(18, 24);
  const head = (x, y) => p.stamp(x - 1, y, [".D.", "DEC", "CDB", ".B."]);
  p.blade([7, 22], [6, 14], [3, 7], s3("B", "C", "C"));
  p.blade([9, 22], [9, 12], [8, 3], s3("B", "C", "D"));
  p.blade([10, 22], [12, 14], [13, 6], s3("B", "C", "C"));
  p.blade([11, 22], [14, 17], [15, 14], s3("B", "C", "C"));
  p.blade([15, 14], [16, 15], [16, 18], "C");
  p.blade([5, 13], [4, 13], [2, 14], "C");
  p.blade([9, 11], [10, 9], [11, 8], "C");
  head(3, 4); head(8, 1); head(13, 3); 
  p.stamp(15, 18, ["DC", "CB"]);
  p.stamp(1, 14, ["DC", "CB"]);
  p.stamp(6, 21, ["BCBCB", "BBBBB"]);
  p.outline("A"); p.save("fiber-2", straw);
}
{ // fibre 3: a thick tuft laid over by the wind to the right, its tips ragged
  const p = new Pen(20, 17);
  p.blade([3, 15], [5, 9], [17, 14], s3("B", "B", "C"));
  p.blade([5, 15], [8, 11], [15, 15], s3("B", "C", "C"));
  p.blade([4, 15], [5, 5], [18, 10], s3("C", "C", "D"));
  p.blade([3, 15], [3, 1], [15, 6], s3("C", "D", "E"));
  p.blade([2, 15], [1, 2], [9, 2], s3("C", "D", "D"));
  p.blade([1, 15], [1, 9], [4, 5], s3("B", "C", "C"));
  p.blade([5, 15], [7, 8], [13, 9], s3("D", "D", "E"));
  p.stamp(1, 13, ["CDCD", "BCDCDB", "BBCBCB"]);
  p.outline("A"); p.save("fiber-3", straw);
}
const leafy = { A: "#1c2418", B: "#3b4d2f", C: "#5f7546", D: "#879b61", E: "#b2bd86", F: "#5b4630", G: "#9c7f56", H: "#b7ad97", I: "#e0d9c6" };
{ // herb 1: yarrow, flat heads of small dull white flowers on thin stalks
  const p = new Pen(18, 20);
  p.blade([8, 18], [7, 11], [4, 7], s3("B", "C", "C"));
  p.blade([9, 18], [9, 10], [10, 4], s3("B", "C", "C"));
  p.blade([9, 18], [12, 13], [14, 9], s3("B", "C", "C"));
  p.stamp(1, 5, [".HIHI.", "HIHHIH", ".G.G.."]);
  p.stamp(7, 2, [".IHIIH.", "HIIHIHH", ".HG.GH."]);
  p.stamp(12, 8, [".HIH.", "HIHIH", ".G.G."]);
  p.stamp(3, 12, ["D.D..", ".DCD.", "..DCC"]);
  p.stamp(10, 13, ["..D.D", ".DCD.", "CCD.."]);
  p.stamp(3, 16, ["DCD..", ".CCCB"]);
  p.stamp(10, 16, ["..DCD", "BCCC."]);
  p.outline("A"); p.save("herb-1", leafy);
}
{ // herb 2: ribwort, a low rosette of long ribbed leaves and bare stalks with brown spikes
  const p = new Pen(20, 18);
  p.stamp(0, 0, [
    "....................",
    "...........GG.......",
    "...........FG.......",
    ".....GG....FG.......",
    ".....FG....FF.......",
    ".....FF....C...GG...",
    "......C....C...FG...",
    "..AAA.C...AAA..FF...",
    ".AEDDA.C.AEDDA.C....",
    ".ACEDDA..ADEDA.CAAA.",
    "..ACEDDA.ADECAAADDEA",
    "..AACEDCAADECADDEDCA",
    ".AAAACEDCADEADDECCA.",
    "ADDDDAACECDEADECCAA.",
    "ACEEEDDDCECDCECDDDDA",
    ".ACCCCEEEDCDDEEEEECA",
    "..AAAACCCCCCCCCCCAA.",
    "......AAAAAAAAAAA...",
  ]);
  p.outline("A", (n) => n === "A"); p.save("herb-2", leafy);
}
{ // herb 3: a leafy sprig of paired grey-green leaves, no flower
  const p = new Pen(18, 21);
  p.blade([8, 19], [8, 10], [9, 3], s3("F", "G", "C"));
  p.blade([8, 17], [4, 14], [4, 10], s3("F", "G", "C"));
  p.stamp(8, 1, [".E.", "DED", ".C."]);
  p.stamp(4, 4, ["EED..", ".DDDC"]); p.stamp(10, 5, ["..DEE", "CDDD."]);
  p.stamp(9, 10, ["..DDEE", "CDDDD.", ".CCB.."]);
  p.stamp(1, 8, [".EE.", "DDEC", ".DCB"]);
  p.stamp(5, 9, [".DD", "DDC"]);
  p.stamp(1, 13, ["EDD..", ".DDCF"]);
  p.stamp(9, 15, ["..DDE", "CDDC.", ".BB.."]);
  p.stamp(4, 17, ["DDC.", ".BCF"]);
  p.outline("A"); p.save("herb-3", leafy);
}
