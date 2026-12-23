// The composed "bear departed" state whose character presses a poultice when hurt, so it outlives the bear.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
const load = (n) => import(pathToFileURL(join(process.cwd(), "dist/browser/sim", n)).href);
const { advanceMinutes, setProgram } = await load("game.js");
const { loadSavedGame, savedGame } = await load("saved-game.js");
const loaded = loadSavedGame(JSON.parse(readFileSync(".runs/executor-2.5/bear-departed.json", "utf8")));
let state = loaded.state;
const u = state.understanding;
state = { ...state, understanding: { ...u,
  trees: [...new Set([...u.trees, "tending"])], actions: [...new Set([...u.actions, "pressure"])],
  items: [...new Set([...u.items, "poultice"])],
  conditions: u.conditions && [...new Set([...u.conditions, "healthBelow"])] } };
const c = state.run.character;
const armed = { ...c, skills: { ...c.skills, tending: { practice: 180, ranks: { pressure: 1 } } }, gear: { ...c.gear, pocket1: "poultice", pocket2: "poultice", pocket3: "poultice" }, backpack: { ...c.backpack, poultice: 9 } };
state = { ...state, run: { ...state.run, character: armed }, team: { ...state.team, characters: state.team.characters.map((x) => x.id === armed.id ? { ...x, gear: armed.gear, skills: armed.skills } : x) } };
const program = state.run.copy.program;
const groups = program.groups.map((g) => g.name !== "Walka" ? g : { ...g, rules: [
  { id: program.nextRuleId, condition: { kind: "healthBelow", value: 60 }, action: { kind: "pressure", item: "poultice" } },
  ...g.rules ] });
const set = setProgram(state, { ...program, groups, nextRuleId: program.nextRuleId + 1 });
state = set.state;
const doc = savedGame(state);
const lr = loadSavedGame(JSON.parse(JSON.stringify(doc)));
console.log("loads", lr.ok, JSON.stringify(lr).slice(0, 300), "program set", set.refusal ?? "ok");
console.log(JSON.stringify(state.run.copy.program.groups.at(-1)), state.run.copy.program.groups.length);
const { judgeProgram } = await load("program.js");
for (const j of [judgeProgram(state.run, state.run.copy.program, { combat: { health: 40, opponentHealth: 70 } })]) console.log(JSON.stringify(j).slice(0, 1500));
console.log("gearnow", JSON.stringify(state.run.character.gear), state.run.character.backpack.poultice);
let s = state;
for (let i = 0; i < 12; i += 1) {
  s = advanceMinutes({ ...s, paused: false }, 1).state;
  const r = s.run?.lastCombat?.result;
  if (r) { console.log(r.outcome, r.characterHealth, r.exchanges.length, r.exchanges.map(x=>`${x.creatureAction?.characterHealth}${x.characterAction?.action.kind[0]}${x.characterAction?.ruleId}`).join(" "), JSON.stringify(s.run.copy.program.groups.at(-1))); console.log(JSON.stringify(s.run.character.gear), JSON.stringify(s.run.character.backpack)); break; }
}
writeFileSync(".runs/executor-2.5/bear-out.json", JSON.stringify(doc));
