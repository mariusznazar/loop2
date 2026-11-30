// Composes a saved document: a map run going with Otulina lasting (or not, with --no-wrap), the mage at
// the place of the mode: stick, berry, moss, fire, combat, clearing. Run after `npm run build` in the root.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const root = process.cwd();
const imp = (p) => import(pathToFileURL(join(root, p)).href);
const game = await imp("dist/browser/sim/game.js");
const { savedGame, loadSavedGame } = await imp("dist/browser/sim/saved-game.js");
const { newKnowingGame, withEdgeSolved } = await imp("tests/sim/understanding-fixture.mjs");
const { programFromRules } = await imp("tests/sim/program-fixture.mjs");
const mode = process.argv[2] ?? "clearing";
const wrapped = !process.argv.includes("--no-wrap");
const actions = {
  stick: { kind: "gather", resource: "stick" },
  berry: { kind: "gather", resource: "berry" },
  moss: { kind: "gather", resource: "moss" },
  fire: { kind: "feedCampfire" },
  clearing: { kind: "explore" },
  combat: { kind: "explore" },
  dead: { kind: "explore" },
};
const action = actions[mode];
let state = game.setProgram(
  withEdgeSolved(newKnowingGame()),
  programFromRules({ condition: { kind: "always" }, action: actions.clearing }),
).state;
state = game.createCharacter(state, "Agent").state;
state = game.send(state, { mapId: "forestEdge", characterId: 1 }, Date.now()).state;
const run = state.run;
const lasting = process.argv.includes("--lasting");
const patch = {
  wrap: !wrapped
    ? null
    : lasting
      ? { kind: "lasting", blowsLeft: 3 }
      : { kind: "timed", minutesLeft: 60 },
};
if (mode !== "clearing" && mode !== "combat" && mode !== "dead")
  patch.current = {
    activity: { kind: "rule", ruleId: 1, action },
    startMinute: 0,
    endMinute: 600,
    stepTo: null,
  };
if (process.argv.includes("--chilled")) patch.body = { ...run.body, temperature: 30 };
if (mode === "fire") patch.campfires = [{ at: run.character.at, minutesLeft: 300 }];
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
if (mode === "dead") {
  const kinds = Object.keys(run.minutesByAction);
  Object.assign(patch, {
    current: null,
    minute: 4,
    death: { minute: 4, cause: "cold" },
    body: { ...run.body, temperature: 20 },
    minutesByAction: { ...run.minutesByAction, [kinds[0]]: 4 },
  });
}
state = { ...state, run: { ...run, ...patch } };
const saved = savedGame(game.withSaveTime(state, Date.now()));
const back = loadSavedGame(JSON.parse(JSON.stringify(saved)));
process.stderr.write(`${mode}: ${back.ok ? "loads" : "REFUSED " + JSON.stringify(back).slice(0, 300)}\n`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
