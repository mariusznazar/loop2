// Walk of slice 7: a game state in a manual map run, built with the simulation's own functions, with
// the Understanding holding everything the data lists. Run from the repository's root after a build:
// node .runs/executor-7/compose.mjs <mapId> <variant>
// variant "price": „Czysty płomień” and „Tańsza otulina” II; "time": „Szybka ręka” II and „Zawierucha”.
// Prints the saved document as JSON after checking that the game loads it.
import { createCharacter, newGame, send, setProgram, withSaveTime } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { buyBranch, paidPractice } from "../../dist/browser/sim/skills.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { fullUnderstanding } from "../../tests/sim/understanding-fixture.mjs";

const [mapId, variant] = process.argv.slice(2);
const VARIANTS = {
  price: { practice: { flameSpell: 14, wrapSpell: 35 }, buy: ["cleanFlame", "cheaperWrap", "cheaperWrap"] },
  time: { practice: { flameSpell: 14, gustSpell: 30 }, buy: ["quickHand", "quickHand", "galeOpening"] },
};

const solved = [];
for (let before = MAPS[mapId].opensAfter; before; before = MAPS[before].opensAfter) solved.unshift(before);

const rule = (action) => ({ condition: { kind: "always" }, action });
const program = programFromRules(
  rule({ kind: "lightCampfire" }),
  rule({ kind: "wrap" }),
  rule({ kind: "gale" }),
  rule({ kind: "explore" }),
);
let state = { ...newGame(), understanding: fullUnderstanding(), solvedMaps: solved };
state = setProgram(state, program).state;
state = createCharacter(state, "Agent").state;
const [character] = state.team.characters;
const skills = paidPractice(character.skills, VARIANTS[variant].practice);
state = { ...state, team: { ...state.team, characters: [{ ...character, skills }] } };
for (const branch of VARIANTS[variant].buy) {
  const result = buyBranch(state, 1, branch);
  if (result.state === state) throw new Error(`not bought: ${branch}`);
  state = result.state;
}
state = send(state, { mapId, characterId: 1 }, Date.now()).state;
if (!state.run) throw new Error("no map run");
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(saved);
if (!loaded.ok) throw new Error(`refused: ${loaded.reason}`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
