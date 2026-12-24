import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { createCharacter, send, setPaused, withSaveTime } from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { combatText } from "../../dist/browser/view/combat-line.js";
import { isDeepStrictEqual } from "node:util";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";
const T = 1760000000000;
let s0 = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
s0 = send(s0, { mapId: "forest", characterId: 1 }, T).state;
let seed = 7; const rnd = (n) => (seed = (seed * 48271) % 2147483647) % n;
const kinds = ["ember","frost","spark","gust","gale","kick","dodge"];
const branches = Object.entries(BRANCHES);
const tree = (b) => b.skill ?? b.tree;
const stat = { fights: 0, bad: 0, fireDeath: 0, fireFirst: 0, bothEnds: 0, slowTook: 0, out: {} };
let sample = null;
for (let i = 0; i < 20000; i++) {
  const rules = Array.from({ length: 1 + rnd(4) }, () => {
    const c = rnd(4);
    return { condition: c === 0 ? { kind: "opponentHealthBelow", value: 5 + rnd(60) } : c === 1 ? { kind: "healthBelow", value: 10 + rnd(90) } : { kind: "always" }, action: { kind: kinds[rnd(kinds.length)] } };
  });
  const program = programFromRules(...rules);
  const skills = structuredClone(s0.run.character.skills);
  for (const [id, b] of branches) { const k = tree(b); if (skills[k] && rnd(2)) skills[k].ranks[id] = 1 + rnd(3); }
  const run = { ...s0.run, natureEnergy: rnd(101), body: { ...s0.run.body, health: 1 + rnd(100) }, character: { ...s0.run.character, skills } };
  for (const id of Object.keys(CREATURES)) {
    const result = resolveCombat(run, id, program);
    const st = setPaused({ ...s0, run: { ...run, lastCombat: { creatureId: id, attackMinute: 0, resolveMinute: 0, result } } }, true).state;
    const doc = JSON.parse(JSON.stringify(savedGame(withSaveTime(st, T + 1))));
    const got = loadSavedGame(doc);
    stat.fights++; stat.out[result.outcome] = (stat.out[result.outcome] ?? 0) + 1;
    const last = result.exchanges.at(-1);
    if (last?.creatureEffects?.burn?.creatureHealth === 0) { stat.fireDeath++; if (result.characterFirst) { stat.fireFirst++; if (last.characterAction && !sample) sample = doc; } }
    if (result.exchanges.some((t) => t.creatureEffects?.slow?.takesTurn)) stat.slowTook++;
    if (!got.ok || !isDeepStrictEqual(got.state.run.lastCombat.result, result)) { if (!stat.bad++) console.log(JSON.stringify([got.reason, id, result])); }
  }
}
console.log(JSON.stringify(stat));
const words = { capital: "Mag" };
const craft = (name, f) => { const d = structuredClone(sample); const r = d.game.run.lastCombat.result; f(r.exchanges.at(-1), r); const g = loadSavedGame(d); let v = ""; if (g.ok) { try { v = combatText(g.state.run.lastCombat, words).slice(-120); } catch (e) { v = "THROW " + e.message; } } console.log(name, "=>", g.ok, encodeURI(v).length ? JSON.stringify(v).replace(/[^\x20-\x7e]/g, "?") : ""); };
craft("own", () => {});
craft("first, action, no creature part, fire leaves 5", (t) => (t.creatureEffects.burn.creatureHealth = 5));
craft("first, action, no creature part, fire ends", (t) => (t.creatureEffects.burn.ends = true));
craft("first, action, no creature part, slow beside", (t) => (t.creatureEffects.slow = { takesTurn: false, ends: true }));
craft("same, taken turn", (t) => (t.creatureEffects.slow = { takesTurn: true, ends: false }));
craft("same, fled with fire", (t, r) => (r.outcome = "characterFled"));
craft("dead by fire yet strikes", (t) => (t.creatureAction = { kind: "strike", damage: 5, characterHealth: 1 }));
craft("action null, fire leaves 5", (t) => { t.characterAction = null; t.creatureEffects.burn.creatureHealth = 5; });
for (const v of [null, 1, "x", [], { __proto__: null }, { ["__proto__x"]: 1 }, JSON.parse('{"__proto__":{"burn":1}}'), { burn: null }, { burn: [] }, { slow: null }, { burn: undefined }]) craft("effects " + (JSON.stringify(v) ?? "u"), (t) => (t.creatureEffects = v));
