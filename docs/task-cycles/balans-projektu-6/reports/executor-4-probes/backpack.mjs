// The backpack on slope, slope2 and slope3: for each rank 0-8 of „Mocne plecy” the best share of the map
// and of its opener, both with the opener's character. Screens every program on seeds 1-40, then plays
// at most six, those within 12.5 points of the best, on seeds 1-500.
// node .../backpack.mjs <maps, comma separated> <first rank> <last rank>
import { MAPS } from "../../../../../dist/browser/sim/data/maps.js";
import { makeState } from "../../../../../balance/engine.mjs";
import { buyBranch } from "../../../../../dist/browser/sim/branch-ranks.js";
import { measuredStarts, PROGRAMS, solvedOn } from "./common.mjs";

const starts = measuredStarts().filter((s) => s.archetype === "elementalMage");
const ranked = (start, rank) => {
  const skills = structuredClone(start.skills);
  if (rank > 0) skills.smallItemGathering.ranks.strongBack = rank;
  return { ...start, skills };
};
function best(lines, rank) {
  const screened = lines
    .map((line) => ({
      line,
      n: solvedOn(ranked(line.start, rank), PROGRAMS[line.programId], 1, 40),
    }))
    .sort((a, b) => b.n - a.n);
  const kept = screened
    .filter(({ n }) => n >= screened[0].n - 5)
    .slice(0, 6);
  return kept
    .map(({ line }) => ({
      programId: line.programId,
      solved: solvedOn(
        ranked(line.start, rank),
        PROGRAMS[line.programId],
        1,
        500,
      ),
    }))
    .sort((a, b) => b.solved - a.solved)[0];
}
for (const mapId of process.argv[2].split(",")) {
  const opener = MAPS[mapId].opensAfter;
  const own = starts.find((s) => s.mapId === mapId && !s.withOpener);
  const practice = own.practiceIn.smallItemGathering;
  const skills = structuredClone(own.start.skills);
  skills.smallItemGathering.ranks = {};
  let state = makeState({ skills });
  let affordable = 0;
  for (;;) {
    const next = buyBranch(state, state.team.characters[0].id, "strongBack").state;
    if (next === state) break;
    state = next;
    affordable += 1;
  }
  console.log(`${mapId}: own practice of gathering ${practice}, buys ${affordable} ranks`);
  for (let rank = +process.argv[3]; rank <= +process.argv[4]; rank += 1) {
    const map = best(starts.filter((s) => s.mapId === mapId && s.withOpener), rank);
    const open = best(starts.filter((s) => s.mapId === opener && !s.withOpener), rank);
    console.log(
      `| ${mapId} | ${15 + rank} | ${map.programId} ${map.solved / 5} % | ${opener} ${open.programId} ${open.solved / 5} % | ${map.solved < open.solved ? "harder" : "NOT HARDER"} | ${rank <= affordable ? "counts" : "information"} |`,
    );
  }
}
