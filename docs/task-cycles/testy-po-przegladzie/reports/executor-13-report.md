# Report: executor-13 (slices 13 and 15)

**Status:** done with concerns. Both slices are made and their checks pass. The concern is a crash of the balance command that neither slice caused (see "Defect outside the slices").

## Slice 13: tests of the balance command on the smallest data

- Base: cc8946c91. Head: 0650a6921.
- Commits: dbf81de65 `test(balance): ...`, 0650a6921 `docs: :memo: name in D-483 and D-429 what no test holds`.
- Files: `tests/balance/threads.test.mjs` (+132 -19), `foundations/decisions.md` (+2 -2).

### What was made

- Three new tests in `tests/balance/threads.test.mjs`: the default thread number from a stubbed computer (parallelism 4 gives 3; 600 MB beyond the reserve gives 2); the warning and the line of `check-map` with `--jobs` above the budget; `sweep --out` run as a process, reading the file from disk.
- The computer is stubbed with `--import data:...` that replaces `os.availableParallelism` and `os.freemem` in the child process.
- The existing process test and the new ones share one helper, `commandRun`.

### Checks

Memory free before the first run: 15.8 GB.

| Command | Exit |
|---|---|
| `npm test -- tests/balance/threads.test.mjs` (13 pass), run again after the last edit of the slice | 0 |
| `npx prettier --check` and `npx eslint` on the test file | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |

Breaks, each in `balance/cli.mjs`, run with `node --test` on `threads.test.mjs`, then undone (`git diff --stat -- src scripts balance` printed nothing). The script is `reports/executor-13-breaks.py`.

| Break | Exit | Failure |
|---|---|---|
| `processors: 8` in place of `availableParallelism()` | 1 | default test: `counting on 7 threads`, expected 3 |
| `freeBytes: 100 * 1024 ** 3` in place of `freemem()` | 1 | default test: `counting on 19 threads`, expected 2; check-map test too (1 line, expected 2) |
| no thread lines for `check-map` | 1 | check-map test: line count |
| no warning for `check-map` | 1 | check-map test: 1 line, expected 2 |
| `main()` does not write the file | 1 | `--out` test: `the named file is on disk` |
| `runCheckMap` and `runProgression` pass `threads: 1` | 0 | all 13 pass; this is the part D-483 now names as unchecked |

The first run of the `processors: 8` break failed for another reason, exit 3221225477 of the command (the crash below). Three reruns, and a fourth with the final flags, failed on the assertion.

The default test runs `--seeds 1-200` with two programs, not the smallest data: with `--seeds 1-2` and one program and 3 threads the command crashed in 3 of 100 runs. With the final flags, 0 of 100 runs crashed on 2 threads and 0 of 100 on 3.

### Own-work check

Requirement: the case of the default number keeps its outcome with or without the cap of 8. Check: the test expects 3 and 2; after slice 15 it passes unchanged.

### Walk

None: this slice alters no behaviour a user sees, only tests and two *Verification* fields.

### Foundation entries (no mark: *Verification* only)

- `Foundation entries, row 6`, D-483. English: no invariant and no test checks that a mode counts on as many threads as its line names, or that free memory is read at the start. Polish: Żaden niezmiennik ani test nie sprawdza, że tryb liczy na tylu wątkach, ile podaje jego linia, ani że wolna pamięć jest czytana na starcie polecenia.
- `Foundation entries, row 7`, D-429. English: added that no invariant and no test checks that a command other than `progression`, run as a program, writes no file but those its flags name. Polish: Żaden niezmiennik ani test nie sprawdza, że polecenie inne niż `progression`, uruchomione jako program, nie zapisuje plików poza nazwanymi flagami.

## Slice 15: the default number of threads is at most 8

- Base: 0650a6921. Head: cbd2fa1e5.
- Commits: 3a21a6e05 `feat(balance): :sparkles: ...`, cbd2fa1e5 `docs: ...`.
- Files: `balance/threads.mjs` (+9 -3), `balance/cli.mjs` (+6 -5), `tests/balance/threads.test.mjs` (+16 -7), both copies of the skill `loop2-balance` (+7 -7 each), `foundations/decisions.md` (+3 -3).

### Checks

| Command | Exit |
|---|---|
| Test of the cap first: `node --test --test-name-pattern="by default a measurement" tests/balance/threads.test.mjs` (`threads: 19`, expected 8) | 1 |
| `npm test -- tests/balance/threads.test.mjs` after the code (13 pass) | 0 |
| Through `heavy.py`, one `npm test -- <file>` each: check-map, cli, fingerprint, gear, loop, measured-archetype, pieces, progression-archetype, saved-progression | 0 each |
| `cmp` of the two copies of the skill | 0 |
| `npx prettier --check` and `npx eslint` on `balance/threads.mjs`, `balance/cli.mjs` | 0 |
| `foundation_check.py` (0 errors) | 0 |

