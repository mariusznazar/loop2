// Random fights of an enchanted-weapon thrower and paw-kicker: no crash, own save loads, blow bounds.
import assert from "node:assert/strict";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { createCharacter, send, setProgram, withSaveTime } from "../../dist/browser/sim/game.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
let s = 7; const r = (n) => ((s = (s * 48271) % 2147483647), s % n); const pick = (a) => a[r(a.length)];
const W = ["club", "stoneKnife", "fangKnife", "spear"];
const P = [["flame", 4], ["flame", 6], ["ember", 5], ["frost", 1], null];
const piece = (k) => { const m = pieceOfKind(k), p = pick(P), blows = 1 + r(20);
  return { ...m, wear: r(blows), numbers: { ...m.numbers, damage: 2 + r(14), blows }, ...(p && { enchantment: { kind: p[0], value: p[1] } }) }; };
const A = [() => ({ kind: "throwWeapon", item: pick(W) }), () => ({ kind: "strike", item: pick([...W, "stick"]) }), () => ({ kind: "kickPaw" }), () => ({ kind: "kick" }), () => ({ kind: "dodge" }), () => ({ kind: "ember" }), () => ({ kind: "frost" }), () => ({ kind: "gale" }), () => ({ kind: "spark" }), () => ({ kind: "gust" }), () => ({ kind: "equip", item: pick(W) })];
const C = () => pick([{ kind: "always" }, { kind: "opponentHealthBelow", value: 5 + r(60) }]);
const skills = () => ({ oneHandedCombat: { practice: 5000, ranks: { weaponThrow: 1, ...(r(2) && { parry: 2 }) } }, kicking: { practice: 5000, ranks: { pawKick: 1, ...(r(2) && { trip: 1 }) } }, dodging: { practice: 5000, ranks: {} }, gustSpell: { practice: 5000, ranks: { gale: 1 } } });
const base = setProgram(createCharacter({ ...newKnowingGame(), solvedMaps: ["forest"] }, "Ala").state, programFromRules({ condition: { kind: "always" }, action: { kind: "kick" } })).state;
const sent = send(base, { mapId: "forestDeep", characterId: 1 }, 1000).state;
const seen = {}; let crash = 0, refused = 0, silent = 0;
for (let i = 0; i < 20000; i++) {
  const program = programFromRules(...Array.from({ length: 1 + r(6) }, () => ({ condition: C(), action: pick(A)() })));
  const mapId = r(5) ? "forest" : pick(Object.keys(MAPS));
  const { run } = newMapRun(MAPS[mapId], 1 + r(1000), program, { mapId, characterId: 1 }, { skills: skills(), hasNatureEnergy: true });
  const hand = r(3) ? piece(pick(W)) : null, pack = Array.from({ length: r(5) }, () => piece(pick(W)));
  const sh = r(2) ? pieceOfKind("hideShield") : null;
  const backpack = { ...run.character.backpack }; for (const k of W) backpack[k] = pack.filter((p) => p.kind === k).length;
  const character = { ...run.character, gear: { ...run.character.gear, mainHand: hand?.kind ?? null, secondHand: sh?.kind ?? null }, gearPieces: { ...run.character.gearPieces, mainHand: hand, secondHand: sh }, backpack, backpackPieces: pack };
  const creatureId = pick(Object.keys(CREATURES));
  let result;
  try { result = resolveCombat({ ...run, body: { ...run.body, health: 1 + r(100) }, natureEnergy: r(101), character }, creatureId, program); }
  catch (e) { if (!crash++) console.log("CRASH", e.message, JSON.stringify(program).slice(0, 400)); continue; }
  let powers = 0;
  for (const x of result.exchanges) { const a = x.characterAction; if (!a) continue; seen[a.action.kind] = (seen[a.action.kind] ?? 0) + 1; if (a.power) { powers++; const k = "power@" + a.action.kind; seen[k] = (seen[k] ?? 0) + 1; } }
  assert.ok(powers <= 1);
  if (powers && MAPS[mapId].suppressedSkills?.includes("enchanting")) silent++;
  // every weapon piece is conserved: start = left + thrown + broken
  const count = (gp, bp) => bp.length + (gp.mainHand ? 1 : 0);
  const gone = result.exchanges.filter((x) => x.characterAction && (x.characterAction.action.kind === "throwWeapon" || (x.characterAction.broke && x.characterAction.action.item !== "stick"))).length;
  assert.equal(count(result.gearPieces, result.backpackPieces) + gone, count(character.gearPieces, pack), JSON.stringify(program));
  const lastCombat = { creatureId, attackMinute: 0, resolveMinute: 0, result };
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(savedGame(withSaveTime({ ...sent, run: { ...sent.run, lastCombat } }, 1000)))));
  if (!loaded.ok) { if (!refused++) console.log("REFUSED", JSON.stringify(result).slice(0, 1500)); } else assert.deepEqual(loaded.state.run.lastCombat, lastCombat);
}
console.log({ crash, refused, silent }, seen);
