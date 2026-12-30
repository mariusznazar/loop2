// Runs `sweep` for every reference program in the tree given as the working directory, as the section
// "A rebuild of the simulation" of the balance skill gives: node sweeps.mjs <side>
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const tree = process.cwd();
const load = (file) => import(pathToFileURL(path.join(tree, file)));
const {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_MAPS,
  REFERENCE_PROGRAM_NEEDS,
} = await load("tests/sim/reference-programs.mjs");
const { BRANCHES } = await load("dist/browser/sim/data/skills.js");
const { GEAR_SLOTS } = await load("dist/browser/sim/data/gear.js");
const { ITEMS } = await load("dist/browser/sim/data/items.js");

const side = process.argv[2];
mkdirSync(".runs/executor-4", { recursive: true });
mkdirSync(`.runs/executor-4/${side}`, { recursive: true });
const overlay = ".runs/executor-4/craftsman-slope.json";
writeFileSync(
  overlay,
  JSON.stringify({ MAPS: { slope: { measuredBy: "craftsman" } } }),
);

for (const [id, program] of Object.entries(REFERENCE_PROGRAMS)) {
  const needs = REFERENCE_PROGRAM_NEEDS[id] ?? {};
  const map = REFERENCE_PROGRAM_MAPS[id];
  const kinds = new Set(
    program.groups.flatMap((group) =>
      group.rules.map((rule) => rule.action.kind),
    ),
  );
  const branches = new Set(needs.branches ?? []);
  for (const [name, branch] of Object.entries(BRANCHES))
    if (branch.effect.kind === "action" && kinds.has(branch.effect.action))
      branches.add(name);
  const taken = new Set();
  const gear = (needs.gear ?? []).map((item) => {
    const slot = Object.entries(GEAR_SLOTS).find(
      ([name, place]) => place === ITEMS[item].fits && !taken.has(name),
    )[0];
    taken.add(slot);
    return `${slot}=${item}`;
  });
  const chest = program.tripPlan.take.map(
    ({ item, count }) => `${item}=${count}`,
  );
  const flags = ["sweep"];
  if (id === "slopeFlintCamp") flags.push("--overlay", overlay);
  flags.push("--map", map, "--program", id, "--seeds", "1-500");
  if (branches.size)
    flags.push(
      "--ranks",
      [...branches].map((n) => `${n}=${BRANCHES[n].costs.length}`).join(","),
    );
  if (gear.length) flags.push("--gear", gear.join(","));
  if (chest.length) flags.push("--chest", chest.join(","));
  flags.push("--out", `.runs/executor-4/${side}/${id}.json`);
  try {
    execFileSync("node", ["balance/cli.mjs", ...flags], { stdio: "pipe" });
    console.log(`ok ${id}`);
  } catch (error) {
    console.log(`FAIL ${id} ${flags.join(" ")}\n${error.stderr}`);
    process.exitCode = 1;
  }
}
