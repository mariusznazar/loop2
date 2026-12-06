// The walk state of Slice 15, a walk aid and no state reached by play: one character, a full
// Understanding, the maps solved that open Zbocze — grań, and a chest holding the materials of „nosidło
// ze skóry” and a „kaftan ze skóry”, with a program that wears the tunic, makes the carrier and wears it.
// Run in the repository's root after `npm run build`; prints the saved document.
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { makeState } from "../../balance/engine.mjs";
import { always, program, equip, craft, drop, itemBelow, satietyBelow, eat, explore, gather } from "../../tests/sim/reference-programs.mjs";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { withSaveTime } = await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");

const walk = program({
  take: [["wolfHide", 2], ["rope", 1], ["leatherTunic", 1], ["berry", 6]],
  groups: [
    { name: "Program", rules: [
      [satietyBelow(50), eat],
      [always, equip("leatherTunic")],
      [always, equip("hideCarrier")],
      [itemBelow("hideCarrier", 1), craft("hideCarrier")],
      [itemBelow("stick", 1), drop("wolfFang")],
      [always, explore],
      [always, gather("berry")],
    ] },
  ],
});
let state = makeState({
  program: walk,
  chest: { wolfHide: 2, rope: 1, leatherTunic: 1, berry: 10 },
  solvedMaps: ["forestEdge", "forest", "forestDeep", "slope"],
});
const [character] = state.team.characters;
state = { ...state, team: { ...state.team, characters: [{ ...character, name: "Agent" }] } };
const saved = savedGame(withSaveTime(state, Date.now()));
const checked = loadSavedGame(structuredClone(saved));
if (!checked.ok) throw new Error(`refused: ${checked.reason}`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
