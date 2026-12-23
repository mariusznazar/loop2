// Run from the root of the worktree: node <this file>
// For each mage, tags every pixel with its part and layer, joins it plain and in the kaftan, and says
// for every frame what shows of each layer, the leg rows, where the hands fall, how much of each hand
// is seen, and the room each bare drawing keeps in its cell.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const load = (p) => import(pathToFileURL(join(process.cwd(), p)).href);
const { readFigure, LAYERS } = await load("scripts/mage-materials.mjs");
const { joinFigure } = await load("scripts/mage-sprites.mjs");
const { opaqueBox } = await load(".claude/skills/loop2-scene-art/image.mjs");
const PARTS = ["farArm", "farLeg", "nearLeg", "torso", "head", "nearArm"];
const at = (p, x, y) => p.data.subarray((y * p.width + x) * 4, (y * p.width + x) * 4 + 4);

for (const label of ["1", "2", "3"]) {
  const figure = readFigure(`assets/sprite-sources/mage-${label}`);
  console.log(`== mage ${label}`);
  for (const part of ["head", "torso"])
    for (const [name, { layers }] of figure.drawings.get(part)) {
      const b = opaqueBox(layers.body);
      const { width, height } = layers.body;
      console.log(`room ${part} ${name}: left ${b.left} top ${b.top} right ${width - b.right} bottom ${height - b.bottom}`);
    }
  for (const [part, set] of figure.drawings) console.log("drawings", part, [...set.keys()].join(" "));
  for (const layer of LAYERS)
    console.log("parts with pixels in", layer, PARTS.filter((p) => [...figure.drawings.get(p).values()].some((d) => opaqueBox(d.layers[layer]))).join(" "));
  // tag
  for (const [part, set] of figure.drawings)
    for (const { layers } of set.values())
      for (const layer of LAYERS) {
        const { data } = layers[layer];
        for (let i = 0; i < data.length; i += 4)
          if (data[i + 3]) data.set([PARTS.indexOf(part), LAYERS.indexOf(layer), 0, 255], i);
      }
  for (const [name, worn] of [ ["plain", []], ["kaftan", ["kaftan"]]]) {
    const { sheets, hands } = joinFigure(figure, worn);
    for (const [motion, sheet] of Object.entries(sheets))
      for (let f = 0; f < sheet.width / 64; f++) {
        const seen = {};
        const rows = { nearLeg: new Set(), farLeg: new Set() };
        for (let y = 0; y < 64; y++)
          for (let x = 0; x < 64; x++) {
            const [p, l, , a] = at(sheet, f * 64 + x, y);
            if (!a) continue;
            const key = `${LAYERS[l]}.${PARTS[p]}`;
            seen[key] = (seen[key] ?? 0) + 1;
            rows[PARTS[p]]?.add(y);
          }
        const hand = Object.entries(hands[motion][f]).map(([arm, [x, y]]) => {
          const [p, l, , a] = at(sheet, f * 64 + x, y);
          return `${arm} ${x},${y} ${a && PARTS[p] === arm && LAYERS[l] === "body" ? "seen" : `under ${a ? `${LAYERS[l]}.${PARTS[p]}` : "nothing"}`}`;
        });
        const order = figure.sheets[motion][f].order;
        const own = order.join() === figure.order.join() ? "" : ` order ${order.join(">")}`;
        console.log(name, motion, f + 1, `legs ${rows.nearLeg.size}/${rows.farLeg.size}`, hand.join(" | "), `turns torso ${figure.sheets[motion][f].parts.torso.turns}`, own);
        const bad = Object.keys(seen).filter((k) => k === "body.torso" || (name === "kaftan" && /^start\.(torso|.*Arm)$/.test(k)));
        if (bad.length) console.log("   shows", bad.map((k) => `${k} ${seen[k]}`).join(", "));
        if (!seen["start.head"] || !(seen["start.nearLeg"] || seen["start.farLeg"])) console.log("   hat or leg clothes not seen", JSON.stringify(seen));
      }
  }
}
