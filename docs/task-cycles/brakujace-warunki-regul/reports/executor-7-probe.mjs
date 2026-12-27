import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { checkProgram } from "../../dist/browser/sim/program-check.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";

const all = Object.keys(CONDITIONS);
console.log("with directions:", all.filter((k) => CONDITIONS[k].directions).join(" "));
console.log("without:", all.filter((k) => !CONDITIONS[k].directions).join(" "));
const program = programFromRules({
  condition: { kind: "healthBelow", value: 30, opposite: true },
  action: { kind: "explore" },
});
console.log("after checkProgram:", JSON.stringify(checkProgram(program).groups[0].rules[0].condition));
