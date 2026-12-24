import assert from "node:assert/strict";
import { DOCUMENT as M30 } from "./fix30.mjs";
import { DOCUMENT as B29 } from "./b29.mjs";
import { DOCUMENT_OF_30 } from "../../tests/sim/carried-document-30.mjs";
import { DOCUMENT_OF_29 } from "../../tests/sim/carried-documents.mjs";
import { DOCUMENT } from "../../tests/sim/saved-game-fixture.mjs";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
import * as F from "../../tests/sim/fault-marks-fixture.mjs";
const S = "../../dist/browser/sim/";
const { ruleFaults } = await import(S + "rule-faults.js");
const { reachOf, skillsOn, outsideReason } = await import(S + "understanding.js");
const { newGear, newBackpack } = await import(S + "character.js");
const { ACTIONS } = await import(S + "data/actions.js");
const { ITEMS } = await import(S + "data/items.js");
const { MAPS } = await import(S + "data/maps.js");
const { sharedConditions } = await import(S + "shared-condition.js").catch(() => ({}));
const { carriedSave } = await import(S + "carried-save.js");
const { loadSavedGame } = await import(S + "saved-game.js");
const { faultSentence, ...words } = await import("../../dist/browser/view/rule-fault-words.js");
assert.deepEqual(DOCUMENT_OF_30, M30);
assert.deepEqual(DOCUMENT_OF_29, B29);
console.log("frozen documents equal their sources", DOCUMENT_OF_30.version, DOCUMENT_OF_29.version);
console.log("words exports", Object.keys(words));
// the current fixture against main's: what the union changed
const diff = Object.keys(DOCUMENT.game).filter((k) => JSON.stringify(DOCUMENT.game[k]) !== JSON.stringify(M30.game[k]));
console.log("game keys differing from main's document 30:", diff);
const v31 = loadSavedGame({ version: 31, game: M30.game });
const v30 = loadSavedGame(M30);
console.log("doc 30 strict:", v30, "| doc 30 content under 31:", v31.ok, v31.reason);
const c = carriedSave(structuredClone(M30), 1_760_000_100_000);
console.log("carried keys", Object.keys(c), JSON.stringify(c.report ?? null).slice(0, 400));
const E = ["enchantFlame", "enchantEmber", "enchantFrost", "enchantWarmth"];
const skills = { enchanting: { practice: 24, ranks: { weaponEmber: 1, weaponFrost: 1 } } };
function judge(program, mapId = "forestPack", s = skills, gear = newGear()) {
  const reach = reachOf({ ...newKnowingGame(), run: { mapId, character: { id: 0, skills: s } } });
  const sk = skillsOn(s, mapId);
  return {
    f: ruleFaults({ program, reach, skills: sk, mapId, backpack: newBackpack(), gear }),
    out: program.groups.flatMap((g) => g.rules).map((r) => outsideReason(reach, r, sk, mapId)),
  };
}
const { rule, programOf, WANDER, EXPLORE, CONTRADICTORY, ALWAYS, gatherBelow } = F;
const fang = (n) => ({ kind: "itemAtLeast", item: "wolfFang", value: n });
const suppressed = Object.keys(MAPS).filter((m) => (MAPS[m].suppressedSkills ?? MAPS[m].suppresses ?? MAPS[m].suppressed ?? []).includes?.("enchanting"));
console.log("maps suppressing enchanting", suppressed);
let silent = 0;
for (const mapId of Object.keys(MAPS))
  for (const kind of E)
    for (const item of Object.keys(ITEMS).filter((i) => kind === "enchantWarmth" ? ITEMS[i].clothing : ITEMS[i].enchantable)) {
      const a = { kind, item };
      for (const p of [programOf(rule(1, a)), programOf(rule(1, a, fang(2))), programOf(rule(1, a, { kind: "itemBelow", item: "wolfFang", value: 0 }))]) {
        const r = judge(p, mapId); assert.deepEqual(r.f, {}, `${mapId} ${kind} ${item}`); silent++;
      }
      const cov = judge(programOf(rule(1, WANDER), rule(2, a)), mapId);
      const sup = suppressed.includes(mapId);
      assert.equal(cov.f[2]?.kind, sup ? undefined : "covered", `${mapId} ${kind} ${cov.out}`);
      const con = judge(programOf(rule(1, a, CONTRADICTORY)), mapId);
      assert.equal(con.f[1]?.kind, sup ? undefined : "contradictory");
    }
console.log("silent cases", silent);
// an unbought branch: silent
for (const k of ["enchantEmber", "enchantFrost"]) assert.deepEqual(judge(programOf(rule(1, WANDER), rule(2, { kind: k, item: "club" })), "forestPack", {}).f, {});
// enchanting is no source: a club asked for beside an enchanting of a club, and a stick threshold is the same with and without enchanting rules
const base = [gatherBelow(1, 4), rule(2, EXPLORE, { kind: "itemAtLeast", item: "stick", value: 6 })];
const w = judge(programOf(...base)).f, x = judge(programOf(...base, ...E.map((kind, i) => rule(10 + i, { kind, item: kind === "enchantWarmth" ? "fiberTunic" : "club" })))).f;
assert.deepEqual(w, x); console.log("threshold with enchanting rules", x);
console.log("combat gear items of attack on enchant:", E.map((k) => ACTIONS[k].combat ?? null));
