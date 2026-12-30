// Random programs with functions against twins unfolded here, on maps; and crafted input at the check.
import assert from "node:assert/strict";
import { advanceMinutes, createCharacter, restart, send } from "../../dist/browser/sim/game.js";
import { checkFunctionContent, checkProgram, checkStoredFunctionContent, checkStoredProgram, CONDITION_DEPTH_BOUND } from "../../dist/browser/sim/program-check.js";
import { expandedProgram, innerRuleId, innerRuleOf } from "../../dist/browser/sim/program-functions.js";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";
let s = 12345;
const rnd = (n) => ((s = (s * 1103515245 + 12345) % 2147483648), Math.floor((s / 2147483648) * n));
const pick = (a) => a[rnd(a.length)];
const A = { kind: "always" };
const conds = () => pick([A, A, { kind: "healthBelow", value: 40 + rnd(60) }, { kind: "satietyBelow", value: 30 + rnd(70) }, { kind: "itemBelow", item: "stick", value: 1 + rnd(8) }, { kind: "itemBelow", item: "berry", value: 1 + rnd(5) }, { kind: "opponentHealthBelow", value: 20 + rnd(80) }, { kind: "hereBelow", resource: "stick", value: 1 + rnd(3) }, { gone: "Stary" }]);
const cond = (d = 0) => (rnd(3) || d > 2 ? conds() : { connective: pick(["all", "any"]), parts: [cond(d + 1), cond(d + 1)] });
const act = () => pick([{ kind: "explore" }, { kind: "wander" }, { kind: "gather", resource: "stick" }, { kind: "gather", resource: "berry" }, { kind: "walkTo", resource: "stick" }, { kind: "walkTo", resource: "stone" }, { kind: "eat", item: "berry" }, { kind: "kick" }, { kind: "strike", item: "club" }, { gone: "Dawna" }]);
const join = (u, o) => {
  if (u.kind === "always") return o;
  if (o.kind === "always") return u;
  const l = (c) => (c.connective === "all" ? c.parts : [c]);
  return { connective: "all", parts: l(u).concat(l(o)) };
};
let started = 0, inner = 0, fights = 0;
for (let n = 0; n < 150; n++) {
  const functions = [1, 2, 3].map((id) => ({ id, name: "f" + id, kind: "map", rules: Array.from({ length: rnd(5) }, (_, i) => ({ id: i + 1, condition: cond(), action: act() })), nextRuleId: 9 }));
  let id = 0, tid = 0;
  const names = {}, groups = [], tgroups = [];
  for (let g = 1, count = 1 + rnd(3); g <= count; g++) {
    const condition = pick([A, A, cond()]);
    const rules = [], trules = [];
    for (let r = 0, many = 1 + rnd(5); r < many; r++) {
      const c = cond();
      id++;
      if (rnd(2)) {
        const f = pick(functions);
        rules.push({ id, condition: c, action: { use: f.id } });
        for (const o of f.rules) {
          trules.push({ id: ++tid, condition: join(c, o.condition), action: o.action });
          names[id + "/" + o.id] = tid;
        }
      } else {
        const a = act();
        rules.push({ id, condition: c, action: a });
        trules.push({ id: ++tid, condition: c, action: a });
        names[id] = tid;
      }
    }
    groups.push({ id: g, name: "", condition, rules });
    tgroups.push({ id: g, name: "", condition, rules: trules });
  }
  const base = { tripPlan: { take: [], bring: [] }, nextGroupId: 9 };
  const P = { ...base, groups, nextRuleId: id + 1 };
  const T = { ...base, groups: tgroups, nextRuleId: tid + 1 };
  const named = (x) => { const c = innerRuleOf(x); return names[c ? c.user + "/" + c.inner : x]; };
  const play = (program, fs, nm) => {
    let st = createCharacter(withEdgeSolved({ ...newKnowingGame(), solvedMaps: ["forestEdge", "forest"] }), "Ala").state;
    st = { ...st, programs: [{ ...st.programs[0], program }], ...(fs && { functions: fs, nextFunctionId: 9 }) };
    const out = [];
    let r = send(st, { mapId: n % 2 ? "forest" : "forestDeep", characterId: 1 }, 1000 + n);
    const counts = (o) => Object.entries(o).map(([k, v]) => [nm(+k), v]).sort((a, b) => a[0] - b[0]);
    const plain = ({ state, events }) => {
      const run = { ...state.run };
      delete run.copy;
      return JSON.parse(JSON.stringify({ run, u: state.understanding, team: state.team, events, counts: counts(state.ruleCounts) }), (k, v) => (k === "ruleId" ? nm(v) : k === "ruleStarts" ? counts(v) : v));
    };
    out.push(plain(r));
    for (let m = 0; m < 200; m++) {
      r = advanceMinutes(r.state, 1);
      out.push(plain(r));
      if (fs) for (const e of r.events) {
        if (e.kind === "activityStarted") { started++; if (e.activity.ruleId < 0) inner++; }
        if (e.kind === "combatExchange" && e.exchange.characterAction?.ruleId < 0) fights++;
      }
    }
    r = restart(r.state);
    out.push(plain(advanceMinutes(r.state, 30)));
    return out;
  };
  assert.deepEqual(play(P, functions, named), play(T, undefined, (x) => x), "pair " + n);
}
console.log("pairs ok", { started, inner, fights });
const uses = (use, extra = {}) => ({ tripPlan: { take: [], bring: [] }, groups: [{ id: 1, name: "", condition: A, rules: [{ id: 1, condition: A, action: { use, ...extra } }] }], nextGroupId: 2, nextRuleId: 2 });
const F = { id: 4, name: "x", kind: "map", rules: [], nextRuleId: 1 };
let deep = {};
for (let i = 0; i < 1e5; i++) deep = { a: deep };
let deepC = A;
for (let i = 0; i < 1e5; i++) deepC = { connective: "any", parts: [deepC, A] };
const wander = { kind: "wander" };
const content = (id, action = wander, condition = A) => ({ rules: [{ id, condition, action }], nextRuleId: id + 1 });
const tries = {
  "deep use": () => checkStoredProgram(uses(deep), "map", [F]),
  "huge string use": () => checkStoredProgram(uses("x".repeat(1e6)), "map", [F]),
  "use+kind": () => checkStoredProgram(uses(4, { kind: "wander", item: deep }), "map", [F]).groups[0].rules[0].action,
  "use+gone": () => checkStoredProgram(uses(4, { gone: "Dawna" }), "map", [F]).groups[0].rules[0].action,
  "deep condition in function": () => checkStoredFunctionContent(content(1, wander, deepC), "map"),
  "use in camp function": () => checkStoredFunctionContent(content(1, { use: 4 }), "camp"),
  "rules not a list": () => checkStoredFunctionContent({ rules: { length: 1 }, nextRuleId: 2 }, "map"),
  "function rule 2^26 stored": () => checkStoredFunctionContent(content(2 ** 26), "map").rules[0].id,
  "function rule 2^26+1 edited": () => checkFunctionContent(content(2 ** 26 + 1), null, null, "map").rules[0].id,
  "function counter 2^53-1": () => checkStoredFunctionContent({ rules: [], nextRuleId: 2 ** 53 - 1 }, "map").nextRuleId,
};
for (const [name, f] of Object.entries(tries)) {
  try { console.log(name, "-> TAKEN", JSON.stringify(f())); }
  catch (e) { console.log(name, "->", e.constructor.name, e.message.slice(0, 90)); }
}
console.log("collision past the bound", innerRuleId({ user: 1, inner: 2 ** 26 + 1 }) === innerRuleId({ user: 2, inner: 1 }));
const c1 = { kind: "healthBelow", value: 5 };
let d = c1;
for (let i = 0; i < CONDITION_DEPTH_BOUND; i++) d = { connective: "any", parts: [d, c1] };
const own = { ...F, ...content(1, wander, c1) };
const p = uses(4);
p.groups[0].rules[0].condition = d;
const ex = structuredClone(expandedProgram(checkProgram(p, null, null, "map", [own]), [own]));
ex.groups[0].rules[0].id = 1;
try { checkStoredProgram(ex, "map"); console.log("expanded depth taken"); }
catch (e) { console.log("expanded program checked again ->", e.message); }
