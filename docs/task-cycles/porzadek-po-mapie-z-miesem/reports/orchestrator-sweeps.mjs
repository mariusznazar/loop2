// Runs `balance sweep` for the reference programs in the tree given as the first argument.
// usage: node sweeps.mjs <tree> <outDir> [--list]
// The tree has to be built. The same selection and flags are used on both sides of a comparison.
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [tree, outDir, mode] = process.argv.slice(2);
const load = (path) => import(pathToFileURL(resolve(tree, path)).href);
const { MAPS } = await load("dist/browser/sim/data/maps.js");
const { ITEMS } = await load("dist/browser/sim/data/items.js");
const { BRANCHES } = await load("dist/browser/sim/data/skills.js");
const refs = await load("tests/sim/reference-programs.mjs");
const { slotsOf, neededBranches } = await load("balance/character.mjs");

const dishes = Object.keys(ITEMS).filter((id) => ITEMS[id].dish !== undefined);
const ids = Object.keys(refs.REFERENCE_PROGRAMS);

function isAffected(id) {
  const map = MAPS[refs.REFERENCE_PROGRAM_MAPS[id]];
  const text = JSON.stringify(refs.REFERENCE_PROGRAMS[id]);
  return (
    map.fed !== undefined ||
    /"feed/.test(text) ||
    dishes.some((dish) => text.includes(`"${dish}"`))
  );
}

const affected = ids.filter(isAffected);
const sample = ids.filter((id) => !isAffected(id)).filter((_, i) => i % 6 === 0);
const chosen = [...affected, ...sample];

function argsOf(id) {
  const mapId = refs.REFERENCE_PROGRAM_MAPS[id];
  const program = refs.REFERENCE_PROGRAMS[id];
  const needs = refs.REFERENCE_PROGRAM_NEEDS[id] ?? {};
  const args = ["--map", mapId, "--program", id];
  const branches = new Set([
    ...(needs.branches ?? []),
    ...neededBranches(program),
  ]);
  if (branches.size > 0)
    args.push(
      "--ranks",
      [...branches].map((b) => `${b}=${BRANCHES[b].costs.length}`).join(","),
    );
  const filled = new Set();
  const gear = (needs.gear ?? []).map((item) => {
    const slot = slotsOf(item).find((each) => !filled.has(each));
    filled.add(slot);
    return `${slot}=${item}`;
  });
  if (gear.length > 0) args.push("--gear", gear.join(","));
  const take = program.tripPlan?.take ?? [];
  const entries = Array.isArray(take)
    ? take.map((each) =>
        Array.isArray(each) ? each : [each.item, each.count],
      )
    : Object.entries(take);
  if (entries.length > 0)
    args.push("--chest", entries.map(([i, n]) => `${i}=${n}`).join(","));
  const archetype = refs.REFERENCE_PROGRAM_ARCHETYPES[id] ?? "elementalMage";
  if (archetype !== (MAPS[mapId].measuredBy ?? "elementalMage")) {
    const overlay = `.runs/overlays/${mapId}-${archetype}.json`;
    mkdirSync(join(tree, ".runs/overlays"), { recursive: true });
    writeFileSync(
      join(tree, overlay),
      JSON.stringify({ MAPS: { [mapId]: { measuredBy: archetype } } }),
    );
    args.push("--overlay", overlay);
  }
  return args;
}

console.log(
  `programs ${ids.length}, affected ${affected.length}, sample ${sample.length}`,
);
if (mode === "--list") {
  for (const id of chosen) console.log(argsOf(id).join(" "));
  process.exit(0);
}

mkdirSync(resolve(outDir), { recursive: true });
const queue = chosen.flatMap((id) =>
  ["1-250", "251-500"].map((seeds) => ({ id, seeds })),
);
let failed = 0;
async function worker() {
  for (let job = queue.shift(); job; job = queue.shift()) {
    const out = join(resolve(outDir), `${job.id}.${job.seeds}.json`);
    const code = await new Promise((done) => {
      const child = spawn(
        process.execPath,
        [
          "balance/cli.mjs",
          "sweep",
          ...argsOf(job.id),
          "--seeds",
          job.seeds,
          "--out",
          out,
        ],
        { cwd: tree, stdio: ["ignore", "ignore", "pipe"] },
      );
      let errors = "";
      child.stderr.on("data", (data) => (errors += data));
      child.on("close", (status) => {
        if (status !== 0) console.log(job.id, job.seeds, errors.slice(0, 600));
        done(status);
      });
    });
    if (code !== 0) failed += 1;
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
console.log(`done, ${chosen.length} programs, failed runs ${failed}`);
process.exit(failed === 0 ? 0 : 1);
