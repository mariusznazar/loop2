// Which data change of this task moves the solved share of Zbocze: measures it with the built game's
// data as it is, with the wolf's loot taken away in memory, with the mushroom and the herb taken off
// Zbocze, and with both. Only the best program of each map of the chain and Zbocze's own are run.
import { CREATURES } from "../../../../dist/browser/sim/data/creatures.js";
import { MAPS } from "../../../../dist/browser/sim/data/maps.js";
import { measureProgression } from "../../../../balance/progression.mjs";

const programIds = [
  "forestDeepBest",
  "slopeStoneKeeper",
  "forestSettledWrap",
  "forestDeepSparkBest",
];
const loot = CREATURES.wolf.loot;
const resources = MAPS.slope.resources;
const trimmed = resources.filter(
  ({ id }) => id !== "mushroom" && id !== "herb",
);

for (const [name, noLoot, noNewResources] of [
  ["as-is", false, false],
  ["no-wolf-loot", true, false],
  ["no-mushroom-herb", false, true],
  ["neither", true, true],
]) {
  CREATURES.wolf.loot = noLoot ? [] : loot;
  MAPS.slope.resources = noNewResources ? trimmed : resources;
  const { rows } = measureProgression({ mapIds: ["slope"], programIds });
  const row = rows.find(({ programId }) => programId === "slopeStoneKeeper");
  console.log(
    `${name}: solved ${row.solved} of ${row.runs}, stock runs ${row.stock.runs}, capped ${row.capped}`,
  );
}
