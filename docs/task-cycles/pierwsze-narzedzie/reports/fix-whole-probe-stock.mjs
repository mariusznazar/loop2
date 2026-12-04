// Probe of the fix of the review of the whole change (blocking finding 3): can any take list of the
// reference program with the toporek, under the stock rule of the mode `progression` (D-477), give it
// the fibre or the rope its toporek needs? The stone is gathered on Zbocze itself; fibre and rope can
// only come from the chest, so from manual runs of the maps of the chain of Zbocze by the best
// program of each. The probe measures that chain with the best programs of the full measurement and
// the program with the toporek, then asks the instrument for a list of one fibre and for a list of
// one rope, from each candidate alone (its fed attempt included) and from all of them.
// Run from the worktree's root, after the game is built (`npm run build`):
//   node .runs/task-cycles/pierwsze-narzedzie/reports/fix-whole-probe-stock.mjs
// Prints ASCII only.
import { measureProgression, stockFor } from "../../../../balance/progression.mjs";
import { programLabels } from "../../../../balance/describe.mjs";
import { CREATURES } from "../../../../dist/browser/sim/data/creatures.js";
import { ITEMS } from "../../../../dist/browser/sim/data/items.js";
import { MAPS } from "../../../../dist/browser/sim/data/maps.js";
import { REFERENCE_PROGRAMS } from "../../../../tests/sim/reference-programs.mjs";

const ids = Object.keys(REFERENCE_PROGRAMS);
const labels = programLabels(REFERENCE_PROGRAMS);
const toporekProgram = ids[ids.length - 1];
// The best programs of Skraj lasu, Las and Las - glebiej in the full tables of slice 12.
const programIds = [ids[9], ids[26], ids[27], toporekProgram];
const chain = ["forestEdge", "forest", "forestDeep"];
const measured = measureProgression({
  mapIds: [...chain, "slope"],
  programIds,
});
const summaries = new Map(measured.maps.map((map) => [map.mapId, map]));
const before = chain.map((mapId) => summaries.get(mapId));

const feedOf = (map, earlier) => {
  if (map.stockMapId === null) return null;
  const supplier = earlier.find(({ mapId }) => mapId === map.stockMapId);
  const { take } = REFERENCE_PROGRAMS[map.bestProgramId].tripPlan;
  return {
    mapId: supplier.mapId,
    program: REFERENCE_PROGRAMS[supplier.bestProgramId],
    target: take.map(({ item, count }) => ({
      item,
      count: Math.min(count, map.stockChest[item] ?? 0),
    })),
  };
};
const candidates = before.map((map, index) => ({
  mapId: map.mapId,
  program: REFERENCE_PROGRAMS[map.bestProgramId],
  feed: feedOf(map, before.slice(0, index)),
}));

console.log("items of the recipes:");
for (const item of ["stoneHatchet", "rope"])
  console.log(`  ${item}: ${JSON.stringify(ITEMS[item].recipe.uses)}`);
console.log("maps that lay fiber, stone or rope:");
for (const [id, map] of Object.entries(MAPS)) {
  const laid = map.resources
    .filter(({ id: item, density }) =>
      ["fiber", "stone", "rope"].includes(item) && density > 0,
    )
    .map(({ id: item }) => item);
  if (laid.length > 0) console.log(`  ${id}: ${laid.join(", ")}`);
}
console.log("loot of the creatures:");
for (const [id, creature] of Object.entries(CREATURES))
  console.log(`  ${id}: ${creature.loot.map(({ item }) => item).join(", ") || "none"}`);

for (const map of before) {
  const program = REFERENCE_PROGRAMS[map.bestProgramId];
  const actions = program.groups.flatMap((group) =>
    group.rules.map((rule) => rule.action),
  );
  const fibre = actions.filter(
    (action) => action.resource === "fiber" || action.item === "rope",
  ).length;
  console.log(
    `${map.mapId}: best ${labels[map.bestProgramId]}, share ${map.bestShare}; ` +
      `rules that gather fiber or make rope: ${fibre}; ` +
      `bring list ${program.tripPlan.bring.map(({ item }) => item).join(",")}`,
  );
}

const practice = summaries.get("slope").practiceIn;
const named = [...candidates.map((c) => [c.mapId, [c]]), ["all", candidates]];
for (const item of ["fiber", "rope"])
  for (const [name, chosen] of named) {
    const stock = stockFor({
      take: [{ item, count: 1 }],
      candidates: chosen,
      practice,
    });
    console.log(
      `list of 1 ${item} from ${name}: complete ${stock.complete}, runs ${stock.runs}, ` +
        `${item} in the chest ${stock.chest[item] ?? 0}, chest ${JSON.stringify(stock.chest)}`,
    );
  }
