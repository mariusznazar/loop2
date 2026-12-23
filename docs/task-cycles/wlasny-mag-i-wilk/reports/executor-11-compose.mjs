import { writeFileSync } from "node:fs";
import { createCharacter, setProgram, withSaveTime } from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { doing, during, sent, waiting, withRun } from "../../tests/view/scene-timeline-fixture.mjs";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { completeRevelation } from "../../tests/sim/understanding-fixture.mjs";

const craftsman = (state) => ({
  ...state,
  team: { ...state.team, characters: state.team.characters.map((c) => ({ ...c, archetypeId: "craftsman" })) },
});
const EXPLORE = { kind: "explore" };
const STICKS = { kind: "gather", resource: "stick" };
const paused = (s) => ({ ...s, paused: true });
const dead = (s) => withRun(s, { minute: 4, current: null, death: { minute: 4, cause: "cold" }, deathSettlement: { kind: "noPractice" } });
const COMBAT = { creatureId: "wolf", attackMinute: 181, resolveMinute: 186 };
const fight = withRun(sent(), { current: null, minute: 181, activeCombat: COMBAT, lastCombat: { ...COMBAT, result: null } });
const at = sent().run.character.at;
const walk = setProgram(doing(EXPLORE), programFromRules({ condition: { kind: "always" }, action: STICKS })).state;
walk.run.current.endMinute = 1;
const states = {
  explore: doing(EXPLORE),
  stick: doing(STICKS),
  berry: doing({ kind: "gather", resource: "berry" }),
  moss: doing({ kind: "gather", resource: "moss" }),
  fire: doing({ kind: "feedCampfire", item: "stick" }, { campfires: [{ at, minutesLeft: 30 }] }),
  wait: waiting(),
  fight,
  meet: { ...doing(EXPLORE), discovery: completeRevelation({ archetypes: ["craftsman"] }) },
  deadRight: dead(doing(EXPLORE)),
  deadLeft: dead(doing(STICKS)),
  cExplore: craftsman(doing(EXPLORE)),
  cStick: craftsman(doing(STICKS)),
  cDead: craftsman(dead(doing(STICKS))),
  walk,
  camp: createCharacter(createCharacter(sent(), "Ola").state, "Ewa").state,
};
const out = {};
for (const [name, state] of Object.entries(states)) {
  const s = name === "walk" || name === "camp" ? state : paused(state);
  const m = s.run.minute;
  const first = Object.keys(s.run.minutesByAction)[0];
  const counted = { ...s, run: { ...s.run, minutesByAction: { ...s.run.minutesByAction, [first]: s.run.minutesByAction[first] + m - Object.values(s.run.minutesByAction).reduce((a, b) => a + b, 0) } } };
  const saved = savedGame(withSaveTime(counted, Date.now()));
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
  console.log(name, loaded.ok, loaded.reason ?? "");
  out[name] = saved;
}
writeFileSync(".runs/executor-11/states.json", JSON.stringify(out));
