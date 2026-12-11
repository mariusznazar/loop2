// Walk state of slice 21: one character who holds a club and a fiber tunic, with pieces of every
// wearable kind and a few counted items in the chest. Run from the worktree root after a build.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, withSaveTime } = await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");

const base = createCharacter(newGame(), "Agent").state;
const character = base.team.characters[0];

const piece = (kind, numbers, wear = 0) => ({ kind, numbers, wear });
const held = {
  mainHand: piece("club", { damage: 14, blows: 22 }, 6),
  torso: piece("fiberTunic", { insulation: 17, minutes: 610 }),
};
const chestPieces = [
  piece("club", { damage: 11, blows: 19 }),
  piece("spear", { damage: 15, blows: 18 }),
  piece("stoneKnife", { damage: 9, blows: 31 }),
  piece("leatherTunic", { insulation: 27, minutes: 960 }),
  piece("furTunic", { insulation: 42, minutes: 1240 }),
  piece("fiberCap", { insulation: 9, minutes: 500 }),
  piece("hideShield", { reduction: 2, blows: 19 }),
  piece("stoneHatchet", { shortening: 4, uses: 30 }),
];
const counts = { bandage: 3, stick: 2 };
for (const each of chestPieces)
  counts[each.kind] = (counts[each.kind] ?? 0) + 1;

const state = {
  ...base,
  team: {
    ...base.team,
    chest: { pieces: counts },
    chestPieces,
    characters: [
      {
        ...character,
        gear: {
          ...character.gear,
          mainHand: "club",
          torso: "fiberTunic",
        },
        gearPieces: { ...character.gearPieces, ...held },
      },
    ],
  },
};
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
if (!loaded.ok) console.error("loadSavedGame refused", loaded.reason);
process.stdout.write(`${JSON.stringify(saved)}\n`);
