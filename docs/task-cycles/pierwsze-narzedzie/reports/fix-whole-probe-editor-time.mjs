// Probe of the fix of the review of the whole change (Minor 13): which times of an action in the
// program editor differ now that the editor passes the target of a fixed-time action to
// `actionMinutes`? For every action whose data give fixed minutes (or the step of a map), every item
// and resource of the data as its target, and a character with every branch of the data at its
// highest rank, compares the minutes with the target and without it, with no gear in the pockets, so
// that only the branches can differ. Prints the differing pairs and their count, then the minutes of
// „Napraw - Wlocznia” with „Sprawne rece” alone. Run from the worktree's root after `npm run build`:
//   node .runs/task-cycles/pierwsze-narzedzie/reports/fix-whole-probe-editor-time.mjs
// Prints ASCII only.
import { ACTIONS } from "../../../../dist/browser/sim/data/actions.js";
import { ITEMS } from "../../../../dist/browser/sim/data/items.js";
import { BRANCHES, SKILLS } from "../../../../dist/browser/sim/data/skills.js";
import { actionMinutes } from "../../../../dist/browser/sim/skills.js";

const skills = {};
for (const skill of Object.keys(SKILLS)) skills[skill] = { practice: 0, ranks: {} };
for (const [id, branch] of Object.entries(BRANCHES))
  skills[branch.skill].ranks[id] = branch.costs.length;

let compared = 0;
const differing = [];
for (const [kind, def] of Object.entries(ACTIONS)) {
  if (def.combat || (def.minutes !== null && typeof def.minutes === "object"))
    continue;
  const base = def.minutes ?? 20;
  for (const item of Object.keys(ITEMS)) {
    compared += 1;
    const bare = actionMinutes(base, kind, skills);
    const named = actionMinutes(base, kind, skills, item);
    if (bare !== named) differing.push(`${kind} ${item}: ${bare} -> ${named}`);
  }
}
console.log(`pairs compared: ${compared}, differing: ${differing.length}`);
for (const line of differing) console.log(`  ${line}`);

const nimble = { toolmaking: { practice: 0, ranks: { nimbleHands: 2 } } };
console.log(
  `effect of nimbleHands: ${JSON.stringify(BRANCHES.nimbleHands.effect)}`,
);
console.log(
  `repair spear, base ${ACTIONS.repair.minutes}, with nimbleHands rank 2: ` +
    `without target ${actionMinutes(ACTIONS.repair.minutes, "repair", nimble)}, ` +
    `with target ${actionMinutes(ACTIONS.repair.minutes, "repair", nimble, "spear")}`,
);
