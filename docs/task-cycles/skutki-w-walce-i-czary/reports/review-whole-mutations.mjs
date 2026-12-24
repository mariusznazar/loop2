// Run from the copy of the build and the tests: each mutation changes one place of the built code,
// runs the focused tests and puts the file back.
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const S = "dist/browser/sim/combat-spells.js";
const G = "dist/browser/sim/saved-game.js";
const C = "dist/browser/sim/completed-understanding.js";
const K = "dist/browser/sim/combat.js";
const V = "dist/browser/view/combat-line.js";
const P = "dist/browser/sim/program.js";
const MUTATIONS = [
  ["feed a beaten creature", S, 'creatureHealth > 0 ? skillBonus(skills, "burnFeed", action.kind) : 0', 'skillBonus(skills, "burnFeed", action.kind)'],
  ["brittle ice always", S, '(slow ? skillBonus(skills, "slowedDamage", action.kind) : 0)', 'skillBonus(skills, "slowedDamage", action.kind)'],
  ["burn damage branch gone", S, 'leaves.damage + skillBonus(skills, "burnDamage")', "leaves.damage"],
  ["slow turns branch gone", S, 'leaves.turns + skillBonus(skills, "slowTurns")', "leaves.turns"],
  ["stun freezes slow parity", S, "takesNext: !slow.takesNext", "takesNext: stun ? slow.takesNext : !slow.takesNext"],
  ["slow takes a turn beside a stun in the record", S, "slow.takesNext && stun === undefined", "slow.takesNext"],
  ["fire below zero", S, "Math.min(burn.damage, creatureHealth)", "burn.damage"],
  ["fire ends at death", S, "burn.turns === 1 && creatureHealth > 0", "burn.turns === 1"],
  ["ends kept when the creature ended the fight", K, "ended ? unended(effects) : effects", "effects"],
  ["recast allowed", P, 'leaves?.recast === "refused"', "false"],
  ["no-effect refusal gone", G, "if (acted.length === 0)", "if (false)"],
  ["burnedDown takes any last turn", G, "(first || turn.characterAction === null)", "true"],
  ["burnedDown ignores first", G, "(first || turn.characterAction === null)", "turn.characterAction === null"],
  ["any creature proves nothing in carrying", C, "return lists.creatures.length > 0", "return false"],
  ["fire end sentence dropped", V, "`${subject} gaśnie`", "``"],
];
const TESTS = [
  "sim/combat-effects",
  "sim/effect-spells",
  "sim/effect-branches",
  "sim/weakening",
  "sim/saved-game-spells-cast",
  "sim/completed-understanding",
  "sim/carried-combat-set",
  "sim/combat-discovery",
  "view/combat-line-spells",
  "sim/combat-spells",
].map((name) => `tests/${name}.test.mjs`);

function run() {
  const result = spawnSync(
    process.execPath,
    ["--test", "--test-concurrency=3", ...TESTS],
    { encoding: "utf8" },
  );
  const failed = [...result.stdout.matchAll(/✖ (.*?) \(\d/gu)].map((m) => m[1].slice(0, 110));
  return { status: result.status, failed: [...new Set(failed)] };
}

const log = (line) => appendFileSync("../mutations.txt", `${line}\n`);
log(`baseline ${run().status}`);
for (const [name, file, from, to] of MUTATIONS) {
  const whole = readFileSync(file, "utf8");
  if (whole.split(from).length !== 2) {
    log(`NOMATCH ${name}`);
    continue;
  }
  writeFileSync(file, whole.replace(from, () => to));
  const { status, failed } = run();
  writeFileSync(file, whole);
  log(`${status ? "KILLED" : "SURVIVED"} ${name} | ${failed.length} | ${failed[0] ?? ""}`);
}
