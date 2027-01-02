// „Pemikan” on „Las — młodnik” and „Zbocze — hala”: the trial programs of the branch
// task/balans-projektu-6-trial from the printed start of the soup program with the opener's character.
// node .../pemmican.mjs <path of the trial branch's reference-programs.mjs>
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { MAPS } from "../../../../../dist/browser/sim/data/maps.js";
import { measuredStarts, PROGRAMS, solvedOn } from "./common.mjs";

const trial = await import(pathToFileURL(resolve(process.argv[2])));
const starts = measuredStarts();
const share = (start, program) => solvedOn(start, program, 1, 500);
for (const [mapId, soups, make] of [
  ["forestSaplings", "forestSaplingsSoups", trial.forestSaplingsPemmican],
  ["slopeAlp", "slopeAlpSoups", trial.slopeAlpPemmican],
]) {
  const opener = MAPS[mapId].opensAfter;
  const { start, archetype } = starts.find(
    (s) => s.mapId === mapId && s.withOpener && s.programId === soups,
  );
  const openerBest = Math.max(
    ...starts
      .filter((s) => s.mapId === opener && !s.withOpener && s.archetype === archetype)
      .map((s) => share(s.start, PROGRAMS[s.programId])),
  );
  console.log(`opener ${opener} best ${openerBest} of 500 (${openerBest / 5} %)`);
  console.log(`${mapId} soups, unchanged program ${share(start, PROGRAMS[soups]) / 5} %, of the trial file ${share(start, trial[soups]) / 5} %`);
  for (const dishAt of [undefined, 30])
    for (const whileDish of [false, true])
      for (let portions = 1; portions <= 4; portions += 1) {
        const chest = { ...start.chest, pemmican: portions };
        delete chest.berrySoup;
        const solved = share({ ...start, chest }, make(portions, { dishAt, whileDish }));
        console.log(`| ${mapId} | ${portions} | eaten below ${dishAt ?? "the soup's"} | ${whileDish ? "no berries while it works" : "literal"} | ${solved / 5} % | ${solved >= openerBest ? "CROSSED" : "below the opener"} |`);
      }
}
