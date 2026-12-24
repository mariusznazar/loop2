// Run from a copy holding dist/ and tests/sim/, this file placed in tests/sim/.
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { encounterTurns, nowAndNext } from "../../dist/browser/sim/run-readouts.js";
import { advanceMinutes, createCharacter, send, setProgram, withSaveTime } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";
const P = programFromRules({ condition: { kind: "always" }, action: { kind: "kick" } });
const before = MAPS.forestDeep.attackers[0].cooldownMinutes;
const g = setProgram(createCharacter({ ...newKnowingGame(), solvedMaps: Object.keys(MAPS) }, "Ala").state, P).state;
const s = send(g, { mapId: "forestDeep", characterId: 1 }, 1000).state;
const st = advanceMinutes({ ...s, run: { ...s.run, minute: before, longestStreak: before, minutesByAction: { ...s.run.minutesByAction, wait: before }, attackRandom: 35, current: { activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } }, startMinute: before - 5, endMinute: before + 30, stepTo: null } } }, 1).state;
const doc0 = JSON.stringify(savedGame(withSaveTime(st, 1_760_000_000_000)));
const M = Number.MAX_SAFE_INTEGER;
function ask(name, minute, attack, resolve, extra = () => {}) {
  const d = JSON.parse(doc0); const r = d.game.run;
  r.minutesByAction.wait += minute - r.minute; r.minute = minute;
  r.activeCombat.attackMinute = attack; r.activeCombat.resolveMinute = resolve; extra(r, d.game);
  const l = loadSavedGame(d);
  if (!l.ok) return console.log(name, "refused", l.reason);
  const copy = JSON.stringify(l.state), t = performance.now();
  let a; try { a = encounterTurns(l.state); nowAndNext(l.state); } catch (e) { a = { kind: "THROW " + e } }
  console.log(name, a.kind, (performance.now() - t).toFixed(1) + "ms", "unchanged", copy === JSON.stringify(l.state));
}
const m = st.run.minute;
ask("end+5", m, m, m + 5); ask("end+6", m, m, m + 6); ask("end far", m, m, M);
ask("end now", m, m, m); ask("end long past", m, 0, 0);
ask("minute max, end max", M, M, M); ask("minute max-3, end max", M - 3, M - 3, M);
ask("minute max-6", M - 6, M - 6, M);
ask("zero health", m, m, m + 5, r => { r.body.health = 0; });
ask("beaten attacks max", m, m, m + 5, r => { r.defeatedAttacks = M; });
ask("attack old, far", m, 0, M);
