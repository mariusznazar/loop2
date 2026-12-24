// Writes the saved documents of the light on every map into .runs/fix-whole/states/light.json.
import { writeFileSync, mkdirSync } from "node:fs";
import { MAPS as ALL } from "../../dist/browser/sim/data/maps.js";
import { send, withSaveTime, advanceMinutes, setPaused } from "../../dist/browser/sim/game.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { knownTeam } from "../../tests/browser/known-game.mjs";
const MAPS = Object.fromEntries(["forestRavine","forestRavine2","forestRavine3","forestClearcut","forestClearcut2","slopeRidge2"].map((k) => [k, ALL[k]]));
const D = ".runs/fix-whole/states/"; mkdirSync(D, { recursive: true });
const always = { kind: "always" };
const WAIT = { tripPlan: { take: [], bring: [] }, groups: [{ id: 1, name: "Zbiory", condition: always, rules: [] }], nextGroupId: 2, nextRuleId: 1 };
const team = knownTeam(); team.programs = team.programs.map((p) => ({ ...p, program: WAIT }));
const out = {};
for (const [id, map] of Object.entries(MAPS)) for (const how of ["zero", "full", "solved", "death"]) for (const fire of ["none", "flame"]) {
  if (how === "death" && map.ambientTemperature >= 37) continue;
  const sent = send(team, { mapId: id, characterId: 1 }, 7).state;
  const run = structuredClone(sent.run);
  const { streak: req, defeatedAttacks = 0, backpackItem } = map.solving;
  run.minute = 1200; if (run.minutesByAction) run.minutesByAction.wait = 1200;
  run.current = { ...run.current, startMinute: 1200, endMinute: 1201 };
  run.streak = { zero: 0, full: req - 4, solved: req - 1, death: 0 }[how]; run.longestStreak = run.streak;
  if (how === "solved") { run.defeatedAttacks = defeatedAttacks; if (backpackItem) run.character.backpack = { ...run.character.backpack, [backpackItem.item]: backpackItem.count }; }
  if (how === "death") { run.body.temperature = 20; run.body.health = 0.01; }
  if (fire === "flame") run.campfires = [{ at: { ...run.character.at }, minutesLeft: 50 }];
  run.pausedForTutorial = false;
  const state = setPaused({ ...sent, run }, true).state;
  const doc = savedGame(withSaveTime(state, Date.now())); const back = loadSavedGame(JSON.parse(JSON.stringify(doc)));
  const next = advanceMinutes(setPaused(state, false).state, 1).state.run;
  const end = next.death ? "dead:" + next.death.cause : next.completed || next.solved || next.completion ? "solved" : "on";
  if (back.ok === false || (how === "death" && !next.death) || (how === "solved" && end !== "solved")) console.log(id, how, fire, back.ok, back.reason, end);
  out[`${id}-${how}-${fire}`] = doc;
}
writeFileSync(D + "light.json", JSON.stringify(out)); console.log(Object.keys(out).length, JSON.stringify(out).length);
