// For each pose and outfit: how many pixels of each worn item are seen, and where one hides wholly.
import { ARCHETYPE_LAYERS } from "../../../../dist/browser/sim/data/worn-things.js";
import { dressOf } from "../../../../dist/browser/view/worn-layers.js";
import { OUTFITS, lay, posesOf } from "./executor-23-sheet.mjs";
for (const arch of ["elementalMage", "craftsman"]) {
  const worn = ARCHETYPE_LAYERS[arch].worn;
  for (const key of ["cap", "fiber", "leather", "fur", "legs", "shield", "carrier"]) {
    const item = Object.values(OUTFITS[key])[0];
    const files = [worn[item].frames.file, worn[item].parts.file];
    const rows = posesOf(arch).map((p) => {
      const count = (outfit) => lay(p.cells(dressOf(arch, outfit))).owner.filter((o) => files.includes(o)).length;
      return [p.name, count(OUTFITS[key]), count(OUTFITS[["fiber", "leather", "fur"].includes(key) ? `full${key[0].toUpperCase()}${key.slice(1)}` : "fullFur"])];
    });
    const least = Math.min(...rows.map((r) => r[1])), leastFull = Math.min(...rows.map((r) => r[2]));
    console.log(arch, key, "least", least, "least in full", leastFull, "of", rows.length);
    const few = rows.filter((r) => Math.min(r[1], r[2]) < 12);
    if (few.length) console.log("   ", few.map((r) => r.join(":")).join(", "));
  }
}
