// Probe: which branches the best program of Las — matecznik needs, and whether 9 or 10 practice of the dressing skill buys „Ucisk”.
import { neededBranches, usesEveryRule } from "../../../balance/progression.mjs";
import { REFERENCE_PROGRAMS } from "../../../tests/sim/reference-programs.mjs";
import { BRANCHES } from "../../../dist/browser/sim/data/skills.js";
const program = REFERENCE_PROGRAMS.forestLairClub;
console.log("needed", neededBranches(program));
const skill = Object.entries(BRANCHES).find(([id]) => id === "pressure")[1].skill;
console.log("pressure skill", skill);
for (const n of [9, 10, 11]) console.log(n, usesEveryRule("forestLairClub", { [skill]: n }));
