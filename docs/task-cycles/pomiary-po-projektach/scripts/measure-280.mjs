// Time of the catch-up and of an ordinary open-game reading.
// node measure.mjs <root of a built copy> <mapId> <program> <mode> ; mode: catchup | endless | reading
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const [, , rootArg, mapId, progId, mode] = process.argv;
const at = (p) => import(pathToFileURL(resolve(rootArg, p)).href);
const { makeState, prerequisitesOf } = await at("balance/engine.mjs");
const { createCharacter } = await at("dist/browser/sim/game.js");
const { catchUp, passLoops, startLoop } = await at("dist/browser/sim/loop.js");
const { REFERENCE_PROGRAMS } = await at("tests/sim/reference-programs.mjs");
export const T = 1760000000000;
const HOUR = 3600000, DAY = 24 * HOUR;
function start(n, endless) {
  let s = makeState({ program: REFERENCE_PROGRAMS[progId], solvedMaps: [...prerequisitesOf(mapId), mapId] });
  const proto = s.team.characters[0];
  for (let i = 1; i < n; i++) s = createCharacter(s, "M" + i, proto.archetypeId).state;
  s = { ...s, team: { ...s.team, characters: s.team.characters.map((c) => ({ ...c, completedMaps: proto.completedMaps })) } };
  if (endless) s = { ...s, team: { ...s.team, resurrectionUsesSpent: -1e6, resurrectionNextReturnAtMs: T + 4000 * DAY } };
  for (const c of s.team.characters) s = startLoop(s, { mapId, characterId: c.id }, T + c.id * 7919).state;
  if (Object.keys(s.loops).length !== n) throw new Error("loops " + Object.keys(s.loops).length);
  return { ...s, saveTimeMs: T };
}
const median = (xs) => [...xs].sort((a, b) => a - b)[xs.length >> 1];
function times(run) {
  const out = [];
  for (let i = 0; i < 5; i++) { const t = performance.now(); run(); out.push(performance.now() - t); }
  return out;
}
if (mode === "catchup" || mode === "endless") {
  const spans = mode === "endless" ? [ ["30 d", 30 * DAY]] : [["8 h", 8 * HOUR], ["1 d", DAY], ["7 d", 7 * DAY], ["30 d", 30 * DAY]];
  for (const n of mode === "endless" ? [12] : [1, 3, 12]) for (const [label, span] of spans) {
    const s = start(n, mode === "endless");
    let caught;
    const ts = times(() => { caught = catchUp(s, T + span); });
    const lines = caught.state.awayReport;
    const minutes = lines.reduce((a, l) => a + l.minutes, 0);
    console.log(`| ${mapId} | ${n} | ${label} | ${median(ts).toFixed(1)} ms | ${lines.filter((l) => !l.stop).length} | ${minutes} | ${(median(ts) / minutes).toFixed(5)} | ${ts.map((t) => t.toFixed(1)).join(" ")} |`);
  }
} else {
  for (const n of [1, 3, 12]) {
    const s = start(n, true);
    // 1000 readings one after another, each one loop minute; and 100000 readings with no whole minute.
    const one = times(() => { let c = s; for (let m = 0; m < 1000; m++) c = passLoops(c, T + m * 60000, T + (m + 1) * 60000).state; });
    const none = times(() => { for (let m = 0; m < 100000; m++) passLoops(s, T, T + 200); });
    console.log(`| ${mapId} | ${n} | ${(median(one) / 1000).toFixed(4)} ms | ${(median(none) / 100000 * 1000).toFixed(3)} us |`);
  }
}
