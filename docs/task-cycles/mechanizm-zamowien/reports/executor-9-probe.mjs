// Probe of slice 9: today's maps play as before. Every map of the data runs with its reference
// programs, seeds 1 to 3, on the build of a base checkout and on the build of this one; the map run
// must be equal after every game minute, apart from `madeHereCounts`, which only this build has and
// which must stay empty.
// Run: node executor-9-probe.mjs <base root> <this root>   (both built with `npm run build`)
import { isDeepStrictEqual } from "node:util";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [baseRoot, headRoot] = process.argv.slice(2);
const load = (root, path) => import(pathToFileURL(join(root, path)).href);

async function sideOf(root) {
  return {
    engine: await load(root, "balance/engine.mjs"),
    character: await load(root, "balance/character.mjs"),
    maps: (await load(root, "dist/browser/sim/data/maps.js")).MAPS,
    items: (await load(root, "dist/browser/sim/data/items.js")).ITEMS,
    gear: (await load(root, "dist/browser/sim/data/gear.js")).GEAR_SLOTS,
    fits: (await load(root, "dist/browser/sim/character.js")).fitsSlot,
    step: (await load(root, "dist/browser/sim/run.js")).stepMinute,
    ended: (await load(root, "dist/browser/sim/run-end.js")).mapRunEnded,
    solving: await load(root, "dist/browser/sim/solving.js"),
  };
}
const base = await sideOf(baseRoot);
const head = await sideOf(headRoot);
const reference = await load(headRoot, "tests/sim/reference-programs.mjs");
const { REFERENCE_PROGRAMS, REFERENCE_PROGRAM_MAPS } = reference;

/** The programs written for `mapId`, or for the nearest map opening it that has one. */
function programsOf(mapId) {
  for (let at = mapId; at !== undefined; at = head.maps[at].opensAfter) {
    const found = Object.keys(REFERENCE_PROGRAM_MAPS).filter(
      (id) => REFERENCE_PROGRAM_MAPS[id] === at,
    );
    if (found.length > 0) return found;
  }
  throw new Error(`no program for ${mapId}`);
}

function start(side, mapId, programId, seed) {
  const program = structuredClone(REFERENCE_PROGRAMS[programId]);
  const { branches, gear: worn } = side.character.needsOf(programId);
  const practice = Object.fromEntries(
    Object.keys(side.engine.buildSkills()).map((id) => [id, 1000]),
  );
  const skills = side.character.skillsFor(program, practice, branches);
  const gear = {};
  for (const item of worn) {
    const slot = Object.keys(side.gear).find(
      (each) => !gear[each] && side.fits(item, each),
    );
    gear[slot] = item;
  }
  const chest = Object.fromEntries(
    program.tripPlan.take.map(({ item, count }) => [item, count]),
  );
  const state = side.engine.makeState({
    program,
    skills,
    gear,
    chest,
    solvedMaps: side.engine.prerequisitesOf(mapId),
  });
  return side.engine.startOf(state, mapId, seed, skills);
}

let runs = 0;
let minutes = 0;
const ends = {};
const faults = [];
for (const mapId of Object.keys(head.maps)) {
  for (const programId of programsOf(mapId)) {
    for (const seed of [1, 2, 3]) {
      const a = start(base, mapId, programId, seed);
      const b = start(head, mapId, programId, seed);
      let before = a.run;
      let after = b.run;
      let fault = null;
      for (;;) {
        const { madeHereCounts, ...rest } = after;
        if (!isDeepStrictEqual(madeHereCounts, {})) fault = "counts not empty";
        else if (!isDeepStrictEqual(before, rest)) fault = "runs differ";
        else if (
          !isDeepStrictEqual(
            base.solving.solvingRequirements(before, a.map),
            head.solving.solvingRequirements(after, b.map),
          )
        )
          fault = "requirements differ";
        if (
          fault ||
          base.ended(before) ||
          before.minute >= base.engine.DEFAULT_CAP_MINUTES
        )
          break;
        const one = base.step(before, a.map, a.reduced);
        const two = head.step(after, b.map, b.reduced);
        if (!isDeepStrictEqual(one.events, two.events)) {
          fault = "events differ";
          break;
        }
        before = one.run;
        after = two.run;
        minutes += 1;
      }
      runs += 1;
      const end = before.completion ? "solved" : before.death ? "death" : "cap";
      ends[end] = (ends[end] ?? 0) + 1;
      if (fault)
        faults.push({ mapId, programId, seed, fault, minute: before.minute });
    }
  }
}
console.log(
  JSON.stringify({
    maps: Object.keys(head.maps).length,
    runs,
    minutes,
    ends,
    faults: faults.length,
    first: faults.slice(0, 10),
  }),
);
process.exitCode = faults.length > 0 ? 1 : 0;
