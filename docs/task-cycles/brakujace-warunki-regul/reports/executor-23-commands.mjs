// Makes the one list of sweep commands used for both sides. Run from the root of the change.
import { writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const load = (file) => import(pathToFileURL(path.resolve(file)).href);
const {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_MAPS,
  REFERENCE_PROGRAM_NEEDS,
} = await load("tests/sim/reference-programs.mjs");
const { BRANCHES } = await load("dist/browser/sim/data/skills.js");
const { ITEMS } = await load("dist/browser/sim/data/items.js");
const { GEAR_SLOTS } = await load("dist/browser/sim/data/gear.js");

const OVERLAY = ".runs/executor-23/craftsman-slope.json";
const commands = [];
const conditionBranches = [];

/** Every `kind` named in a condition, the parts of a list included. */
const kindsOf = (condition) =>
  condition.parts ? condition.parts.flatMap(kindsOf) : [condition.kind];

for (const [id, map] of Object.entries(REFERENCE_PROGRAM_MAPS)) {
  const program = REFERENCE_PROGRAMS[id];
  const needs = REFERENCE_PROGRAM_NEEDS[id] ?? {};
  const rules = program.groups.flatMap((group) => group.rules);
  const actions = new Set(rules.map((rule) => rule.action.kind));
  const conditions = new Set(
    [...program.groups, ...rules].flatMap((row) => kindsOf(row.condition)),
  );
  const branches = new Set(needs.branches ?? []);
  for (const [branchId, branch] of Object.entries(BRANCHES)) {
    const { effect } = branch;
    if (effect?.kind === "action" && actions.has(effect.action))
      branches.add(branchId);
    if (effect?.kind === "condition" && conditions.has(effect.condition))
      conditionBranches.push(`${id}:${branchId}`);
  }
  const gear = {};
  for (const item of needs.gear ?? []) {
    const slot = Object.keys(GEAR_SLOTS).find(
      (name) => GEAR_SLOTS[name] === ITEMS[item].fits && !(name in gear),
    );
    if (!slot) throw new Error(`${id}: no free slot for ${item}`);
    gear[slot] = item;
  }
  const pairs = (entries) => entries.map(([k, v]) => `${k}=${v}`).join(",");
  const flags = [
    ["--ranks", pairs([...branches].map((b) => [b, BRANCHES[b].costs.length]))],
    ["--gear", pairs(Object.entries(gear))],
    [
      "--chest",
      pairs(program.tripPlan.take.map(({ item, count }) => [item, count])),
    ],
  ].filter(([, value]) => value !== "");
  const overlay = id === "slopeFlintCamp" ? ["--overlay", OVERLAY] : [];
  commands.push({
    id,
    args: [
      "sweep",
      ...overlay,
      "--map",
      map,
      "--program",
      id,
      "--seeds",
      "1-500",
      ...flags.flat(),
      "--out",
      `.runs/executor-23/out/${id}.json`,
    ],
  });
}

writeFileSync(
  ".runs/executor-23/commands.json",
  `${JSON.stringify(commands, null, 2)}\n`,
);
console.log(commands.length, "commands");
console.log("programs using a branch's condition:", conditionBranches);
