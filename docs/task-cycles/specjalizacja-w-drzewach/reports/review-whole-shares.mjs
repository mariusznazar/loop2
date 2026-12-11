// Shares of each tree, tier order of its branches in the data. Run from .runs/review-whole/.
import { writeFileSync } from "node:fs";
import { BRANCHES, SKILLS } from "./head/dist/browser/sim/data/skills.js";

const lines = [];
for (const [skill, { name, thresholds }] of Object.entries(SKILLS)) {
  const branches = Object.entries(BRANCHES).filter(([, b]) => b.skill === skill);
  const whole = branches.flatMap(([, b]) => b.costs).reduce((a, c) => a + c, 0);
  const tiers = branches.map(([id, b]) => `${id}:${b.tier}`).join(" ");
  const sorted = branches.every(
    ([, b], i) => i === 0 || branches[i - 1][1].tier <= b.tier,
  );
  lines.push(
    `${name}: ${thresholds.length}/${whole} = ${Math.round((100 * thresholds.length) / whole)}% sorted=${sorted} ${tiers}`,
  );
}
writeFileSync("shares.txt", lines.join("\n") + "\n", "utf8");
console.log(lines.length);
