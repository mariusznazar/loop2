// Whether the row of the thing program of the comparisons of Martwa strefa and Las — jar carries the
// stone and makes the club: the map runs of the comparison's character (the practice of the map's
// chain, from chain.json) with a chest of the program's whole take list, seeds 1-500. Run from the
// worktree's root with dist/ built.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const load = (path) => import(pathToFileURL(resolve(path)).href);
const { skillsFor } = await load("balance/progression.mjs");
const { sweep, seedRange } = await load("balance/engine.mjs");
const { REFERENCE_PROGRAMS } = await load("tests/sim/reference-programs.mjs");
const chain = new Map(
  JSON.parse(readFileSync(".runs/executor-14/chain.json", "utf8")).map(
    (map) => [map.mapId, map],
  ),
);
const own = ["forestEdge", "forest", "forestDeep", "forestPack", "forestRavine"];
for (const [mapId, programId, maps] of [
  ["deadZone", "deadZoneClubAndBandages", own],
  ["forestRavine", "ravineClub", own.slice(0, 4)],
]) {
  const practice = {};
  for (const id of maps)
    for (const [skill, value] of Object.entries(chain.get(id).practicePaid))
      practice[skill] = (practice[skill] ?? 0) + value;
  const program = REFERENCE_PROGRAMS[programId];
  const chest = Object.fromEntries(
    program.tripPlan.take.map(({ item, count }) => [item, count]),
  );
  const { summary, results } = sweep({
    mapId,
    program,
    seeds: seedRange(1, 500),
    skills: skillsFor(program, practice),
    gear: {},
    chest,
  });
  const holdsClub = (r) =>
    r.gear.mainHand === "club" || (r.backpack.club ?? 0) > 0;
  const stoneUsed = (r) => (r.backpack.stone ?? 0) < (r.taken.stone ?? 0);
  console.log(
    JSON.stringify({
      mapId,
      programId,
      solvedShare: summary.solvedShare,
      takenStones: results[0].taken.stone,
      runsWithStoneUsed: results.filter(stoneUsed).length,
      runsEndingWithClub: results.filter(holdsClub).length,
      solvedRunsEndingWithClub: results.filter(
        (r) => r.outcome === "solved" && holdsClub(r),
      ).length,
    }),
  );
}
