// Probe of the review of slice 8. Run from the worktree root after `npm run build`:
// node docs/task-cycles/pierwsza-mapa-kucharza/reports/review-8-probe.mjs
import { MAPS } from "../../../../dist/browser/sim/data/maps.js";
import { CONDITIONS } from "../../../../dist/browser/sim/data/conditions.js";
import { checkStoredProgram } from "../../../../dist/browser/sim/program-check.js";
import { newMapRun, stepMinute } from "../../../../dist/browser/sim/run.js";
import { withLaidMap } from "../../../../tests/sim/laid-map.mjs";
import { programFromRules } from "../../../../tests/sim/program-fixture.mjs";

const rule = (action, condition = { kind: "always" }) =>
  programFromRules({ condition, action });
const attempt = (name, body) => {
  try {
    console.log(name, "->", JSON.stringify(body()));
  } catch (error) {
    console.log(name, "-> threw", error.constructor.name, error.message);
  }
};
const walk = { kind: "walkToWanderers" };
attempt("camp walk", () => checkStoredProgram(rule(walk), "camp") && "accepted");
attempt("map walk, extra key", () =>
  checkStoredProgram(rule({ ...walk, resource: "x" })).groups[0].rules[0].action,
);
attempt("stored -1", () =>
  checkStoredProgram(rule(walk, { kind: "fedSatietyBelow", value: -1 })).groups[0]
    .rules[0].condition,
);
for (const value of [Infinity, NaN, null])
  attempt(`stored ${value}`, () =>
    checkStoredProgram(rule(walk, { kind: "fedSatietyBelow", value })) && "accepted",
  );
const c = CONDITIONS.fedSatietyBelow;
console.log("default/unit/step", c.defaultValue, c.unit, c.step);
