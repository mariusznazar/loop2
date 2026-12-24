# Findings of the review of the whole change, a4485859, in the words of the reviewer

## Critical

None.

## Important

### 1. A new test of the gate fails at random on Windows

- **Place:** `tests/quality/test_invariant_processes.py`, the made-up test `COUNTS` (`with open("open-at-once", "a") as counts: counts.write(...)`) and the test that reads its file, `test_no_more_than_four_files_run_at_once_with_no_setting` (`assertEqual(len(self.open_at_once()), 7)`).
- **What is wrong:** up to 4 processes append to one file at the same moment, since each sleeps the same 1 s. On Windows an append from Python is a seek to the end followed by a write, not one step, so two processes can write at the same offset and one line is lost. The test then sees 6 lines in place of 7, although the gate ran all 7 files.
- **Why it matters:** the test stands in `npm test`, which every request needs, and the gate runs on Windows. The task is to shorten the wait for the gate; a red run with no fault in the code costs a full run again. The rule "Flaky tests" of `guidelines/testing.md` allows no repeated run to get a green gate. The cause is known, so the register of flaky tests is no place for it.
- **Evidence:** the author's command `python -B scripts/test.py tests/quality/test_invariant_processes.py` failed on my first run with `AssertionError: 6 != 7`. The test alone then failed 1 time in 12 with the same message. `reports/review-probe-append.py`, 4 processes appending one line each to one file at one moment, lost a line in 182 of 200 rounds. The author's report gives 8 passes for this file and names no such failure.
- **A way to mend it:** each made-up test writes its count to a file of its own, named by `__file__`, and the test reads them all.
- Contradiction: no

## Minor

### 2. No test holds the default of 4 processes, only "at least 2 and at most 4"

- **Place:** `tests/quality/test_invariant_processes.py`, the two tests that cite D-951 "in several processes at the same time, 4 by default"; `INVARIANT_PROCESSES` in `scripts/test.py`.
- **What is wrong:** the first test needs 2 files at once and the second allows at most 4, so a default of 2 or 3 passes both. *Verification* of D-951 says honestly "no more than 4 of them", yet the binding sentence gives the number 4, and no pair of examples covers the difference.
- **Why it matters:** the default is what the criterion "at least 2 times shorter" rests on. A later change to 2 would slow every run with nothing red.
- **Evidence:** in a copy with `INVARIANT_PROCESSES = 2` all 8 tests of the file passed. Four files of `MEETS` with `others=3` and no setting would catch it.
- Within the task.

### 3. A comment of a test names a way of breaking the code that no longer exists

- **Place:** `tests/quality/test_test_gate.py:199`, "Breaking it: give the Python stage `--jobs 1`…".
- **What is wrong:** the whole gate no longer starts the runner once for all directories, so there is no Python stage that takes `--jobs`. `python_tests` in `scripts/test.py` starts one runner for each directory from a pool of threads. The change took `--jobs` out of D-406 and left it here.
- **Why it matters:** whoever wants to see the test fail follows a hint that cannot be carried out; the true one is a pool of one thread in `python_tests`.
- **Evidence:** the line itself beside `python_tests`; found by searching `--jobs 1` over the tracked files. The task allows this file to change.
- Within the task.

