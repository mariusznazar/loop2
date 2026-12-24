// Prints the saved documents of map runs at a chosen streak, under the names the shots take.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const load = (n) => import(pathToFileURL(join(process.cwd(), "dist/browser/sim", n)).href);
const { newGame, createCharacter, send, withSaveTime } = await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { MAPS } = await load("data/maps.js");
const base = createCharacter(newGame(), "Agent").state;
function stateOf(mapId, how) {
  const sent = send({ ...base, solvedMaps: Object.keys(MAPS) }, { mapId, characterId: 1 }, 7).state;
  const { streak: req, defeatedAttacks = 0, backpackItem } = MAPS[mapId].solving;
  const run = structuredClone(sent.run);
  const at = { zero: 0, half: Math.round(req / 2), full: req - 4, solved: req - 1, lost: req - 4 }[how];
  run.minute = 1200; run.minutesByAction.wait = 1200; run.current = { ...run.current, startMinute: 1200, endMinute: 1201 }; run.streak = at; run.longestStreak = at;
  if (how === "solved") {
    run.defeatedAttacks = defeatedAttacks;
    if (backpackItem) run.character.backpack[backpackItem.item] = backpackItem.count;
  }
  if (how === "lost") run.body.satiety = 0;
  return { ...sent, run: { ...run, pausedForTutorial: false } };
}
const out = {};
for (const arg of process.argv.slice(2)) {
  const [mapId, how] = arg.split(":");
  const doc = savedGame(withSaveTime(stateOf(mapId, how), Date.now()));
  const back = loadSavedGame(JSON.parse(JSON.stringify(doc)));
  if (!process.env.QUIET) console.error(arg, Object.keys(back ?? {}).join(), back?.ok ?? "");
  out[arg] = doc;
}
process.stdout.write(JSON.stringify(out));
