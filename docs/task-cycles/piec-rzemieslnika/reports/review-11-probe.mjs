// Crafted saved documents with a walk to the furnace. Run from the worktree root after a build:
// node docs/task-cycles/piec-rzemieslnika/reports/review-11-probe.mjs
import path from "node:path";
import { pathToFileURL } from "node:url";

const at = (file) => import(pathToFileURL(path.resolve(file)).href);
const { loadSavedGame } = await at("dist/browser/sim/saved-game.js");
const { MAPS } = await at("dist/browser/sim/data/maps.js");
const { stepMinute } = await at("dist/browser/sim/run.js");
const { DOCUMENT } = await at("tests/sim/saved-game-fixture.mjs");
const { programFromRules } = await at("tests/sim/program-fixture.mjs");
const PROGRAM = programFromRules({
  condition: { kind: "always" },
  action: { kind: "walkToFurnace" },
});

const walk = (action, stepTo) => {
  const document = structuredClone(DOCUMENT);
  document.game.run.current.activity.action = action;
  document.game.run.current.stepTo = stepTo;
  return document;
};
const cases = {
  "neighbour tile": walk({ kind: "walkToFurnace" }, { q: 2, r: 1 }),
  "null step": walk({ kind: "walkToFurnace" }, null),
  "far tile": walk({ kind: "walkToFurnace" }, { q: 5, r: 5 }),
  "off the map": walk({ kind: "walkToFurnace" }, { q: 999, r: -999 }),
  "string step": walk({ kind: "walkToFurnace" }, "x"),
  "extra key in the action": walk(
    { kind: "walkToFurnace", resource: "moss" },
    { q: 2, r: 1 },
  ),
};
for (const [name, document] of Object.entries(cases)) {
  const result = loadSavedGame(document);
  console.log(name, result.ok ? "loaded" : `refused ${result.reason}`);
  if (!result.ok) continue;
  // The map of the document holds no furnace: the walk under way must still end without a throw.
  let run = result.state.run;
  const map = MAPS[run.mapId];
  console.log("  map has a furnace:", Boolean(map.furnace));
  const end = run.current.endMinute;
  while (run.minute < end && !run.death)
    run = stepMinute(run, map, PROGRAM).run;
  console.log("  stepped to minute", run.minute, JSON.stringify(run.character.at));
}
