// „Pustkowie — rozbity wóz” with its own character (seeds 1-500): its program with other counts of „pemikan”
// and sticks on its list „Zabierz” and, with `later`, a second portion given below 55 satiety, under the
// numbers given. The chest holds what the list asks, so the supply is not measured.
// node .../wreck-portions.mjs <satiety/percent/minutes>...
import { ITEMS } from "../../../../../dist/browser/sim/data/items.js";
import { measuredStarts, PROGRAMS, solvedOn } from "./common.mjs";
const { start } = measuredStarts().find((s) => s.mapId === "wastelandWreck" && !s.withOpener && s.programId === "wastelandWreckPemmican");
for (const triple of process.argv.slice(2)) {
  const [satiety, percent, minutes] = triple.split("/").map(Number);
  ITEMS.pemmican.food.satiety = satiety;
  Object.assign(ITEMS.pemmican.dish.effect, { percent, minutes });
  for (const [portions, sticks] of [ [2, 12], [3, 11], [4, 10] ])
    for (const later of [false, true]) {
      const program = structuredClone(PROGRAMS.wastelandWreckPemmican);
      program.tripPlan.take = [{ item: "lantern", count: 1 }, { item: "pemmican", count: portions }, { item: "stick", count: sticks }];
      if (later) program.groups[0].rules[0].condition = { kind: "fedSatietyBelow", value: 55 };
      const chest = { ...start.chest, pemmican: portions, stick: Math.max(sticks, start.chest.stick ?? 0) };
      console.log(`| ${triple} | ${portions} | ${sticks} | ${later ? "below 55" : "below 80"} | ${solvedOn({ ...start, chest }, program, 1, 500) / 5} % |`);
    }
}
