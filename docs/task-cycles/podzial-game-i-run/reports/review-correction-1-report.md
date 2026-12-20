PASS 216d1e2e

# Review of correction 1 — task podzial-game-i-run

Variant: a correction made for the human's remarks (`.the-way/task-cycle/review/SKILL.md` with `fix.md`; the remarks
take the findings file's place). Range `a16485fc..216d1e2e`, four commits (`aacdd328`, `a6339f4b`, `97c2b7d4`,
`216d1e2e`); `git rev-parse HEAD` gave `216d1e2ed8bd281486032530434afe92992ee78b`, the head given. `git diff 8e55e6c7
a16485fc` is empty, so the base of the correction is the reviewed head of the return step. Remarks:
`reports/correction-1-remarks.md`; author's report: `reports/author-correction-1-report.md`.

Counts: blocking 0; Minor 0; out of scope 0.

## Each remark

- **1 — made.** `src/browser/sim/types.ts` no longer holds the `export type { … }` block of ten types; its import of
  `WeaponId`, used only by that block, went with it. `grep -rnE "^export (type )?\{|^export \* from" src/browser/sim/`
  finds nothing (exit 1). No importer is left on the old path: `git grep` for a one-line import of any of the ten
  names from `types.js` and for a JSDoc `import("…types.js").<name>` finds nothing, and `npm run --silent typecheck`
  passes (exit 0), which a multi-line import of a name `types.ts` no longer exports would fail. Outside `types.ts`,
  `loop.ts` and `safe-moment.ts`, only import statements changed: a script that strips every import statement and
  compares the rest of each of the 53 other changed code files at `a16485fc` and at `216d1e2e` found 0 that differ
  (`reports/review-correction-1-strip-imports.py`; the same script on `0b061a54..eb2b6410`, which added tests, found
  10 of 10 differing, the positive control). No file of `tests/`, `balance/` or `scripts/` is in the range. The trust
  boundary files `saved-game.ts` and `program-check.ts` are among the 53, import statements only. The row of
  `types.ts` in the table can stay `copy`: it now breaks no rule the product holds.
- **2, first finding — made.** `guidelines/coding-simulation-module.md:13-16`, in "When to read", gains one
  sentence that sends a change of the simulation meant not to alter play to the section "Changes that need a full
  measurement before the merge" of `.claude/skills/loop2-balance/SKILL.md`. It stands in the file an agent reads
  before it changes a module of the simulation, beside the existing pointer "Czytaj również ogólne wytyczne
  kodowania", and its words agree with row 3 as the skill states it. One sentence, as the remark asks.
- **2, second finding — made, the copies refused the same moments.** Both removed copies refused exactly
  `!Number.isSafeInteger(m)` with `RangeError(\`${name}: ${String(m)} is not a safe integer moment\`)`;
  `requireSafeMoment(m, name)` refuses the same predicate with the same text, the prefix `${name}: ` included, so
  the refusal, its type and its message are unchanged. Names kept: `endLoopRun` in `takeEnd`, `loopSpan` twice
  (`fromMs` before `nowMs`, as before) and `catchUp`. Order of effects: in `takeEnd` the call stands where the check
  stood, after the early return `kind: "none"`, so a call with nothing to end still reads no moment; in `loopSpan`
  and `catchUp` it stands first, as `assertMoment` did. `git grep assertMoment` finds nothing left. The comment of
  `requireSafeMoment` now gives the loop clock as a second user, using the glossary's term *loop clock*.
- **2, third finding — made.** Row `src/browser/sim/knowledge-seen.ts`, status `copy`, in alphabetical order. Against
  the criterion of `.the-way/product-guidelines/coding/kinds.md:21-22` (`do not copy` for a file that breaks a rule
  the product holds, `copy` for every other): the file (31 lines) imports only types of `types.ts`, exports two
  functions that take explicit input and return a new value or the very state, changes no argument, re-exports
  nothing and its comments say why. `copy` is right. Every `src/browser/sim/*.ts` now stands in the file.
- **Let through — not touched.** `src/browser/sim/pick-reading.ts` is not in the range; `src/browser/sim/run.ts`
  changed in its imports only (remark 1), and its comment at `:313` stands as it was; no comment line the range adds
  is over 101 characters, and no existing long comment line changed.

## The correction's diff, as section 2 reviews it

- `216d1e2e` corrects the good example of `content-identifiers` in `guidelines/coding-browser-module.md:140`, which
  imported `ResourceId` from `../sim/types.js`, a path that no longer exports it. That place stated what the
  correction altered, so changing it was required (WAY-420), and the new example imports from
  `../sim/data/resources.js`, where the type lives.
- No new finding. The refusals of `loop.ts` and their order are unchanged by reading; every other code change is an
  import statement.

## Declined to judge

- none

## Checks run

| Check | Command or method | Exit / result |
|---|---|---|
| Head | `git rev-parse HEAD` | `216d1e2e…`, as given |
| Base equals the return step | `git diff 8e55e6c7 a16485fc` | empty |
| Diff | `git diff -M a16485fc..216d1e2e`, read whole for `types.ts`, `loop.ts`, `safe-moment.ts`, the guidelines; `--stat` and `--name-only` for the rest | 58 files, +133 / −180 |
| Re-exports | `grep -rnE "^export (type )?\{\|^export \* from" src/browser/sim/` | 1 (none) |
| Leftover imports | `git grep` for the ten names from `types.js` (import lines and JSDoc) | none |
| Import-only | `reports/review-correction-1-strip-imports.py a16485fc 216d1e2e`; control `0b061a54… eb2b6410` | 0 of 53 differ; control 10 of 10 |
| Types | `npm run --silent typecheck` | 0 |
| Old guard | `git grep -n assertMoment` | 1 (none) |
| Rows | the files of `src/browser/sim/*.ts` against the paths the guideline names | none missing |

Not run, as the dispatch gives: `npm test`, `progression`, Stryker. The author reports `tests/sim` (1995 pass),
ESLint, Prettier, the build, the size rule, the isolation and balance-skill tests, the foundation check and the
instruction check passing. The `progression` measurement on the new head, which the remarks ask, is the
orchestrator's.

## Reaches beyond the dispatch

- `.the-way/product-guidelines/coding/kinds.md:9-31`, for the criterion of `copy` and `do not copy`.

## Working copies

`.runs/review-whole/` (the comparison script, the typecheck
log, two file lists): removed by its full path (exit 0). Kept in `reports/`: `review-correction-1-strip-imports.py`.

## Unread material

none — the remarks, the author's report, `knowledge-seen.ts` and the diffs of the three files and two guidelines were
read whole; the other 51 changed code files were checked mechanically (import statements only), not read line by line.

## Searches not found or unclear

none
