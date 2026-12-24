// For each character, weapon and near-arm position: lowest weapon row against the lowest row of the body, and how far the visible part of the weapon reaches from the hand.
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { THINGS } from "../../dist/browser/sim/data/held-things.js";
import { figureLayers } from "../../dist/browser/view/scene-figure.js";
import { readPicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
const POSES = [ ["straight",0],["slanted",0],["straight",1],["slanted",1],["straight",2],["slanted",2] ];
const cache = {};
for (const [name, figure] of Object.entries(ARCHETYPE_FIGURES)) for (const id of Object.keys(THINGS)) {
  const out = [];
  for (const [drawing, turns] of POSES) {
    const image = { parts: { torso:{drawing:"upright"}, head:{drawing:"level"}, nearArm:{drawing,turns}, farArm:{drawing:"straight"}, nearLeg:{drawing:"straight"}, farLeg:{drawing:"straight"} }, things:{ near:{drawing,turns} } };
    const top = new Map(); let body = -99, thing = -99;
    for (const l of figureLayers(figure, image, { near: id }, THINGS, "right")) {
      const { width: w, height: h, file } = l.picture; const s = cache[file] ??= readPicture(`assets/sprites/${file}`);
      for (let y=0;y<h;y++) for (let x=0;x<w;x++) { if (!s.data[(y*s.width+l.cell*w+x)*4+3]) continue;
        const m = l.mirrored ? w-1-x : x; const [a,b] = [ [m,y],[y,w-1-m],[w-1-m,h-1-y],[h-1-y,m] ][l.turns];
        const held = file === "held-weapons.png"; const Y = l.y+b; if (held) thing = Math.max(thing,Y); else body = Math.max(body,Y);
        top.set(`${l.x+a},${Y}`, held); } }
    out.push(`${drawing}${turns}: visible ${[...top.values()].filter(Boolean).length} px, below feet ${Math.max(0,thing-body)}`);
  }
  console.log(name, id, out.join(" | "));
}
