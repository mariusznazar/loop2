// Builds a saved document: a mage that knows everything, with a club in the hand, a tunic worn, a
// wolf's fang to take and a program that enchants the club. Run from the worktree's root.
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const load = (path) => import(pathToFileURL(join(process.cwd(), path)).href);
const { newGame, createCharacter, withSaveTime } = await load(
  "dist/browser/sim/game.js",
);
const { savedGame, loadSavedGame } = await load(
  "dist/browser/sim/saved-game.js",
);
const { fullUnderstanding } = await load("tests/sim/understanding-fixture.mjs");

const created = createCharacter(newGame(), "Agent").state;
const [mage] = created.team.characters;
const rule = {
  id: 1,
  condition: { kind: "always" },
  action: { kind: "enchantFlame", item: "club" },
};
const program = {
  groups: [
    {
      id: 1,
      name: "Grupa 1",
      condition: { kind: "always" },
      rules: [rule],
    },
  ],
  nextGroupId: 2,
  nextRuleId: 2,
  tripPlan: { take: [{ item: "wolfFang", count: 1 }], bring: [] },
};
const state = {
  ...created,
  understanding: fullUnderstanding(),
  programs: [{ ...created.programs[0], program }],
  team: {
    ...created.team,
    chest: { pieces: { wolfFang: 3 } },
    characters: [
      {
        ...mage,
        gear: { ...mage.gear, mainHand: "club", torso: "fiberTunic" },
        gearPieces: {
          ...mage.gearPieces,
          mainHand: { kind: "club", numbers: { damage: 12, blows: 20 }, wear: 0 },
          torso: {
            kind: "fiberTunic",
            numbers: { insulation: 20, minutes: 480 },
            wear: 0,
          },
        },
      },
    ],
  },
};
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(saved);
if (loaded.refusal !== undefined || loaded.error !== undefined)
  throw new Error(JSON.stringify(loaded).slice(0, 500));
process.stderr.write(`loaded keys: ${Object.keys(loaded).join(",")}\n`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
