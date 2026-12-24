// Las - wataha II measured with the character of Las - wataha, every program shown.
// args: overlay file or "-", seeds first-last, threads, output file
import { readFileSync, writeFileSync } from "node:fs";
import { applyOverlay } from "../../balance/overlay.mjs";
import { measureProgression } from "../../balance/progression.mjs";
import { withThreads } from "../../balance/threads.mjs";
import { seedRange } from "../../balance/engine.mjs";
import { needsOf, skillsFor } from "../../balance/character.mjs";
import { REFERENCE_PROGRAMS } from "../../tests/sim/reference-programs.mjs";

const [overlayFile, range, threads, out] = process.argv.slice(2);
const overlays =
  overlayFile === "-" ? [] : [JSON.parse(readFileSync(overlayFile, "utf8"))];
for (const overlay of overlays) applyOverlay(overlay);
const [first, last] = range.split("-").map(Number);
const rows = [];
const inputs = {};
const result = await withThreads(
  { threads: Number(threads), overlays },
  (measure) =>
    measureProgression({
      ladder: [
        "forestEdge",
        "forest",
        "forestDeep",
        "forestPack",
        "forestPack2",
      ],
      mapIds: ["forestPack2"],
      seeds: seedRange(first, last),
      runProgram: async (input) => {
        const measured = await measure.measureProgram(input);
        if (input.withOpener) {
          rows.push(measured.row);
          inputs[input.programId] = input;
        }
        return measured;
      },
      runStocks: measure.programStocks,
    }),
);
const [map] = result.maps;
console.log(
  `seeds ${range} overlay ${overlayFile}: opener best ${(100 * map.openerBestShare).toFixed(1)}, with the opener's character ${(100 * map.withOpenerShare).toFixed(1)}, harder ${map.harder}`,
);
const { practiceIn } = Object.values(inputs)[0];
console.log("practice in", JSON.stringify(practiceIn));
rows.sort((x, y) => y.solvedShare - x.solvedShare);
for (const row of rows.slice(0, 10))
  console.log(
    row.programLabel,
    row.programId,
    (100 * row.solvedShare).toFixed(1),
    row.solveMedian,
    JSON.stringify(row.deaths),
    JSON.stringify(row.stock.chest),
  );
const suspect = rows[0].programId;
console.log(
  "skills of",
  suspect,
  JSON.stringify(
    skillsFor(REFERENCE_PROGRAMS[suspect], practiceIn, needsOf(suspect).branches),
  ),
);
if (out) writeFileSync(out, JSON.stringify({ rows, inputs }));
