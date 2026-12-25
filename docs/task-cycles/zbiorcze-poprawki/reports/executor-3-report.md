# Executor 3 report — slice 8 (tests and records; To do 15, 17, 18)

**Status:** done with concerns

## Commits (branch task/zbiorcze-poprawki, base 8a0e85fe)

| Commit | Item | Files |
|---|---|---|
| 6db6d1f2 | To do 15 — local-start retry | tests/invariants/test_local_start_access.py (+100 / -8) |
| b360819d | To do 17 — drawings foot found by its licence link | src/browser/drawings/drawings-foot.tsx (+1 / -1), tests/view/drawings-page.test.mjs (+9 / -2) |
| 57cc1122 | To do 18 — D-832 line removed | tests/view/scene-fight-frame.test.mjs (-1) |

Nothing pushed. No screenshots: none of the three changes alters what a user sees (the class `drawings-foot` had no style; the search below found no stylesheet using it), so no screenshot was pushed and nothing was put into the repository.

## To do 15 — local-start retry

- Rule: `Start` in the test file raises `PortInUse` (an `AssertionError` subclass) when the process ends with no address and its output contains `EADDRINUSE`. `start_with_retry` runs such a start again, up to `PORT_ATTEMPTS = 3` attempts in all. Every other failure ends at once. `Start(..., wait=False)` is not retried. The rule is a comment in the test file; no decision entry. `scripts/local-start.mjs` unchanged.
- Every wait=True start in the file now goes through `start_with_retry` (setUpClass of LocalStartBoundary, LocalStart.local, and the direct `Start` calls with a wait).
- New class `StartAttempts` (5 tests) with a counting stand-in start, `ATTEMPT_STAND_IN`, which prints a failure line with a given code and ends for its first N attempts, then prints the address lines.
- Failing run first (stub `start_with_retry` = plain `Start`):
  - command: `python -B -m unittest -v test_local_start_access.StartAttempts` (from tests/invariants), exit 1
  - 3 FAIL: `taken_port_is_run_again...` (no address printed, EADDRINUSE), `third_attempt_may_still_give_the_address` (same), `port_taken_in_each_of_the_three_attempts...` (attempts 1 != 3). 2 pass already (`another_error_ends_the_start_at_once`, `a_start_run_without_a_wait_is_not_run_again`), which describe behaviour the code already has.
- After the implementation: same command, exit 0, `Ran 5 tests … OK`.
- Full file through the queue: `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_local_start_access.py"`, exit 0, `Ran 27 tests in 224.027s, OK`. Log: `.runs/executor-3/invariants-run.txt` in the worktree.
- Note: the first background attempt wrote its log to the main checkout's `.runs/executor-3` path, which did not exist; the command failed before running and changed nothing. The rerun used the worktree path.

## To do 17 — drawings foot

- `drawings-foot.tsx`: `<section className="card drawings-foot">` → `<section className="card">`.
- `tests/view/drawings-page.test.mjs`: new `footOf(document)` finds the link whose text is `LICENCE_LINK = "Treść licencji biblioteki three.js"`; both `.drawings-foot` checks (assertCannotShow and the no-variants test) use it.
- Probe that the foot's absence still fails: temporarily removed `<DrawingsFoot />` from `createNoVariantsPage`, ran `node --test tests/view/drawings-page.test.mjs` → exit 1, `pass 12, fail 1`, failing test "a list of variants that cannot be read gives one sentence and the foot". Source restored afterwards; `git diff` of the file shows only the class line.

## To do 18 — D-832 line

- Removed `// decision: D-832 "Under reduced motion the one still picture shows the weapon in the hand drawn back."` from the flight-to-the-left test in tests/view/scene-fight-frame.test.mjs. Nothing else changed.

## Checks (commands and exit codes)

- `node --test --test-concurrency=2 tests/view/drawings-page.test.mjs tests/view/scene-fight-frame.test.mjs` (via heavy queue): first run's node exit code was not captured (the wrapper's "exit 1" came from my summary grep). Rerun with the exit code captured: `node exit=0`, `ℹ tests 41`, `ℹ pass 41`, `ℹ fail 0`. Logs: `.runs/executor-3/view-run-1.txt` and `.runs/executor-3/view-run-2.txt`.
- `npm run build`: exit 0
- `npm run typecheck`: exit 0
- `npx eslint src/browser/drawings tests/view`: exit 0
- `npx prettier --check src/browser/drawings tests/view`: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, `0 errors`
- Log of the sequence: `.runs/executor-3/checks.txt`
- RAM: 20.4 GB free at start; at most one test process at a time was run.
- Not run: `npm test` (forbidden by the cycle's limits). Not run: the full invariant gate beyond the one file.

## Walks

- No walk. The three changes alter no behaviour and no screen a user sees: the removed class has no style, and the scene and local-start changes are test-only. The local-start change alters no product code.

## Other places that state what changed

- Searched for `drawings-foot` across the worktree (excluding `.the-way`): only `src/browser/drawings/drawings-foot.tsx` (the class) and `tests/view/drawings-page.test.mjs` state it; no stylesheet or guideline mentions the class. Changed both.
- Searched for the D-832 reduced-motion quotation: found in `tests/view/weapon-hand.test.mjs:104` (which holds it, as the plan says) and in no other test file.

## Concerns (for the orchestrator)

1. **Plan mismatch:** the plan says `tests/view/branch-fight-movements.test.mjs` holds the D-832 line. It does not: `grep` for the quotation finds it only in `weapon-hand.test.mjs`. `branch-fight-movements.test.mjs` only checks the still image under reduced motion (line 52). Not changed; the removal is right either way.
2. **Test name left as it was:** the test "a thrown weapon flies to the left where the character faces left, and shows no flight under reduced motion" still says "under reduced motion", but its body checks no reduced-motion case. The plan asked only for the decision line to go; the name is outside this slice's change. Name it as a defect left uncorrected for a later look.
3. **Real start not exercised for the retry:** the retry is shown with a stand-in start, as the plan allows. No real-server EADDRINUSE run was forced.

## Working copies

- No working copies made. Logs and the probe output are in `.runs/executor-3/` of the worktree (ignored by `.gitignore`): `invariants-run.txt`, `view-run-1.txt`, `probe-foot-gone.txt`, `checks.txt`.

## Searches not found or unclear

- `branch-fight-movements.test.mjs` holding the D-832 line: searched for the quotation, not found (see concern 1).
