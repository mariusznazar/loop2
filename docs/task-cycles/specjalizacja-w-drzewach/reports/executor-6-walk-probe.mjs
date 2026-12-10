// Walk helper of slice 6: runs the built encounter code on composed runs (as tests/sim/counter.test.mjs
// does), then formats each recorded encounter with the built combat-line module that the page uses.
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const root = "the task's worktree";
const dist = (name) => import(pathToFileURL(join(root, "dist", name)).href);
const { MAPS } = await dist("browser/sim/data/maps.js");
const { resolveCombat } = await dist("browser/sim/combat.js");
const { newMapRun } = await dist("browser/sim/run.js");
const { combatText } = await dist("browser/view/combat-line.js");
const { programFromRules } = await import(
  pathToFileURL(join(root, "tests/sim/program-fixture.mjs")).href
);

const DODGE = programFromRules({
  condition: { kind: "always" },
  action: { kind: "dodge" },
});
const dodging = (ranks) => ({ dodging: { practice: 1000, ranks } });
const shield = (blows) => ({
  kind: "hideShield",
  numbers: { reduction: 2, blows },
  wear: 0,
});

function dodgingRun(skills, { worn = null } = {}) {
  const { run } = newMapRun(
    MAPS.forest,
    1,
    DODGE,
    { mapId: "forest", characterId: 1 },
    undefined,
    skills,
  );
  const gear = { ...run.character.gear };
  const gearPieces = { ...run.character.gearPieces };
  if (worn !== null) {
    gear.secondHand = worn.kind;
    gearPieces.secondHand = worn;
  }
  return {
    ...run,
    character: { ...run.character, gear, gearPieces },
  };
}

function line(label, skills, kept) {
  const result = resolveCombat(dodgingRun(skills, kept), "wolf", DODGE);
  const combat = {
    creatureId: "wolf",
    attackMinute: 10,
    resolveMinute: 15,
    result,
  };
  const actions = result.exchanges.map((e) => [
    e.characterAction?.action.kind,
    e.characterAction?.damage,
    e.characterAction?.creatureHealth,
  ]);
  return `${label}\n  exchanges (kind, damage, wolf health): ${JSON.stringify(actions)}\n  outcome: ${result.outcome}\n  paragraph: ${combatText(combat)}\n`;
}

function parryLine() {
  const program = programFromRules({
    condition: { kind: "always" },
    action: { kind: "strike", item: "stick" },
  });
  const skills = { oneHandedCombat: { practice: 1000, ranks: { parry: 1 } } };
  const { run } = newMapRun(MAPS.forest, 1, program, { mapId: "forest", characterId: 1 }, undefined, skills);
  const backpack = { ...run.character.backpack, stick: 1 };
  const skilled = { ...run, character: { ...run.character, backpack } };
  const withRank = { run: skilled };
  const result = resolveCombat(withRank.run, "wolf", program);
  const combat = { creatureId: "wolf", attackMinute: 10, resolveMinute: 15, result };
  const blows = result.exchanges.slice(0, 4).map((e) => e.creatureAction?.damage ?? null);
  return "E Uderz with stick and one rank of Parowanie\n  wolf blows (first 4 turns): " + JSON.stringify(blows) + "\n  outcome: " + result.outcome + "\n  paragraph: " + combatText(combat) + "\n";
}

const out = [
  parryLine(),
  line("A counter 1 rank, no shield", dodging({ counter: 1 }), {}),
  line("B counter 2 ranks, no shield", dodging({ counter: 2 }), {}),
  line("C counter 2 ranks, shield in second hand", dodging({ counter: 2 }), {
    worn: shield(20),
  }),
  line("D no counter, no shield", dodging({}), {}),
];
writeFileSync(
  join(root, ".runs/executor-6/walk-output.txt"),
  out.join("\n"),
  "utf8",
);
