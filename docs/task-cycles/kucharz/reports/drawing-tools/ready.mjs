// the ready frames of each figure with each held weapon and each dress, from the wired copy
import { writeFileSync } from "node:fs";
const get = (p) => import(new URL(`../exp/src/browser/${p}`, import.meta.url).href);
const { dressOf, readyFrame } = await get("view/worn-layers.ts");
const out = {};
for (const who of ["cook", "craftsman", "elementalMage"]) for (const w of ["none","stick","club","stoneKnife","spear","fangKnife","sword","pickaxe"])
  out[`${who}/${w}`] = Array.from({ length: who === "elementalMage" ? 16 : 18 }, (_, c) => readyFrame(dressOf(who, w === "none" ? null : { mainHand: w }), c, false));
writeFileSync("look/ready.json", JSON.stringify(out));
