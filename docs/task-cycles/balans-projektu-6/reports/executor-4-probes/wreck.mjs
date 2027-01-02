// „Pustkowie — rozbity wóz”, the one map whose reference program takes „pemikan”: every measured start of it
// and of its use with the opener's character, on seeds 1-500, with the numbers given laid on the built data.
// node .../wreck.mjs <satiety/percent/minutes>...
import { ITEMS } from "../../../../../dist/browser/sim/data/items.js";
import { measuredStarts, PROGRAMS, solvedOn } from "./common.mjs";
for (const triple of process.argv.slice(2)) {
  const [satiety, percent, minutes] = triple.split("/").map(Number);
  ITEMS.pemmican.food.satiety = satiety;
  Object.assign(ITEMS.pemmican.dish.effect, { percent, minutes });
  for (const { mapId, programId, withOpener, start } of measuredStarts())
    if (mapId === "wastelandWreck")
      console.log(`| ${triple} | ${withOpener ? "opener's character" : "own character"} | ${programId} | ${solvedOn(start, PROGRAMS[programId], 1, 500) / 5} % |`);
}
