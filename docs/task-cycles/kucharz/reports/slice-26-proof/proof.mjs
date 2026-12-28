// Runs `sweep` of every reference program on the seeds 1-500 and the `progression` of the two maps in
// one checkout. Usage: node proof.mjs <checkout> <outDir>. Flags are derived from that checkout's data
// and written to <outDir>/flags.json, so that the two sides can be compared.
import { execFile } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";

const run = promisify(execFile);
const [checkout, out] = process.argv.slice(2).map((each) => resolve(each));
mkdirSync(join(out, "sweep"), { recursive: true });
const from = (path) => import(pathToFileURL(join(checkout, path)).href);
const reference = await from("tests/sim/reference-programs.mjs");
const { BRANCHES } = await from("dist/browser/sim/data/skills.js");
const { GEAR_SLOTS } = await from("dist/browser/sim/data/gear.js");
const { MAPS } = await from("dist/browser/sim/data/maps.js");
const { fitsSlot } = await from("dist/browser/sim/character.js");
const { neededBranches } = await from("balance/character.mjs");
const { needsOf } = await from("balance/program-needs.mjs");

const overlay = ".runs/craftsman-overlay.json";
mkdirSync(join(checkout, ".runs"), { recursive: true });
const commands = {};
for (const [id, program] of Object.entries(reference.REFERENCE_PROGRAMS)) {
  const map = reference.REFERENCE_PROGRAM_MAPS[id];
  const archetype = reference.REFERENCE_PROGRAM_ARCHETYPES[id];
  const args = ["sweep", "--map", map, "--program", id, "--seeds", "1-500"];
  if (archetype !== (MAPS[map].measuredBy ?? "elementalMage")) {
    const path = `.runs/overlay-${map}-${archetype}.json`;
    writeFileSync(
      join(checkout, path),
      JSON.stringify({ MAPS: { [map]: { measuredBy: archetype } } }),
    );
    args.push("--overlay", path);
  }
  const { branches = [], gear = [] } = needsOf(id);
  const ranks = [...new Set([...branches, ...neededBranches(program)])];
  if (ranks.length)
    args.push(
      "--ranks",
      ranks.map((b) => `${b}=${BRANCHES[b].costs.length}`).join(","),
    );
  const slots = {};
  for (const item of gear) {
    const slot = Object.keys(GEAR_SLOTS).find(
      (each) => fitsSlot(item, each) && !(each in slots),
    );
    if (!slot) throw new Error(`${id}: no slot for ${item}`);
    slots[slot] = item;
  }
  const pairs = (entries) => entries.map(([k, v]) => `${k}=${v}`).join(",");
  if (gear.length) args.push("--gear", pairs(Object.entries(slots)));
  const { take } = program.tripPlan;
  if (take.length)
    args.push("--chest", pairs(take.map((e) => [e.item, e.count])));
  commands[id] = args;
}
writeFileSync(join(out, "flags.json"), JSON.stringify(commands, null, 1));

const cli = (args) =>
  run(process.execPath, ["balance/cli.mjs", ...args], {
    cwd: checkout,
    maxBuffer: 1 << 26,
  });
const queue = Object.entries(commands);
let failed = 0;
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      const [id, args] = next;
      try {
        await cli([...args, "--out", join(out, "sweep", `${id}.json`)]);
      } catch (error) {
        failed += 1;
        console.log(`${id}: ${error.stderr ?? error.message}`);
      }
    }
  }),
);
console.log(`sweep: ${Object.keys(commands).length} programs, ${failed} failed`);
const started = Date.now();
const { stderr } = await cli([
  "progression",
  "--maps",
  "forestDeep,slope",
  "--tuning-seeds",
  "1-100",
  "--jobs",
  "4",
  "--out",
  join(out, "progression.md"),
]);
writeFileSync(join(out, "progression.stderr.txt"), stderr);
console.log(`progression: ${Math.round((Date.now() - started) / 1000)} s`);
