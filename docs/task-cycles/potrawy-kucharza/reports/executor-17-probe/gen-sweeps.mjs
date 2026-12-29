// Prints one line per reference program: its identifier, its map and the sweep flags the rebuild
// section of the balance skill gives for it, as tab-separated fields. Read-only; writes no file.
import { pathToFileURL } from "node:url";
import path from "node:path";

const root = process.argv[2];
const at = (rel) => pathToFileURL(path.join(root, rel)).href;
const { REFERENCE_PROGRAMS, REFERENCE_PROGRAM_MAPS, REFERENCE_PROGRAM_NEEDS, REFERENCE_PROGRAM_ARCHETYPES } =
  await import(at("tests/sim/reference-programs.mjs"));
const { BRANCHES } = await import(at("dist/browser/sim/data/skills.js"));
const { needsOf } = await import(at("balance/program-needs.mjs"));
const { neededBranches, slotsOf } = await import(at("balance/character.mjs"));

for (const id of Object.keys(REFERENCE_PROGRAMS)) {
  const program = REFERENCE_PROGRAMS[id];
  const needs = needsOf(id);
  const branches = [...new Set([...needs.branches, ...neededBranches(program)])];
  const ranks = branches.map((b) => `${b}=${BRANCHES[b].costs.length}`);
  const filled = new Set();
  const gear = needs.gear.map((item) => {
    const slot = slotsOf(item).find((each) => !filled.has(each));
    if (slot === undefined) throw new Error(`${id}: no slot for ${item}`);
    filled.add(slot);
    return `${slot}=${item}`;
  });
  const chest = program.tripPlan.take.map(({ item, count }) => `${item}=${count}`);
  const map = REFERENCE_PROGRAM_MAPS[id];
  const craftsmanOnSlope = REFERENCE_PROGRAM_ARCHETYPES[id] === "craftsman" && map === "slope";
  const args = [];
  if (craftsmanOnSlope) args.push("--overlay", path.join(root, ".runs/executor-17/craftsman-slope.json"));
  if (ranks.length) args.push("--ranks", ranks.join(","));
  if (gear.length) args.push("--gear", gear.join(","));
  if (chest.length) args.push("--chest", chest.join(","));
  console.log([id, map, args.join(" ")].join("\t"));
}
