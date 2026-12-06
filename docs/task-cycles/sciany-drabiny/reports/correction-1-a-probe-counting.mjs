// Prints, for each map of the game's data in its order, the labels of the reference programs that count
// on it under the rule of the mode progression, and the programs that count on no map before their own.
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { countsOn } from "../../balance/progression.mjs";
import { REFERENCE_PROGRAMS, REFERENCE_PROGRAM_MAPS } from "../../tests/sim/reference-programs.mjs";
const ids = Object.keys(REFERENCE_PROGRAMS);
const label = (id) => `P${ids.indexOf(id) + 1}`;
const lines = [];
for (const mapId of Object.keys(MAPS)) {
  const counting = ids.filter((id) => countsOn(id, mapId));
  const own = ids.filter((id) => REFERENCE_PROGRAM_MAPS[id] === mapId);
  lines.push(`${mapId} | counts: ${counting.length} | written for it: ${own.map(label).join(" ") || "-"} | not counting: ${ids.filter((id) => !counting.includes(id)).map(label).join(" ")}`);
}
console.log(lines.join("\n"));
