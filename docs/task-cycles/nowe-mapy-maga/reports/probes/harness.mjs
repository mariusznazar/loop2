// Tuning harness: seeds of one map with a character of a given practice and hand-made gear.
import { readFileSync } from "node:fs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { ENCHANTMENTS } from "../../dist/browser/sim/data/enchanting.js";
import { runOnce } from "../../balance/engine.mjs";
import { skillsFor, slotsOf } from "../../balance/character.mjs";
const base = JSON.parse(readFileSync(new URL("base.json", import.meta.url)));
export const PRACTICE = {};
for (const m of base) if ((m.archetype ?? "elementalMage") === "elementalMage")
  for (const [k, v] of Object.entries(m.practicePaid)) PRACTICE[k] = (PRACTICE[k] ?? 0) + v;
export function play({ map, program, branches = [], gear = [], enchanted = {}, chest, seeds = 100, from = 1, over = {} }) {
  const kept = structuredClone(MAPS[map]);
  const target = MAPS[map];
  const undo = { ...target };
  Object.assign(target, over);
  try {
    const skills = skillsFor(program, PRACTICE, branches);
    const worn = {}, pieces = {};
    for (const item of gear) {
      const slots = slotsOf(item);
      const slot = slots.find((s) => !worn[s]);
      if (!slot) continue;
      worn[slot] = item;
      let p; try { p = pieceOfKind(item); } catch { p = undefined; }
      if (p) { if (enchanted[item]) p.enchantment = { kind: enchanted[item], value: ENCHANTMENTS[enchanted[item]].value }; pieces[slot] = p; }
    }
    const stock = chest ?? Object.fromEntries(program.tripPlan.take.map(({ item, count }) => [item, count]));
    const rs = [];
    for (let s = from; s < from + seeds; s++) rs.push(runOnce({ mapId: map, program, seed: s, skills, gear: worn, gearPieces: pieces, chest: stock }));
    return rs;
  } finally { for (const k of Object.keys(target)) if (!(k in undo)) delete target[k]; Object.assign(target, undo); }
}
export function line(label, rs) {
  const by = {}; for (const r of rs) { const k = r.outcome === "solved" ? "ok" : (r.cause ?? r.outcome); by[k] = (by[k] ?? 0) + 1; }
  const avg = (f) => (rs.reduce((a, r) => a + f(r), 0) / rs.length).toFixed(1);
  const med = rs.filter((r) => r.outcome === "solved").map((r) => r.minute).sort((a, b) => a - b);
  console.log(label.padEnd(34), String(((by.ok ?? 0) / rs.length * 100).toFixed(0)).padStart(3) + "%", JSON.stringify(by), "min", med[med.length >> 1] ?? "-", "att", avg((r) => r.attacks), "beat", avg((r) => r.defeatedAttacks), "dmg", avg((r) => r.combatDamage), "end", avg((r) => r.minute));
}
