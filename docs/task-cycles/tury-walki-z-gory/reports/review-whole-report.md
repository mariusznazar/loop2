FAIL 20ffda4f16381b94281fc9a9360b7a029e65c1fc

# Review of the whole change: tury-walki-z-gory

Range 80866e7c..20ffda4f, one commit, no plan and no slices. `encounterTurns` does what the task asks. One blocking finding: the new test file is not registered for mutation testing, so a test of the gate fails.

## Critical

none

## Important

### 1. The new test file is missing from `stryker.config.json`, and the gate fails on it

- **Place:** `stryker.config.json`, `tap.testFiles` (not changed by the range); `tests/sim/encounter-turns.test.mjs` (added).
- **What is wrong:** the configuration lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`. The change adds `tests/sim/encounter-turns.test.mjs` and does not list it.
- **Why it matters:** `npm test` runs `tests/quality/test_mutation_test_selection.py`, which now fails, so CI fails on the request. A mutation run on the repository's configuration also leaves out the only test of `encounterTurns`.
- **Evidence:** `npm test -- tests/quality/test_mutation_test_selection.py` ends with exit 1: `AssertionError: Items in the second set but not the first: 'tests/sim/encounter-turns.test.mjs'`. The author's report does not list this test among those run.
- **Fix:** add `"tests/sim/encounter-turns.test.mjs"` to `tap.testFiles`, beside `encounters.test.mjs`.

Contradiction: yes — the invariant `mutation-test-selection`

## Minor

### 2. Outside the task: a hand-edited save with a distant `resolveMinute` makes one call very long

- **Place:** `src/browser/sim/run-readouts.ts:151`, the loop; the cause is at `src/browser/sim/saved-game.ts:931`, which admits any `resolveMinute` not before `attackMinute`.
- **What is wrong:** the loop passes every minute up to `resolveMinute` in one synchronous call. With `resolveMinute` 200,000 minutes after the attack, the document loads and the call takes 31.6 s.
- **Why it matters:** once task 6 calls the function from a screen, such a save freezes the page. The game itself writes only `attackMinute + 5`, so only a player who edits their own save meets it. No screen calls the function yet.
- **Scope:** this finding lies outside the task. The place for a remedy is the load, whose rules (D-386) this task does not change. The author's report names the case.
- **Evidence:** `review-whole-probe.mjs` in this directory, run as `node docs/task-cycles/tury-walki-z-gory/reports/review-whole-probe.mjs` after a build.

## The task against the change

| Item | Verdict |
| --- | --- |
| To do 1: the turns, their order, effect and outcome | Met. `result` is the `CombatResult` the game itself stores. |
| To do 1: asked in any minute, in a pause, after a load | Met and tested. `advanceMinutes` passes minutes also while paused. |
| To do 1: the remaining minutes passed as the game passes them | Met: `advanceMinutes`, one minute a call, so a discovery does not stop it short. |
| To do 1: solved early gives no turns; solved in the last minute gives turns; no attack gives none | Met and tested: `mapSolvedFirst`, `turns`, `noEncounter`. |
| To do 1: rules, state, save, `resolveCombat` and the shape of a turn unchanged | Met: `combat.ts`, `types.ts`, `run.ts`, `game.ts` and `saved-game.ts` are not in the diff. |
| To do 2: every test it names | Met. The campfire and resource cases each check first that skipping the minutes would give another answer. |
| Settlements to record, projected entries | none in the task; none written. |

- **Tests:** the expected value is what the game resolves by its own minutes, which is the requirement of To do 2. `played` passes a span in one call and the function passes single minutes; both use `advanceMinutes`, as the task asks. No code is made for a test's input.
- **Structure:** `run-readouts.ts` grows from 129 to 154 lines and the new function has 10. Nothing is over a threshold. The function has no caller in the product, as the task says. No code is repeated or moved. The header stays true, and the comments give reasons.
- **Reserved choice:** none taken. **Invariant tests changed:** none.
- **Author's own-work check:** it fits the function's weakest point, the stop at a discovery, and the case catches it.
- **Author's walk:** the judgement that no user-visible behaviour changes agrees with the diff.
- **Author's search for other places:** repeated for `run-readouts` and `encounterTurns`. The guideline table and `now-next.ts` stay true; the list in `stryker.config.json` was missed (finding 1).

## Declined to judge

- Whether task 6 should remember the answer: outside the task, which leaves it to task 6. One call took 1.36 ms on average over 1000 calls.
- Behaviour together with the new spells of the concurrent cycle: outside the task; whoever merges later runs both sets of tests.

## Checks

| Check | Result |
| --- | --- |
| `npm test -- tests/sim/encounter-turns.test.mjs` | exit 0, 10 of 10 |
| `npm test -- tests/quality/test_mutation_test_selection.py` | **exit 1**, finding 1 |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0 |
| `npm test -- tests/sim/simulation-inputs.test.mjs` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `python -B .the-way/task-cycle/change_file_sizes.py 80866e7c 20ffda4f` | exit 0 |
| StrykerJS, repository configuration, `--mutate "src/browser/sim/run-readouts.ts:145-154"` | exit 1 after about 5.5 minutes: `Initial test run timed out!`; no mutant was tested |
| StrykerJS, `review-whole-stryker.json`, `--concurrency 3`, the same range | exit 0, 13 mutants, 13 killed, 0 survived |
| the probe above | exit 0 |

The second Stryker run lists only `encounter-turns.test.mjs`, 3 processes and a longer limit for the first run. The other test files do not name `encounterTurns`, so the narrower list can only miss a kill, never add one.

Not run:

- The size test on a worktree of the base: the run on the head names nothing over a threshold, so the change pushed nothing over one.
- The full gate, `progression` and a browser: the handoff excludes them. The remaining tests of the gate are unverified here.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `game.ts` (`advanceMinutes`, `passMinutes` and what they call), `run.ts`, `run-end.ts`, `solving.ts`, parts of `saved-game.ts`: the code the function calls and the states it can be given.
- `stryker.config.json`, `tests/quality/test_mutation_test_selection.py` and the invariant `mutation-test-selection` of the part `build-tools`: the first Stryker run led there.
- D-335: the existing read-ahead in the same file.

## Working copies

`.runs/review-whole/` in the task's worktree held logs, the decision index, the Stryker configuration and the probe; removed. Stryker's `.stryker-tmp/` was removed after each run. No worktree was made. Kept here: `review-whole-probe.mjs` and `review-whole-stryker.json`.

## Unread material

Decisions read whole: 6 (D-04, D-71, D-126, D-131, D-141 and D-335). The index was read whole: 16 decisions in full, 236 by heading.

- D-94, on mutation testing, bears on finding 1 and was read only through its invariant and `guidelines/testing.md`.
- D-386, on the states a load admits, bears on finding 2 and was read only by heading and through `guidelines/testing.md`.
- Of the invariants of the part `simulation` and of every part, 11 that the change reaches were read whole; the others by name only.
- The glossary was searched, not read whole; the entry "combat turn" was read.

Guideline files not read whole: none of the three selected (`coding.md`, `coding-simulation-module.md`, `testing.md`).

## Searches not found or unclear

none
