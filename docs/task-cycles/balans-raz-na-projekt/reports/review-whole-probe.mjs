// Builds the sweep flags of every reference program by the rule of the skill, section "A rebuild of
// the simulation", and runs each on a few seeds. Run from the repository's root, after a build:
// node <this file> <repository root> <output directory> <seeds>
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [root, out, seeds] = process.argv.slice(2);
const load = (file) => import(pathToFileURL(path.join(root, file)).href);
const { BRANCHES } = await load("dist/browser/sim/data/skills.js");
const { MAPS } = await load("dist/browser/sim/data/maps.js");
const { ITEMS } = await load("dist/browser/sim/data/items.js");
const R = await load("tests/sim/reference-programs.mjs");
mkdirSync(out, { recursive: true });
const overlay = path.join(out, "craftsman-slope.json");
writeFileSync(overlay, '{ "MAPS": { "slope": { "measuredBy": "craftsman" } } }\n');

const actionsOf = (value, found = new Set()) => {
  if (Array.isArray(value)) value.forEach((v) => actionsOf(v, found));
  else if (value && typeof value === "object")
    for (const [key, v] of Object.entries(value)) {
      if (key === "action") found.add(typeof v === "string" ? v : (v.type ?? v.kind ?? v.id));
      actionsOf(v, found);
    }
  return found;
};
const pairs = (o) => Object.entries(o).map(([k, v]) => `${k}=${v}`).join(",");

for (const [id, program] of Object.entries(R.REFERENCE_PROGRAMS)) {
  const map = R.REFERENCE_PROGRAM_MAPS[id];
  const needs = R.REFERENCE_PROGRAM_NEEDS[id] ?? {};
  const used = actionsOf(program);
  const ranks = {};
  for (const [branch, row] of Object.entries(BRANCHES))
    if (
      needs.branches?.includes(branch) ||
      (row.effect.kind === "action" && used.has(row.effect.action))
    )
      ranks[branch] = row.costs.length;
  const gear = {};
  let pocket = 1;
  for (const item of needs.gear ?? []) {
    const place = ITEMS[item].fits;
    gear[place === "pocket" ? `pocket${pocket++}` : place] = item;
  }
  const take = Object.fromEntries(
    (program.tripPlan?.take ?? []).map((t) => [t.item, t.count ?? t.amount]),
  );
  const flags = ["--map", map, "--program", id, "--seeds", seeds];
  if (Object.keys(ranks).length) flags.push("--ranks", pairs(ranks));
  if (Object.keys(gear).length) flags.push("--gear", pairs(gear));
  if (Object.keys(take).length) flags.push("--chest", pairs(take));
  if (R.REFERENCE_PROGRAM_ARCHETYPES[id] !== (MAPS[map].measuredBy ?? "elementalMage"))
    flags.push("--overlay", overlay);
  const run = spawnSync("node", ["balance/cli.mjs", "sweep", ...flags], {
    cwd: root,
    encoding: "utf8",
  });
  const share = /"[a-zA-Z]*([sS]olved|[sS]hare)[a-zA-Z]*": [^\n]*/.exec(run.stdout)?.[0];
  console.log(run.status, id, flags.slice(6).join(" "), "|", share ?? run.stderr.trim().split("\n").slice(-1)[0]);
}
