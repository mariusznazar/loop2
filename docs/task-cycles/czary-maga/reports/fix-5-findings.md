# Findings of the review of slice 5 (FAIL dc2e8966) — blocking findings, in the reviewer's words

Source: reports/review-5-report.md.

### Important

**I-1. The new test file is missing from the mutation tool's list, so a check of the gate fails, and no slice of the plan fixes it.** `stryker.config.json` (`tap.testFiles`, around line 68) / `tests/sim/saved-game-spells.test.mjs`.

- **What is wrong:** the slice adds `tests/sim/saved-game-spells.test.mjs` but does not add it to `tap.testFiles` in `stryker.config.json`.
- **Why it matters:** `guidelines/testing.md` "Test files in the gate" and "Mutation testing" require that list to name every `tests/sim/*.test.mjs` except `rules.test.mjs`, and `tests/quality/test_mutation_test_selection.py` enforces it. That test is part of `npm test`, so the full gate before the request is red. Separately, a reviewer's StrykerJS run on the slice's lines leaves out the very file that holds the refusals at the trust boundary, unless the reviewer adds it by hand, as I had to.
- **Why it blocks:** the slice's Goal names only `tests/sim/previous-programs.test.mjs` as a test it leaves failing. A grep of `plan.md` for `stryker.config` and `mutation_test_selection` finds no match, so no later slice repairs this.
- **Evidence:** `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` gives exit 1: "Items in the second set but not the first: 'tests/sim/saved-game-spells.test.mjs' 'tests/sim/spells-data.test.mjs' 'tests/sim/spells-discovery.test.mjs'". The output is kept at `.runs/task-cycles/czary-maga/reports/review-5-mutation-selection.log`.
- **Earlier slices too:** the two other files the check names come from earlier slices, not from this range. Fixing all three at once costs one edit of `stryker.config.json`.
- **Fix:** that file lies outside this slice's *Change* list, so the orchestrator has to widen the slice or give the edit to a fix.

Contradiction: no
