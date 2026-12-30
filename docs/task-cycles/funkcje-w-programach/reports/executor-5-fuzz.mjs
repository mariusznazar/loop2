import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const root = pathToFileURL(process.cwd() + "/").href;
const im = (p) => import(root + p);
const A = await im("dist/browser/sim/function-acts.js"), C = await im("dist/browser/sim/function-copy.js"), G = await im("dist/browser/sim/game.js"), P = await im("dist/browser/sim/programs.js"), F = await im("dist/browser/sim/program-functions.js"), K = await im("dist/browser/sim/kept-copy.js"), Ck = await im("dist/browser/sim/program-check.js"), R = await im("dist/browser/sim/reset-scope.js");
const T = await im("tests/sim/function-fixture.mjs"); const { frozen } = await im("tests/sim/frozen.mjs");
let seed = 1; const rnd = (n) => { seed = (seed * 48271) % 2147483647; return seed % n; };
const pick = (a) => a[rnd(a.length)];
const conds = [T.ALWAYS, T.below("satietyBelow", 30), T.below("temperatureBelow", 30), T.any(T.below("satietyBelow", 20), T.below("temperatureBelow", 31))];
const acts = [T.WANDER, T.EXPLORE, { kind: "lightCampfire" }];
const plays = (p, fs) => F.expandedProgram(p, fs).groups.map((g) => [g.condition, g.rules.map((r) => [r.condition, r.action])]);
const edit = (held) => { const rules = held.rules.slice(); if (rules.length && rnd(2)) rules.splice(rnd(rules.length), 1); else rules.push(T.rule(held.nextRuleId, pick(conds), pick(acts))); return { rules, nextRuleId: held.nextRuleId + 1 }; };
const editP = (p, fs) => { const c = structuredClone(p); const g = pick(c.groups); if (g.rules.length && rnd(3) === 0) g.rules.splice(rnd(g.rules.length), 1); else g.rules.push(T.rule(c.nextRuleId++, pick(conds), fs.length && rnd(3) ? { use: pick(fs).id } : pick(acts))); return c; };
const resolves = (p, fs) => p.groups.every((g) => g.rules.every((r) => !("use" in r.action) || fs?.some((f) => f.id === r.action.use)));
const tally = {}; const T0 = { mapId: "forest", characterId: 1 };
const scope = (o) => ({ characters: false, chest: false, maps: false, discoveries: false, programs: false, ...o });
for (let game = 0; game < 1500; game++) {
  let s = T.gameWith([T.saved(1, "A", T.programOf([T.rule(1, T.ALWAYS, T.WANDER)], [T.rule(2, conds[1], T.EXPLORE)])), T.saved(2, "B", T.programOf([T.rule(1, T.ALWAYS, T.EXPLORE)]))]);
  s = G.send(s, { ...T0, programId: 1 }, 1000).state;
  for (let i = 0; i < 25; i++) {
    s = frozen(s); const c = s.run.copy, fs = s.functions ?? [], pr = pick(s.programs); let n = s;
    const k = rnd(15); const name = "act" + k;
    const usable = C.usableInCopy(c, s.functions);
    if (k === 0) { const g = pick(c.program.groups); if (A.makeRefusal(g)) continue; n = A.makeFunctionInCopy(s, g.id).state; assert.deepEqual(plays(n.run.copy.program, n.run.copy.functions).map(x=>x[1].length), plays(c.program, c.functions).map(x=>x[1].length)); }
    else if (k === 1) { const g = pick(pr.program.groups); if (A.makeRefusal(g)) continue; n = A.makeFunction(s, pr.id, g.id).state; }
    else if (k <= 4) n = G.setProgram(s, editP(c.program, usable)).state;
    else if (k <= 6) { const f = (c.functions ?? [])[0] && pick(c.functions); if (!f) continue; n = A.editFunctionInCopy(s, f.id, edit(f)).state; assert.deepEqual(n.functions, s.functions); assert.deepEqual(n.programs, s.programs); }
    else if (k === 7) { if (!fs.length) continue; const f = pick(fs); n = A.editFunction(s, f.id, edit(f)).state; assert.deepEqual(n.run, s.run); }
    else if (k === 8) n = P.editProgram(s, pr.id, editP(pr.program, fs)).state;
    else if (k === 9) { const f = fs.find((f) => !A.deleteRefusal(s, f.id)); if (!f) continue; n = A.deleteFunction(s, f.id).state; }
    else if (k === 10) { const u = c.program.groups.flatMap((g) => g.rules).find((r) => "use" in r.action); if (!u) continue; n = A.unfoldUseInCopy(s, u.id).state; assert.deepEqual(plays(n.run.copy.program, n.run.copy.functions), plays(c.program, c.functions)); }
    else if (!P.copyHasUnsavedChanges(s)) continue;
    else if (k === 11) { if (c.programId === null) continue; const out = C.saveOutcome(c, s.programs, s.functions); n = P.saveCopyIntoProgram(s).state;
      const told = new Set(out.changes.map((p) => p.id));
      for (const p of s.programs) if (p.id !== c.programId) { const q = T.listed(n, p.id); assert.equal(q.contentRevision > p.contentRevision, told.has(p.id)); if (!told.has(p.id)) assert.deepEqual(plays(q.program, n.functions), plays(p.program, s.functions)); }
      if (out.outside.every((o) => o.replaced)) assert.deepEqual(plays(T.listed(n, c.programId).program, n.functions), plays(c.program, c.functions));
      assert.deepEqual(plays(n.run.copy.program, n.run.copy.functions), plays(c.program, c.functions)); assert.ok(T.listed(n, c.programId).contentRevision - T.listed(s, c.programId).contentRevision <= 1); }
    else if (k === 12) { n = P.saveCopyAsNewProgram(s, "N" + i).state; assert.deepEqual(n.programs.slice(0, -1), s.programs); for (const f of fs) assert.deepEqual(T.listedFunction(n, f.id), f); assert.deepEqual(plays(n.run.copy.program, n.run.copy.functions), plays(c.program, c.functions)); assert.deepEqual(Object.values(n.ruleCounts), Object.values(s.ruleCounts)); }
    else if (k === 13) { if (c.programId === null) continue; n = P.discardCopyChanges(s).state; assert.deepEqual(plays(n.run.copy.program, n.run.copy.functions), plays(c.base, c.baseFunctions)); }
    else n = R.resetByScope(s, scope(rnd(2) ? { programs: true } : { maps: true }), 5000).state;
    tally[name] = (tally[name] ?? 0) + 1;
    if (k >= 11 && k <= 13) assert.equal(P.copyHasUnsavedChanges(n), false);
    const names = (n.functions ?? []).map((f) => f.name.toLowerCase()); assert.equal(new Set(names).size, names.length);
    const nums = (n.functions ?? []).map((f) => f.id); assert.equal(new Set(nums).size, nums.length); assert.ok(nums.every((x) => x < n.nextFunctionId));
    for (const p of n.programs) { assert.ok(resolves(p.program, n.functions), name + " list"); Ck.checkStoredProgram(p.program, p.kind, n.functions); }
    if (!n.run) break;
    assert.ok(resolves(n.run.copy.program, n.run.copy.functions) && resolves(n.run.copy.base, n.run.copy.baseFunctions), name + " copy");
    const want = F.expandedProgram(n.run.copy.program, n.run.copy.functions).groups.flatMap((g) => g.rules.map((r) => String(r.id))).sort();
    assert.deepEqual(Object.keys(n.ruleCounts).sort(), want, name + " counts");
    s = n; if (rnd(4) === 0) s = G.advanceMinutes(s, 3).state; if (s.run.death) break;
  }
}
console.log(JSON.stringify(tally));
