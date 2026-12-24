// For every map a missed gathering of each resource, and a scuffle: the saved document one minute before.
import { writeFileSync } from "node:fs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { send, withSaveTime, advanceMinutes, setPaused, createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { knownTeam } from "../../tests/browser/known-game.mjs";
const always = { kind: "always" };
const program = (actions) => ({ tripPlan: { take: [], bring: [] }, groups: [{ id: 1, name: "Zbiory", condition: always, rules: actions.map((action, i) => ({ id: i + 1, condition: always, action })) }], nextGroupId: 2, nextRuleId: actions.length + 1 });
const known = knownTeam();
const bare = known.team.characters.map((c) => ({ ...c, skills: createCharacter(newGame(), "Agent").state.team.characters[0].skills }));
const out = {};
for (const [id, map] of Object.entries(MAPS)) {
  const wants = map.resources.map((r) => r.id).map((r) => [`miss_${r}`, [{ kind: "gather", resource: r }, { kind: "walkTo", resource: r }, { kind: "explore" }, { kind: "wander" }],
    (e, p, n) => e.kind === "activityFinished" && e.activity.action?.kind === "gather" && e.activity.action.resource === r && n.run.character.backpack[r] === p.run.character.backpack[r] && !n.run.activeCombat]);
  if (map.attackers?.length) wants.push(["fight", [{ kind: "explore" }, { kind: "wander" }], (e) => e.kind === "attacked"]);
  for (const [name, actions, hit] of wants) {
    let done = false;
    for (let seed = 1; seed < 150 && !done; seed++) {
      const team = { ...known, team: { ...known.team, characters: bare }, programs: known.programs.map((p) => ({ ...p, program: program(actions) })) };
      let s = send(team, { mapId: id, characterId: 1 }, seed * 7919).state;
      for (let m = 0; m < 300 && s.run && !s.run.death && !s.run.completion; m++) {
        const { state: n, events } = advanceMinutes(s, 1); if (!n.run) break;
        if (m > 2 && events.some((e) => hit(e, s, n))) {
          const doc = savedGame(withSaveTime(setPaused(s, true).state, Date.now())); const back = loadSavedGame(JSON.parse(JSON.stringify(doc)));
          if (back.ok === false) console.log(id, name, back.reason);
          out[`${id}-${name}`] = doc; done = true; break;
        }
        s = n;
      }
    }
    if (!done) console.log(id, name, "NOT FOUND");
  }
}
writeFileSync(".runs/executor-23/states/dust.json", JSON.stringify(out)); console.log(Object.keys(out).length);
