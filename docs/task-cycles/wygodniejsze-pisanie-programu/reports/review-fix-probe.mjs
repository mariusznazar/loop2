// Crafted input at the check of an edit, and a map run carried on after such an edit. Run from the root of a built copy.
import { pathToFileURL } from "node:url";
const at = (p) => import(pathToFileURL(process.cwd() + "/" + p));
const { createCharacter, send, setProgram } = await at("dist/browser/sim/game.js");
const { checkProgram, checkStoredProgram, ProgramCheckError } = await at("dist/browser/sim/program-check.js");
const game = await at("dist/browser/sim/game.js");
const save = await at("dist/browser/sim/saved-game.js");
const { newKnowingGame, withEdgeSolved } = await at("tests/sim/understanding-fixture.mjs");
const A = { kind: "always" };
const P = (...rules) => ({ groups: [{ id: 1, name: "G", condition: A, rules }], tripPlan: { take: [], bring: [] }, nextGroupId: 5, nextRuleId: 10 });
const ORE = { id: 1, condition: A, action: { kind: "chip", resource: "ore" } };
const STONE = { id: 2, condition: { kind: "hereBelow", resource: "stone", value: 3 }, action: { kind: "explore" } };
const PLAIN = { id: 3, condition: A, action: { kind: "explore" } };
const ready = createCharacter(setProgram(withEdgeSolved(newKnowingGame()), P(ORE, STONE, PLAIN)).state, "Ala").state;
const sent = send(ready, { mapId: "forest", characterId: 1 }, 1760000000000).state;
const run = sent.run, prev = run.copy.program;
const evil = { toString() { throw new Error("toString"); } };
const nul = Object.create(null);
const tries = {
  "object resource": { kind: "chip", resource: evil }, "array resource": { kind: "chip", resource: ["ore"] },
  "null-proto resource": { kind: "chip", resource: nul }, "no resource": { kind: "chip" },
  "proto resource": { kind: "chip", resource: "__proto__" }, "constructor": { kind: "chip", resource: "constructor" },
  "kind object": { kind: evil, resource: "ore" }, "kind undefined": { resource: "ore" }, "kind __proto__": { kind: "__proto__", resource: "ore" },
  "kind of a condition": { kind: "hereBelow", resource: "stone", value: 1 }, "gather ore": { kind: "gather", resource: "ore" },
  "split ore": { kind: "split", resource: "ore" }, "walk stone": { kind: "walkTo", resource: "stone" }, "null": null, "text": "chip",
};
for (const [name, action] of Object.entries(tries)) {
  let r; try { checkProgram(P(ORE, STONE, { id: 4, condition: A, action }), run, prev); r = "TAKEN"; } catch (e) { r = e instanceof ProgramCheckError ? "refused" : "OTHER ERROR " + e.message; }
  console.log(name.padEnd(22), r);
}
for (const [name, condition] of Object.entries({ "cond ore": { kind: "hereBelow", resource: "ore", value: 1 }, "cond evil": { kind: "hereBelow", resource: evil, value: 1 }, "cond stone in bracket": { connective: "any", parts: [A, { kind: "hereBelow", resource: "stone", value: 9 }] }, "cond stone 51": { kind: "hereBelow", resource: "stone", value: 51 } })) {
  let r; try { checkProgram(P(ORE, STONE, { id: 4, condition, action: { kind: "explore" } }), run, prev); r = "TAKEN"; } catch (e) { r = e instanceof ProgramCheckError ? "refused" : "OTHER ERROR " + e.message; }
  console.log(name.padEnd(22), r);
}
const extra = checkProgram(P({ ...ORE, action: { kind: "chip", resource: "ore", evil: 1 }, x: 2 }, PLAIN), run, prev);
console.log("extra fields dropped", JSON.stringify(extra.groups[0].rules[0]));
// deleted, then brought back: the program before the edit no longer holds it
const gone = setProgram(sent, P(PLAIN)).state;
try { setProgram(gone, P(PLAIN, ORE)); console.log("brought back after a deletion TAKEN"); } catch (e) { console.log("brought back after a deletion refused"); }
// a group's own condition
const g = { ...P(ORE), groups: [{ id: 1, name: "G", condition: STONE.condition, rules: [ORE] }] };
const s2 = send(createCharacter(setProgram(withEdgeSolved(newKnowingGame()), g).state, "Ala").state, { mapId: "forest", characterId: 1 }, 1760000000000).state;
const c2 = { ...g, groups: [g.groups[0], { ...g.groups[0], id: 2, rules: [{ ...ORE, id: 5 }] }] };
console.log("group condition copied", JSON.stringify(setProgram(s2, c2).state.run.copy.program.groups.length));
globalThis.result = null;
console.log("game exports", Object.keys(game).filter((k) => /advance|save|discard|replace|copy|pass/i.test(k)).join(" "), "|", Object.keys(save).join(" "));
{
  const { isDeepStrictEqual: same } = await import("node:util");
  const pr = await at("dist/browser/sim/programs.js");
  const dup = P(ORE, { ...ORE, id: 4 }, STONE, PLAIN);
  let s = setProgram(sent, dup).state;
  s = game.advanceMinutes(s, 60).state;
  console.log("60 minutes later, copy kept", same(s.run.copy.program, dup));
  const load = (state) => { const b = save.loadSavedGame(JSON.parse(JSON.stringify(save.savedGame(game.withSaveTime(state, 1760000000000))))); return b.ok ? "loads, copy kept " + same(b.state.run.copy.program, state.run.copy.program) : b.reason; };
  console.log("untouched run:", load(sent)); console.log("edited run:", load(s));
  console.log("saved into program", same(pr.saveCopyIntoProgram(s).state.programs[0].program, dup));
}
{
  // the three shapes the tests of the fix leave out
  const herb = { kind: "hereBelow", resource: "herb", value: 1 };
  const start = P({ ...STONE, condition: { connective: "all", parts: [STONE.condition, herb] } }, { id: 4, condition: A, action: { kind: "gather", resource: "herb" } }, { id: 5, condition: A, action: { kind: "gather", resource: "stone" } });
  start.groups[0].condition = { kind: "hereBelow", resource: "mushroom", value: 1 };
  const s = send(createCharacter(setProgram(withEdgeSolved(newKnowingGame()), start).state, "Ala").state, { mapId: "forest", characterId: 1 }, 1760000000000).state;
  const next = structuredClone(start); next.groups[0].rules.push({ ...PLAIN, id: 6 });
  const { isDeepStrictEqual: same } = await import("node:util");
  console.log("group condition, list and two of one kind: edit kept", same(setProgram(s, next).state.run.copy.program, next));
}
