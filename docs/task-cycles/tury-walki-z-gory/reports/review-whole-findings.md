# Findings of the review of the whole change (20ffda4f), in the reviewer's words

### 1. The new test file is missing from `stryker.config.json`, and the gate fails on it

- **Place:** `stryker.config.json`, `tap.testFiles` (not changed by the range); `tests/sim/encounter-turns.test.mjs` (added).
- **What is wrong:** the configuration lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`. The change adds `tests/sim/encounter-turns.test.mjs` and does not list it.
- **Why it matters:** `npm test` runs `tests/quality/test_mutation_test_selection.py`, which now fails, so CI fails on the request. A mutation run on the repository's configuration also leaves out the only test of `encounterTurns`.
- **Evidence:** `npm test -- tests/quality/test_mutation_test_selection.py` ends with exit 1: `AssertionError: Items in the second set but not the first: 'tests/sim/encounter-turns.test.mjs'`. The author's report does not list this test among those run.
- **Fix:** add `"tests/sim/encounter-turns.test.mjs"` to `tap.testFiles`, beside `encounters.test.mjs`.

Contradiction: yes — the invariant `mutation-test-selection`

