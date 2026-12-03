// Composes a game for the walk: a mage with „Rozbłysk”, „Tańsza otulina” and „Szybka ręka” bought, sent
// to the map named, stood at the minute of the first attack there. Prints the saved document as JSON.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const root = process.cwd();
const load = (path) => import(pathToFileURL(join(root, path)).href);
const { newGame, createCharacter, send, setProgram, advanceMinutes, withSaveTime } = await load("dist/browser/sim/game.js");
const { savedGame, loadSavedGame } = await load("dist/browser/sim/saved-game.js");
const { fullUnderstanding } = await load("tests/sim/understanding-fixture.mjs");
const { programFromRules } = await load("tests/sim/program-fixture.mjs");

const mapId = process.argv[2];
const rule = (action) => ({ condition: { kind: "always" }, action });
const program = programFromRules(rule({ kind: "wrap" }), rule({ kind: "kick" }), rule({ kind: "explore" }));
let state = { ...newGame(), understanding: fullUnderstanding(), solvedMaps: ["forestEdge", "forest", "forestDeep", "forestPack", "forestRavine"] };
state = setProgram(state, program).state;
state = createCharacter(state, "Agent").state;
const [character] = state.team.characters;
const skills = {
  ...character.skills,
  sparkSpell: { practice: 70, ranks: { firstBlow: 1 } },
  wrapSpell: { practice: 5, ranks: { cheaperWrap: 1 } },
  flameSpell: { practice: 2, ranks: { quickHand: 1 } },
};
state = { ...state, team: { ...state.team, characters: [{ ...character, skills }] } };
state = send(state, { mapId, characterId: 1 }, Date.now()).state;
for (let i = 0; i < 2000 && !state.run.activeCombat && !state.run.death; i += 1)
  state = advanceMinutes(state, 1).state;
if (!state.run.activeCombat) throw new Error("no attack");
const saved = savedGame(withSaveTime(state, Date.now()));
const read = loadSavedGame(JSON.parse(JSON.stringify(saved)));
console.error("minute", state.run.minute, "creature", state.run.activeCombat.creatureId, "load", Object.keys(read).join(","), read.refusal ?? "");
process.stdout.write(`${JSON.stringify(saved)}\n`);
