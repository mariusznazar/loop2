PASS 0aa61ca9fba1ce3023a73aa85c8b2172a15b8155

# Review of the whole change: koliste-zaleznosci, 5758819d9..0aa61ca9f

Blocking: 0. Minor: 2. Out of scope: 0.

## Critical

None.

## Important

None.

## Minor

1. `guidelines/testing.md`, recipes `unit test` and `integration test`, field *Files*; the file is `tests/sim/import-cycles.test.mjs`. Within the task.
   - What: the recipe of a unit test takes in every file of `tests/sim/` except those it lists, and says a unit test reads no files. The new test reads every source of `src/browser/sim/` and `tsconfig.browser.json` from disk, so by its resources it is an integration test, but neither list names it.
   - Why it matters: the two lists classify the new test wrongly. No run is affected: the gate and StrykerJS take it by pattern.
   - Evidence: `readdirSync(SIM, …)` and `readFileSync` in the third case; the sentence "Poziom wynika z zasobów używanych przez test, nie z katalogu"; the neighbour `tests/sim/carried-fields-versions.test.mjs`, listed for the same reason. `content-identifiers.test.mjs`, `simulation-randomness.test.mjs` and `rules.test.mjs` read sources too and are not listed, so the gap is older than the change.
   - Fix: name the file in both lists.

2. `guidelines/coding-simulation-module.md`, rule `### Gdzie dochodzi nowa mechanika`. Within the task.
   - What: the rule joins two things under one *Decision* and one *Invariant*. D-1040 and `simulation-import-cycles` carry only the sentence that a mechanic's file does not import a file that indirectly imports it. The main part, the rules of a mechanic in its own file with only an entry in the shared files, is carried by no decision and checked by no test. It comes from row 2 of *Settlements to record*, which goes to the guidelines alone.
   - Why it matters: a reader of the fields can take the green test for a check of the whole rule, while a refusal and a price written straight into `program.ts` pass it. The template has such a rule read `none` and be compared by review.
   - Evidence: the binding sentences of D-1040 say nothing of where a mechanic's rules lie; `.the-way/product-guidelines/template.md`, "An invariant only where a cheap test checks the rule".
   - Fix: say in the text that the test holds only the ban on a circle and review the rest, or split the rule in two.

## What was checked against the task

- To do 1: the six functions moved. Their text with comments is identical, and no statement outside imports changed in any other changed code file, except the loading lines of the two `compose-state.mjs` copies.
- To do 2: no old address is left and nothing is re-exported. The names occur outside the simulation, view, balance and tests only in the skills and `known-game.mjs`, all correct.
- To do 3: the test fails on the base with the 27 files and their connections, passes on the head, and tells running imports from type imports in eight planted cases (below).
- To do 4 and 5: all five points of the rule are there; the three files are in the table; the test lies in `tests/sim/`, so the part map needs no line. `cookingRefusal(run, action)` is in `program.ts` as the rule quotes it.
- Settlements 1 and 2: recorded; D-1040 and the invariant say what the test does.
- Trust boundary: `saved-game.ts` and the `carried-*.ts` files changed in import lines alone, and the function they now import is identical. The tests of refusals and of crafted documents pass.
- Acceptance: `sweep` compared by me for 4 of the 63 programs, identical. The two `progression --full` measurements are the orchestrator's and were still running; unverified here.
- Own-work check of the author: fits the weakest place (the new test, a circle through `data/` by a re-export); I repeated it with the same result.
- Walk: the statement that nothing a user sees changes agrees with the change.
- Code made to pass a test, a reserved choice, a screenshot among the commits: none found. No invariant test was changed or removed.
- Structure: `skills.ts` 465 to 359 lines, `programs.ts` 734 to 709, `pieces.ts` 420 to 416, new files of 113, 27 and 6; other changed code files grew by at most one line. No function and no file is over a threshold. No code moved because of a threshold.

## Declined to judge

- `isObject` stands both in `src/browser/sim/program-lookup.ts` and `src/browser/sim/program-check.ts`: the copy stood before the change, and the task orders this function moved.
- The circle of four files in `src/browser/view/`: out of scope in the task.
- D-1023 standing twice, with the 22 errors of `foundation_check.py`: on the base too, and fixed on main.
- The 15 surviving mutants of the author's StrykerJS run: gaps of older tests on code whose text did not change.

