// Probe of the fix: does a toporek held from the start (--gear pocket1=stoneHatchet) serve in map runs?
// Run from the worktree's root after `npm run build`.
import { runOnce } from "../../../../balance/engine.mjs";
import { REFERENCE_PROGRAMS } from "../../../../tests/sim/reference-programs.mjs";
const gear = { pocket1: "stoneHatchet" };
let held = 0, worn = 0, broke = 0;
const seeds = 50;
for (let seed = 1; seed <= seeds; seed += 1) {
  const run = runOnce({ mapId: "forest", program: REFERENCE_PROGRAMS.forestDeepBest, seed, gear, chest: { stick: 8, berry: 7 } });
  const piece = run.gearPieces.pocket1;
  if (piece === null) broke += 1;
  else if (piece.wear > 0) { held += 1; worn += piece.wear; }
}
console.log(`seeds ${seeds}: runs ending with a worn toporek in pocket 1 ${held}, mean wear ${held ? (worn / held).toFixed(1) : 0}, runs ending with the toporek broken ${broke}`);
