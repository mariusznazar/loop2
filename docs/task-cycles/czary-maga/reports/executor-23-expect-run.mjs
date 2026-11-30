// Prints the state the sim reaches from a saved document after N more minutes: the club of the hand, the
// backpack pieces, the combat result, the chosen rule. node expect-run.mjs <doc.json> <minutes>
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const root = process.cwd();
const imp = (p) => import(pathToFileURL(join(root, p)).href);
const game = await imp("dist/browser/sim/game.js");
const { loadSavedGame } = await imp("dist/browser/sim/saved-game.js");
const [doc, minutes] = process.argv.slice(2);
const loaded = loadSavedGame(JSON.parse(readFileSync(doc, "utf8")));
if (!loaded.ok) throw new Error(loaded.reason);
let state = loaded.state;
state = game.advanceMinutes(state, Number(minutes)).state;
const run = state.run;
const r = run.lastCombat?.result ?? null;
console.log(JSON.stringify({
  minute: run.minute,
  hand: run.character.gear.mainHand,
  handPiece: run.character.gearPieces.mainHand,
  backpack: run.character.backpack,
  backpackPieces: run.character.backpackPieces,
  wearCounts: run.character.wear,
  energy: run.natureEnergy,
  outcome: r?.outcome ?? null,
  exchanges: r?.exchanges?.map((e) => ({ c: e.creatureAction?.kind ?? null, m: e.characterAction ? `${e.characterAction.action.kind}:${e.characterAction.damage ?? ""}:${e.characterAction.creatureHealth}` : null })) ?? null,
  health: run.body.health,
}));
