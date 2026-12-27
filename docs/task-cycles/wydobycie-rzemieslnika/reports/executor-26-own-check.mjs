// Own check of slice 26: `node <this file>` from the worktree's root, with the game built. Steps the program of
// „Zbocze — żleb” on the seeds 1-200 and counts the chippings started while a sharpening could be
// done, and the pickaxes broken while a stone was left; then what the instrument leaves of its list.
import { pathToFileURL } from "node:url";
const at = (file) => import(pathToFileURL(`${process.cwd()}/${file}`));
const { namedList, rawNamedList, skillsFor, wornFromStock } = await at("balance/character.mjs");
const { makeState, prerequisitesOf, startOf, sweep, seedRange } = await at("balance/engine.mjs");
const { REFERENCE_PROGRAMS, REFERENCE_PROGRAM_NEEDS } = await at("tests/sim/reference-programs.mjs");
const { stepMinute } = await at("dist/browser/sim/run.js");
const { mapRunEnded } = await at("dist/browser/sim/run-end.js");
const { sharpenRefusal } = await at("dist/browser/sim/mending.js");
const [mapId, archetype, program] = ["slopeGully", "craftsman", REFERENCE_PROGRAMS.slopeGullyOre];
const { gear, branches } = REFERENCE_PROGRAM_NEEDS.slopeGullyOre;
const { take } = program.tripPlan;
const list = namedList(take, gear, mapId, archetype);
const raw = rawNamedList(take, gear, mapId, {}, archetype);
const chest = Object.fromEntries(raw.map((e) => [e.item, e.count]));
const start = wornFromStock({ chest, chestPieces: [] }, { list, gear, mapId, archetype }, {});
const practice = { toolCrafting: 35, smallItemGathering: 20, eating: 15, fireStriking: 2 };
const skills = skillsFor(program, practice, branches, archetype);
const count = { chips: 0, chipsBeforeSharpening: 0, sharpenings: 0, broken: 0, brokenWithStone: 0 };
for (let seed = 1; seed <= 200; seed += 1) {
  const state = makeState({ program, skills, ...start, solvedMaps: prerequisitesOf(mapId), archetype });
  const { map, reduced, run: first } = startOf(state, mapId, seed, skills);
  let run = first, last = null;
  while (!mapRunEnded(run) && run.minute < 4000) {
    const now = run.current?.activity.kind === "rule" ? run.current : null;
    if (now && now !== last) {
      const { kind } = now.activity.action;
      const begins = !last || last.activity !== now.activity;
      if (begins && kind === "chip") {
        count.chips += 1;
        if (sharpenRefusal(run.character, "pickaxe") === null) count.chipsBeforeSharpening += 1;
      }
      if (begins && kind === "sharpen") count.sharpenings += 1;
    }
    last = now;
    const before = run.character;
    run = stepMinute(run, map, reduced).run;
    const after = run.character;
    if (before.gear.mainHand === "pickaxe" && after.gear.mainHand === null && after.backpack.pickaxe === 0) {
      count.broken += 1;
      if (before.backpack.stone > 0) count.brokenWithStone += 1;
    }
  }
}
console.log(JSON.stringify(count));
console.log("raw list", JSON.stringify(raw));
console.log("chest after the making", JSON.stringify(start.chest));
const share = (from) => sweep({ mapId, program, skills, archetype, ...from, seeds: seedRange(1, 500) }).summary.solvedShare;
console.log("solved of 1-500: as made", share(start), "with the rope of the list", share({ ...start, chest: { ...start.chest, rope: 1 } }));
