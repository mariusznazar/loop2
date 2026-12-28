PASS 8e5230b5798614780672066288231b3891238c50

Review of the fix, range `902fb55f..8e5230b5`, one commit, three files.

## Findings of the findings file

1. The wait for the test files already started — **fixed**. `await Promise.all(working)` is gone, and the comment of the runner and `guidelines/testing.md:341-343` now say that the tool ends the files that still run. The third test passes in 3.3 s although the file beside the failing one now lasts 30 s, so the run no longer waits for it and no process stays.

## Critical

none

## Important

none

## Minor

1. `scripts/stryker/parallel-tap-runner.mjs:19` (new in the fix diff, within the task) — **"No further file starts then" is not quite true: one more file can start after the failure.** The place that held the failed file takes the next one before `stopped` is set. With eight files, four places and the first file failing, the fifth starts after the failure. It does no harm, since the tool ends that process with the others; only the sentence is wrong. Evidence: `reports/evidence/review-fix/further-file.mjs`, run in the root of a checkout with the dependencies installed.

## Note on the strength of the third test

On Windows the test still passes when StrykerJS kills the runner's process alone and not its tree, as the fix report says and as I saw too. So on Windows it does not show what ends the files. I did not look into why. It checks the required result, and no broken version of this repository's runner is known that would leave a process, so this is no finding. On Linux nothing was run; there the third test in CI is the first evidence.

## Declined to judge

none

## Checks run

In a worktree of the head after `npm ci`, through the shared queue (`reports/evidence/review-fix/fix-probe.sh`, `fix-probe.out`):

| Check | Result |
| --- | --- |
| `node --test tests/mutation-test-runner.test.mjs` | 0, 3 pass |
| the same, `tree-kill` replaced by a kill of the runner's process alone | 0, 3 pass |
| `node further-file.mjs` | 0; `f4 after the failure` |
| ESLint `--max-warnings 0` and Prettier `--check` on the runner and its test | 0 and 0 |

In the reviewed worktree: `foundation_check.py`, 0 errors; `check_instructions.py`, 0 errors, 0 warnings. `git grep` for the dropped wait ("już uruchomione", "run to their end", "files already started"): no place still states it.

Not run: the full gate and anything on Linux (CI); StrykerJS on the game again, since how a mutant is tried is not changed by the fix and the second runner test still compares the outcomes with the package's runner. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

none beyond those of `review-whole-report.md`

## Working copies

`.runs/worktrees/szybsze-psucie-strykera/.runs/review-whole/`, with the worktree `head` in it: removed. Kept: `reports/evidence/review-fix/`.

## Unread material

none

## Searches not found or unclear

none
