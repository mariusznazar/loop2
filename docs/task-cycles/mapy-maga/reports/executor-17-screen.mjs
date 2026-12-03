// Screens one variant of the numbers of Martwa strefa, laid in memory with the instrument's overlay:
// every reference program is swept on seeds 1-500 from the map's own chain and with its opener's
// character, with the stocks of stock.mjs, as the mode progression does. Writes one JSON object with
// the solved count of each program on both sides.
// usage: node screen.mjs <chain.json> <stock dir> <variant.json> <out.json> [seeds like 1-500]
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { contexts, load, REFERENCE_PROGRAMS } from "./screen-lib.mjs";

const { skillsFor } = await load("balance/progression.mjs");
const { applyOverlay } = await load("balance/overlay.mjs");
const { sweep, seedRange } = await load("balance/engine.mjs");
const { programLabels } = await load("balance/describe.mjs");
const { MAPS } = await load("dist/browser/sim/data/maps.js");

const [chainFile, stockDir, variantFile, out, seedsText = "1-500"] = process.argv.slice(2);
const { name, patch } = JSON.parse(readFileSync(variantFile, "utf8"));
const [from, to] = seedsText.split("-").map(Number);
const seeds = seedRange(from, to);
const labels = programLabels(REFERENCE_PROGRAMS);
const context = contexts(chainFile);
const restore = applyOverlay({ MAPS: { deadZone: patch } });
const result = {
  name,
  patch,
  seeds: seedsText,
  attackers: structuredClone(MAPS.deadZone.attackers),
  solving: structuredClone(MAPS.deadZone.solving),
  openerBest: context.openerBest,
  own: {},
  opener: {},
};
for (const programId of Object.keys(REFERENCE_PROGRAMS)) {
  const stocks = JSON.parse(readFileSync(join(stockDir, `${programId}.json`), "utf8"));
  const program = REFERENCE_PROGRAMS[programId];
  for (const side of ["own", "opener"]) {
    const { summary } = sweep({
      mapId: "deadZone",
      program,
      seeds,
      skills: skillsFor(program, context[side].practice),
      gear: {},
      chest: stocks[side].chest,
      chestPieces: stocks[side].chestPieces,
    });
    result[side][labels[programId]] = summary.solved;
  }
}
restore();
writeFileSync(out, JSON.stringify(result));
const top = (side) =>
  Object.entries(result[side])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([label, solved]) => `${label} ${solved}`)
    .join(", ");
console.log(`${name}: own ${top("own")} | opener ${top("opener")}`);
