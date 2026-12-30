import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const root = resolve(process.argv[2]);
const load = (p) => import(pathToFileURL(resolve(root, p)).href);
const { carriedSave } = await load("dist/browser/sim/carried-save.js");
const { DOCUMENT } = await load("tests/sim/saved-game-fixture.mjs");
const ALWAYS = { kind: "always" };
const rule = (id, action) => ({ id, condition: ALWAYS, action });
const program = (...rules) => ({ tripPlan: { take: [], bring: [] },
  groups: [{ id: 1, name: "G", condition: ALWAYS, rules }], nextGroupId: 2, nextRuleId: 10 });
const fn = (id, name, kind) => ({ id, name, kind, rules: [rule(1, { kind: "explore" })], nextRuleId: 10 });
function run(label, listed, held) {
  const document = structuredClone(DOCUMENT);
  const { game } = document;
  const using = program(rule(1, { use: 2 }));
  Object.assign(game, { programs: [{ id: 1, name: "Las", kind: "map", program: program(rule(1, { kind: "explore" })), contentRevision: 0 }],
    nextProgramId: 9, functions: listed, nextFunctionId: 20, ruleCounts: {} });
  game.run.copy = { program: using, base: program(rule(1, { kind: "explore" })), programId: 1, deletedName: null,
    functions: held, baseFunctions: held };
  try {
    const a = carriedSave(structuredClone(document), 1_760_000_100_000);
    console.log(label, a.kind, JSON.stringify(a.state?.programs.map((p) => p.program.groups[0].rules.map((r) => r.action))), JSON.stringify(a.report?.programsWithGone));
  } catch (e) { console.log(label, "THROWS", e.message); }
}
run("same kind   ", [fn(2, "F", "map")], [fn(2, "F", "map")]);
run("list is camp", [fn(2, "F", "camp")], [fn(2, "F", "map")]);
