# Findings of the review of slice 2 (range 34472dad..89770a37) — blocking findings, in the reviewer's words

Review: `reports/review-2-report.md`, first line `FAIL 89770a37a23fb82451703b45b21caacc97f9fe57`.

## Important

**I-1. The new test file is missing from the StrykerJS list, so the gate's own test fails.**
`stryker.config.json` (its `tap.testFiles`, around line 63) does not list
`tests/sim/saved-game-pieces.test.mjs`, which this commit adds. The invariant `mutation-test-selection`
(`foundations/invariants.md:618-620`: "The StrykerJS configuration lists every `tests/sim/*.test.mjs`
file except `rules.test.mjs`.") and the rule "Test files in the gate" of `guidelines/testing.md`
(invariant `mutation-test-selection`, D-94) require it. Its test,
`tests/quality/test_mutation_test_selection.py`, fails on the head:
`AssertionError: Items in the second set but not the first: … 'tests/sim/saved-game-pieces.test.mjs'`
(log: `reports/review-2-probe/mutation-selection.log`). The full `npm test` before the request will
therefore be red, and a mutation run of `saved-game.ts` misses the very tests that guard the new load
code. Evidence of that second effect: with the project's configuration, the mutants of the new
`piece`/`pieceList`/`gearPieces` code (`src/browser/sim/saved-game.ts:701`, `:707`, `:718`, `:735`)
survive or have no coverage (7 survived, 3 no coverage of 32); with the file added to a copy of the
configuration, all 33 mutants of `saved-game.ts:682-741` and `run.ts:466` are killed
(`reports/review-2-probe/stryker.log`). The executor's list of checks did not include this test. The
fix is one line in `stryker.config.json`, a file outside the slice's *Change* list, which the
requirement of the invariant brings in.
Contradiction: yes — invariant `mutation-test-selection` (D-94).
