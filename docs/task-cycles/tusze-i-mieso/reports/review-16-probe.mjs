import { toWolves, programOf, rule, marks, WANDER, gatherBelow, ALWAYS } from "./fault-marks-fixture.mjs";
import { advanceMinutes, setProgram, setPaused, withSaveTime } from "../../dist/browser/sim/game.js";
import { standingMarks } from "../../dist/browser/sim/fault-marks.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
const dress = { kind: "dress", item: "wolfCarcass" };
const hold = (s, more) => ({ ...s, run: { ...s.run, character: { ...s.run.character, backpack: { ...s.run.character.backpack, ...more } } } });
const show = (n, s) => console.log(n, JSON.stringify(marks(s)), JSON.stringify(standingMarks(s, { kind: "copy" })));
// stale reason: the carcass held, a threshold in sight
const p = programOf(gatherBelow(1, 4), rule(2, dress, { kind: "itemBelow", item: "stick", value: 6, opposite: true }), rule(3, WANDER));
const listed = { ...p, tripPlan: { take: [], bring: [{ item: "wolfCarcass", count: 1 }] } };
let s = toWolves(listed);
show("listed at start", s);
s = setProgram(setPaused(s, true).state, p).state;
show("unlisted, none held", s);
let held = hold(toWolves(p), { wolfCarcass: 1, stick: 4 });
held = { ...held, ruleFaults: { rules: {}, outing: null } };
held = advanceMinutes(held, 1).state;
show("held + threshold in sight", held);
const later = advanceMinutes(held, 6).state; show("7 min", later);
const edited = setProgram(setPaused(later, true).state, { ...p, groups: [{ ...p.groups[0], name: "Inna" }] }).state;
show("after unrelated edit", edited);
// started rule: no mark after dressing
let one = hold(toWolves(programOf(rule(1, dress), rule(2, WANDER))), { wolfCarcass: 1 });
one = { ...one, ruleFaults: { rules: {}, outing: null } };
one = advanceMinutes(one, 40).state; show("dressed once " + one.ruleCounts[1], one);
// crafted reasons at the load
const good = JSON.parse(JSON.stringify(savedGame(withSaveTime(toWolves(programOf(rule(1, dress), rule(2, WANDER))), 1760000000000))));
for (const reason of ["notBrought", "NotBrought", "toString", "__proto__", "constructor", "", null, 1, ["notBrought"], { toString: 1 }]) {
  const d = structuredClone(good); d.game.ruleFaults.rules[1].reason = reason;
  const r = loadSavedGame(d); console.log(JSON.stringify(reason), r.ok, r.reason);
}
// notBrought standing at a rule that is no dressing
const d = structuredClone(good); d.game.ruleFaults.rules = { 2: { reason: "notBrought", waitedMs: 15000 } };
const r = loadSavedGame(d); console.log("at Wander", r.ok, r.reason, r.ok && JSON.stringify(standingMarks(r.state, { kind: "copy" })), r.ok && JSON.stringify(marks(advanceMinutes(setPaused(r.state,false).state, 2).state)));
