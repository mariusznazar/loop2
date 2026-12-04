// Probe: the targets each verb takes from the data after the slice, and the skills the making of the hatchet grows.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const root = process.argv[2];
const load = (p) => import(pathToFileURL(join(root, p)).href);
const { itemTargets } = await load("dist/browser/sim/action-targets.js");
const { ITEMS } = await load("dist/browser/sim/data/items.js");
const out = {};
for (const verb of ["craft", "equip", "strike", "repair", "eat", "feed", "light", "tend"]) {
  try { out[verb] = itemTargets(verb).includes("hatchet"); } catch (e) { out[verb] = `error ${e.name}`; }
}
out.binding = "binding" in ITEMS.hatchet;
out.repair = "repair" in ITEMS.hatchet;
out.weapon = "weapon" in ITEMS.hatchet;
console.log(JSON.stringify(out));
