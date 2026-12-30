// Prints the flags of `sweep` for each reference program, read from the reference data by the balance
// instrument's own helpers: one line per program, tab-separated: id, map, ranks, gear, chest, archetype.
import { pathToFileURL } from "node:url";

const root = process.argv[2];
const url = (path) => pathToFileURL(`${root}/${path}`).href;
const ref = await import(url("tests/sim/reference-programs.mjs"));
const { needsOf } = await import(url("balance/program-needs.mjs"));
const { slotsOf, neededBranches } = await import(url("balance/character.mjs"));
const { BRANCHES } = await import(url("dist/browser/sim/data/skills.js"));

for (const id of Object.keys(ref.REFERENCE_PROGRAMS)) {
  const program = ref.REFERENCE_PROGRAMS[id];
  const needs = needsOf(id);
  const branches = [...new Set([...needs.branches, ...neededBranches(program)])];
  const ranks = branches.map((b) => `${b}=${BRANCHES[b].costs.length}`);
  const filled = new Set();
  const gear = [];
  for (const item of needs.gear) {
    const slot = slotsOf(item).find((each) => !filled.has(each));
    filled.add(slot);
    gear.push(`${slot}=${item}`);
  }
  const chest = (program.tripPlan?.take ?? []).map(({ item, count }) => `${item}=${count}`);
  console.log(
    [id, ref.REFERENCE_PROGRAM_MAPS[id], ranks.join(","), gear.join(","), chest.join(","), ref.REFERENCE_PROGRAM_ARCHETYPES[id]].join("\t"),
  );
}
