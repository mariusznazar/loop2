# Probes of the review of slice 7 (head 0735066e)

## How the two document probes were made

Each probe is a copy of `tests/sim/saved-game.test.mjs` at the head, with its imports rewritten to
absolute `...` URLs
(`sed -e 's#"\.\./\.\./dist/#"<W>/dist/#' -e 's#from "\./#from "<W>/tests/sim/#'`), with the code
below appended. The appended `process.exit(0)` ends the module before node:test runs any test.
Command: `node .runs/review-slice-7/probe-<name>.mjs` from the worktree root, after `npm test --
tests/sim/saved-game.test.mjs` had built `dist/` at the head.

### probe-document: which places of the version-21 document hold lists

```js
function report(label, program) {
  const groups = program.groups.map((g) => ({
    id: g.id,
    list: "connective" in g.condition,
    bracket: "connective" in g.condition && g.condition.parts.some((p) => "connective" in p),
    rules: g.rules.map((r) => ({ id: r.id, list: "connective" in r.condition })),
  }));
  const text = JSON.stringify(program);
  console.log(label, JSON.stringify(groups), "itemAtLeast:", text.includes("itemAtLeast"));
}
const g = DOCUMENT.game;
g.programs.forEach((p, i) => report(`programs[${i}]`, p.program));
for (const [k, loop] of Object.entries(g.loops)) report(`loops.${k}`, loop.program);
report("run.copy.program", g.run.copy.program);
report("run.copy.base", g.run.copy.base);
console.log("HEADQUARTERS has lists:", JSON.stringify(HEADQUARTERS).includes("connective"));
process.exit(0);
```

Output (exit 0):

```
programs[0] [{"id":1,"list":false,"bracket":false,"rules":[{"id":1,"list":false}]}] itemAtLeast: false
programs[1] [{"id":1,"list":false,"bracket":false,"rules":[{"id":1,"list":true},{"id":3,"list":true},{"id":4,"list":false},{"id":5,"list":false}]},{"id":2,"list":true,"bracket":true,"rules":[{"id":2,"list":false}]}] itemAtLeast: true
programs[2] [{"id":1,"list":false,"bracket":false,"rules":[{"id":1,"list":false},{"id":2,"list":false},{"id":3,"list":false}]}] itemAtLeast: false
loops.2 [{"id":1,"list":false,"bracket":false,"rules":[{"id":1,"list":true},{"id":3,"list":true},{"id":4,"list":false},{"id":5,"list":false}]},{"id":2,"list":true,"bracket":true,"rules":[{"id":2,"list":false}]}] itemAtLeast: true
run.copy.program [{"id":1,"list":false,"bracket":false,"rules":[{"id":1,"list":true},{"id":2,"list":false},{"id":3,"list":true},{"id":4,"list":false},{"id":5,"list":false},{"id":6,"list":false}]}] itemAtLeast: true
run.copy.base [{"id":1,"list":false,"bracket":false,"rules":[{"id":1,"list":true},{"id":2,"list":false},{"id":3,"list":true},{"id":4,"list":false},{"id":5,"list":false}]}] itemAtLeast: true
HEADQUARTERS has lists: false
```

### probe-understanding: the version-21 document with „Mam co najmniej” in its Understanding

```js
const d = structuredClone(DOCUMENT);
console.log("understanding.conditions before:", JSON.stringify(d.game.understanding.conditions));
d.game.understanding.conditions.push("itemAtLeast");
const r1 = loadSavedGame(structuredClone(d));
console.log("with itemAtLeast in Understanding:", r1.ok, r1.reason ?? "");
console.log("discovery:", JSON.stringify(d.game.discovery));
if (d.game.discovery) {
  d.game.discovery.conditions.push("itemAtLeast");
  const r2 = loadSavedGame(structuredClone(d));
  console.log("with itemAtLeast in discovery too:", r2.ok, r2.reason ?? "");
}
process.exit(0);
```

Output (exit 0):

```
understanding.conditions before: ["always","temperatureBelow","hereBelow","itemBelow","satietyBelow","healthBelow","opponentHealthBelow","natureEnergyBelow","emptyPlace"]
with itemAtLeast in Understanding: true
discovery: {"trees":[],"actions":["feedCampfire"],"conditions":["natureEnergyBelow"],"items":[],"creatures":[]}
with itemAtLeast in discovery too: true
```

## Mutation probes

Script `run-mutants.sh`, run with `bash` in a detached worktree of 0735066e at
`.runs/review-slice-7/wt` (its `node_modules` a junction to the reviewed worktree's). Each mutant
is one `sed -i` on one file, then `npm test -- <file>` for each named file, then
`git checkout -- <file>`; `git status --short` was empty at the end.

| Mutant | Edit | File run | Exit | Test that failed, first assertion |
|---|---|---|---|---|
| M1 | `programs.ts`: `parts.length === 0)` → `parts.length === -1)` | saved-game | 1 | „a crafted document of the current version is refused whole as shape”: „a list of conditions with no part” |
| M2 | `programs.ts`: `condition.parts.length === 1 &&` → `=== -1 &&` | saved-game | 1 | same test: „a top list of one condition of the closed list” |
| M3 | `programs.ts`: `!Object.hasOwn(CONNECTIVES, connective)` → `false` | saved-game | 1 | same test: „a list with a connective outside the data” |
| M4 | `programs.ts`: `CONDITION_DEPTH_BOUND = 100;` → `101;` | previous-programs | 1 | „a program whose conditions stand over the bound is skipped and named, a bracket 100 deep is read, and nothing throws” (deepEqual) |
| M5 | `programs.ts`: `if (depth > CONDITION_DEPTH_BOUND)` → `if (false)` | saved-game | 1 | „a bracket that stands more than 100 deep …”: „a bracket that stands 101 deep”; crafted table: „a list standing 101 deep” |
| M5 | same | previous-programs | 1 | the over-bound reader test: `RangeError: Maximum call stack size exceeded` |
| M6 | `saved-game.ts`: `SAVED_GAME_VERSION = 21;` → `20;` | previous-programs | 1 | „a document of each readable version …”: the precondition „the last document of the table is the current version” |
