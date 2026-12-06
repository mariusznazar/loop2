// Probe of Slice 15: a fed stock attempt whose supplier's map is not among the maps that open the
// candidate's map one after another. Run from the worktree's root after `npm run build`:
//   node .runs/task-cycles/sciany-drabiny/reports/executor-15-probe-feed.mjs
// The candidate is Zbocze (`slope`, opened through Las — głębiej), its supplier Las — wyręb
// (`forestClearcut`), which stands before Zbocze in the data and does not open it.
import { stockFor } from "../../../../balance/progression.mjs";
import { REFERENCE_PROGRAMS } from "../../../../tests/sim/reference-programs.mjs";

const stock = stockFor({
  take: [
    { item: "stone", count: 2 },
    { item: "stick", count: 1 },
  ],
  candidates: [
    {
      mapId: "slope",
      program: REFERENCE_PROGRAMS.emptyProgram,
      branches: [],
      feed: {
        mapId: "forestClearcut",
        program: REFERENCE_PROGRAMS.emptyProgram,
        branches: [],
        target: [{ item: "stick", count: 1 }],
      },
    },
  ],
  practice: {},
});
console.log(`runs ${stock.runs}, complete ${stock.complete}`);
