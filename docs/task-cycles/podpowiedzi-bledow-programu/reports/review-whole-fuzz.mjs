// Random programs on every map: does a rule whose fault was in sight ever start with an unchanged program?
import { advanceMinutes, send, setPaused } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { ruleFaults } from "../../dist/browser/sim/rule-faults.js";
import { reachOf, skillsOn } from "../../dist/browser/sim/understanding.js";
import { knownGame } from "../../tests/browser/known-game.mjs";
let seed = Number(process.argv[2] ?? 1);
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const items = ["stick", "stick", "stick", "fiber", "moss", "stone", "rope"].filter((i) => ITEMS[i]);
const cond = () => {
  const r = rnd(), item = pick(items), value = 1 + Math.floor(rnd() * 8);
  if (r < 0.3) return { kind: "always" };
  if (r < 0.6) return { kind: "itemBelow", item, value };
  if (r < 0.85) return { kind: "itemAtLeast", item, value };
  if (r < 0.9) return { kind: "temperatureBelow", value: 36.5 };
  return { connective: pick(["all", "any"]), parts: [cond(), cond()] };
};
const crafts = Object.keys(ITEMS).filter((i) => ITEMS[i].recipe);
const fits = Object.keys(ITEMS).filter((i) => ITEMS[i].fits);
const weapons = Object.keys(ITEMS).filter((i) => ITEMS[i].weapon);
const action = () => pick([
  () => ({ kind: "explore" }), () => ({ kind: "explore" }), () => ({ kind: "wander" }),
  () => ({ kind: "gather", resource: pick(["stick", "stick", "fiber", "moss", "stone"]) }), () => ({ kind: "gather", resource: "stick" }),
  () => ({ kind: "patrol", resource: "stick" }), () => ({ kind: "walkTo", resource: "stick" }),
  () => ({ kind: "craft", item: pick(crafts) }), () => ({ kind: "craft", item: pick(crafts) }), () => ({ kind: "craftCampfire" }), () => ({ kind: "lightCampfire" }), () => ({ kind: "flintCampfire" }),
  () => ({ kind: "equip", item: pick(fits) }), () => ({ kind: "strike", item: pick(weapons) }), () => ({ kind: "kick" }), () => ({ kind: "drop", item: "stick" }),
  () => ({ kind: "feedCampfire", item: "stick" }),
])();
const base = knownGame();
const free = { ...base, run: null, ruleCounts: null, countsProgram: null, paused: false, discovery: null, realMsCarry: 0 };
const all = {}; let late = 0; let runs = 0, errors = {}, faults = {}, bad = 0, seen = new Set();
const until = Date.now() + Number(process.argv[3] ?? 60) * 1000;
while (Date.now() < until) {
  let id = 0;
  const dense = rnd() < 0.8;
  const groups = Array.from({ length: 1 + Math.floor(rnd() * 3) }, (_, g) => ({ id: g + 1, name: "G" + g, condition: rnd() < 0.6 ? { kind: "always" } : cond(), rules: Array.from({ length: 1 + Math.floor(rnd() * 5) }, () => ({ id: ++id, condition: cond(), action: action() })) }));
  groups.at(-1).rules.push({ id: ++id, condition: { kind: "always" }, action: { kind: "explore" } }, { id: ++id, condition: { kind: "always" }, action: { kind: "wander" } });
  if (dense) for (const g of groups) for (const r of g.rules) if ((r.action.kind === "gather" || r.action.kind === "patrol")) r.condition = { kind: "itemBelow", item: r.action.resource, value: 1 + Math.floor(rnd() * 4) };
  const program = { groups, tripPlan: { take: rnd() < 0.3 ? [{ item: "stick", count: 1 + Math.floor(rnd() * 5) }] : [], bring: [] }, nextGroupId: 9, nextRuleId: id + 1 };
  const mapId = pick(Object.keys(MAPS));
  let state;
  try {
    const programs = [{ ...free.programs[0], program }, ...free.programs.slice(1)];
    state = send({ ...free, programs, pickedPrograms: { 1: free.programs[0].id } }, { mapId, characterId: pick(free.team.characters).id }, Date.now()).state;
    state = setPaused(state, false).state;
  } catch (e) { errors[e.message.slice(0, 90)] = (errors[e.message.slice(0, 90)] ?? 0) + 1; continue; }
  runs++;
  const c = state.run.character;
  const certain = ruleFaults({ program, reach: reachOf(state), skills: skillsOn(c.skills, mapId), mapId, backpack: c.backpack, gear: c.gear });
  for (const f of Object.values(certain)) all[f.kind] = (all[f.kind] ?? 0) + 1;
  for (let m = 0; m < 900 && !state.run.death && !state.run.completion; m++) {
    const before = state.ruleFaults.rules;
    if (state.paused) state = setPaused(state, false).state;
    state = advanceMinutes(state, 1).state;
    for (const [k, f] of Object.entries(state.ruleFaults.rules)) if (!before[k]) { faults[f.reason] = (faults[f.reason] ?? 0) + 1; }
    for (const [k, f] of Object.entries(before)) if ((state.ruleCounts[k] ?? 0) > 0) { bad++; if (bad < 6) console.log("STARTED", mapId, f.reason, k, m, JSON.stringify(program)); }
  }
  for (const [k, f] of Object.entries(certain)) if ((state.ruleCounts[k] ?? 0) > 0) { late++; if (late < 4) console.log("CERTAIN STARTED", mapId, JSON.stringify(f), k, JSON.stringify(c.gear), JSON.stringify(program)); }
}
console.log(JSON.stringify({ runs, all, late, faults, bad, errors }));
