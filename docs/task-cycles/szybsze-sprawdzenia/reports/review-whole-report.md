FAIL a4485859180faa7eece38aea683b7a970c642efa

# Review of the whole change, second part: szybsze-sprawdzenia

Range `9f486ffc..a4485859`. One blocking finding, two Minor findings within the task, none out of scope.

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

## Against the task

- **To do 3:** met in code, with finding 1 in its test. The three files of `tests/invariants` that call Docker are exactly the three that hold `require_daemon`; every other mention of Docker there is a stand-in or text.
- **To do 4:** met in code. I followed the end condition of `bestShareOf`: it stops only when no program with uncounted seeds can pass the most solved, so the maximum equals that of a full count. The rounding is shared with `summarize`. No file of `src/` or `tests/sim/` changed.
- **To do 5:** met. The seven branches the tests hold are all the branches with a number in the two trees (`src/browser/sim/data/skills.ts`), and each value and price agrees with D-562.
- **To do 6:** met. `.runs/stryker/mutation.json` of the author's run holds `dryRunTimeoutMinutes` 60, 170 test files, the range `map-card.ts:29-31` and 3 of 3 mutants killed; the schema of the installed tool gives 5 minutes as its default. The cause still has to stand in the description of the request.
- **To do 7:** met but for the time of the full measurement, which the handoff leaves to the orchestrator. Both copies of the skill are identical.
- **Settlement row 3:** met by D-951. D-83, D-406, D-390 and D-562 say what the code does.
- **Reserved choice:** none taken. The pool is of the standard library.
- **Changed invariant tests:** no test of `tests/invariants` changed. `tests/quality/test_gate_parts.py`, the test of `gate-parts`, changed only in taking `PASSES` from `gate_fixture.py`. `tests/balance/best-share.test.mjs` adds a case of `balance-instrument-threads`.
- **Code that passes a test without meeting the requirement:** none found.
- **Author's own-work check and walk:** the check names the saving at many threads, which was the weakest place of To do 4, and its replay would catch it. "No behaviour a player sees changes" agrees with the diff.

## Structure

- Sizes, from `python -B .the-way/task-cycle/change_file_sizes.py 9f486ffc… a4485859`: `scripts/test.py` 242 to 351 lines, `balance/progression.mjs` 965 to 973, `balance/best-share.mjs` new with 106, `tests/view/character-skills.test.mjs` 634 to 724.
- `test_function_and_file_size.py` passes on the head, so nothing stands over a threshold. I did not run it on the base: with the head clean there is nothing to compare. The rule does not reach Python.
- No code without a user, no name that stopped being true, and no code moved because of a threshold.

## Declined to judge

- Time of the tests on GitHub, time of the invariants before and after, the full `progression` pair and the sum of tests: measured later by the orchestrator, as the handoff gives.
- The first run of StrykerJS repeating 170 files for any range: the task leaves its speed to another task.
- The constant moved out of `tests/quality/test_gate_parts.py`, a file the task does not list among the tests it lets change: no case and no expectation changed.

## Checks

"heavy" stands for `python .runs/heavy/heavy.py --`.

| Check | Result |
|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` | 0; 0 error, 0 warn |
| `python -B .the-way/elements/common/foundation_check.py` | 0; 0 errors |
| `git diff --check` on the range | clean |
| heavy: `node --test --test-concurrency=2` on `character-skills`, `best-share`, `progression`, `progression-character` and `threads` | 88 pass, 0 fail |
| `author-probe-best.mjs` | 0 wrong of 4000 |
| heavy: `python -B scripts/test.py tests/quality/test_invariant_processes.py` | FAILED, 1 of 8 (finding 1) |
| the same for `test_gate_parts`, `test_test_gate`, `test_mutation_test_selection`, `test_function_and_file_size`, `test_docker_gate` | OK: 7, 16, 1, 2, 20 |
| heavy: the failing test alone, 12 times | 11 OK, 1 FAILED |
| `python -B reports/review-probe-append.py` | a line lost in 182 of 200 rounds |
| heavy: the 8 tests against a copy with the default at 2 | all pass (finding 2) |
| heavy: `split_directory` with 2 processes on `test_account_server_default_address`, `test_account_server_occupied_address`, `test_loop2_api_error_route`, `test_local_start_access`, `test_python_script_rules` | OK, 29 tests, 430 s; `test_local_start_access.py` alone took 391 s of it |

Not run: the full gate, all of `tests/invariants` and `progression` over every map (forbidden by the handoff); the three files that need Docker, against a real daemon (memory of the computer), so their run in the new processes is unverified; `test_quality_invariants` (memory; the author reports a pass before the last edits of the guidelines); StrykerJS (no file of the simulation changed, so D-94 asks for no run). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/gate/run_tests.py`, whole: what the new code replaces for `tests/invariants`.
- `balance/threads.mjs`, whole: how `runProgram` counts the smaller steps.
- `tests/invariants/loop2_invariant_support.py`, in parts, and `account_container_support.py`, in part: whether the files can run beside each other.
- `foundations/environment_facts.md`, the facts of StrykerJS.

## Working copies

All stood in `.runs/review-whole/` of the worktree: the index of the decisions, `mut/` (the copy of the gate with the default at 2), `split_probe.py`, `run.sh`, `repeat.sh` and `run.log`. The directory was removed. Kept beside this report: `review-probe-append.py`.

## Unread material

- Of the 55 decisions listed in full in the index of my selection I read 14 whole: D-77, D-83, D-94, D-199, D-390, D-405, D-406, D-413, D-429, D-448, D-483, D-562, D-950, D-951.
- D-438, D-437, D-468 and D-538: the binding sentences whole, the long lines of the rest cut at 1500 characters.
- Every guideline file of the touched parts was read whole (`coding.md`, `coding-balance-instrument.md`, `coding-python-script.md`, `testing.md`).
- The glossary: only its headings and the entries of the levels of tests. The part map: the entries of build-tools, balance-tools and test-helpers.
- The invariants: ten entries of the touched parts whole, the others by their *Part* line alone.

## Searches not found or unclear

none
