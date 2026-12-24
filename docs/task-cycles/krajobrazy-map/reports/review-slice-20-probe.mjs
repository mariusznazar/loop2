// Run from the worktree's root after a build: crafted PNG files against the build's check, and broken layouts against the rules.
import { readFileSync } from "node:fs";
import { crc32 } from "node:zlib";
const root = new URL("../../../../", import.meta.url);
const { checkPng } = await import(new URL("scripts/png-check.mjs", root));
const { layoutFaults, landscapeFaults } = await import(new URL("tests/view/layout-rules.mjs", root));
const { SCENE_KINDS, SCENE_LAYOUTS } = await import(new URL("dist/browser/sim/data/scene-landscape.js", root));
const good = readFileSync(new URL("assets/sprites/slope-pine.png", root));
const chunk = (type, text) => {
  const body = Buffer.concat([Buffer.from(type), Buffer.from(text)]);
  const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(text.length, 0); body.copy(out, 4); out.writeUInt32BE(crc32(body), body.length + 4);
  return out;
};
const at = 33;
const wide = Buffer.from(good); wide.writeUInt32BE(73, 16); wide.writeUInt32BE(crc32(wide.subarray(12, 29)), 29);
const cases = {
  good,
  text: Buffer.concat([good.subarray(0, at), chunk("tEXt", "a\0<script>"), good.subarray(at)]),
  trailing: Buffer.concat([good, Buffer.from("<script>")]),
  html: Buffer.from("<html>"), cut: good.subarray(0, -20), wide,
};
for (const [name, bytes] of Object.entries(cases))
  try { checkPng(bytes, name); console.log(name, "accepted"); } catch (e) { console.log("refused:", e.message); }
console.log("faults of all data:", landscapeFaults(SCENE_KINDS, SCENE_LAYOUTS).length, "kinds", Object.keys(SCENE_KINDS).length, "layouts", Object.keys(SCENE_LAYOUTS).length);
const broken = (key, change) => { const l = structuredClone(SCENE_LAYOUTS[key]); change(l); console.log(key, layoutFaults(l, SCENE_KINDS[l.kind]).map((f) => `${f.rule}:${f.text}`).slice(0, 2)); };
broken("slope1", (l) => { l.things[1].y = 124; });
broken("ridge1", (l) => { l.groundEnd = 114; });
broken("ridge3", (l) => { l.plaques.right = { x: 222, y: 20 }; });
broken("slope2", (l) => { l.things[2].x = 330; });
