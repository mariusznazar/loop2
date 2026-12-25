import { readFigure } from "../../scripts/mage-materials.mjs";
import { joinFigure } from "../../scripts/mage-sprites.mjs";
const figure = readFigure("assets/sprite-sources/craftsman");
const L = ["body", "start-head", "start-legs", "leather-tunic"];
const src = figure.layers ?? figure.pictures;
console.log(Object.keys(figure));
const rgba = (s, x, y) => [...s.data.subarray((y * s.width + x) * 4, (y * s.width + x) * 4 + 4)];
const base = joinFigure(figure, L).sheets.death;
for (let y = 46; y < 56; y++) {
  let row = "";
  for (let x = 464; x < 490; x++) row += rgba(base, x, y)[3] ? "#" : ".";
  console.log(y, row);
}
for (const layers of [L, ["body","start-head","start-legs","fiber-tunic"], ["body","start-head","start-legs","start-torso"]]) {
  const s = joinFigure(figure, layers).sheets.death;
  console.log(layers[3]);
  for (let y = 49; y < 54; y++) { let row = ""; for (let x = 468; x < 484; x++) row += rgba(s, x, y)[3] ? rgba(s,x,y).slice(0,3).map((v)=>v.toString(16).padStart(2,"0")).join("")+" " : "...... "; console.log(y,row); }
}
for (const [part, drawings] of figure.drawings)
  for (const [drawing, d] of drawings) {
    const picture = d.layers["leather-tunic"];
    for (let at = 0; at < picture.data.length; at += 4) {
      if (!picture.data[at + 3]) continue;
      picture.data[at + 3] = 0;
      const s = joinFigure(figure, L).sheets.death;
      for (const x of [472, 473]) if (rgba(s, x, 51)[3] !== rgba(base, x, 51)[3]) console.log("pixel", part, drawing, (at/4)%picture.width, Math.floor(at/4/picture.width), "moves", x);
      picture.data[at + 3] = 255;
    }
  }
