PASS c6d0bbd4859fddae860c61977fb898c0b6045090

# Review of a later change: szybsze-sprawdzenia, the longest file first and the times of `progression`

Range `c34fcb2a..c6d0bbd4` (2ffb6c08, c6d0bbd4). No blocking finding, one Minor finding within the task, none out of scope.

## Critical

None.

## Important

None.

## Minor

### 1. "Timing" gives a result of one pair under a varying load as an effect of the cut

- **Place:** `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md`, section "Timing", the bullet of the full run: "So the cut saved 22 % of the processor time and, on 4 threads, no time on the clock."
- **What is wrong:** the sentence says what the cut does on 4 threads. The pair cannot show that for the clock: other sessions worked beside both runs with a load nobody recorded. The author's own `reports/diagnosis-report.md` found nothing in the code that would leave 4 threads idle and takes the load for the likely reason. The processor time is far less open to that.
- **Why it matters:** a reader may take it that the cut brings nothing on 4 threads, and choose the number of threads or undo the cut by it. The same bullet does name the varying load two sentences later, so this blocks nothing.
- **Evidence:** the sentence beside the conclusion 2 of `diagnosis-report.md`.
- **A way to mend it:** "In this pair the processor time was 22 % less and the time on the clock the same; the load beside the runs varied, so the pair does not show what the cut gives on the clock."
- Within the task.

## What I checked

- **The longest file first:** `split_directory` hands out the Docker group, then `test_local_start_access.py`, then the rest by name. With 2 processes or more the first two start at once. No file is lost or given twice: the list is the set of the names less the Docker files. The binding sentences of D-951 still hold, and it says nothing of the order.
- **The gain:** the measured 481 s of that file is the lower bound of the run, against 590 s, half of 1180 s. The criterion is within reach, but only the orchestrator's next measurement shows it.
- **The last line:** the words and their order are those of `unittest`, with failures, errors, skipped, expected failures and unexpected successes. The exit code follows `wasSuccessful` as before, so an unexpected success still fails the run. A file with no result and a process that died still give FAILED.
- **The tests:** the order of the report in one process is the order of the start, since `as_completed` keeps the order in which the files end. The second test holds both a passing and a failing last line. The check that the named file exists guards against a rename in silence. Both new tests cite no decision, which is right, since no entry gives these two rules.
- **The figures of "Timing":** they agree with the orchestrator's: 55 min 17 s and 11983 s before, 55 min 44 s and 9382 s after, so 21.7 % less processor time. The tree holds 45 reference programs and 29 maps, and neither they nor the maps' data differ from 9f486ffc. The older times name the change they stand before. The criterion of 20 % shorter is not met on the clock; the task lets the cycle go on with both times in the request.
- **Other places:** both copies of the skill are identical; `guidelines/testing.md` states the order and the last line; `README.md` says nothing that became untrue.
- **Structure:** `scripts/test.py` grew by 21 lines to 372, with no code left without a user.

## Declined to judge

- The merge of `main` (c34fcb2a) and the fact recorded in 78e6d5dc: outside the range given.
- Splitting `test_local_start_access.py`: the author's next step only if the measurement misses.

## Checks

"heavy" stands for `python .runs/heavy/heavy.py --`.

| Check | Result |
|---|---|
| heavy: `python -B scripts/test.py tests/quality/test_invariant_processes.py`, twice | OK each, 10 tests |
| heavy: the two new tests alone, 15 times | 15 OK |
| heavy: `split_directory`, 2 processes, on `test_node_script_rules.py` and `test_python_script_rules.py` | `Ran 4 tests`, `OK (expected failures=2)` |
| heavy: `test_gate_parts`, `test_test_gate` | OK, 7 and 16 tests |
| `ruff format --check` and `ruff check` on `tests/quality` and `scripts` | clean |
| `foundation_check.py`; `check_instructions.py` | 0 errors; 0 error, 0 warn |
| `git diff --check` on the range | clean |

Not run: `npm test -- --part 1`, the full gate and any full `progression` (the limits of the handoff). That the two new tests fail on the old `scripts/test.py` is the author's report; I did not repeat it. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `reports/diagnosis-report.md`: whether the sentence about the time on the clock is supported.
- `tests/sim/reference-programs.mjs` and the built maps' data: the counts named in "Timing".

## Working copies

`.runs/review-whole/`, with two scripts and the log of the runs: removed.

## Unread material

none

## Searches not found or unclear

none
