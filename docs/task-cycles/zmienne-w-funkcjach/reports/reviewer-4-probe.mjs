// Probe of reviewer 4: lists every condition of a rule of a function in DOCUMENT.
// Run from the worktree root: node .runs/task-cycles/zmienne-w-funkcjach/reports/reviewer-4-probe.mjs
import { DOCUMENT } from "../../../../tests/sim/saved-game-fixture.mjs";

const { functions } = DOCUMENT.game;
const { copy } = DOCUMENT.game.run;
for (const [list, entries] of Object.entries({
  functions,
  "copy.functions": copy.functions,
  "copy.baseFunctions": copy.baseFunctions,
}))
  for (const { id, rules } of entries)
    for (const rule of rules)
      console.log(list, id, rule.id, JSON.stringify(rule.condition));
