// Own-work check of Slice 15: in the mode `progression` on the game's data, seeds 1-500, do the
// characters measured on Zbocze and Zbocze — grań really wear what their programs name, put on from a
// stock gathered in full, also the character Zbocze — grań is compared with Zbocze with (D-448)?
// Run from the worktree's root after `npm run build`:
//   node .runs/task-cycles/sciany-drabiny/reports/executor-15-probe-ownwork.mjs
// Exit 0 where every row named below wears its gear from a complete stock; else exit 1. A row of the
// character built from the maps before Las — głębiej (the opener of Zbocze) is printed and not
// asserted: no map before Las — głębiej gives a wolf's hide to spare for the carrier.
import { availableParallelism } from "node:os";
import { needsOf, wornFromStock } from "../../../../balance/character.mjs";
import { measureProgression, renderProgression } from "../../../../balance/progression.mjs";
import { withThreads } from "../../../../balance/threads.mjs";

const WATCHED = { slopeStoneCarrier: ["back", "hideCarrier"], slopeRidgeTunic: ["torso", "leatherTunic"] };
const seen = [];
const result = await withThreads({ threads: availableParallelism() - 1 }, (measure) =>
  measureProgression({
    mapIds: ["slope", "slopeRidge"],
    runProgram: async (measurement) => {
      const out = await measure.measureProgram(measurement);
      const wanted = WATCHED[measurement.programId];
      if (wanted && ["slope", "slopeRidge"].includes(measurement.mapId)) {
        const [slot, item] = wanted;
        const worn = wornFromStock(out.row.stock, needsOf(measurement.programId).gear, {});
        seen.push({
          mapId: measurement.mapId,
          programId: measurement.programId,
          candidates: measurement.candidates.length,
          complete: out.row.stock.complete,
          from: out.row.stock.mapId,
          runs: out.row.stock.runs,
          worn: worn.gear[slot] === item,
          share: out.row.solvedShare,
        });
      }
      return out;
    },
  }),
);
let failed = false;
for (const row of seen.sort((a, b) => a.mapId.localeCompare(b.mapId) || a.programId.localeCompare(b.programId) || a.candidates - b.candidates)) {
  // The character of Zbocze's opener is built from the two maps before Las — głębiej.
  const opener = row.candidates === 2;
  const needed = row.mapId === "slope" ? "slopeStoneCarrier" : "slopeRidgeTunic";
  const asserted = !opener && row.programId === needed;
  if (asserted && !(row.complete && row.worn)) failed = true;
  console.log(`${row.mapId} ${row.programId} candidates ${row.candidates}: stock complete ${row.complete} from ${row.from} in ${row.runs} runs, worn ${row.worn}, solved ${row.share} %${asserted ? "" : " (not asserted)"}`);
}
if (seen.filter((row) => row.mapId === "slopeRidge" && row.programId === "slopeRidgeTunic").length < 2) failed = true;
console.log(renderProgression(result).split("\n").filter((line) => /^\| [^|]+ \| [0-9.]+ % \| (yes|no)/.test(line)).join("\n"));
process.exitCode = failed ? 1 : 0;
