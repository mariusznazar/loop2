// Composes the walk's state from the skill's own state (a character „Agent” who has met the wolf and
// bought „Obchód”): sends it on the map Skraj lasu, then sets a paragraph of a fight in the run, a kick
// in the paw and a throw of a stone knife taken from the backpack, and a warm meal with 37 minutes left.
// Prints the saved document as JSON. The document is checked by loadSavedGame before it is printed.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { readFileSync } from "node:fs";
const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { send, withSaveTime } = await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");

const base = JSON.parse(
  readFileSync(join(process.cwd(), ".runs", "executor-15", "skill-state.json"), "utf8"),
);
const loaded = loadSavedGame(base);
if (!loaded.ok) throw new Error(`base state refused: ${loaded.reason}`);
const started = send(loaded.state, { mapId: "forestEdge", characterId: 1 }, 0).state;
const run = started.run;

const lastCombat = {
  creatureId: "bear",
  attackMinute: 0,
  resolveMinute: 0,
  result: {
    practice: run.practice,
    characterHealth: 93,
    creatureHealth: 46,
    outcome: "creatureDeparted",
    characterFirst: true,
    exchanges: [
      {
        creatureAction: { kind: "strike", damage: 7, characterHealth: 93 },
        characterAction: {
          ruleId: 1,
          action: { kind: "kickPaw" },
          refill: false,
          damage: 0,
          creatureHealth: 70,
          characterHealth: 93,
          broke: false,
        },
      },
      {
        creatureAction: { kind: "strike", damage: 7, characterHealth: 93 },
        characterAction: {
          ruleId: 1,
          action: { kind: "throwWeapon", item: "stoneKnife" },
          refill: true,
          damage: 24,
          creatureHealth: 46,
          characterHealth: 93,
          broke: false,
        },
      },
    ],
    ruleStarts: { 1: 2 },
    gear: run.character.gear,
    backpack: run.character.backpack,
    backpackPieces: run.character.backpackPieces,
    gearPieces: run.character.gearPieces,
    wear: run.character.wear,
    natureEnergy: 100,
    wrap: null,
  },
};

const walked = { ...started, run: { ...run, lastCombat, warmMeal: { minutesLeft: 37 } } };
const saved = savedGame(withSaveTime(walked, Date.now()));
const check = loadSavedGame(saved);
if (!check.ok) throw new Error(`walk state refused: ${check.reason}`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
