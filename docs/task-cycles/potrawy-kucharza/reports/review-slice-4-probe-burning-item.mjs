// Mutant for the probe: a burning item on the character's tile counts as the fire of a cooking.
import { readFileSync, writeFileSync } from "node:fs";
const file = new URL("./dist/browser/sim/cooking.js", import.meta.url);
const source = readFileSync(file, "utf8");
const old = "if ((campfireHere(run)?.minutesLeft ?? 0) <= 0)";
if (!source.includes(old)) throw new Error("line not found");
writeFileSync(
  file,
  source.replace(
    old,
    "if ((campfireHere(run)?.minutesLeft ?? 0) <= 0 && !run.burningItems.some((b) => b.at.q === run.character.at.q && b.at.r === run.character.at.r))",
  ),
);
