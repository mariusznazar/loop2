import { sceneEffect } from "../../../../dist/browser/view/scene-gathering.js";
import { checkAction, checkStoredProgram } from "../../../../dist/browser/sim/program-check.js";

// Probe 1: one reading in which a gathering of sticks ends (+1) and a lantern lighting ends (-2).
const run = (stick) => ({ run: { character: { id: 1, backpack: { stick } } } });
const done = (action) => ({ kind: "activityFinished", activity: { kind: "rule", action }, minute: 1 });
for (const kind of ["flintCampfire", "lanternCampfire"]) {
  const effect = sceneEffect(run(2), run(1), [done({ kind: "gather", resource: "stick" }), done({ kind })], 100);
  console.log(kind, "->", effect === null ? "no effect" : effect.kind);
}

// Probe 2: crafted programs.
const crafted = JSON.parse('{"kind":"lanternCampfire","item":"x","__proto__":{"a":1}}');
console.log(JSON.stringify(checkAction(crafted, new Set())));
const program = {
  groups: [{ id: 1, name: "a", condition: { kind: "always" }, rules: [{ id: 1, condition: { kind: "always" }, action: { kind: "lanternCampfire" } }] }],
  nextGroupId: 2, nextRuleId: 2, tripPlan: { take: [], bring: [] },
};
try { checkStoredProgram(program, "camp"); console.log("camp: accepted"); }
catch (e) { console.log("camp: refused", e.name); }
