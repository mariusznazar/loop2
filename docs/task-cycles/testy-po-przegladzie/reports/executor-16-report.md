# Report: executor-16

## Slice 16 — the four parts of CI end at about the same time

**Status:** done with concerns (the times are computed, only the run on GitHub measures them; the balance moves when test files are added).

**Base:** cbd2fa1e5. **Head:** 43baa054a.

**Files changed:** `scripts/test.py` (+9 -8), `README.md` (+1 -1).
**Commit:** 43baa054a `ci: :zap: deal the Node tests to all four parts of the gate so that they end at about the same time`. Not pushed.

Listed in the slice's *Change* and left unchanged: `tests/quality/test_test_gate.py` (it states nothing of the split) and `foundations/decisions.md` (D-950, D-951, D-413 state nothing that the new split makes false; no new decision).

### The split

`NODE_SHARES` 3 -> 7. Part 1: invariants + share 1. Part 2: `tests/quality` + shares 0, 6. Part 3: shares 2, 3. Part 4: the rest + shares 4, 5. The Python directories and the 4 machines are as before.

### Where the time goes today (run 52538937475)

| Part | Job | Test step | Of it | Setup (job - step) |
|---|---|---|---|---|
| 1 | 325 s | 249 s | invariants 248.7 s | 76 s |
| 2 | 483 s | 415 s | Node 249 s, `tests/quality` 163 s | 68 s |
| 3 | 926 s | 842 s | Node 837 s | 84 s |
| 4 | 254 s | 197 s | browser 54 s, agent_workflow 10 s, deploy 124 s | 57 s |

