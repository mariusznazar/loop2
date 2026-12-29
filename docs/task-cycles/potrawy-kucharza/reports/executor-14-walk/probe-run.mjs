import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { readFileSync } from "node:fs";
const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (n) => import(pathToFileURL(join(sim, n)).href);
const { loadSavedGame } = await load("saved-game.js");
const { stepMinute } = await load("run.js");
const { MAPS } = await load("data/maps.js");
const saved = JSON.parse(readFileSync(join(process.cwd(), ".playwright-cli", "state-cook.json"), "utf8"));
const loaded = loadSavedGame(saved);
let run = loaded.state.run;
console.log("start minute", run.minute, "current", run.current?.activity?.action);
const program = run.copy.program;
for (let i = 0; i < 46; i += 1) {
  const step = stepMinute(run, MAPS[run.mapId], program);
  run = step.run;
  for (const e of step.events)
    if (e.kind === "activityStarted" || e.kind === "activityFinished")
      console.log(run.minute, e.kind, e.activity?.action?.kind ?? e.activity?.kind, e.activity?.action?.item ?? "", "berries", run.character.backpack.berry, "soups", run.character.backpack.berrySoup);
}
