import { pathToFileURL } from "node:url";
import { join } from "node:path";
const root = process.cwd();
const imp = (p) => import(pathToFileURL(join(root, p)).href);
const { newKnowingGame, withEdgeSolved } = await imp("tests/sim/understanding-fixture.mjs");
const { createCharacter, send, setProgram, withSaveTime } = await imp("dist/browser/sim/game.js");
const { savedGame } = await imp("dist/browser/sim/saved-game.js");
const COLD = { kind: "temperatureBelow", value: 36.5 };
const FIRE_LOW = { kind: "campfireLeftBelow", value: 20 };
const ONE_STICK = { kind: "itemAtLeast", item: "stick", value: 1 };
const STICKS_BELOW_8 = { kind: "itemBelow", item: "stick", value: 8 };
const deep = {
  connective: "all",
  parts: [COLD, { connective: "any", parts: [FIRE_LOW, { connective: "all", parts: [ONE_STICK, { connective: "any", parts: [STICKS_BELOW_8, { connective: "all", parts: [ONE_STICK, COLD] }] }] }] }],
};
const program = {
  groups: [{ id: 1, name: "Pierwsza", condition: { kind: "always" }, rules: [
    { id: 1, condition: deep, action: { kind: "craft", item: "rope" } },
    { id: 2, condition: { kind: "always" }, action: { kind: "explore" } },
  ] }],
  tripPlan: { take: [], bring: [] }, nextGroupId: 2, nextRuleId: 3,
};
let state = createCharacter(withEdgeSolved(newKnowingGame()), "Agent").state;
state = setProgram(state, program).state;
state = send(state, { mapId: "forest", characterId: 1 }, Date.now()).state;
process.stdout.write(JSON.stringify(savedGame(withSaveTime(state, Date.now()))) + "\n");
