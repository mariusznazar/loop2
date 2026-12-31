// Crafted documents of version 47 and 48 at the strict load and at the reader.
import assert from "node:assert/strict";
import { isDeepStrictEqual } from "node:util";
import { loadSavedGame, savedGame, SAVED_GAME_VERSION } from "../../dist/browser/sim/saved-game.js";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { openedSave } from "../../dist/browser/view/opened-save.js";
import { DOCUMENT_OF_47 } from "../../tests/sim/carried-document-47.mjs";
import { DOCUMENT, placesIn } from "../../tests/sim/saved-game-fixture.mjs";
const NOW = 1_760_000_100_000;
assert.equal(SAVED_GAME_VERSION, 48);
assert.deepEqual({ ...DOCUMENT_OF_47, version: 48 }, DOCUMENT);
assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_47)), { ok: false, reason: "version" });
const before = structuredClone(DOCUMENT_OF_47);
const whole = carriedSave(DOCUMENT_OF_47, NOW);
assert.deepEqual(DOCUMENT_OF_47, before);
console.log("47 whole:", whole.kind, JSON.stringify(whole.report).slice(0, 500));
const g = DOCUMENT_OF_47.game;
for (const k of Object.keys(g)) if (!isDeepStrictEqual(g[k], whole.state[k])) process.stdout.write(k + " ");
console.log("<- top keys that differ");
const v = whole.state;
console.log("chest", JSON.stringify(g.team.chest.pieces) , "->", JSON.stringify(v.team.chest.pieces));
for (const version of [47.5, "47", -0, NaN, Infinity, null, [47], { valueOf: () => 47 }, 49, 2 ** 53, 23, 47n, undefined]) {
  const d = { version, game: g };
  console.log(String(typeof version), typeof version === "object" ? "obj" : String(version), JSON.stringify(loadSavedGame(d)), carriedSave(d, NOW).kind, openedSave(d, NOW).kind);
}
assert.equal(openedSave({ version: 47, game: null }, NOW).kind, "discarded");
assert.equal(openedSave(JSON.parse('{"version":47,"game":{"__proto__":{"programs":[]}}}'), NOW).kind, "carried");
const BAD = [null, -1, 1e308, "__proto__", [], JSON.parse('{"__proto__":1}')];
let n = 0, limit = Error.stackTraceLimit; Error.stackTraceLimit = 0;
const paths = placesIn(DOCUMENT_OF_47);
const seen = new Map();
for (const path of paths) {
  const shape = path.map((k) => (/^\d+$/.test(String(k)) ? "*" : k)).join(".");
  if ((seen.get(shape) ?? 0) >= 1) continue; seen.set(shape, 1);
  for (const bad of BAD) {
    const d = structuredClone(DOCUMENT_OF_47);
    let h = d; for (const k of path.slice(0, -1)) h = h[k];
    h[path.at(-1)] = bad;
    const r = carriedSave(d, NOW); n++;
    if (r.kind === "carried") assert.ok(loadSavedGame(JSON.parse(JSON.stringify(savedGame(r.state)))).ok, shape);
  }
}
console.log("crafted documents", n, "shapes", seen.size, "none threw, each carried state loads");
