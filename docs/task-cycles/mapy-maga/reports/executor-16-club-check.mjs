// How many map runs of the thing program in the comparisons of Martwa strefa and Las — jar make the
// club and die of hunger: the map runs of the comparison's character (the practice of the map's
// chain, from chain.json) with a chest of the program's whole take list, seeds 1-500, for the
// program of the slice's base (base-programs.mjs) and the program of the worktree. A map run made
// the club where fewer stones are left in its backpack than it took. Run from the worktree's root
// with dist/ built.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const load = (path) => import(pathToFileURL(resolve(path)).href);
const { skillsFor } = await load("balance/progression.mjs");
const { sweep, seedRange } = await load("balance/engine.mjs");
const sets = {
  base: (await load(".runs/executor-16/base-programs.mjs")).REFERENCE_PROGRAMS,
  slice: (await load("tests/sim/reference-programs.mjs")).REFERENCE_PROGRAMS,
};
const chain = new Map(
  JSON.parse(readFileSync(".runs/executor-16/chain.json", "utf8")).map(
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
  for (const [version, programs] of Object.entries(sets)) {
    const program = programs[programId];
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
    const madeClub = (r) =>
      (r.backpack.stone ?? 0) < (r.taken.stone ?? 0);
    const holdsClub = (r) =>
      r.gear.mainHand === "club" || (r.backpack.club ?? 0) > 0;
    const hunger = (r) => r.outcome === "death" && r.cause === "hunger";
    const solved = (r) => r.outcome === "solved";
    const count = (predicate) => results.filter(predicate).length;
    console.log(
      JSON.stringify({
        mapId,
        programId,
        version,
        solvedShare: summary.solvedShare,
        solved: count(solved),
        takenStones: results[0].taken.stone,
        madeClub: count(madeClub),
        endingWithClub: count(holdsClub),
        dieOfHunger: count(hunger),
        madeClubAndDieOfHunger: count((r) => madeClub(r) && hunger(r)),
        solvedEndingWithClub: count((r) => solved(r) && holdsClub(r)),
        dressed: count((r) => (r.minutesBy.tend ?? 0) > 0),
        gatheredMoss: count((r) => (r.gatherMinutes.moss ?? 0) > 0),
        gatheredFiber: count((r) => (r.gatherMinutes.fiber ?? 0) > 0),
      }),
    );
  }
}
