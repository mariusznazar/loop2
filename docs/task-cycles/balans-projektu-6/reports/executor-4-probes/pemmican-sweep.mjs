// The smallest change of the numbers of „pemikan” with which neither map is solved on as many seeds as its
// opener: each triple given is laid on the built data in memory. With `quick` three and four portions
// are played, eaten below the soup's satiety and below 40, on seeds 1-150; with `full` one to four portions in every way of eating on seeds 1-500.
// node .../pemmican-sweep.mjs <trial reference-programs.mjs> <map or both> <quick or full> <satiety/percent/minutes>...
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { ITEMS } from "../../../../../dist/browser/sim/data/items.js";
import { measuredStarts, solvedOn } from "./common.mjs";

const [, , trialPath, which, depth, ...triples] = process.argv;
const trial = await import(pathToFileURL(resolve(trialPath)));
const starts = measuredStarts();
// The openers' best, as pemmican.mjs measured them: forestGlade 282 and slope 384 of 500.
const MAPS = [
  ["forestSaplings", "forestSaplingsSoups", trial.forestSaplingsPemmican, 282],
  ["slopeAlp", "slopeAlpSoups", trial.slopeAlpPemmican, 384],
].filter(([id]) => which === "both" || id === which);
for (const triple of triples) {
  const [satiety, percent, minutes] = triple.split("/").map(Number);
  ITEMS.pemmican.food.satiety = satiety;
  ITEMS.pemmican.dish.effect.percent = percent;
  ITEMS.pemmican.dish.effect.minutes = minutes;
  for (const [mapId, soups, make, opener] of MAPS) {
    const { start } = starts.find((s) => s.mapId === mapId && s.withOpener && s.programId === soups);
    const last = depth === "full" ? 500 : 150;
    const ways = [ [undefined, false], [40, false] ];
    if (mapId === "forestSaplings") ways.push([undefined, true], [40, true]);
    if (depth === "full") ways.push([30, false], [30, true], ...(mapId === "slopeAlp" ? [ [undefined, true], [40, true] ] : []));
    const found = [];
    for (const portions of depth === "full" ? [1, 2, 3, 4] : [3, 4])
      for (const [dishAt, whileDish] of ways) {
        const chest = { ...start.chest, pemmican: portions };
        delete chest.berrySoup;
        const solved = solvedOn({ ...start, chest }, make(portions, { dishAt, whileDish }), 1, last);
        found.push({ solved, by: `${portions} portions, below ${dishAt ?? "the soup's"}${whileDish ? ", no berries while it works" : ""}` });
      }
    const best = found.sort((a, b) => b.solved - a.solved)[0];
    console.log(`| ${triple} | ${mapId} | ${((best.solved / last) * 100).toFixed(1)} % (${best.by}) | opener ${opener / 5} % | ${best.solved / last >= opener / 500 ? "crossed" : "below the opener"} |`);
  }
}
