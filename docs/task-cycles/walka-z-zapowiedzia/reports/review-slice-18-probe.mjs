// Random fights of the game's own functions must load back; crafted ones must neither throw nor break the view.
// Run from a directory two levels under the root that holds copies of dist/ and tests/sim/ (tests/fuzz.mjs beside tests/sim).
import assert from "node:assert/strict";
import { resolveCombat } from "../dist/browser/sim/combat.js";
import { createCharacter, send, setPaused, withSaveTime } from "../dist/browser/sim/game.js";
import { pieceOfKind } from "../dist/browser/sim/pieces.js";
import { loadSavedGame, savedGame } from "../dist/browser/sim/saved-game.js";
import { combatText } from "../dist/browser/view/combat-line.js";
import { CREATURES } from "../dist/browser/sim/data/creatures.js";
import * as S from "../dist/browser/sim/data/skills.js";
import { programFromRules } from "./sim/program-fixture.mjs";
import { DOCUMENT } from "./sim/saved-game-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./sim/understanding-fixture.mjs";

let s = 12345;
const R = () => {
  s = (s + 0x6d2b79f5) >>> 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const pick = (a) => a[Math.floor(R() * a.length)];
const SENT = send(createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state, { mapId: "forest", characterId: 1 }, 1760000000000).state;
const TREES = {
  oneHandedCombat: ["strongerStrike"], kicking: ["heavierKick", "legSweep"], dodging: ["counter"],
  sparkSpell: ["strongerSpark", "cheaperSpark", "firstBlow"], gustSpell: ["cheaperGust", "galeOpening"],
  wrapSpell: ["secondSkin"],
};
const doc = (result, creatureId) => {
  const run = SENT.run;
  const lastCombat = { creatureId, attackMinute: run.minute, resolveMinute: run.minute, result };
  const p = setPaused({ ...SENT, run: { ...run, lastCombat } }, true);
  return JSON.parse(JSON.stringify(savedGame(withSaveTime(p.state, 1760000060000))));
};
const cond = () => pick([{ kind: "always" }, { kind: "always" }, { kind: "opponentPrepares", move: "guard" }, { kind: "opponentPrepares", move: "strong" }, { kind: "healthBelow", value: 60 }, { kind: "opponentHealthBelow", value: 30 }, { kind: "staminaBelow", value: 50 }]);
const act = () => pick([{ kind: "strike", item: "club" }, { kind: "strike", item: "stick" }, { kind: "throwWeapon", item: "club" }, { kind: "kick" }, { kind: "dodge" }, { kind: "pressure", item: "bandage" }, { kind: "equip", item: "club" }, { kind: "equip", item: "bandage" }, { kind: "spark" }, { kind: "gust" }, { kind: "gale" }, { kind: "ember" }, { kind: "frost" }]);
const seen = {}, docs = [], err = {}, outcomes = {};
let fights = 0, refusedOther = 0;
for (let i = 0; i < 12000; i++) {
  const run = SENT.run, creature = pick(Object.keys(CREATURES));
  const club = pieceOfKind("club");
  if (R() < 0.5) club.enchantment = { kind: pick(["flame", "ember", "frost"]), value: pick([1, 5, 40]) };
  const skills = Object.fromEntries(Object.entries(TREES).filter(() => R() < 0.5).map(([k, v]) => [k, { practice: 175, ranks: Object.fromEntries(v.map((b) => [b, 1])) }]));
  const armed = R() < 0.7;
  const rules = Array.from({ length: 1 + Math.floor(R() * 5) }, () => ({ condition: cond(), action: act() }));
  let result;
  try {
    result = resolveCombat({
      ...run, seed: Math.floor(R() * 1e9), hasNatureEnergy: R() < 0.5, natureEnergy: pick([0, 3, 0.5, 33.3, 100]),
      body: { ...run.body, health: pick([1, 7.25, 14, 50, 100]) },
      character: {
        ...run.character, skills: { ...run.character.skills, ...skills },
        backpack: { ...run.character.backpack, bandage: 3, stick: 4 },
        gear: { ...run.character.gear, mainHand: armed ? "club" : null },
        gearPieces: { ...run.character.gearPieces, mainHand: armed ? club : null },
      },
    }, creature, programFromRules(...rules));
  } catch (e) { err[e.message] = (err[e.message] ?? 0) + 1; continue; }
  fights++;
  outcomes[result.outcome] = (outcomes[result.outcome] ?? 0) + 1;
  for (const x of result.exchanges) {
    const a = x.characterAction;
    const k = [a?.action.kind, a?.power, a?.reaction?.kind, x.creatureAction?.kind, x.creatureAction?.defence?.kind, x.creatureEffects ? "burn" : ""].join("|");
    seen[k] = (seen[k] ?? 0) + 1;
  }
  const d = doc(result, creature), got = loadSavedGame(structuredClone(d));
  if (!got.ok) { refusedOther++; if (refusedOther < 4) console.log("REFUSED", got.reason, creature, JSON.stringify(result)); continue; }
  assert.deepEqual(got.state, d.game);
  if (i % 60 === 0 || result.outcome === "creatureDeparted") docs.push(d);
}
console.log("fights", fights, "refused", refusedOther, "forms", Object.keys(seen).length, "outcomes", outcomes, "errors", err);
console.log(["flame", "ember", "frost", "counterattack", "drained", "noStrength", "lost", "burn", "throwWeapon", "equip", "pressure"].map((w) => `${w} ${Object.entries(seen).filter(([k]) => k.includes(w)).reduce((n, [, v]) => n + v, 0)}`).join(", "));

// crafted: one random value put at one random place of the rounds
const vals = [null, -1, 0, 1, 1e308, 9007199254740991, 0.5, "x", "__proto__", "constructor", "dodge", "lost", true, false, [], {}, { kind: "constructor" }, { kind: "__proto__" }, { kind: "toString" }, { kind: "noStrength" }, { kind: "lost" }];
docs.push(structuredClone(DOCUMENT));
let ok = 0, no = 0;
const viewThrows = {};
for (let i = 0; i < 40000; i++) {
  const d = structuredClone(pick(docs));
  let at = d.game.run.lastCombat.result, key = "exchanges";
  while (at[key] && typeof at[key] === "object" && Object.keys(at[key]).length && (key === "exchanges" || R() < 0.85)) { at = at[key]; key = pick(Object.keys(at)); }
  if (R() < 0.1) delete at[key]; else at[key] = structuredClone(pick(vals));
  const got = loadSavedGame(d);
  if (!got.ok) { no++; continue; }
  ok++;
  try { combatText(got.state.run.lastCombat, { capital: "Mag" }); } catch (e) { viewThrows[e.message] = (viewThrows[e.message] ?? 0) + 1; }
  assert.equal(loadSavedGame(JSON.parse(JSON.stringify(savedGame(got.state)))).ok, true);
}
console.log("crafted: loaded", ok, "refused", no, "the paragraph threw", viewThrows);

// a last round that contradicts the result
const byBlow = docs.find((d) => { const r = d.game.run.lastCombat.result; return r.outcome === "characterDied" && r.exchanges.at(-1).creatureAction; });
const stands = docs.find((d) => d.game.run.lastCombat.result.outcome === "creatureDeparted");
for (const [name, from] of [["a blow left the character 0 health", byBlow], ["both sides stand", stands]].filter(([, d]) => d))
  for (const o of ["characterDied", "creatureDefeated", "characterFled", "creatureDeparted"]) {
    const d = structuredClone(from);
    d.game.run.lastCombat.result.outcome = o;
    console.log(`${name}, outcome ${o}: ok=${loadSavedGame(d).ok}`);
  }
