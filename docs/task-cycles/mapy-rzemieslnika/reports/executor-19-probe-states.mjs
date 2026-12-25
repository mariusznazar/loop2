// Walk states: a completed map run of each named map, and two with a trip plan the map cuts.
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const imp = (p) => import(pathToFileURL(join(process.cwd(), p)).href);
const { send, withSaveTime } = await imp("dist/browser/sim/game.js");
const { savedGame, loadSavedGame } = await imp("dist/browser/sim/saved-game.js");
const { knownTeam, CHARACTER_ID } = await imp("tests/browser/known-game.mjs");
function completed(mapId, take) {
  const sent = send(knownTeam(), { mapId, characterId: CHARACTER_ID }, 0).state;
  let { run } = sent;
  if (take) run = { ...run, copy: { ...run.copy, program: { ...run.copy.program, tripPlan: { take, bring: [] } } } };
  return { ...sent, run: { ...run, completion: { minute: run.minute }, current: null, deposited: [] } };
}
const cases = {
  forestEdge: completed("forestEdge"),
  forest: completed("forest"),
  forestDeep: completed("forestDeep"),
  slope: completed("slope"),
  screeWarn: completed("slopeScree", ["stick", "stone", "berry"].map((item) => ({ item, count: 2 }))),
};
for (const [name, state] of Object.entries(cases)) {
  const doc = savedGame(withSaveTime(state, Date.now()));
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(doc)));
  if (!loaded.ok) throw new Error(`${name} refused`);
  writeFileSync(`.runs/executor-19/${name}.json`, JSON.stringify(doc));
}
console.log("ok");
