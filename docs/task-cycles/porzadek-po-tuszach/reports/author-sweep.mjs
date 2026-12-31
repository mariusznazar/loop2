// Runs `sweep` of every reference program on the seeds 1-500 in one checkout, after its build:
// node sweep.mjs <root of the checkout>. The result of each program is <root>/.runs/sweep/<id>.json.
import { execFile } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(process.argv[2]);
const load = (path) => import(pathToFileURL(join(root, path)).href);
const reference = await load("tests/sim/reference-programs.mjs");
const { MAPS } = await load("dist/browser/sim/data/maps.js");
const { BRANCHES } = await load("dist/browser/sim/data/skills.js");
const { ITEMS } = await load("dist/browser/sim/data/items.js");

/** Every `kind` of an action the rules of `value` use. */
function kinds(value, found = new Set()) {
  if (Array.isArray(value)) value.forEach((part) => kinds(part, found));
  else if (value && typeof value === "object") {
    if (value.action?.kind) found.add(value.action.kind);
    Object.values(value).forEach((part) => kinds(part, found));
  }
  return found;
}

/** A slot for each item of the gear: the place the item fits, each pocket by its number. */
function gearFlag(items) {
  let pockets = 0;
  return items.map((item) => {
    const place = ITEMS[item].fits;
    return `${place === "pocket" ? `pocket${++pockets}` : place}=${item}`;
  });
}

mkdirSync(join(root, ".runs/sweep"), { recursive: true });
const jobs = Object.entries(reference.REFERENCE_PROGRAMS).map(([id, program]) => {
  const map = reference.REFERENCE_PROGRAM_MAPS[id];
  const archetype = reference.REFERENCE_PROGRAM_ARCHETYPES[id];
  const needs = reference.REFERENCE_PROGRAM_NEEDS[id] ?? {};
  const args = ["balance/cli.mjs", "sweep", "--map", map, "--program", id];
  args.push("--seeds", "1-500", "--out", `.runs/sweep/${id}.json`);
  const used = kinds(program);
  const branches = new Set(needs.branches ?? []);
  for (const [branch, row] of Object.entries(BRANCHES))
    if (row.effect.kind === "action" && used.has(row.effect.action))
      branches.add(branch);
  if (branches.size > 0)
    args.push(
      "--ranks",
      [...branches].map((b) => `${b}=${BRANCHES[b].costs.length}`).join(","),
    );
  if (needs.gear) args.push("--gear", gearFlag(needs.gear).join(","));
  const take = program.tripPlan?.take ?? [];
  if (take.length > 0)
    args.push("--chest", take.map((e) => `${e.item}=${e.count}`).join(","));
  if ((MAPS[map].measuredBy ?? "elementalMage") !== archetype) {
    const overlay = `.runs/sweep/overlay-${id}.json`;
    writeFileSync(
      join(root, overlay),
      JSON.stringify({ MAPS: { [map]: { measuredBy: archetype } } }),
    );
    args.push("--overlay", overlay);
  }
  return { id, args };
});

const failed = [];
let next = 0;
let done = 0;
async function worker() {
  while (next < jobs.length) {
    const { id, args } = jobs[next++];
    await new Promise((settle) => {
      execFile(process.execPath, args, { cwd: root }, (error, out, err) => {
        if (error) failed.push(`${id}: ${err.trim().split("\n")[0]}`);
        console.log(`${++done}/${jobs.length} ${id}${error ? " FAILED" : ""}`);
        settle();
      });
    });
  }
}
await worker();
console.log(`programs=${jobs.length} failed=${failed.length}`);
for (const line of failed) console.log(line);
