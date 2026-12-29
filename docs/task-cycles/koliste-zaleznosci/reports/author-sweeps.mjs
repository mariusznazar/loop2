// Runs `balance sweep` for every reference program on its map, seeds 1-500, in the checkout it is
// started in, with the flags the skill loop2-balance gives, and writes one result per program into
// the directory named as the first argument. The commands go to commands.txt beside the results.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const load = (path) => import(pathToFileURL(resolve(path)).href);
const {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_MAPS,
  REFERENCE_PROGRAM_ARCHETYPES,
  REFERENCE_PROGRAM_NEEDS,
} = await load("tests/sim/reference-programs.mjs");
const { BRANCHES } = await load("dist/browser/sim/data/skills.js");
const { MAPS } = await load("dist/browser/sim/data/maps.js");
const { slotsOf } = await load("balance/character.mjs");

const out = process.argv[2];
mkdirSync(out, { recursive: true });
mkdirSync(".runs", { recursive: true });
const commands = [];
for (const [id, program] of Object.entries(REFERENCE_PROGRAMS)) {
  const map = REFERENCE_PROGRAM_MAPS[id];
  const needs = REFERENCE_PROGRAM_NEEDS[id] ?? {};
  const used = new Set(
    program.groups.flatMap((group) => group.rules.map((r) => r.action.kind)),
  );
  const branches = new Set(needs.branches ?? []);
  for (const [branch, { effect }] of Object.entries(BRANCHES))
    if (effect.kind === "action" && used.has(effect.action))
      branches.add(branch);
  const filled = new Set();
  const gear = (needs.gear ?? []).map((item) => {
    const slot = slotsOf(item).find((each) => !filled.has(each));
    filled.add(slot);
    return `${slot}=${item}`;
  });
  const args = ["balance/cli.mjs", "sweep"];
  const archetype = REFERENCE_PROGRAM_ARCHETYPES[id];
  if (archetype !== (MAPS[map].measuredBy ?? "elementalMage")) {
    const overlay = `.runs/overlay-${archetype}-${map}.json`;
    writeFileSync(
      overlay,
      JSON.stringify({ MAPS: { [map]: { measuredBy: archetype } } }),
    );
    args.push("--overlay", overlay);
  }
  args.push("--map", map, "--program", id, "--seeds", "1-500");
  const ranks = [...branches].map((b) => `${b}=${BRANCHES[b].costs.length}`);
  if (ranks.length) args.push("--ranks", ranks.join(","));
  if (gear.length) args.push("--gear", gear.join(","));
  const chest = program.tripPlan.take.map((t) => `${t.item}=${t.count}`);
  if (chest.length) args.push("--chest", chest.join(","));
  args.push("--out", `${out}/${id}.json`);
  commands.push(`node ${args.join(" ")}`);
  writeFileSync(`${out}/commands.txt`, commands.join("\n") + "\n");
  execFileSync(process.execPath, args, { stdio: "inherit" });
  console.log("done", id);
}
console.log("programs", commands.length);
