// Probes of the review of the whole change. node review-probe.mjs <root of a built copy of 306f1e11>
// 1: passLoops and catchUp against a reference that steps each minute with advanceLoopRun and endLoopRun.
// 2: the open game against the catch-up while a manual map run of another character goes on.
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const at = (p) => import(pathToFileURL(resolve(process.argv[2], p)).href);
const { makeState, prerequisitesOf } = await at("balance/engine.mjs");
const G = await at("dist/browser/sim/game.js");
const L = await at("dist/browser/sim/loop.js");
const { REFERENCE_PROGRAMS } = await at("tests/sim/reference-programs.mjs");
const { programFromRules } = await at("tests/sim/program-fixture.mjs");
const T = 1760000000000, MIN = 60000;
const e = (item, count) => ({ item, count });
const plans = [
  { take: [e("stick", 3), e("berry", 2)], bring: [e("stick", 6), e("berry", 1), e("moss", 3)] },
  { take: [e("berry", 4)], bring: [e("stick", 2), e("berry", 5)] },
  { take: [e("stick", 8), e("moss", 1)], bring: [e("moss", 4)] },
];
function start(mapId, prog, n, spent, seed, chest) {
  let s = makeState({ program: REFERENCE_PROGRAMS[prog], solvedMaps: [...prerequisitesOf(mapId), mapId], chest });
  const proto = s.team.characters[0];
  for (let i = 1; i < n; i++) s = G.createCharacter(s, "M" + i, proto.archetypeId).state;
  s = { ...s, team: { ...s.team, resurrectionUsesSpent: spent, resurrectionNextReturnAtMs: spent ? T + 77 * MIN : null, characters: s.team.characters.map((c) => ({ ...c, completedMaps: proto.completedMaps })) } };
  for (const c of s.team.characters) s = L.startLoop(s, { mapId, characterId: c.id }, T + seed + c.id * 7919).state;
  for (const c of s.team.characters) {
    const l = s.loops[c.id];
    s = { ...s, loops: { ...s.loops, [c.id]: { ...l, program: { ...l.program, tripPlan: plans[(c.id - 1) % 3] } } } };
  }
  return { ...s, saveTimeMs: T };
}
let ends = 0, changes = 0, stops = 0, cases = 0;
for (const [mapId, prog] of [["forest", "forestBest"], ["forestDeep", "forestDeepBest"]])
  for (const spent of [0, 2, 3]) for (const seed of [1, 1000003]) for (const chest of [{ stick: 5, berry: 3 }, { moss: 58 }]) {
    const s = start(mapId, prog, 5, spent, seed, chest);
    const minutes = 6000;
    let r = s;
    const events = [], change = {}, lived = {};
    for (const c of s.team.characters) { change[c.id] = {}; lived[c.id] = 0; }
    for (let m = 1; m <= minutes; m++) for (const { id } of s.team.characters) {
      if (!Object.hasOwn(r.loops, id)) continue;
      const before = r.team.chest.pieces;
      r = L.advanceLoopRun(r, id, 1).state;
      const done = L.endLoopRun(r, id, T + m * MIN);
      r = done.state; events.push(...done.events); lived[id] = m;
      for (const item of new Set([...Object.keys(before), ...Object.keys(r.team.chest.pieces)])) {
        const d = (r.team.chest.pieces[item] ?? 0) - (before[item] ?? 0);
        if (d) { changes++; change[id][item] = (change[id][item] ?? 0) + d; if (!change[id][item]) delete change[id][item]; }
      }
    }
    const strip = (g) => ({ ...g, awayReport: 0 });
    const now = T + minutes * MIN + 31000;
    const open = L.passLoops(s, T, now), caught = L.catchUp(s, now);
    assert.deepEqual(strip(open.state), strip(r)); assert.deepEqual(strip(caught.state), strip(r));
    assert.deepEqual(open.events, events); assert.deepEqual(caught.events, events);
    for (const line of caught.state.awayReport) { assert.deepEqual(line.chest, change[line.characterId]); assert.equal(line.minutes, lived[line.characterId]); }
    cases++; ends += events.length; stops += 5 - Object.keys(r.loops).length;
  }
console.log(`probe 1: ${cases} cases equal; ends ${ends}, changes of the chest ${changes}, stopped loops ${stops}`);

// 2: character 1 in a loop, 2 in a manual map run at 1x, both with an empty program, one use left.
let s = makeState({ program: programFromRules(), solvedMaps: [...prerequisitesOf("forest"), "forest"] });
const proto = s.team.characters[0];
s = G.createCharacter(s, "B", proto.archetypeId).state;
s = { ...s, team: { ...s.team, characters: s.team.characters.map((c) => ({ ...c, completedMaps: proto.completedMaps, skills: Object.fromEntries(Object.entries(c.skills).map(([k, v]) => [k, { ...v, practice: 1 }])) })), resurrectionUsesSpent: 2, resurrectionNextReturnAtMs: T + 100000 * MIN } };
s = L.startLoop(s, { mapId: "forest", characterId: 1 }, T).state;
s = G.send(s, { mapId: "forest", characterId: 2 }, T).state;
s = { ...s, saveTimeMs: T };
let open = s;
for (let m = 1; m <= 300; m++) {
  const now = T + m * MIN;
  // The order of `flush` in src/browser/view/clock.ts.
  const passed = L.passLoops(G.passRealTime(open, MIN).state, now - MIN, now).state;
  open = G.settleCompletion(G.settleDeath(passed, now).state, now).state;
}
const caught = L.catchUp(s, T + 300 * MIN).state;
const say = (g) => JSON.stringify({ generations: g.team.characters.map((c) => c.generation), usesSpent: g.team.resurrectionUsesSpent, loops: Object.keys(g.loops), manualRun: { minute: g.run?.minute, death: g.run?.death } });
console.log("probe 2, open game without a break:", say(open));
console.log("probe 2, catch-up                 :", say(caught));
