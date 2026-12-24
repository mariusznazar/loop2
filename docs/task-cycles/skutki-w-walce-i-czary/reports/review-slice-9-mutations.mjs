import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const F = "dist/browser/sim/saved-game.js", G = "dist/browser/sim/completed-understanding.js";
const M = [
 [F, "if (acted.length === 0)\n        refuse();", ""],
 [F, "burn?.creatureHealth === 0 &&", "burn !== undefined &&"],
 [F, "!burn.ends &&", ""],
 [F, "slow === undefined &&", ""],
 [F, "(first || turn.characterAction === null)", "true"],
 [F, "(first || turn.characterAction === null)", "turn.characterAction === null"],
 [F, 'outcome !== "creatureDefeated" || !burnedDown', "!burnedDown"],
 [F, 'turn.creatureEffects?.slow?.takesTurn === true &&', "false &&"],
 [F, "if (index !== turns.length - 1)\n            refuse();", ""],
 [G, "return lists.creatures.length > 0;", 'return lists.creatures.includes("wolf");'],
 [G, "return lists.creatures.length > 0;", "return true;"],
 [G, "return lists.creatures.includes(revelation.creature);", "return lists.creatures.length > 0;"],
];
for (const [f, a, b] of M) {
  const src = readFileSync(f, "utf8"); const s = src.replaceAll("\r\n", "\n");
  if (!s.includes(a)) { console.log("NOT FOUND", a); continue; }
  writeFileSync(f, s.replace(a, b));
  const r = spawnSync(process.execPath, ["--test", "tests/sim/saved-game-spells-cast.test.mjs", "tests/sim/saved-game-spells.test.mjs", "tests/sim/carried-combat-set.test.mjs"], { encoding: "utf8" });
  console.log(r.status ? "killed  " : "SURVIVED", JSON.stringify(a.slice(0, 60)), "->", JSON.stringify(b));
  writeFileSync(f, src);
}