**Parts neither checked nor named:** none. D-1040 has three parts: no circle, the game data included, and imports of types not counted, `type` at a single name included. The invariant's test holds all three.

**Checks the product gives this review:**

- StrykerJS at the review of the whole change (D-94): not run as a review of changed rules, since the change alters no condition, threshold or calculation. One short run was made only to see that the new test works inside the tool (below).
- Review of each new assertion and of where its expected value comes from: run. The expectations are written out in the cases or come from D-1040.
- Refusal test at a touched trust boundary: run, listed below.
- Condition of return of deliberate exclusions (D-89): run; no excluded category is touched.
- Comments compared with `### Comments`: run, no finding.

## Checks run

In a worktree of the head (H) or of the base (B), each after `npm ci`; heavy ones through `heavy.py`, with 15 to 16 GB of memory free.

| Check | Result |
|---|---|
| `node review-moved.cjs` (kept in `reports/`): statements outside imports, base against head | 6 moved, identical; otherwise only `compose-state.mjs` and the new test |
| `node --test tests/sim/import-cycles.test.mjs`, the test copied into B | third case fails, names 27 files |
| `node review-plant.mjs` (kept in `reports/`), H | re-export, bare, dynamic, namespace and mixed import fail the test; `export type`, `export { type }` and a comment do not; 8 of 8 as expected |
| `npm run build`, H and B | 0 and 0 |
| `npm run typecheck`, H | 0 |
| `node --test --test-concurrency=2` on the changed test files outside `tests/browser/`, with carried-save, carried-versions, carried-fields, carried-team, document-checks, simulation-inputs, rules and fault-marks, H | 0; 776 pass, 0 fail, about 7 min |
| ESLint `--max-warnings 0` and Prettier `--check` on the changed code files, H | 0 and 0 |
| `python -B -m unittest discover -s tests/quality -p test_function_and_file_size.py`, H | OK, 2 tests; names nothing, so not run on B |
| the same way: `test_node_test_selection.py`, `test_mutation_test_selection.py`, and `test_cross_part_imports.py` from `tests/invariants` | OK |
| `sweep` on seeds 1-500, B against H, with the author's flags: forestLairClub, slopeFurnaceSword, slopeForgeArms, ravineFrostEmber | `cmp`: 4 of 4 identical |
| `node .claude/skills/loop2-play/compose-state.mjs`, H | 0 |
| StrykerJS on `piece-keeping.ts:5-5` with import-cycles and pieces tests, H | 0; the initial run passes with the new test, 4 of 4 mutants killed, 12 s |
| `python -B .the-way/instruction-files/check_instructions.py`, reviewed worktree | 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py`, head and base | 1; the same 22 errors, all of D-1023 |
| `python -B .the-way/task-cycle/change_file_sizes.py 5758819d9 0aa61ca9f` | 0 |

A direct ESLint call with the size configuration ended with code 2, a wrong call of mine; the product's own test in the table replaced it.

Not run: `npm test` whole (the handoff forbids it); the browser tests, so `tests/browser/known-game.mjs` was read and linted, not executed; the other 59 sweeps, taken from the author's report; `progression --full`.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.claude/skills/loop2-balance/SKILL.md`, section "A rebuild of the simulation": the proof the task names.
- `.the-way/product-guidelines/template.md`: the form of the new rule.
- `src/browser/sim/program.ts`, `landing.ts`, `activity-start.ts`: whether the new rule describes the code truly.

## Working copies

- `.runs/review-whole/head` and `.../review-whole/base`: removed with `git worktree remove --force`, then `git worktree prune`.
- `.runs/review-whole/`: removed. Two probes were moved to `reports/`: `review-plant.mjs` (run from the root of a disposable checkout; it restores each file it changes) and `review-moved.cjs`.

## Unread material

Decisions of the index read whole: 8 (D-04, D-28, D-35, D-83, D-94, D-351, D-425, D-1040); the other 45 listed in full were read as the index gives them, and the 565 listed by heading were run through by question. No decision that bears on the change stayed unread. `guidelines/styleguide-browser-view.md` was not read: the view files changed in import lines alone and no user interface changes. `guidelines/coding-content-data.md` was not read: no data file changed. Of `.the-way/product-guidelines/coding/template.md` only the opening was read.

**Searches not found or unclear:**

none
