import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { loadSavedGame, savedGame, SAVED_GAME_VERSION } from "../../dist/browser/sim/saved-game.js";
import { DOCUMENT } from "../../tests/sim/saved-game-fixture.mjs";
const now = 1_900_000_000_000;
const T = { id: 1, name: "rzecz", kind: "thing", initial: "berry" };
const N = { id: 2, name: "liczba", kind: "number", condition: "satietyBelow", initial: 30 };
const always = { kind: "always" }, exp = { kind: "explore" };
const r = (id, action, condition = always) => ({ id, condition, action });
const prog = (rules) => ({ tripPlan: { take: [], bring: [] }, groups: [{ id: 1, name: "", condition: always, rules }], nextGroupId: 2, nextRuleId: 90000 });
const doc = (functions, uses) => { const d = structuredClone(DOCUMENT); d.game.run = null; d.game.functions = functions; d.game.nextFunctionId = 50;
  d.game.programs = [{ id: 1, name: "Las", kind: "map", program: prog(uses.map((u, i) => r(i + 1, u))), contentRevision: 0 }]; return d; };
const f = (rules, variables = [T, N]) => ({ id: 2, name: "F", kind: "map", rules, nextRuleId: 90000, variables, nextVariableId: 11 });
const go = (d) => { const t = performance.now(); const a = carriedSave(d, now); const ms = performance.now() - t; if (a.kind !== "carried") return { kind: a.kind, ms };
  return { ms: Math.round(ms), loads: loadSavedGame(savedGame(a.state)).ok, state: a.state, report: a.report }; };
const show = (n, d) => { const g = go(d); console.log(n, g.loads, JSON.stringify(g.state?.functions?.[0]), JSON.stringify(g.state?.programs[0].program.groups[0].rules.map((x) => x.action)), JSON.stringify(g.report?.programsWithGone)); };
show("marked gone thing, initial gone", doc([f([r(1, { kind: "eat", item: "tallow", thingVariable: 1 })], [{ ...T, initial: "tallow" }])], [{ use: 2, values: { 1: "berry" } }, { use: 2, values: { 1: "tallow" } }]));
show("marked resource", doc([f([r(1, { kind: "gather", resource: "tallow", thingVariable: 1 }), r(2, exp, { kind: "hereBelow", resource: "tallow", value: 2, thingVariable: 1 })])], [{ use: 2, values: { 1: "stick", 2: 1 } }]));
show("out-of-range initial and value, off step", doc([f([r(1, exp, { kind: "satietyBelow", value: 9999, numberVariable: 2 })], [{ ...N, initial: 9999 }])], [{ use: 2, values: { 2: 9999 } }, { use: 2, values: { 2: 33.3 } }, { use: 2, values: { 2: -0 } }, { use: 2, values: { 2: -5 } }]));
show("proto keys", doc([f([r(1, exp)], [T, N])], [JSON.parse('{"use":2,"values":{"__proto__":{"1":"stick"},"2":40}}'), { use: 2, values: { 1: { item: "stick" }, 2: 40 } }]));
for (const [n, rule] of [
  ["plain bad", (i) => r(i, exp, { kind: "itemBelow", item: "berry", value: null })],
  ["thing mark bad", (i) => r(i, exp, { kind: "itemBelow", item: "berry", value: null, thingVariable: 1 })],
  ["thing mark bad action", (i) => r(i, { kind: "nope", item: "berry", thingVariable: 1 })],
]) { const rules = Array.from({ length: 600 }, (_, i) => rule(i + 1)); const d = doc([f(rules)], [{ use: 2, values: { 1: "berry", 2: 30 } }]); const g = go(d); console.log(n, JSON.stringify(f(rules)).length, "bytes", g.ms, "ms", g.loads); }
