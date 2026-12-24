// Counts the starts of each combat rule in the map runs of the three new programs, seeds 1-10.
import { buildSkills, makeState, startOf } from "../../balance/engine.mjs";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
import { stepMinute } from "../../dist/browser/sim/run.js";
import { REFERENCE_PROGRAMS as P, REFERENCE_PROGRAM_MAPS as M } from "../../tests/sim/reference-programs.mjs";

for (const id of ["wastelandDenEmber", "wastelandDenFrost", "ravineFrostEmber"]) {
  const skills = buildSkills({ ranks: { strongerSpark: 1 } });
  const kinds = {};
  for (const group of P[id].groups)
    for (const rule of group.rules) if (group.name === "Walka") kinds[rule.id] = rule.action.kind;
  const total = {};
  const runsWith = {};
  let fights = 0;
  const ends = [];
  for (let seed = 1; seed <= 10; seed++) {
    const state = makeState({ program: P[id], skills, chest: Object.fromEntries(P[id].tripPlan.take.map(({ item, count }) => [item, count])) });
    const started = startOf(state, M[id], seed, skills);
    let run = started.run;
    let last = null;
    const seen = new Set();
    while (!mapRunEnded(run) && run.minute < 3000) {
      run = stepMinute(run, started.map, started.reduced).run;
      const combat = run.lastCombat;
      if (combat?.result && combat.attackMinute !== last) {
        last = combat.attackMinute;
        fights++;
        for (const [rule, n] of Object.entries(combat.result.ruleStarts)) {
          if (!kinds[rule]) continue;
          total[kinds[rule]] = (total[kinds[rule]] ?? 0) + n;
          seen.add(kinds[rule]);
        }
      }
    }
    for (const kind of seen) runsWith[kind] = (runsWith[kind] ?? 0) + 1;
    ends.push(run.completion ? "solved" : run.death ? run.death.cause : "open");
  }
  console.log(id, M[id], "fights", fights, "starts", JSON.stringify(total), "runsWith", JSON.stringify(runsWith), ends.join(","));
}
