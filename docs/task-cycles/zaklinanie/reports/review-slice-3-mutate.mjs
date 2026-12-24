import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const S = "dist/browser/sim/";
const M = [
 ["no floor", "enchanting.js", "Math.max(1, blow - flame)", "Math.max(0, blow - flame)"],
 ["floor raises 0", "enchanting.js", "blow > 0 ? Math.max(1, blow - flame) : 0", "Math.max(1, blow - flame)"],
 ["power every blow", "enchanting.js", "fight.powerActed ||", ""],
 ["dead creature", "enchanting.js", "fight.creatureHealth === 0", "false"],
 ["ember overwrites burn", "enchanting.js", '"ember" && burn === undefined', '"ember"'],
 ["ember waits at stun", "enchanting.js", '"ember" && burn === undefined', '"ember" && burn === undefined && stun === undefined'],
 ["frost ignores stun", "enchanting.js", " && stun === undefined", ""],
 ["frost ignores slow", "enchanting.js", " && slow === undefined", ""],
 ["waiting is spent", "enchanting.js", "    return { fight };\n}\n/**\n * What", "    return { fight: acted };\n}\n/**\n * What"],
 ["flame never consumed", "combat.js", "            flame: 0,\n", ""],
 ["flame after shield", "combat.js", "afterFlame(afterDodge, fight.flame) - shieldReduction(fight.character)", "afterFlame(Math.max(0, afterDodge - shieldReduction(fight.character)), fight.flame)"],
 ["load: any action", "saved-game.js", 'power && (acted.kind !== "strike" || creatureHealth === 0)', 'power && creatureHealth === 0'],
 ["load: health 0", "saved-game.js", 'power && (acted.kind !== "strike" || creatureHealth === 0)', 'power && acted.kind !== "strike"'],
 ["load: any value", "saved-game.js", "oneOf(read.power, WEAPON_POWERS)", "read.power"],
 ["load: dropped", "saved-game.js", "...(power && { power }),", ""],
];
for (const [name, file, from, to] of M) {
  const src = readFileSync(S + file, "utf8");
  if (src.split(from).length !== 2) { console.log("NOT APPLIED", name, src.split(from).length - 1); continue; }
  writeFileSync(S + file, src.replace(from, () => to));
  const test = file === "saved-game.js" ? "saved-game" : "weapon-powers";
  const r = spawnSync("node", ["--test", `tests/sim/${test}.test.mjs`], { encoding: "utf8" });
  writeFileSync(S + file, src);
  console.log(r.status ? "killed  " : "SURVIVED", name);
}
