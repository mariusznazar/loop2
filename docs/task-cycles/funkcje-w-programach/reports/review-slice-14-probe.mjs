// Probe of the review of Slice 14: node <this file> <root of the worktree>
import assert from "node:assert/strict";
import path from "node:path";
import { pathToFileURL } from "node:url";
const from = (file) => import(pathToFileURL(path.resolve(process.argv[2], file)));
const { carriedSave } = await from("dist/browser/sim/carried-save.js");
const { loadSavedGame, savedGame } = await from("dist/browser/sim/saved-game.js");
const { carriedNotice } = await from("dist/browser/view/carried-notice.js");
const { DOCUMENT } = await from("tests/sim/saved-game-fixture.mjs");
const NOW = 1760000100000;
const A = { kind: "always" };
const EAT = { kind: "eat", item: "berry" };
const EX = { kind: "explore" };
const W = { kind: "wander" };
const r = (id, action, condition = A) => ({ id, condition, action });
const p = (...rules) => ({
  tripPlan: { take: [], bring: [] },
  groups: [{ id: 1, name: "G", condition: A, rules }],
  nextGroupId: 2,
  nextRuleId: 10,
});
const f = (id, name, rules) => ({ id, name, kind: "map", rules, nextRuleId: 10 });
const s = (id, name, program) => ({ id, name, kind: "map", program, contentRevision: 0 });
function doc(programs, functions, copy) {
  const d = structuredClone(DOCUMENT);
  Object.assign(d.game, { programs, nextProgramId: 9, functions, nextFunctionId: 20, ruleCounts: {} });
  d.game.run.copy = {
    programId: 1, deletedName: null, program: programs[0].program, base: programs[0].program, ...copy,
  };
  return JSON.parse(JSON.stringify(d));
}
function show(title, d) {
  const c = carriedSave(d, NOW);
  console.log(`\n## ${title}`);
  for (const x of c.state.programs)
    console.log(x.name, JSON.stringify(x.program.groups.map((g) => g.rules.map((q) => q.action))));
  console.log("functions", JSON.stringify(c.state.functions?.map((q) => [q.id, q.name, q.rules.map((z) => z.action.kind ?? z.action)])));
  console.log(carriedNotice(c.report).join(" | "));
}
const BIG = 2 ** 53 - 1;
const eating = f(2, "Jedzenie", [r(1, EAT)]);
show("1 one unused function of three cannot be read", doc(
  [s(1, "Las", p(r(1, { use: 2 })))],
  [eating, f(3, "Ognisko nocą", 5), f(4, "Zwiad", [r(1, EX)])],
  { functions: [eating], baseFunctions: [eating] },
));
const big = f(BIG, "Jedzenie", [r(1, EAT)]);
show("2 a number that cannot stay, in the list and in the copy, beside a function numbered 1", doc(
  [s(1, "Las", p(r(1, { use: BIG })))],
  [f(1, "Wędrówka", [r(1, W)]), big],
  { program: p(r(1, { use: BIG }), r(2, EX)), functions: [big], baseFunctions: [big] },
));
show("3 unreadable in the list alone, the copy unchanged", doc(
  [s(1, "Las", p(r(1, { use: 2 })))], [{ ...eating, rules: 5 }],
  { functions: [eating], baseFunctions: [eating] },
));
show("4 unreadable in the copy alone", doc(
  [s(1, "Las", p(r(1, { use: 2 })))], [eating],
  { functions: [{ ...eating, rules: 5 }], baseFunctions: [eating] },
));

// Damage at every place of the programs, the functions and the copy, one at a time, then two to four at once.
const base = doc(
  [s(1, "Las", p(r(1, { use: 2 }), r(2, EX), r(3, { use: 7 }))), s(3, "Bór", p(r(1, { use: 2 })))],
  [
    f(2, "Jedzenie", [r(1, EAT, { connective: "all", parts: [{ kind: "satietyBelow", value: 3 }, { gone: "x" }] })]),
    f(7, "Zwiad", []),
  ],
  {
    program: p(r(1, { use: 2 }), r(3, { use: 8 })),
    base: p(r(1, { use: 2 })),
    functions: [f(2, "Jedzenie", [r(1, W)]), f(8, "Nowa", [r(1, EX)])],
    baseFunctions: [eating],
  },
);
const VALUES = [
  null, 0, -0, -1, 1, 2, 7, 8, 1.5, 2 ** 26, 2 ** 26 - 1, 2 ** 52, 2 ** 52 + 1, BIG, 2 ** 53, 1e308, "", "2",
  "x".repeat(101), "\ud834", "__proto__", true, [], {}, [null], a note of the author's, { use: 2 }, { use: {} }, { gone: "a" },
  { gone: "" }, { kind: "use" }, "camp", "map", [{ id: 2 }],
];
const paths = [];
function walk(value, at) {
  if (value === null || typeof value !== "object") return;
  for (const key of Object.keys(value)) {
    paths.push([...at, key]);
    walk(value[key], [...at, key]);
  }
}
walk(
  { programs: base.game.programs, functions: base.game.functions, nextFunctionId: 20, run: { copy: base.game.run.copy } },
  [],
);
function put(d, at, value) {
  let held = d.game;
  for (const key of at.slice(0, -1)) {
    if (held === null || typeof held !== "object") return;
    held = held[key];
  }
  if (held === null || typeof held !== "object") return;
  if (value === undefined) delete held[at.at(-1)];
  else held[at.at(-1)] = structuredClone(value);
}
let documents = 0;
let faults = 0;
function check(d) {
  documents += 1;
  const before = JSON.stringify(d);
  try {
    const c = carriedSave(d, NOW);
    assert.equal(c.kind, "carried");
    assert.ok(loadSavedGame(JSON.parse(JSON.stringify(savedGame(c.state)))).ok);
    assert.equal(JSON.stringify(d), before);
  } catch (error) {
    faults += 1;
    if (faults <= 5) console.log("FAULT", error.message);
  }
}
for (const at of paths)
  for (const value of [undefined, ...VALUES]) {
    const d = structuredClone(base);
    put(d, at, value);
    check(d);
  }
let seed = 7;
const random = (below) => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return Math.floor(seed / 65536) % below;
};
for (let i = 0; i < 12000; i += 1) {
  const d = structuredClone(base);
  for (let j = 0; j < 2 + random(3); j += 1)
    put(d, paths[random(paths.length)], VALUES[random(VALUES.length)]);
  check(d);
}
console.log("\ndamaged documents", { places: paths.length, documents, faults });
