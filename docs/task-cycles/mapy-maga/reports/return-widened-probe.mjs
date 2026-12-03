// Prints, for forestRavine and deadZone, the maps widenedMapsOf of balance/progression.mjs would give:
// maps whose opener stands in the chain of openers, other than the map and the chain.
import { MAPS } from "../../../../dist/browser/sim/data/maps.js";
import { prerequisitesOf } from "../../../../balance/engine.mjs";
for (const mapId of ["forestRavine", "deadZone"]) {
  const chain = prerequisitesOf(mapId);
  const widened = Object.keys(MAPS).filter(
    (id) => id !== mapId && !chain.includes(id) && chain.includes(MAPS[id].opensAfter),
  );
  console.log(mapId, "chain:", chain.join(","), "widened:", widened.join(","));
}
