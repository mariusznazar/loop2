// Prints the stock and share of the four programs with a club on the two maps, seeds 1-500.
import { measureProgression } from "../../balance/progression.mjs";
import { withThreads } from "../../balance/threads.mjs";

const programs = [
  "ravineClub",
  "deadZoneClubAndBandages",
  "forestLairClub",
  "forestLairFlameClub",
];
const result = await withThreads({ threads: 8, overlays: [] }, (measure) =>
  measureProgression({
    mapIds: ["forestLair", "deadZone"],
    atOnce: 8,
    runProgram: measure.measureProgram,
    runStocks: measure.programStocks,
  }),
);
for (const row of result.rows.filter((each) => programs.includes(each.programId))) {
  const { stock } = row;
  const pieces = Object.values(stock.chest).reduce((a, b) => a + b, 0);
  console.log(
    JSON.stringify({
      map: row.mapId,
      program: row.programId,
      share: row.solvedShare,
      complete: stock.complete,
      runs: stock.runs,
      from: stock.mapId,
      fedBy: stock.feederMapId ?? null,
      pieces,
      chest: stock.chest,
    }),
  );
}
