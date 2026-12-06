// Own-work check of Slice 16: in the mode `progression` on the game's data, seeds 1-500, is the best
// program of Las — matecznik `forestLairClub`, and is it measured with the club in its hand and a
// bandage in each of its three pockets, put on from a stock gathered in full from the maps before it?
// It then measures the same program from the same inputs with four changes, to say what the pockets
// give: with the club alone as its gear, also from the stock of all four pieces, with no gear but that stock, and with a
// made-up practice of 60 of „Opatrywanie małych ran”, from which „Ucisk” is bought.
// Run from the worktree's root after `npm run build`:
//   node .runs/task-cycles/sciany-drabiny/reports/executor-16-probe-ownwork.mjs
// Exit 0 where the best program of the map is `forestLairClub`, it solves one seed or more and wears
// all four pieces from a complete stock, and it is harder than Las — wataha; else exit 1. The four
// changed measurements are printed and not asserted.
import { availableParallelism } from "node:os";
import { needsOf, skillsFor, wornFromStock } from "../../../../balance/character.mjs";
import { measureProgram, measureProgression } from "../../../../balance/progression.mjs";
import { withThreads } from "../../../../balance/threads.mjs";
import { REFERENCE_PROGRAMS, REFERENCE_PROGRAM_NEEDS } from "../../../../tests/sim/reference-programs.mjs";

const ID = "forestLairClub";
const inputs = [];
const result = await withThreads({ threads: availableParallelism() - 2 }, (measure) =>
  measureProgression({
    mapIds: ["forestLair"],
    runProgram: async (measurement) => {
      const out = await measure.measureProgram(measurement);
      if (measurement.mapId === "forestLair" && measurement.programId === ID)
        inputs.push({ measurement, row: out.row });
      return out;
    },
  }),
);
const total = (practice) => Object.values(practice).reduce((sum, n) => sum + n, 0);
inputs.sort((a, b) => total(b.measurement.practiceIn) - total(a.measurement.practiceIn));
const [own, opener] = inputs;
const needs = needsOf(ID);
const describe = (label, measurement, row) => {
  const worn = wornFromStock(row.stock, needsOf(ID).gear, {});
  const skills = skillsFor(REFERENCE_PROGRAMS[ID], measurement.practiceIn, needsOf(ID).branches);
  const bought = Object.values(skills).flatMap((skill) => Object.entries(skill.ranks)).filter(([, rank]) => rank > 0);
  console.log(
    `${label}: solved ${row.solvedShare} % (${row.solved} of ${row.runs}); stock complete ${row.stock.complete} from ${row.stock.mapId} fed by ${row.stock.feederMapId ?? "-"} in ${row.stock.runs} runs; hand ${worn.gear.mainHand ?? "-"}, pockets ${[1, 2, 3].map((n) => worn.gear[`pocket${n}`] ?? "-").join(" ")}; practice of tending ${measurement.practiceIn.tending ?? 0}; ranks ${bought.map(([id, rank]) => `${id} ${rank}`).join(", ")}`,
  );
  return worn;
};
const [summary] = result.maps;
console.log(`best of Las — matecznik: ${summary.bestProgramId} ${summary.bestShare} %; opener best ${summary.openerBestShare} %, with the opener's character ${summary.withOpenerShare} %, harder ${summary.harder}`);
const worn = describe("own character", own.measurement, own.row);
describe("character of the opener", opener.measurement, opener.row);

const again = (label, change) => {
  const before = { ...REFERENCE_PROGRAM_NEEDS[ID] };
  const measurement = { ...own.measurement, stock: undefined, ...change(own.measurement) };
  const { row } = measureProgram(measurement);
  describe(label, measurement, row);
  REFERENCE_PROGRAM_NEEDS[ID] = before;
};
again("gear: the club alone", () => {
  REFERENCE_PROGRAM_NEEDS[ID] = { branches: needs.branches, gear: ["club"] };
  return {};
});
again("gear: the club alone, the stock of the four pieces", () => {
  REFERENCE_PROGRAM_NEEDS[ID] = { branches: needs.branches, gear: ["club"] };
  return { stock: own.row.stock };
});
again("gear: none, the stock of the four pieces", () => {
  REFERENCE_PROGRAM_NEEDS[ID] = { branches: needs.branches, gear: [] };
  return { stock: own.row.stock };
});
again("with a made-up practice of 60 of tending", (m) => ({ practiceIn: { ...m.practiceIn, tending: 60 } }));

const all = worn.gear.mainHand === "club" && [1, 2, 3].every((n) => worn.gear[`pocket${n}`] === "bandage");
process.exitCode =
  summary.bestProgramId === ID && summary.solvable && own.row.stock.complete && all && summary.harder ? 0 : 1;
