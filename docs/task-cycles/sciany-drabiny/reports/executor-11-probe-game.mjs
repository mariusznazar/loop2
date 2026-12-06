// Own-work probe of Slice 11. Run from the worktree's root after `npm run build`:
//   node .runs/task-cycles/sciany-drabiny/reports/executor-11-probe-game.mjs
import assert from "node:assert/strict";
import { MAPS } from "../../../../dist/browser/sim/data/maps.js";
import { SKILLS } from "../../../../dist/browser/sim/data/skills.js";
import { measureProgression } from "../../../../balance/progression.mjs";
import { prerequisitesOf, seedRange } from "../../../../balance/engine.mjs";

// On the game's own data and order, as the command line measures: no ladder is given.
const order = Object.keys(MAPS);
const target = "forestRavine";
const before = order.slice(0, order.indexOf(target));
const options = {
  seeds: seedRange(1, 6),
  programIds: ["forestBest", "forestLoopWithStock", "forestDeepBest", "forestDeepSettledPatrol", "forestBandages"],
};
const all = await measureProgression({ ...options, mapIds: [...before, target] });
const alone = await measureProgression({ ...options, mapIds: [target], thingProgramId: "forestBandages" });
const of = (id) => all.maps.find((m) => m.mapId === id);
const [measured] = alone.maps;
for (const id of Object.keys(SKILLS))
  assert.equal(measured.practiceIn[id] ?? 0, before.reduce((s, m) => s + (of(m).practicePaid[id] ?? 0), 0), id);
assert.deepEqual(measured, of(target));
const solved = before.filter((m) => of(m).solvable);
assert.deepEqual(alone.comparisons[0].candidates, solved);
const chain = prerequisitesOf(target);
const outside = solved.filter((m) => !chain.includes(m) && of(m).practicePaid && Object.keys(of(m).practicePaid).length > 0);
assert.ok(outside.length > 0);
console.log("before", before.join(","));
console.log("candidates", solved.join(","));
console.log("outside the chain, paying practice", outside.join(","));
console.log("practiceIn", JSON.stringify(measured.practiceIn));
console.log("stocks", alone.rows.map((r) => `${r.programId}:${r.stock.mapId}:${r.stock.runs}:${r.stock.complete}`).join(" "));
console.log("opener", measured.opener, measured.openerBestShare, measured.withOpenerShare);
