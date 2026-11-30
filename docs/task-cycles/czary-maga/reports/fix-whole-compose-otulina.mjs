// Composes a saved document of a map run on Skraj lasu going with an Otulina of 60 minutes, the mage at
// the place of the mode (stick, moss, clearing, combat), and checks it loads. Run after `npm run build`
// in the worktree's root: node .runs/fix-whole/compose-otulina.mjs <mode> > <file>
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const root = process.cwd();
const imp = (p) => import(pathToFileURL(join(root, p)).href);
const game = await imp("dist/browser/sim/game.js");
const { savedGame, loadSavedGame } = await imp("dist/browser/sim/saved-game.js");
const { newKnowingGame, withEdgeSolved } = await imp("tests/sim/understanding-fixture.mjs");
const { programFromRules } = await imp("tests/sim/program-fixture.mjs");
const mode = process.argv[2] ?? "clearing";
const actions = {
  stick: { kind: "gather", resource: "stick" },
  moss: { kind: "gather", resource: "moss" },
  clearing: { kind: "explore" },
  combat: { kind: "explore" },
};
let state = game.setProgram(
  withEdgeSolved(newKnowingGame()),
  programFromRules({ condition: { kind: "always" }, action: actions.clearing }),
).state;
state = game.createCharacter(state, "Agent").state;
state = game.send(state, { mapId: "forestEdge", characterId: 1 }, Date.now()).state;
const run = state.run;
const patch = { wrap: { kind: "timed", minutesLeft: 60 } };
if (mode === "stick" || mode === "moss")
  patch.current = {
    activity: { kind: "rule", ruleId: 1, action: actions[mode] },
    startMinute: 0,
    endMinute: 600,
    stepTo: null,
  };
if (mode === "combat") {
  const COMBAT = { creatureId: "wolf", attackMinute: 181, resolveMinute: 186 };
  Object.assign(patch, {
    current: null,
    minute: 181,
    activeCombat: COMBAT,
    lastCombat: { ...COMBAT, result: null },
  });
  const kinds = Object.keys(run.minutesByAction);
  patch.minutesByAction = { ...run.minutesByAction, [kinds[0]]: 181 };
}
state = { ...state, run: { ...run, ...patch } };
const saved = savedGame(game.withSaveTime(state, Date.now()));
const back = loadSavedGame(JSON.parse(JSON.stringify(saved)));
process.stderr.write(`${mode}: ${back.ok ? "loads" : "REFUSED " + JSON.stringify(back)}\n`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
