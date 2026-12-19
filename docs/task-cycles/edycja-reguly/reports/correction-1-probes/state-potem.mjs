// Prints a saved game whose map run explores by rule 1.2 while rule 1.1, changed in the copy, wins next.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const root = process.cwd();
const imp = (p) => import(pathToFileURL(join(root, p)).href);
const { newKnowingGame, withEdgeSolved } = await imp("tests/sim/understanding-fixture.mjs");
const { createCharacter, send, setProgram, withSaveTime } = await imp("dist/browser/sim/game.js");
const { savedGame } = await imp("dist/browser/sim/saved-game.js");
const NEVER = { kind: "hereBelow", resource: "stick", value: 0 };
const program = (first) => ({
  groups: [{ id: 1, name: "Pierwsza", condition: { kind: "always" }, rules: [
    { id: 1, condition: first, action: { kind: "wander" } },
    { id: 2, condition: { kind: "always" }, action: { kind: "explore" } },
  ] }],
  tripPlan: { take: [], bring: [] }, nextGroupId: 2, nextRuleId: 3,
});
let state = createCharacter(withEdgeSolved(newKnowingGame()), "Agent").state;
state = setProgram(state, program(NEVER)).state;
state = send(state, { mapId: "forest", characterId: 1 }, Date.now()).state;
state = setProgram(state, program({ kind: "always" })).state;
process.stdout.write(JSON.stringify(savedGame(withSaveTime(state, Date.now()))) + "\n");