The other test files of `tests/balance/` were chosen by a search for `runCommand(`, `cli.mjs` and `balance/cli`. The full suite was not run (CI's).

Changed existing test: the first unit test of `threadPlan` expected 19 and 13 threads; it now expects 8 and has cases for the cap, a low parallelism and low memory. Cause: the requirement (task, point 9). The two `decision:` lines quoting D-483 follow its new first sentence.

### Own-work check

Requirement: at most 8 by default in both modes, `--jobs` above 8 as before. Check: the walk below.

### Walk

This computer (Windows 11, 20 logical processors, 16.8 GB free), terminal, from the worktree.

| Case | By what | Verdict |
|---|---|---|
| Help names the cap | `node balance/cli.mjs help` | pass |
| `progression` without `--jobs` counts on 8 | `npm run balance -- progression` on forestEdge, seeds 1-200 | pass |
| `progression --jobs 12` counts on 12, no warning | same | pass |
| `check-map` without `--jobs` counts on 8 and prints its table | `npm run balance -- check-map` on `example.json`, one program | pass |
| Side observation | - | nothing further |

Not checked: a full measurement of every map with the default of 8 (the task leaves it to the end of project 3).

### Foundation entry (`row 3`)

`Foundation entries, row 3`, D-483. English: the modes count by default on at most 8 threads, and `--jobs` sets any number as before. Polish: Pomiar map bierze domyślnie najwyżej 8 wątków, a `--jobs` ustawia dowolną liczbę jak dotąd.

*Rationale* names the one measurement (14 chunks a second on 8 threads, 13 on 19) and no longer says the default takes nearly the whole computer. *Rejected* gains "no cap on the default" (way c of question 2). Way b (change only after the full measurement) is left out as a way of timing, not of the product.

## Defect outside the slices

`node balance/cli.mjs progression` with 2 or more threads sometimes ends with exit 3221225477 (access violation) on Windows, Node v24.17.0, after its stderr lines and before any output on stdout. `balance/` code of the run was that of cc8946c91.

- `--maps forestEdge --seeds 1-2 --programs emptyProgram --jobs 3`: 3 of 100 runs.
- The same with `--programs forestBest,emptyProgram`: 1 of 100.
- `--jobs 2` and `--jobs 7` on the tiny data: 1 of 60 and 2 of 60.
- `--jobs 1`: 0 of 100. `--seeds 1-200`, two programs: 0 of 100 on 2 and on 3 threads.

Guess, not verified: `close()` in `balance/threads.mjs` terminates workers that are still loading. The probe is `reports/executor-13-crash-probe.py`.

The test that was there before, "the command writes on standard error the line of the threads it counts on...", runs `--seeds 1-2` with `--jobs 2`, so it can fail at random for this reason. It did not fail in my runs, so I added no entry to `tests/flaky-tests.md`.

## Adaptations and choices

- All new tests are in `threads.test.mjs`. `cli.test.mjs` and `check-map.test.mjs`, listed in slice 13's *Change*, are unchanged. Rejected: a process test in each, which would copy the spawn helper and make two files that `guidelines/testing.md` lists as unit tests start processes. Cost if wrong: the `--out` test sits in a file about threads.
- A constant `DEFAULT_THREADS_CAP` in `threads.mjs`, used by the help. Rejected: the literal 8 in two places.
- Skill, "Timing": "19 threads, the default" now reads "the default of that time"; the example line reads 8 threads.
- No pair of examples added to D-483. Rejected: a pair for the unchecked part, its boundary being clear.

## Other places that state what changed

Searched `git ls-files` (without `.the-way`, `.runs`) for "processors less", "parallelism", "less one", "whole computer", "default number", "--jobs", "by default on", "THREAD_BYTES", "procesor", "wątk". Changed: `balance/threads.mjs`, `balance/cli.mjs` (header and help), both skill copies ("Threads" and "Timing"), D-483, the tests. Left: the workflow's own `--jobs 4`, which is not the default of the command; past timings in the skill.

Repeat seen and not merged: `tests/balance/saved-progression.test.mjs` (`progression`, about line 35) spawns `balance/cli.mjs` much as `commandRun` in `threads.test.mjs` does. It differs in `cwd`, its time limit of 120 s and accepting a failed exit. The file is outside my *Change*.

## Other

- **Unread material:** none of the named passages; `tests/balance/cli.test.mjs` was read in part (it was not changed).
- **Searches not found or unclear:** none.
- **Reaches beyond the dispatch:** `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `task-cycle/skill/foundation_step.md`; the decisions template, skill, `read.md`, `decide_entry.md`, `way_of_working.md` (to write the entries); `tests/balance/saved-progression.test.mjs` (to see which test holds D-429 for `progression`); `tests/flaky-tests.md` (searched for the crash).
- **Working copies:** `.runs/executor-13/` under the worktree (scripts and logs), removed. The two scripts the report needs are copied to `reports/`.
