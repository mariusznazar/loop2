// Prints the saved document of the five-level game advanced to a few game minutes before its character's death.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { readFileSync } from "node:fs";
const root = process.cwd();
const imp = (p) => import(pathToFileURL(join(root, p)).href);
const { advanceMinutes, withSaveTime } = await imp("dist/browser/sim/game.js");
const { savedGame, loadSavedGame } = await imp("dist/browser/sim/saved-game.js");
const doc = JSON.parse(readFileSync(".runs/correction-1/state-5.json", "utf8"));
const loaded = loadSavedGame(doc);
const start = loaded.state ?? loaded.game ?? loaded;
if (!start.run) throw new Error("no run: " + Object.keys(loaded).join(","));
let low = 0, high = 3000;
if (advanceMinutes(start, high).state.run.death === null) throw new Error("no death in 3000");
while (high - low > 1) { const mid = (low + high) >> 1; if (advanceMinutes(start, mid).state.run.death === null) low = mid; else high = mid; }
const near = advanceMinutes(start, Math.max(0, high - 3)).state;
process.stderr.write(`death at ${high}, saved at ${near.run.minute}\n`);
process.stdout.write(JSON.stringify(savedGame(withSaveTime(near, Date.now()))) + "\n");
