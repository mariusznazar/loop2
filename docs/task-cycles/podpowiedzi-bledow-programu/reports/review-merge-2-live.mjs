import assert from "node:assert/strict";
import * as F from "../../tests/sim/fault-marks-fixture.mjs";
const S = "../../dist/browser/sim/";
const { advanceMinutes } = await import(S + "game.js");
const { standingMarks } = await import(S + "fault-marks.js");
const { ruleFaultWords } = await import("../../dist/browser/view/rule-fault-words.js");
const { rule, programOf, WANDER, EXPLORE } = F;
const club = { kind: "club", numbers: { damage: 14, blows: 23 }, wear: 0 };
function armed(state, fangs) {
  const { run } = state;
  return { ...state, run: { ...run, natureEnergy: 100, body: { ...run.body },
    character: { ...run.character, gear: { ...run.character.gear, mainHand: "club" }, gearPieces: { ...run.character.gearPieces, mainHand: club },
      backpack: { ...run.character.backpack, wolfFang: fangs } } } };
}
function go(state, n) { for (let i = 0; i < n && !state.run.death && !state.run.completion; i++) { state = advanceMinutes({ ...state, paused: false, discovery: null }, 1).state; } return state; }
const E = { kind: "enchantFlame", item: "club" };
for (const [name, p, fangs] of [
  ["enchant above wander, 1 fang", programOf(rule(1, E), rule(2, WANDER)), 1],
  ["enchant above wander, no fang", programOf(rule(1, E), rule(2, WANDER)), 0],
  ["wander above enchant, 1 fang", programOf(rule(1, WANDER), rule(2, E)), 1],
  ["wander above enchant, no fang", programOf(rule(1, WANDER), rule(2, E)), 0],
  ["fang at least 2, then wander", programOf(rule(1, E, { kind: "itemAtLeast", item: "wolfFang", value: 2 }), rule(2, WANDER)), 1],
]) {
  let s = armed(F.sent(p), fangs);
  s = go(s, 100);
  const m = standingMarks(s, { kind: "copy" });
  console.log(name, "| minute", s.run.minute, "death", s.run.death, "| counts", s.ruleCounts, "| kept", JSON.stringify(s.ruleFaults.rules), "| marks", JSON.stringify(m), "| piece", JSON.stringify(s.run.character.gearPieces.mainHand?.enchantment ?? null));
  F.assertLoads(s);
}
