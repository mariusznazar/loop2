import { writeFileSync } from "node:fs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { send, withSaveTime, advanceMinutes, setPaused } from "../../dist/browser/sim/game.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { knownTeam } from "../../tests/browser/known-game.mjs";
const always = { kind: "always" };
const P = (...a) => ({ tripPlan: { take: [], bring: [] }, groups: [{ id: 1, name: "Zbiory", condition: always, rules: a.map((action, i) => ({ id: i + 1, condition: always, action })) }], nextGroupId: 2, nextRuleId: a.length + 1 });
const g = (resource) => ({ kind: "gather", resource });
const want = {
  deadZone: [["explore", { kind: "explore" }], ["wander", { kind: "wander" }]],
  ridge: a note of the author,
  forestRavine: [["feedCampfire", { kind: "feedCampfire", item: "stick" }, g("stick"), { kind: "explore" }], ["eat", { kind: "eat", item: "berry" }, g("berry"), { kind: "explore" }]],
  slope: a note of the author,
  wasteland: a note of the author,
};
console.log(Object.keys(MAPS).join(" "));
const out = {};
for (const [id, list] of Object.entries(want)) for (const [kind, ...actions] of list) {
  if (!MAPS[id]) { console.log("no map", id); continue; }
  const team = knownTeam(); team.programs = team.programs.map((p) => ({ ...p, program: P(...actions, { kind: "wander" }) }));
  let s = send(team, { mapId: id, characterId: 1 }, 7).state, ok = false;
  for (let i = 0; i < 600 && s.run && !s.run.death; i++) {
    if (i === 3 || i === 200) s = { ...s, run: { ...s.run, campfires: [{ at: s.run.character.at, minutesLeft: 90 }] } };
    if (s.run.current?.activity?.action?.kind === kind && !s.run.activeCombat) { ok = true; break; }
    const n = advanceMinutes(s, 1).state; s = n.discovery ? setPaused(n, false).state : n;
  }
  if (!ok) { console.log("no", id, kind); continue; }
  s = { ...s, run: { ...s.run, campfires: [{ at: s.run.character.at, minutesLeft: 90 }] } };
  const doc = savedGame(withSaveTime(setPaused(s, true).state, Date.now()));
  const back = loadSavedGame(JSON.parse(JSON.stringify(doc)));
  if (back.ok === false) { console.log("refused", back.reason); continue; }
  out[`${id}_${kind}`] = doc;
}
writeFileSync(".runs/merge-6/states.json", JSON.stringify(out)); console.log(Object.keys(out).join(","));
