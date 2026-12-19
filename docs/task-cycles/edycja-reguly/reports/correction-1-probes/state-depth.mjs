// Prints the saved document of a game whose program's rule 1 has a condition nested `depth` lists deep
// (the whole condition counting as the first), with the character Agent sent to the forest.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const root = process.cwd();
const imp = (p) => import(pathToFileURL(join(root, p)).href);
const { newKnowingGame, withEdgeSolved } = await imp("tests/sim/understanding-fixture.mjs");
const { createCharacter, send, setProgram, withSaveTime } = await imp("dist/browser/sim/game.js");
const { savedGame } = await imp("dist/browser/sim/saved-game.js");
const depth = Number(process.argv[2]);
const rows = [
  { kind: "temperatureBelow", value: 36.5 },
  { kind: "campfireLeftBelow", value: 20 },
  { kind: "itemAtLeast", item: "stick", value: 1 },
  { kind: "itemBelow", item: "stick", value: 8 },
  { kind: "satietyBelow", value: 40 },
  { kind: "temperatureBelow", value: 36.5 },
  { kind: "itemAtLeast", item: "stick", value: 1 },
];
function nested(level) {
  const connective = level % 2 === 1 ? "all" : "any";
  if (level === depth) return { connective, parts: [rows[level - 1], rows[level]] };
  return { connective, parts: [rows[level - 1], nested(level + 1)] };
}
const program = {
  groups: [{ id: 1, name: "Pierwsza", condition: { kind: "always" }, rules: [
    { id: 1, condition: nested(1), action: { kind: "craft", item: "rope" } },
    { id: 2, condition: { kind: "always" }, action: { kind: "explore" } },
  ] }],
  tripPlan: { take: [], bring: [] }, nextGroupId: 2, nextRuleId: 3,
};
let state = createCharacter(withEdgeSolved(newKnowingGame()), "Agent").state;
state = setProgram(state, program).state;
state = send(state, { mapId: "forest", characterId: 1 }, Date.now()).state;
process.stdout.write(JSON.stringify(savedGame(withSaveTime(state, Date.now()))) + "\n");
