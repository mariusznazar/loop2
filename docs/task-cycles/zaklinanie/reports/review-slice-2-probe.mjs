import assert from "node:assert/strict";
import { loadSavedGame, savedGame, SAVED_GAME_VERSION } from "../../dist/browser/sim/saved-game.js";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { DOCUMENT, editedAt } from "../../tests/sim/saved-game-fixture.mjs";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { takesEnchantment } from "../../dist/browser/sim/pieces.js";
import { ENCHANTMENTS } from "../../dist/browser/sim/data/enchanting.js";
console.log("version", SAVED_GAME_VERSION);
for (const k of Object.keys(ENCHANTMENTS)) console.log(k, Object.keys(ITEMS).filter((i) => takesEnchantment(i, k)).join(" "));
const bad = ['{"kind":"flame","value":4,"__proto__":1}','{"__proto__":{"kind":"flame","value":4}}','{"kind":"constructor","value":4}','{"kind":"toString","value":4}','{"kind":["flame"],"value":4}','{"kind":"flame","value":1e400}','{"kind":"flame","value":-0}','{"kind":"flame","value":true}','{"kind":"flame","value":null}','{"kind":"flame","value":[4]}','{"kind":"flame","value":{"valueOf":1}}','[]','{}','0','false','""','"'+"x".repeat(1e5)+'"', '['.repeat(3000)+']'.repeat(3000)];
const places = ["game.team.chestPieces.0","game.team.characters.0.gearPieces.torso","game.run.character.backpackPieces.0","game.loops.2.run.character.gearPieces.mainHand","game.run.lastCombat.result.backpackPieces.0"];
let n = 0;
for (const p of places) for (const b of bad) {
  const doc = editedAt(DOCUMENT, p.split("."), (h, k) => { h[k] = { ...h[k], enchantment: JSON.parse(b) }; });
  assert.deepEqual(loadSavedGame(doc), { ok: false, reason: "shape" }, p + b.slice(0, 60));
  for (const v of [24, 29, 30]) {
    const c = carriedSave({ ...doc, version: v }, 1_760_000_100_000);
    if (c.kind === "carried") assert.equal(loadSavedGame(savedGame(c.state)).ok, true);
    else console.log(v, p, c.kind);
    n++;
  }
}
const frozen = (o) => { if (o && typeof o === "object") { Object.values(o).forEach(frozen); Object.freeze(o); } return o; };
const d = frozen(structuredClone(DOCUMENT));
const l = loadSavedGame(d);
assert.ok(l.ok);
assert.deepEqual(l.state.team.chestPieces[0].enchantment, { kind: "flame", value: 4 });
assert.notEqual(l.state.team.chestPieces[0].enchantment, d.game.team.chestPieces[0].enchantment);
const both = editedAt(DOCUMENT, ["game","team","chestPieces","0"], (h,k)=>{h[k]={...h[k],madeHere:true};});
assert.equal(loadSavedGame(both).ok, false);
console.log("ok", n);
