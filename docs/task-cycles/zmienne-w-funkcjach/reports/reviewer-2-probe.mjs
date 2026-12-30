// Run from the root of a built checkout of 80a9341aa: node <this file> (imports resolve from cwd).
import { pathToFileURL } from "node:url";
const load = (p) => import(pathToFileURL(`${process.cwd()}/${p}`).href);
const { checkProgram, checkStoredProgram, checkFunctionContent, checkStoredFunctionContent, ProgramCheckError } =
  await load("dist/browser/sim/program-check.js");
const { ALWAYS, EXPLORE, functionOf, programOf, rule } = await load("tests/sim/function-fixture.mjs");

const held = {
  ...functionOf(1, "F", [rule(1, ALWAYS, { kind: "gather", resource: "moss", thingVariable: 1 })]),
  variables: [{ id: 1, name: "rzecz", kind: "thing", initial: "moss" }],
  nextVariableId: 2,
};
const use = (id, v) => rule(id, ALWAYS, { use: 1, values: { 1: v } });
const attempt = (label, fn) => {
  try { fn(); console.log(label, "-> ACCEPTED"); }
  catch (e) { console.log(label, "->", e.constructor.name, e.message); }
};
const run = { mapId: "forest" };
const before = programOf([use(1, "herb"), use(2, "moss")]);
attempt("D-990: use of rule 2 changed moss -> herb (lacking), another use holds herb", () =>
  checkProgram(programOf([use(1, "herb"), use(2, "herb")]), run, before, "map", [held]));
attempt("D-990 control: same change with no other use holding herb", () =>
  checkProgram(programOf([use(1, "moss"), use(2, "herb")]), run, programOf([use(1, "moss"), use(2, "moss")]), "map", [held]));
const lost = { ...held, variables: [{ ...held.variables[0], initial: { gone: "Old" } }] };
const gone = programOf([use(1, { gone: "Old" })]);
attempt("D-547: a rule with a gone initial value doubled", () =>
  checkProgram(programOf([use(1, { gone: "Old" }), use(2, { gone: "Old" })]), null, gone, "map", [lost]));

// Crafted input: nothing but ProgramCheckError may come out.
const junk = [undefined, null, 0, -0, 1, 1.5, NaN, Infinity, 2 ** 60, "", " ", "1", "moss", "herb", "toString", "__proto__",
  "itemBelow", "thing", "number", [], [null], {}, { gone: "x" }, { gone: 1 }, { toString: null }, { length: 1e9 },
  JSON.parse('{"__proto__":1}'), new Array(3), "x".repeat(1e5)];
const base = () => ({
  rules: [{ id: 1, condition: { kind: "itemBelow", item: "moss", value: 1, numberVariable: 2 }, action: { kind: "gather", resource: "moss", thingVariable: 1 } }],
  nextRuleId: 2,
  variables: [{ id: 1, name: "a", kind: "thing", initial: "moss" }, { id: 2, name: "b", kind: "number", condition: "itemBelow", initial: 8 }],
  nextVariableId: 3,
});
const paths = [];
const walk = (v, p) => { if (p.length) paths.push(p); if (v && typeof v === "object") for (const k of Object.keys(v)) walk(v[k], [...p, k]); };
walk(base(), []);
const faults = new Set();
let count = 0;
const guard = (label, fn) => {
  count += 1;
  try { fn(); } catch (e) { if (!(e instanceof ProgramCheckError)) faults.add(`${label}: ${e.constructor.name} ${e.message}`); }
};
const set = (object, p, v) => { let o = object; for (const k of p.slice(0, -1)) o = o[k]; o[p.at(-1)] = v; return object; };
for (const p of paths) for (const j of junk) for (const kind of ["map", "camp"]) {
  guard(`stored ${p.join(".")}`, () => checkStoredFunctionContent(set(base(), p, j), kind));
  guard(`edited ${p.join(".")}`, () => checkFunctionContent(set(base(), p, j), null, base(), kind));
}
const fn = { ...functionOf(1, "F", []), ...checkStoredFunctionContent(base(), "map") };
const prog = () => programOf([rule(1, ALWAYS, { use: 1, values: { 1: "moss", 2: 8 } })]);
const at = ["groups", "0", "rules", "0", "action"];
for (const p of [[...at, "values"], [...at, "values", "1"], [...at, "values", "2"], [...at, "use"]])
  for (const j of junk) {
    guard(`stored use ${p.at(-1)}`, () => checkStoredProgram(set(prog(), p, j), "map", [fn]));
    guard(`edit use ${p.at(-1)}`, () => checkProgram(set(prog(), p, j), run, prog(), "map", [fn]));
  }
console.log("fuzz cases", count, "non-ProgramCheckError", faults.size, [...faults].slice(0, 10));
