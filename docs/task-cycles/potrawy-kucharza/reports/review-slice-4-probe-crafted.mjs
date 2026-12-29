// Crafted targets and fields at the program check for the two cooking kinds.
import { checkProgram } from "./dist/browser/sim/program-check.js";
import { newMapRun } from "./dist/browser/sim/run.js";
import { MAPS } from "./dist/browser/sim/data/maps.js";
import { programFromRules } from "./tests/sim/program-fixture.mjs";

const { run } = newMapRun(MAPS.forest, 1, programFromRules(), { mapId: "forest", characterId: 1 });
const bad = [undefined, null, 1, ["berrySoup"], { toString: () => "berrySoup" }, "__proto__", "constructor", "toString", "hasOwnProperty", "", "berrysoup", "berry", "x".repeat(1000)];
const results = [];
for (const kind of ["cookDish", "cookPot"]) {
  for (const item of bad) {
    try {
      checkProgram(programFromRules({ condition: { kind: "always" }, action: { kind, item } }), run);
      results.push(["ACCEPTED", kind, String(item)]);
    } catch (error) {
      if (error.constructor.name !== "ProgramCheckError") results.push([error.constructor.name, kind, error.message.slice(0, 80)]);
    }
  }
  const out = checkProgram(programFromRules({ condition: { kind: "always" }, action: { kind, item: "berrySoup", resource: "moss", extra: 1 } }), run);
  console.log(kind, "extra fields ->", JSON.stringify(out.groups[0].rules[0].action));
}
console.log("tried", bad.length * 2, "unexpected", JSON.stringify(results));
