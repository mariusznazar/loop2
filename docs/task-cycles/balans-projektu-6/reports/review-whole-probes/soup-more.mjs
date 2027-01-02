// Plays Zbocze — chata from the printed start of round M4 (own character, seeds 1-300):
// the program of two dishes, and the same program with the soup alone.
import { readFileSync } from "node:fs";
import { runSeeds, seedRange } from "../../balance/engine.mjs";
import { REFERENCE_PROGRAMS } from "../../tests/sim/reference-programs.mjs";
const line = readFileSync(process.argv[2], "utf8").split("\n").filter((l) => l.startsWith("{"))
  .map((l) => JSON.parse(l))
  .find((l) => l.mapId === "slopeHut" && !l.withOpener && l.programId === "slopeHutTwoDishes");
const two = REFERENCE_PROGRAMS.slopeHutTwoDishes;
const names = (rule) => JSON.stringify(rule).includes("mushroomsWithBerries");
const play = (label, program, n = 300) => {
  const r = runSeeds({ ...line.start, program, seeds: seedRange(1, n) });
  console.log(label, r.filter((x) => x.outcome === "solved").length, "of", n);
};
const soupOnly = (soups, keepMushrooms) => {
  const p = structuredClone(two);
  // what of the walk rule stands on the second dish goes; the store of soups grows instead
  const strip = (c) => {
    if (c && typeof c === "object") {
      for (const k of Object.keys(c)) {
        if (Array.isArray(c[k])) { c[k] = c[k].filter((e) => !(e && e.item === "mushroomsWithBerries")); c[k].forEach(strip); }
        else strip(c[k]);
      }
      if (c.item === "berrySoup" && c.value === 4) c.value = soups;
    }
  };
  for (const g of p.groups) {
    g.rules = g.rules.filter((r) => !(JSON.stringify(r.action).includes("mushroomsWithBerries")));
    strip(g);
    if (!keepMushrooms) g.rules = g.rules.filter((r) => !JSON.stringify(r.action).includes('"mushroom"'));
  }
  return p;
};

const [, , , from, to, opener, ...stores] = process.argv;
const at = readFileSync(process.argv[2], "utf8").split("\n").filter((l) => l.startsWith("{")).map((l) => JSON.parse(l))
  .find((l) => l.mapId === "slopeHut" && l.withOpener === (opener === "1") && l.programId === "slopeHutTwoDishes");
const seeds = seedRange(Number(from), Number(to));
const run = (label, program) => console.log(label, runSeeds({ ...at.start, program, seeds }).filter((x) => x.outcome === "solved").length, "of", seeds.length);
run("two dishes", two);
for (const s of stores) run(`soup alone, store ${s}`, soupOnly(Number(s), true));
