// Plays programs using every new action on several maps and compares minute-by-minute play with split spans, and each save with its load.
import assert from "node:assert/strict";
import { createCharacter, send, setProgram, advanceMinutes } from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { withSaveTime } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
const r = (condition, action) => ({ condition, action });
const A = { kind: "always" };
const program = programFromRules(
  r(A, { kind: "kickPaw" }), r(A, { kind: "throwWeapon", item: "club" }), r(A, { kind: "strike", item: "stick" }),
  r({ kind: "attackPossibleWithin", value: 40 }, { kind: "greatRenewal" }),
  r(A, { kind: "eat", item: "berry" }),
  r(A, { kind: "summon", resource: "berry" }),
  r({ kind: "satietyBelow", value: 90 }, { kind: "eat", item: "berry" }),
  r(A, { kind: "dismantleCampfire" }),
  r(A, { kind: "craftCampfire" }), r(A, { kind: "lightCampfire" }),
  r(A, { kind: "gather", resource: "stick" }), r(A, { kind: "explore" }), r(A, { kind: "wander" }));
const skills = Object.fromEntries(Object.entries({ campfireCrafting: "dismantling", eating: "warmMeal", kicking: "pawKick", dodging: "vigilance", oneHandedCombat: "weaponThrow", senseSpell: "summoning", renewSpell: "greatRenewing" }).map(([s, b]) => [s, { practice: 3000, ranks: { [b]: 1 } }]));
const seen = {};
for (const mapId of ["forestDeep", "wastelandDen", "slopeRidge", "forestLair", "deadZone"]) for (let seed = 1; seed <= 6; seed++) {
  let g = setProgram(createCharacter({ ...newKnowingGame(), solvedMaps: Object.keys(MAPS) }, "Ala").state, program);
  g = send(g.state ?? g, { mapId, characterId: 1 }, 1000).state;
  const c = g.run.character;
  g = { ...g, run: { ...g.run, natureEnergy: 100, gatherRandom: seed * 77, attackRandom: seed * 991, character: { ...c, skills: { ...c.skills, ...skills }, backpack: { ...c.backpack, club: 2, berry: 2 }, backpackPieces: [pieceOfKind("club"), pieceOfKind("club")], gear: { ...c.gear, secondHand: "hideShield" }, gearPieces: { ...c.gearPieces, secondHand: { ...pieceOfKind("hideShield"), wear: 15 } } } } };
  const start = g;
  let one = g;
  for (let m = 1; m <= 600; m++) {
    const step = advanceMinutes(one, 1);
    for (const e of step.events) if (e.kind === "activityFinished") seen[e.activity?.action?.kind ?? e.action?.kind ?? "?"] = (seen[e.activity?.action?.kind ?? e.action?.kind ?? "?"] ?? 0) + 1;
    one = step.state;
    if (one.run?.warmMeal) seen.meal = (seen.meal ?? 0) + 1;
    if (one.run?.paused) one = one;
    if (m % 7 === 0 && !one.run.death && !one.run.completion) { seen.saves = (seen.saves ?? 0) + 1; const l = loadSavedGame(JSON.parse(JSON.stringify(savedGame(withSaveTime(one, 1000))))); if(!l.ok){const {writeFileSync}=await import("node:fs");writeFileSync(".runs/review-whole/bad.json",JSON.stringify(savedGame(withSaveTime(one,1000))));} assert.ok(l.ok, `${mapId} ${seed} ${m} ${l.reason}`); assert.deepEqual(l.state.run, one.run); }
  }
  for (const turn of one.run.lastCombat?.result?.exchanges ?? []) { const k = "fight:" + turn.characterAction?.action.kind; seen[k] = (seen[k] ?? 0) + 1; }
  let many = start; let left = 600; let k = seed;
  while (left > 0) { const n = Math.min(left, (k = (k * 31 + 7) % 53) + 1); many = advanceMinutes(many, n).state; left -= n; }
  assert.deepEqual(many.run, one.run, `split ${mapId} ${seed}`);
}
console.log(JSON.stringify(seen));
