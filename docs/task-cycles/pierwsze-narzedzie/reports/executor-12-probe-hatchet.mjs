// Probe of slice 12: does the reference program with the hatchet (the last of the registry) get its
// take list on Zbocze in the progression measurement, and does one of its map runs hold a hatchet?
// The programs are narrowed to the best program of each map of the chain of Zbocze in the full
// tables (P27 on Skraj lasu, P10 on Las, P28 on Las — głębiej), so the chain gives the same state.
// Run from the worktree's root, after the game is built (any run of `npm run balance` builds it):
//   node .runs/task-cycles/pierwsze-narzedzie/reports/executor-12-probe-hatchet.mjs
// Prints ASCII only.
import { measureProgression, skillsFor } from "../../../../balance/progression.mjs";
import { runOnce } from "../../../../balance/engine.mjs";
import { REFERENCE_PROGRAMS } from "../../../../tests/sim/reference-programs.mjs";

const ids = Object.keys(REFERENCE_PROGRAMS);
const programId = ids[ids.length - 1];
const chain = [9, 26, 27];
const programIds = [...chain, ids.length - 1].map((index) => ids[index]);
const measured = measureProgression({ mapIds: ["slope"], programIds });
const row = measured.rows.find((each) => each.programId === programId);
const [map] = measured.maps;
const { stock } = row;
console.log(`label ${row.programLabel}, solved ${row.solved} of ${row.runs}`);
console.log(
  `stock complete ${stock.complete}, manual runs ${stock.runs}, from ${stock.mapId}`,
);
console.log(`stock chest ${JSON.stringify(stock.chest)}`);

for (const index of chain) {
  const { tripPlan, ...rules } = REFERENCE_PROGRAMS[ids[index]];
  const named = (JSON.stringify(rules).match(/"fiber"/g) ?? []).length;
  const brings = tripPlan.bring.some(({ item }) => item === "fiber");
  console.log(
    `P${index + 1}: fibre in the bring list ${brings}, mentions of fibre in its rules ${named}`,
  );
}

const program = REFERENCE_PROGRAMS[programId];
const skills = skillsFor(program, map.practiceIn);
const holdsHatchet = (run) =>
  (run.backpack.stoneHatchet ?? 0) > 0 ||
  Object.values(run.gear).includes("stoneHatchet") ||
  JSON.stringify([
    Object.values(run.gearPieces),
    run.backpackPieces,
  ]).includes("stoneHatchet");
let solved = 0;
let held = 0;
for (const seed of measured.seeds) {
  const run = runOnce({
    mapId: "slope",
    program,
    seed,
    skills,
    chest: stock.chest,
    chestPieces: stock.chestPieces,
  });
  if (run.outcome === "solved") solved += 1;
  if (holdsHatchet(run)) held += 1;
}
console.log(`rerun of the row: solved ${solved}`);
console.log(`map runs that end holding a hatchet: ${held}`);
