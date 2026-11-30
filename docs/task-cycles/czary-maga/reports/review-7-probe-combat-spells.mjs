// Probe of the reviewer of slice 7: a program holding „Podmuch” or „Zawierucha” (which the check of a
// program now takes) in a fight with the wolf, at the head of the slice. Run from the worktree root:
//   node .runs/task-cycles/czary-maga/reports/review-7-probe-combat-spells.mjs
import { newBackpack, newGear, newGearPieces } from "../../../../dist/browser/sim/character.js";
import { MAPS } from "../../../../dist/browser/sim/data/maps.js";
import { checkProgram } from "../../../../dist/browser/sim/programs.js";
import { newMapRun } from "../../../../dist/browser/sim/run.js";
import { resolveCombat } from "../../../../dist/browser/sim/combat.js";
import { newWear } from "../../../../dist/browser/sim/wear.js";
import { programFromRules } from "../../../../tests/sim/program-fixture.mjs";

const ALWAYS = { kind: "always" };
for (const [kind, skills, energy] of [
  ["spark", {}, 0],
  ["gust", {}, 100],
  ["gale", { gustSpell: { practice: 30, ranks: { galeOpening: 1 } } }, 100],
]) {
  const program = checkProgram(
    programFromRules({ condition: ALWAYS, action: { kind } }),
    null,
  );
  const { run } = newMapRun(
    MAPS.forest,
    3,
    program,
    { mapId: "forest", characterId: 1 },
    undefined,
    skills,
    newBackpack(),
    newGear(),
    newWear(),
    [],
    newGearPieces(),
  );
  try {
    const result = resolveCombat({ ...run, natureEnergy: energy }, "wolf", program);
    const first = result.exchanges.find((e) => e.characterAction !== null);
    console.log(
      `${kind} at energy ${energy}: resolved, first action of the character`,
      JSON.stringify(first?.characterAction),
      "energy after:",
      result.natureEnergy,
    );
  } catch (error) {
    console.log(`${kind} at energy ${energy}: THROWS ${error.message}`);
  }
}
