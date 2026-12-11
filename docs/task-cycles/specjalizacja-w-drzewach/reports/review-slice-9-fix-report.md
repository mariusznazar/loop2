PASS 262253f9cd8ac9d3a1e740d03a4a20c2ab027877

# Review of the fix of slice 9, range `8f75600f..262253f9`

All three blocking findings are fixed, and the fix diff (`tests/sim/take-back.test.mjs`, `stryker.config.json`) brings no new blocking defect.

## The findings

- **I-1, formatting: fixed.** `npx prettier --check` over `src`, `tests`, `scripts` and `balance` passes. `tests/quality/test_quality_invariants.py` exits 0 (8 tests).
- **I-2, registration for the mutation tool: fixed.** `tests/sim/take-back.test.mjs` is in `tap.testFiles`. `tests/quality/test_mutation_test_selection.py` still exits 1, and names only the five files of earlier slices (`cheaper-spells`, `counter`, `deeper-branches`, `tiers`, `weakening`), which a later slice has been given.
- **I-3, tests that miss other branches and the wrong character: fixed.** StrykerJS on `skills.ts:358-399` now gives 40 mutants, 36 killed, 4 survived (before: 34 and 6). `const ranks = {}` and the `find` predicate changed to `true` are both killed. The four survivors are the `events: []` ones I judged not worth pinning.

## New, Minor (blocks nothing)

- **F-1.** `tests/sim/take-back.test.mjs`, the case "a take-back names its character": `assert.equal(character(taken, 1), character(bought, 1))` asks for the same object, not the same content. A correct take-back that copied every team entry would fail it. `guidelines/testing.md`, "Behaviour, not implementation", calls that an implementation detail; `assert.deepEqual` would say what is required.

## Declined to judge

- The five unregistered tests of earlier slices: given to a later slice.
- The three errors of `foundation_check.py` (`character-screen.test.mjs:415`, `knowledge-screen.test.mjs:410`, `maps-screen.test.mjs:1446`): outside this fix, left to the slices the handoff names.

## Checks

Run from the worktree's root.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/take-back.test.mjs` | 0 | 9 pass |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests OK |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 1 | only the five files of earlier slices |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | OK |
| `npx prettier --check` over `src`, `tests`, `scripts`, `balance` | 0 | clean |
| `npx eslint tests/sim/take-back.test.mjs` | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | the three known errors only |
| `stryker.js run --mutate "src/browser/sim/skills.ts:358-399"` (in the copy) | 0 | 36 killed, 4 survived |

For the StrykerJS run, the copy's `stryker.config.json` had `testFiles` set to `take-back.test.mjs` and `skills.test.mjs`, and `buildCommand` pointed at the TypeScript compiler in the task worktree's `node_modules`. The tool ran from that `node_modules` too.

Not run: the full gate `npm test`.

## Reaches beyond the dispatch

None.

## Working copies

`.runs/review-slice-9/` held a copy of the head's files, the archive and the StrykerJS log. It is removed. No git worktree was made, and no `npm ci` was run. `git status --short` is empty.

**Unread material:** none.

**Searches not found or unclear:** none.
