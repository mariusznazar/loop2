// Prints a saved document composed with the built simulation of the checkout it is run in.
// Usage (from a checkout root after a build): node compose.mjs team|loop|run|blow
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const game = await load("game.js");
const { startLoop } = await load("loop.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { newGame, createCharacter, send, setProgram, advanceMinutes, withSaveTime } = game;

const kind = process.argv[2];
let state = createCharacter(newGame(), "Agent").state;
if (kind === "loop") {
  state = { ...state, solvedMaps: ["forestEdge"] };
  state = startLoop(state, { mapId: "forestEdge", characterId: 1 }, Date.now()).state;
}
if (kind === "run") {
  state = send(state, { mapId: "forestEdge", characterId: 1 }, 1760000000000).state;
}
if (kind === "band") {
  const rule = (id) => ({ id, condition: { kind: "always" }, action: { kind: "explore" } });
  state = setProgram(state, { groups: [{ id: 1, name: "Program", condition: { kind: "always" }, rules: [rule(1), rule(2)] }], tripPlan: { take: [], bring: [] }, nextGroupId: 2, nextRuleId: 3 }).state;
  state = send(state, { mapId: "forestEdge", characterId: 1 }, 1760000000000).state;
  state = { ...state, discovery: { actions: [], conditions: [], items: ["campfire"], trees: [], creatures: [] } };
}
if (kind === "blow") {
  state = { ...state, solvedMaps: ["forestEdge", "forest", "forestDeep"] };
  const program = {
    groups: [{ id: 1, name: "Program", condition: { kind: "always" }, rules: [
      { id: 1, condition: { kind: "always" }, action: { kind: "explore" } } ] }],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 2,
    nextRuleId: 2,
  };
  state = setProgram(state, program).state;
  const home = state;
  let before = [];
  let found = null;
  for (let seed = 0; seed < 200 && found === null; seed += 1) {
    before = [send(home, { mapId: "forestDeep", characterId: 1 }, 1760000000000 + seed * 7919).state];
    for (let minute = 1; minute < 220 && found === null; minute += 1) {
      const step = advanceMinutes(before.at(-1), 1);
      const sum = step.events.reduce((n, e) => n + (e.kind === "combatExchange" && e.exchange.creatureAction?.kind === "strike" ? e.exchange.creatureAction.damage : 0), 0);
      if (sum >= 2) found = minute;
      before.push(step.state.discovery ? { ...step.state, discovery: null, paused: false } : step.state);
      if (step.state.run.death) break;
    }
    if (found !== null) process.stderr.write(`seed ${seed}
`);
  }
  if (found === null) throw new Error("no blow found");
  process.stderr.write(`blow in minute ${found}\n`);
  state = { ...before[found - 1], paused: true, pace: 1 };
  state = { ...state, run: { ...state.run, body: { ...state.run.body, health: 90, satiety: 60, temperature: 36 } } };
}
if (process.argv[3] === "nohints" && state.hints) {
  const { HINTS } = await load("data/hints.js");
  state = { ...state, hints: { ...state.hints, shown: Object.keys(HINTS) } };
}
const saved = savedGame(withSaveTime(state, Date.now()));
const back = loadSavedGame(JSON.parse(JSON.stringify(saved)));
process.stderr.write(`loads: ${JSON.stringify(Object.keys(back))}\n`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
