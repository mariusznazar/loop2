// The passing of the change against that of the base commit, on the same starting states.
// node compare.mjs <root of the base> <root of the change>
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const load = async (root) => {
  const at = (p) => import(pathToFileURL(resolve(root, p)).href);
  return { ...(await at("balance/engine.mjs")), ...(await at("dist/browser/sim/game.js")), ...(await at("dist/browser/sim/loop.js")), ...(await at("tests/sim/reference-programs.mjs")) };
};
const base = await load(process.argv[2]), after = await load(process.argv[3]);
const T = 1760000000000, MIN = 60000;
function start(g, mapId, progId, n, spent) {
  let s = g.makeState({ program: g.REFERENCE_PROGRAMS[progId], solvedMaps: [...g.prerequisitesOf(mapId), mapId] });
  const proto = s.team.characters[0];
  for (let i = 1; i < n; i++) s = g.createCharacter(s, "M" + i, proto.archetypeId).state;
  s = { ...s, team: { ...s.team, chest: { pieces: { stick: 6, berry: 4 } }, characters: s.team.characters.map((c) => ({ ...c, completedMaps: proto.completedMaps })) } };
  if (spent) s = { ...s, team: { ...s.team, resurrectionUsesSpent: spent, resurrectionNextReturnAtMs: T + 5000 * MIN } };
  for (const c of s.team.characters) s = g.startLoop(s, { mapId, characterId: c.id }, T + c.id * 7919).state;
  return { ...s, saveTimeMs: T };
}
for (const [mapId, progId] of [["forest", "forestBest"], ["forestDeep", "forestDeepBest"]])
  for (const [n, days, spent] of [[1, 30, 0], [1, 30, 3], [3, 7, 0], [12, 4, 0], [12, 4, 3]]) {
    const s = start(base, mapId, progId, n, spent);
    const now = T + days * 1440 * MIN + 12345;
    const open = base.passLoops(s, T, now), whole = after.passLoops(s, T, now);
    assert.deepEqual(whole, open); // state, report, events in their order, clock
    const caught = after.catchUp(s, now);
    assert.deepEqual({ ...caught.state, awayReport: 0 }, { ...open.state, awayReport: 0 });
    assert.deepEqual(caught.events, open.events);
    let one = "";
    if (n === 1) { assert.deepEqual(caught, base.catchUp(s, now)); assert.equal(JSON.stringify(caught.state), JSON.stringify(base.catchUp(s, now).state)); one = ", one character: the base's catch-up whole, report included"; }
    console.log(`${mapId} characters ${n} days ${days} spent ${spent}: same as the base's open game; ends ${open.events.length}, loops left ${Object.keys(open.state.loops).length}${one}`);
  }