Node test seconds by file, attributed from the `✔ name (ms)` lines of `part2.log` and `part3.log` (the reporter names no file, so the match is by test name in the file's source; 98 of 9097 lines were placed with the file before them, about 2 s together). Sum of all Node tests: 2947 s, run in 3 processes at once.

The tests of the game's save (`tests/sim/carried-*.test.mjs`) take **1395 s of the 2947 s (47 %)**:

- 15 files `carried-fields-26` ... `carried-fields-40`, one test each, 53.0 to 84.2 s, together 1064 s (26: 59.2, 27: 76.6, 28: 80.5, 29: 53.0, 30: 72.5, 31: 84.2, 32: 53.4, 33: 75.0, 34: 78.0, 35: 55.6, 36: 79.9, 37: 77.4, 38: 55.8, 39: 81.5, 40: 81.3);
- `carried-fields.test.mjs` 76.6 s;
- `carried-save.test.mjs` 253.6 s, of it one test 253.3 s ("no value a document can hold, at any place of it, throws out of the carrying...");
- all the other `carried-*` files about 1.5 s.

Why, from the code: `observed()` in `tests/sim/carried-fields-fixture.mjs` takes out each place of each document in turn and carries the whole document again, so its cost grows with the number of places times the size of a document; each of the 15 per-version files does that for its frozen document and again for all the full documents of the current version under its version number. The long test of `carried-save` carries the whole document once for each hostile value at each place. Each new version of the save adds one more such file.

The next largest Node files are `tests/sim/furnace-long-slope` 139 s, `tests/balance/quick-progression` 124 s, `tests/balance/progression` 115 s and `tests/sim/saved-game` 111 s.

### Expected time of each new part

Model of the Node step: the files of a part in name order, each given to the first of 3 processes free, each file costing its test seconds plus 0.47 s to start. The 0.47 s and the 3 processes come from the run itself (`duration_ms` x 3 - sum of test times, over the number of files, gives 0.47 s in both parts). Check against the run: for today's split the model gives 250 s and 838 s, measured 249 s and 837 s.

Job = setup + Python of the part + 3 s build (where the part did not build before) + Node.

| Part | Node files | Test s | (test s + 0.47 x files) / 3 | Node wall | Job |
|---|---|---|---|---|---|
| 1 | 93 | 405 | 150 | 155 s | 76 + 249 + 3 + 155 = **483 s (8.1 min)** |
| 2 | 185 | 755 | 281 | 284 s | 68 + 163 + 3 + 284 = **518 s (8.6 min)** |
| 3 | 184 | 1178 | 421 | 422 s | 84 + 3 + 422 = **509 s (8.5 min)** |
| 4 | 184 | 609 | 232 | 234 s | 57 + 197 + 234 = **488 s (8.1 min)** (the build is in the 197 s) |

Longest part: 926 s (15.4 min) -> 518 s (8.6 min).

Limits of these numbers:

- Runners differ. Test steps of five runs: part 1 204 to 320 s, part 2 377 to 523 s, part 3 570 to 842 s, part 4 197 to 275 s (runs 52538937475, 52545003358, 52537273099, 52502523402, 52485737507; their trees differ too).
- The test times are those of the tree of that run; this branch adds tests (`carried-save`, `carried-team` and view tests among them), so expect somewhat more.
- The files are dealt by their place in name order, so a new file moves every file after it to another share. In the model, 10 new empty files at random places give a longest part of 594 s median, 649 s at the 90th percentile, 683 s worst of 200 trials; the old split gives 842 / 917 / 949 s under the same trial. **The expected 8.6 min therefore holds for the present list of files; after a merge of `main` that adds test files it may be about 10 min.**

### What more it would take (nothing of it made)

- A balance that new files do not move: deal by something stable of each file, or cut the long save tests so that no single file weighs much (`carried-save`'s 254 s test into several files; the 15 per-version files sharing the pass over the current documents, or cut down). Both change how files are dealt beyond `PARTS` and the shares, or change tests.
- Less total time: the save tests above are the one large lever; 4 machines is the limit of D-950.

### Checks

| Command | Exit |
|---|---|
| script over `scripts/test.py`: files of each part (131, 202, 184, 219), 736 named, 736 distinct, none twice, none missing, every `*.test.mjs` on disk named, shares 0-6 used once each | 0 |
| `npm test -- tests/quality/test_test_gate.py` (16 tests) | 0 |
| `npm test -- tests/quality/test_gate_parts.py` (7) | 0 |
| `npm test -- tests/quality/test_invariant_processes.py` (10) | 0 |
| `npm test -- tests/quality/test_ci_workflow.py` (14) | 0 |
| `npm test -- tests/quality/test_node_test_selection.py` (1) | 0 |
| `npm test -- tests/quality/test_source_tool_scope.py` (4) | 0 |
| `npm test -- tests/invariants/test_python_script_rules.py` (2) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors, after `git add`) | 0 |
| `ruff check` and `ruff format --check` on `scripts/test.py` | 0 |

Test files ran one at a time through the queue `heavy.py`, with the process bound to 3 processors (so `node --test` takes 2 processes) and `LOOP2_INVARIANT_PROCESSES=2`. The memory check before the tests gave 16.8 GB free, above the 5 GB floor.

Not run: the full gate (the handoff forbids it); the time of the parts, which only the run on GitHub of the request measures. No test written first: the change is a setting of the split, held by the existing `gate-parts` tests. No invariant's test changed.

**Own-work check.** Requirement most likely not met: "the longest part takes about 8 to 9 minutes". It cannot be measured here; the check was the model against the measured run (250/838 s against 249/837 s), and then its figure for the new split, 518 s. The trial with added files shows where it would fail (above).

**Walk:** the change alters no behaviour a user sees in the running product; it changes only which test files each CI machine runs.

### Choices

- 7 shares (the way rejected: 10 shares, computed longest 503 s, 15 s less for a finer and no sturdier split; 3 shares as today with shares moved, at best 616 s).
- Part 1 takes a share of the Node tests, so the invariants no longer run alone in it (rejected: part 1 alone, best found longest 562 s = 9.4 min, outside the goal). Cost if wrong: a failing Node test of part 1 hides the result of its invariants until mended (D-405, D-406), and `--part 1` run locally is no longer the invariants alone; `scripts/test.py` and `README.md` now say so.
- Among the assignments of 7 shares, one in which each of parts 1 to 3 takes one of shares 0, 1 and 2 (longest 518 s; without this 510 s): `tests/quality/test_gate_parts.py` builds a repository of 3 Node files and expects each part with Node shares to hold one, and that file is not in the slice's *Change*. Cost if wrong: 8 s.

### Other places that state what changed

Searched: `--part`, `PARTS`, `NODE_SHARES`/`node_shares`, "part 1"-"part 4", "część 1", "stands alone", "runs ... alone", "shares of the Node". Found and changed: the docstring of `scripts/test.py` ("runs them alone"), the comment over `PARTS`, `README.md` line 103 ("runs that directory alone"). Read and still true: `.github/workflows/tests.yml` (lines 3-7), `guidelines/testing.md` "Test files in the gate", D-77, D-406, D-950, D-951. The other hits of "stands alone" concern the screens of the game.

Repeats taken over: none.

### Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md` (the method's row for a slice names it).
- `tests/quality/test_gate_parts.py`, whole: it holds the split's invariant `gate-parts`.
- `tests/sim/carried-fields*.mjs` and `carried-save.test.mjs`, the passages of `observed` and `sweep`, and test names of the Node test files: to say where the time of the save tests comes from.
- `gh run list` and `gh run view` of the five runs named above.

### Working copies

`.runs/executor-16/` held three scripts, a test runner and two logs; removed. The three scripts of the computation are kept as `reports/executor-16-per_file.py`, `-plan_split.py`, `-search.py` (run from the worktree root: `python -B .runs/task-cycles/testy-po-przegladzie/reports/executor-16-search.py`, about 10 s, reads `.runs/orch/ci/`). A `scripts/__pycache__/` that my file-count check made was removed. No remainder.

**Unread material:** none. (`foundations/decisions.md` read at lines 1750-1944, which holds D-413, D-950 and D-951 whole.)

**Searches not found or unclear:**

- The slice's *Change* names `tests/quality/test_test_gate.py`, but the tests of the split stand in `tests/quality/test_gate_parts.py`.
- The CI log names no test file for a test's time, so times by file rest on matching test names.
