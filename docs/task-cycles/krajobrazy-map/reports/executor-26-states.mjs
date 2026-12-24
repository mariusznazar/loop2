// Saved documents for the walk: fight, stand, move on every map; found, take, miss, lost, death, done where asked.
import { writeFileSync } from "node:fs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { newGame, createCharacter, send, withSaveTime, advanceMinutes, setPaused } from "../../dist/browser/sim/game.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { completedUnderstanding } from "../../dist/browser/sim/completed-understanding.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { knownTeam } from "../../tests/browser/known-game.mjs";
const always = { kind: "always" };
const P = (...actions) => ({ tripPlan: { take: [], bring: [] }, groups: [{ id: 1, name: "Zbiory", condition: always, rules: actions.map((action, i) => ({ id: i + 1, condition: always, action })) }], nextGroupId: 2, nextRuleId: actions.length + 1 });
const WAIT = P(), MOVE = P({ kind: "wander" }), EXPLORE = P({ kind: "explore" }, { kind: "wander" });
const out = {};
const keep = (name, s) => {
  const doc = savedGame(withSaveTime(setPaused(s, true).state, Date.now()));
  const back = loadSavedGame(JSON.parse(JSON.stringify(doc)));
  if (back.ok === false) return console.log(name, "REFUSED", back.reason);
  out[name] = doc;
};
const at = (id, program, seed = 7) => {
  const team = knownTeam(); team.programs = team.programs.map((p) => ({ ...p, program }));
  return send(team, { mapId: id, characterId: 1 }, seed).state;
};
for (const [id, map] of Object.entries(MAPS)) {
  const calm = at(id, WAIT); keep(`${id}-stand`, calm); keep(`${id}-move`, at(id, MOVE));
  const activeCombat = { creatureId: map.attackers?.[0].id ?? "wolf", attackMinute: 0, resolveMinute: 3 };
  keep(`${id}-fight`, { ...calm, run: { ...calm.run, current: null, activeCombat, lastCombat: { ...activeCombat, result: null } } });
}
// the ends and the losses, on maps with a moving weather
for (const id of ["slope3", "wastelandDen", "forestPack3", "forestRavine"]) {
  const s = at(id, WAIT), { streak: req, defeatedAttacks = 0, backpackItem } = MAPS[id].solving;
  const base = structuredClone(s.run); base.minute = 1200; base.minutesByAction.wait = 1200; base.current = { ...base.current, startMinute: 1200, endMinute: 1201 };
  const make = (name, change) => { const run = structuredClone(base); change(run); keep(`${id}-${name}`, { ...s, run }); };
  make("done", (r) => { r.streak = r.longestStreak = req - 1; r.defeatedAttacks = defeatedAttacks; if (backpackItem) r.character.backpack[backpackItem.item] = backpackItem.count; });
  make("death", (r) => { r.streak = r.longestStreak = 0; r.body.temperature = 20; r.body.health = 0.01; });
  make("lost", (r) => { r.streak = r.longestStreak = req - 5; r.body.satiety = 0; });
  make("full", (r) => { r.streak = r.longestStreak = req - 5; });
}
// a discovery: a character that knows nothing, exploring or gathering
for (const id of Object.keys(MAPS)) {
  let done = false;
  for (let seed = 1; seed < 60 && !done; seed++) {
    const chain = []; for (let p = MAPS[id].opensAfter; p; p = MAPS[p].opensAfter) chain.unshift(p);
    let s = createCharacter(newGame(), "Agent").state;
    s = { ...s, hints: { shown: Object.keys(HINTS), restored: false }, solvedMaps: chain, programs: [{ ...s.programs[0], program: P({ kind: "gather", resource: "berry" }, { kind: "explore" }, { kind: "wander" }) }] };
    s = send(s, { mapId: id, characterId: 1 }, seed * 7919).state;
    for (let m = 0; m < 200 && s.run && !s.run.death; m++) {
      const { state: n, events } = advanceMinutes(s, 1);
      if (m > 0 && events.some((e) => e.kind === "discovered")) { keep(`${id}-found`, s); done = true; break; }
      s = n.discovery ? setPaused(n, false).state : n;
    }
  }
  if (!done) console.log(id, "no discovery");
}
writeFileSync(".runs/executor-26/states.json", JSON.stringify(out));
console.log(Object.keys(out).length, "documents");
for (const id of ["forestPack3", "wastelandDen2", "slopeRidge3"]) { const m = at(id, MOVE); keep(`${id}-gorun`, { ...m, run: { ...m.run, current: at(id, WAIT).run.current } }); }
writeFileSync(".runs/executor-26/states.json", JSON.stringify(out));
