// How many map runs of the thing programs in the comparisons of Martwa strefa and Las — jar make the
// club and die of hunger: the map runs of the comparison's character (the practice of the map's
// chain, from chain.json) with a chest of the program's whole take list, seeds 1-500, on the numbers
// of the worktree ("slice"), and on Martwa strefa also on those of the slice's base ("base"), laid in
// memory with the instrument's overlay: the chance of the wolf's attack 0.03 a minute, the one number
// the slice changed. A map run made the club where fewer stones are left in its backpack than it
// took. Run from the worktree's root with dist/ built.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const load = (path) => import(pathToFileURL(resolve(path)).href);
const { skillsFor } = await load("balance/progression.mjs");
const { sweep, seedRange } = await load("balance/engine.mjs");
const { applyOverlay } = await load("balance/overlay.mjs");
const { MAPS } = await load("dist/browser/sim/data/maps.js");
const { REFERENCE_PROGRAMS } = await load("tests/sim/reference-programs.mjs");
const chain = new Map(
  JSON.parse(readFileSync(process.argv[2], "utf8")).map((map) => [map.mapId, map]),
);
const own = ["forestEdge", "forest", "forestDeep", "forestPack", "forestRavine"];
const BASE = {
  MAPS: { deadZone: { attackers: [{ id: "wolf", chancePerMinute: 0.03, cooldownMinutes: 29 }] } },
};
for (const [mapId, programId, maps, version] of [
  ["deadZone", "deadZoneClubAndBandages", own, "base"],
  ["deadZone", "deadZoneClubAndBandages", own, "slice"],
  ["forestRavine", "ravineClub", own.slice(0, 4), "slice"],
]) {
  const restore = version === "base" ? applyOverlay(BASE) : () => {};
  const practice = {};
  for (const id of maps)
    for (const [skill, value] of Object.entries(chain.get(id).practicePaid))
      practice[skill] = (practice[skill] ?? 0) + value;
  const program = REFERENCE_PROGRAMS[programId];
  const chest = Object.fromEntries(program.tripPlan.take.map(({ item, count }) => [item, count]));
  const { summary, results } = sweep({
    mapId,
    program,
    seeds: seedRange(1, 500),
    skills: skillsFor(program, practice),
    gear: {},
    chest,
  });
  const madeClub = (r) => (r.backpack.stone ?? 0) < (r.taken.stone ?? 0);
  const holdsClub = (r) => r.gear.mainHand === "club" || (r.backpack.club ?? 0) > 0;
  const hunger = (r) => r.outcome === "death" && r.cause === "hunger";
  const solved = (r) => r.outcome === "solved";
  const count = (predicate) => results.filter(predicate).length;
  console.log(
    JSON.stringify({
      mapId,
      programId,
      version,
      attackers: MAPS[mapId].attackers,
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
  restore();
}
