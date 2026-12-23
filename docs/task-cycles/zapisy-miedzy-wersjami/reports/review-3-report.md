PASS 5cffabc4ed9682f6398236549596007871db9282

# Review of slice 3 — the reader of previous programs removed

Range `a97b6b23..5cffabc4`, one commit. HEAD matched. 0 blocking, 2 Minor, 0 out of scope.

## Findings

### Critical
None.

### Important
None.

### Minor

**M1. Two comments still say that the removed reader exists or feeds the list.**
- `tests/sim/program-closed-lists.test.mjs:202` says of `strikeWithStick` that "only the reader of a previous save's programs translates it". No code translates it now, and D-443 makes a table that translates it a violation. A reader would look for that reader and not find it. The file is outside the slice's *Change*, and the executor's search did not list it.
- `src/browser/sim/programs.ts:227` says `appendPrograms` "Appends the programs a previous save gave". Nothing gives it such programs now. The plan keeps the function for Slice 14, which can reword the comment.

**M2. The kept content-revision case still describes the removed pull.** `tests/sim/content-revision.test.mjs:190-193`: the name says "written here as the reader gave it", and the comment says "The item of a previous save carried the revision 7". The case holds no item and no 7, and the reader is gone. A reader of the test would expect a revision 7 to be dropped somewhere, and nothing here checks that. This also goes against `guidelines/coding.md`, "Comments" (no history of changes). The assertions still check that an appended program starts at 0, keeps its name and content, and leaves the other program's revision alone. A name and comment about appending a program would be enough.

## Judged and found in order

- **Deletion.** `previous-programs.ts`, its test and `FORMER_ACTION_ITEMS` are gone. `git grep` finds no import or use of `previous-programs`, `readPreviousPrograms`, `FORMER_ACTION_ITEMS`, `PreviousItem` or `PreviousPrograms` outside `.the-way`. `guidelines/coding.md:373` and `guidelines/testing.md:195` still name the file, as the plan says until Slice 32. `appendPrograms` stays. `stryker.config.json` loses the deleted test. The head comment of `document-checks.ts` no longer names D-401.
- **Part map, against `elements/part-map/skill/SKILL.md`.** The one removed line is what the skill would write: the trust boundary keeps only files that exist and take in outside data. No binding sentence changes. The reader's new files come with the slices that add them (row 42, "entry: no entry"). The edit was made by hand, not through `the-way-update-part-map`. The content is correct, so it is not a finding.
- **Guideline table** in `coding-simulation-module.md`: the removed row matches the removed file.
- **Changed invariant test:** `tests/sim/document-checks.test.mjs`. All 15 `invariant:` lines moved from `previous-save-programs-reader` to `saved-game-reader`, as row 37 asks. No assertion changed.
- **Trust boundary.** The removed reader was one way in for a stored document's programs, and its caller went in Slice 2. The code of the remaining boundary files is unchanged (`document-checks.ts` changed only in its comment). `saved-game.test.mjs`, which holds the crafted-input cases of the load, passes 79 of 79. I wrote no new hostile probe, since no code that reads input changed.
- **Cases for Slices 12 and 18** in the executor report: the test names and line numbers it cites match the deleted file.
- **Walk through the product:** the report gives none. The commit removes code that the page no longer calls after Slice 2, so I see no change of behaviour a user would see.

## Declined to judge

- `saved-game-reader` is for now cited only by tests of the shared check functions, and the reader itself is not written yet: row 37 and Slices 12 and 18 set that order.
- `guidelines/coding.md` and `guidelines/testing.md` naming the deleted file and the withdrawn invariant: Slice 32.
- The other foundation check errors (D-401 citations, quotations in view tests, `former-identifiers`, `trip-run-end`, `understanding-order`): none that the check printed for these patterns names a file of this slice's *Change*.
- `appendPrograms` has no caller in the product until Slice 14: the plan mandates it.

## Checks

Test, typecheck and mutation runs were made in a worktree of `5cffabc4` with `.the-way` at `49639a42` and `npm ci`, one test command at a time.

- `npm test -- tests/sim/document-checks.test.mjs` — exit 0, 15/15.
- `npm test -- tests/sim/content-revision.test.mjs` — exit 0, 39/39.
- `npm test -- tests/quality/test_mutation_test_selection.py` — exit 0.
- `npm run typecheck` — exit 0.
- `npm test -- tests/sim/saved-game.test.mjs` — exit 0, 79/79.
- `python -B .the-way/elements/common/foundation_check.py`, in the reviewed worktree — exit 1, 42 lines of output. No line names a file of this slice's *Change*.
- Manual: `git grep` for the removed names and for words about the removed reader, the previous save and the pull, as above.
- **Unfinished, so unverified:** `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/document-checks.ts,src/browser/sim/program-check.ts"`. I ran it to see whether the deleted test had been the only guard of these two boundary files. The full gate was not run (the cycle's own run).

## Long check (WAY-421)

- Command: the StrykerJS command above, 444 mutants in 2 files.
- Time: started 20:18, stopped by a limit of 1750 s (about 29 minutes). The initial test run took 3 min 2 s. No mutant result was written. Last output line: `DryRunExecutor Initial test run succeeded. Ran 137 tests in 3 minutes and 2 seconds`.
- Parallelism: it already runs 4 test runner processes (`concurrency: 4` in `stryker.config.json`). Stryker also has a `--concurrency` switch.
- So it is not known whether any behaviour of `program-check.ts` was guarded only by the deleted test. The file's code is unchanged in this slice.

## Reaches beyond the dispatch

- `src/browser/sim/previous-programs.ts` at `a97b6b23`, and the list of test names of the deleted test: to check the removal and the executor's case list.
- `src/browser/sim/program-check.ts`, `programs.ts` (`appendPrograms`), `stryker.config.json`, `package.json`, `tests/quality/test_mutation_test_selection.py`, and grep hits in `tests/sim/`: callers, boundary and stale statements.
- `.the-way/elements/part-map/skill/write.md` and `template.md`: the part map judgement.
- `.runs/task-cycles/zapisy-miedzy-wersjami/plan.md`: one `grep` for slice numbers, which printed a row on Slice 32 and the lines after it. The handoff puts the other record files off limits, so this reach should not have been made. Nothing above rests on it.

## Working copies

`.runs/review-3/` held the worktree `head` and the check logs. All of it is removed (worktree removed and pruned, the leftover StrykerJS sandbox and its junction deleted). No StrykerJS process was left running.

## Unread material

none. The five guideline files and the entries D-443, D-442, D-544, `save-version` and `saved-game-reader` were read whole. `previous-save-programs-reader` is withdrawn (only its register row was seen). The part map's *simulation* entry has no range of its own in the handoff; I read lines 25-55.

## Searches not found or unclear

none
