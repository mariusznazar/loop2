import { writeFileSync } from "node:fs";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import * as G from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { buyBranch, paidPractice } from "../../dist/browser/sim/skills.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
const maps = { stick: "forestEdge", berry: "wasteland", moss: "forest", fiber: "forest", herb: "forestRavine", mushroom: "forestRavine", stone: "slope" };
const base = { ...newKnowingGame(), solvedMaps: Object.keys(MAPS) };
base.hints = { ...base.hints, shown: Object.keys(HINTS) };
const always = { kind: "always" };
function find(resource, archetype, kind, want, mapId = maps[resource]) {
  const withProgram = G.setProgram(base, programFromRules(
    { condition: always, action: { kind, resource } }, { condition: always, action: { kind: "explore" } })).state;
  let team = G.createCharacter(withProgram, "Agent", archetype).state;
  if (kind === "patrol") {
    const c = team.team.characters[0];
    team = { ...team, team: { ...team.team, characters: [{ ...c, skills: paidPractice(c.skills, { smallItemGathering: 160 }) }] } };
    team = buyBranch(team, 1, "patrol").state;
  }
  for (let seed = 1; seed < 400; seed++) {
    let s = G.send(team, { mapId, characterId: 1 }, 1760000000000 + seed * 977).state;
    for (let m = 0; m < 200; m++) {
      const cur = s.run?.current;
      if (!s.run || s.run.death || s.run.completion || s.run.activeCombat) break;
      if (cur && cur.activity.kind === "rule" && cur.activity.action.kind === kind && cur.endMinute - s.run.minute === 2) {
        const r = G.advanceMinutes({ ...s, paused: false, discovery: null }, 2);
        const got = r.state.run.character.backpack[resource] > s.run.character.backpack[resource];
        const clean = !r.state.discovery && !r.state.run.activeCombat && !r.state.run.death;
        if (got === (want === "hit") && clean) return { ...s, paused: true, discovery: null };
      }
      s = { ...G.advanceMinutes({ ...s, paused: false, discovery: null }, 1).state, paused: false, discovery: null };
    }
  }
  throw new Error(`none ${resource} ${archetype} ${kind} ${want}`);
}
const out = [];
const add = (name, state) => {
  const doc = savedGame(G.withSaveTime(state, Date.now()));
  const back = loadSavedGame(doc);
  if (!back.ok) throw new Error(name + JSON.stringify(back).slice(0, 300));
  out.push({ name, version: doc.version, game: doc.game ?? doc, minute: state.run.minute, end: state.run.current.endMinute });
};
for (const resource of Object.keys(maps)) {
  add(`${resource}-mage-hit`, find(resource, "elementalMage", "gather", "hit"));
  add(`${resource}-craftsman-hit`, find(resource, "craftsman", "gather", "hit"));
  if (["fiber", "stone", "mushroom", "herb"].includes(resource))
    add(`${resource}-mage-miss`, find(resource, "elementalMage", "gather", "miss"));
}
add("herb-mage-patrol", find("herb", "elementalMage", "patrol", "hit"));
writeFileSync(".runs/author/states.json", JSON.stringify(out));
console.log(out.length, out.map((o) => `${o.name}@${o.minute}`).join(" "));
