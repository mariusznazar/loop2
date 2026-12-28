// node --import ./tools/ts.mjs tools/moves.mjs <srcroot> : every described movement on each figure, as layers for Python
import { readFileSync, writeFileSync } from "node:fs";
import { readPicture, opaqueBox, crop } from "../wt/.claude/skills/loop2-scene-art/image.mjs";
const root = new URL(`file:///${process.argv[2]}/src/browser/`);
const get = (p) => import(new URL(p, root).href);
const { ARCHETYPE_FIGURES } = await get("sim/data/figures.ts");
const { MOVEMENTS, PLAYS } = await get("sim/data/movements.ts");
const { THINGS } = await get("sim/data/held-things.ts");
const { figureLayers } = await get("view/scene-figure.ts");
const { chooseMovement } = await get("view/scene-movement.ts");
const S = ".runs/drawing-2/wt/assets/sprite-sources/cook/";
const P = JSON.parse(readFileSync(S + "parts.json")); const body = readPicture(S + "body.png"); { const s = readPicture(S + "start.png"); for (let i=3;i<s.data.length;i+=4) if (s.data[i]) body.data[i]=255; }
const pic = { file: "cook-body-parts.png", width: 48, height: 48, frames: 22 };
const order = ["farArm","farLeg","nearLeg","torso","head","nearArm"]; const fig = { drawnFacing: "right", frame: { width: 64, height: 64 }, baseColumn: 32, sink: 0, torso: {}, parts: {} };
let cell = 0;
for (const part of order) for (const c of P.cells.filter((c) => c.part === part)) {
  const o = opaqueBox(crop(body, c.at[0]*48, c.at[1]*48, 48, 48, "x"));
  const d = { picture: pic, cell: cell++, points: Object.fromEntries(Object.entries(c.points).map(([k,[x,y]]) => [k,{x,y}])) };
  if (part === "torso" || part.endsWith("Leg")) d.box = { left: o.left, top: o.top, right: o.right-1, bottom: o.bottom-1 };
  if (part === "torso") fig.torso[c.drawing] = d; else (fig.parts[part] ??= {})[c.drawing] = d;
}
writeFileSync("look/figure.json", JSON.stringify(fig));
const things = { ...THINGS, lantern: { picture: { file: "held-lantern.png", width: 14, height: 13, frames: 2 }, straight: { cell: 0, grip: { x: 3, y: 0 } }, slanted: { cell: 1, grip: { x: 0, y: 5 } } } };
const figs = { cook: fig, craftsman: ARCHETYPE_FIGURES.craftsman, mage: ARCHETYPE_FIGURES.elementalMage };
const out = {};
const WE = process.argv[3] ?? "spear";
for (const [who, f] of Object.entries(figs)) for (const [name, m] of [...Object.entries(MOVEMENTS), ["lantern", { ...MOVEMENTS.strikeOverHearth, holds: { near: "lantern", far: "dryGrass" } }]]) {
  if (m.kind !== "described") continue;
  const held = Object.fromEntries(Object.entries(m.holds).map(([h, t]) => [h, t ?? "stoneHatchet"]).map(([h,t])=>[h, things[t]?t:Object.keys(things)[0]]));
  (out[who] ??= {})[name] = m.images.map((im) => { const d = who === "mage" ? "mage" : who;
    const lay = (n, parts) => ({ entry: n.startsWith("start-") ? n.slice(6) : "body", parts, pictures: { parts: { ...pic, file: `${d}-${n}-parts.png` } } });
    const dress = { layers: [lay("body", order), lay("start-legs", ["farLeg","nearLeg"]), lay("start-torso", ["farArm","torso","nearArm"]), lay("start-head", ["head"])], weapon: m.weaponHand === "free" ? { id: WE, thing: things[WE] } : null };
    return figureLayers(f, im, held, things, "right", dress); });
}
writeFileSync("look/moves.json", JSON.stringify(out));
console.log(Object.keys(out.cook).length, Object.keys(things).length);
