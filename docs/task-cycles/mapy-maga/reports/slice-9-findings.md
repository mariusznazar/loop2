# Findings of the review of slice 9 (in the reviewer's words)

From `reports/slice-9-review-report.md`; first line `FAIL 8b3ce975`. Blocking:

**I-1. The new test file is not on the mutation tool's list, so the invariant `mutation-test-selection` fails.**

- Place: `stryker.config.json`, key `tap.testFiles` (unchanged by the range); the file the range adds,
  `tests/sim/saved-game-suppression.test.mjs`.
- What is wrong: the slice adds a `tests/sim/*.test.mjs` file without listing it among the StrykerJS
  test files. The invariant (`foundations/invariants.md:618-626`) says: "The StrykerJS configuration
  lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`." Its test fails at the head.
- Why it matters: the full gate (`npm test`) runs `tests/quality/test_mutation_test_selection.py`,
  so the change cannot go through the gate as it stands; and until listed, no mutation run counts
  this file's assertions, so a reviewer's Stryker run on `saved-game.ts` shows the new refusals as
  survivors.
- Evidence: `npm test -- tests/quality/test_mutation_test_selection.py`, exit 1, "Items in the second
  set but not the first: 'tests/sim/saved-game-suppression.test.mjs' 'tests/sim/suppression.test.mjs'
  'tests/sim/suppression-reasons.test.mjs' 'tests/sim/suppression-effects.test.mjs'". The output is
  kept in `reports/slice-9-review-mutation-selection.log`. The other three files come from earlier
  slices (outside this range); the check already failed at the base for them, and this slice adds a
  fourth. A fix lists all four, the way `c0ecb393` did for the spells tests in the previous task.
- The plan's *Change* for this slice does not name `stryker.config.json`, and no later slice of the
  plan does (a search of `plan.md` for `stryker` finds nothing): the plan mandates the omission, and
  it is still a defect.
- Within the task: yes. Blocks.

Contradiction: yes — invariant `mutation-test-selection` (`foundations/invariants.md:618-626`)

## The orchestrator's answer to the reviewer's question 1

The fix lists all four unlisted `tests/sim` files in `stryker.config.json`, though that file stands outside the slice's *Change*.
