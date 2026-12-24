// Probe: the current saved game does not load after a fight in which „Żar” acted. Run from the worktree's
// root after `npm run build`: node .runs/task-cycles/skutki-w-walce-i-czary/reports/executor-7-probe.mjs
// Expected on a defect: "sent true", "after the fight false shape".
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const load = (name) =>
  import(pathToFileURL(join(process.cwd(), "dist/browser/sim", name)).href);
const { newGame, createCharacter, send, setProgram, withSaveTime, advanceMinutes } =
  await load("game.js");
const { discover } = await load("understanding.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");

let state = createCharacter(newGame(), "Agent").state;
const run = send(state, { mapId: "forestEdge", characterId: 1 }, 0).state.run;
const attacked = { kind: "attacked", minute: 1, creature: "bear" };
state = {
  ...state,
  understanding: discover(state.understanding, run, run, [attacked]).understanding,
  solvedMaps: ["forestEdge", "forest", "forestDeep", "wasteland"],
};
const rule = { id: 1, condition: { kind: "always" }, action: { kind: "ember" } };
state = setProgram(state, {
  groups: [{ id: 1, name: "Program", condition: { kind: "always" }, rules: [rule] }],
  tripPlan: { take: [], bring: [] },
  nextGroupId: 2,
  nextRuleId: 2,
}).state;
const sent = send(state, { mapId: "wastelandDen", characterId: 1 }, Date.now()).state;
const activeCombat = { creatureId: "bear", attackMinute: 181, resolveMinute: 186 };
const stood = {
  ...sent,
  run: {
    ...sent.run,
    minute: 181,
    minutesByAction: { ...sent.run.minutesByAction, explore: 181 },
    current: null,
    activeCombat,
    lastCombat: { ...activeCombat, result: null },
  },
};
const loads = (name, held) => {
  const saved = savedGame(withSaveTime(held, Date.now()));
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
  console.log(name, loaded.ok, loaded.reason ?? "");
};
loads("sent", stood);
loads("after the fight", advanceMinutes(stood, 5).state);
