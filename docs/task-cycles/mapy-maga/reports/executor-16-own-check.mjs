// Compares the reference programs of the slice's base with those of the worktree: only the order of
// the groups of deadZoneClubAndBandages may differ, and without the thing it must be deadZoneNoFire.
// Run from the worktree's root.
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const load = (path) => import(pathToFileURL(resolve(path)).href);
const base = (await load(".runs/executor-16/base-programs.mjs")).REFERENCE_PROGRAMS;
const next = (await load("tests/sim/reference-programs.mjs")).REFERENCE_PROGRAMS;

const bare = (group) => ({
  name: group.name,
  condition: group.condition,
  rules: group.rules.map(({ condition, action }) => ({ condition, action })),
});
const groups = (program) => program.groups.map(bare);

assert.deepEqual(Object.keys(next), Object.keys(base));
let equal = 0;
for (const id of Object.keys(base))
  if (id !== "deadZoneClubAndBandages") {
    assert.deepStrictEqual(next[id], base[id], id);
    equal += 1;
  }

const was = base.deadZoneClubAndBandages;
const is = next.deadZoneClubAndBandages;
assert.deepStrictEqual(is.tripPlan, was.tripPlan);
const byName = (list) => [...list].sort((a, b) => a.name.localeCompare(b.name));
assert.deepStrictEqual(byName(groups(is)), byName(groups(was)));

const noFire = groups(next.deadZoneNoFire);
const baseNames = noFire.map((group) => group.name);
const names = is.groups.map((group) => group.name);
assert.deepStrictEqual(names.slice(0, noFire.length), baseNames);
const thing = (list) => list.filter((name) => !baseNames.includes(name));
assert.deepStrictEqual(thing(names), thing(was.groups.map((group) => group.name)));

const isThing = ({ action }) =>
  action.kind === "pressure" || action.item === "club";
const without = groups(is)
  .filter((group) => baseNames.includes(group.name))
  .map((group) => ({ ...group, rules: group.rules.filter((rule) => !isThing(rule)) }));
assert.deepStrictEqual(without, noFire);
const fight = groups(is).find((group) => group.name === "Walka").rules;
assert.deepStrictEqual(fight.map(isThing), [true, true, true, false, false]);

writeFileSync(
  ".runs/executor-16/own-check.txt",
  `groups of the base: ${was.groups.map((g) => g.name).join(" | ")}\n` +
    `groups now:         ${names.join(" | ")}\n`,
);
console.log(`other programs equal: ${equal}; all assertions passed`);
