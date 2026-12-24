import { writeFileSync } from "node:fs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { send, withSaveTime, advanceMinutes, setPaused } from "../../dist/browser/sim/game.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { knownTeam } from "../../tests/browser/known-game.mjs";
const always = { kind: "always" };
const P = (...a) => ({ tripPlan: { take: [], bring: [] }, groups: [{ id: 1, name: "Zbiory", condition: always, rules: a.map((action, i) => ({ id: i + 1, condition: always, action })) }], nextGroupId: 2, nextRuleId: a.length + 1 });
const out = {};
for (const [id, map] of Object.entries(MAPS)) {
  if (!/^(slope|wasteland|deadZone|forestRavine|forestDeep)$/.test(id)) continue;
  console.log(id, map.resources.map((r) => r.id).join(" "));
  for (const { id: resource } of map.resources) for (const kind of ["gather", "patrol"]) {
    const team = knownTeam(); team.programs = team.programs.map((p) => ({ ...p, program: P({ kind, resource }, { kind: "explore" }, { kind: "wander" }) }));
    let s = send(team, { mapId: id, characterId: 1 }, 7).state, ok = false;
    for (let i = 0; i < 400 && s.run && !s.run.death; i++) {
      if (s.run.current?.activity?.action?.kind === kind && !s.run.activeCombat) { ok = true; break; }
      const n = advanceMinutes(s, 1).state; s = n.discovery ? setPaused(n, false).state : n;
    }
    if (!ok) { console.log("no", id, kind, resource); continue; }
    s = { ...s, run: { ...s.run, campfires: [{ at: s.run.character.at, minutesLeft: 90 }] } };
    const doc = savedGame(withSaveTime(setPaused(s, true).state, Date.now()));
    const back = loadSavedGame(JSON.parse(JSON.stringify(doc)));
    if (back.ok === false) { console.log("refused", back.reason); continue; }
    out[`${id}_${kind}_${resource}`] = doc;
  }
}
writeFileSync(".runs/merge-5/states.json", JSON.stringify(out)); console.log(Object.keys(out).join(","));
