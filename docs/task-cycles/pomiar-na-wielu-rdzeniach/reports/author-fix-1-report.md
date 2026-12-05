# Report of the fix 1 — task `pomiar-na-wielu-rdzeniach`

**Status:** `done with concerns`

The six Minor findings are fixed. I-1 is contested with measurements: the 8× threshold is out of
reach on this computer, as the review's own probe shows, and the time does not go where removing
idle time or tuning the heap could recover it. The fixed head measures 5.8× for the full
`progression` and 5.1× for `check-map` against the base times measured alone.

## Commits (from the reviewed head `bb0f527ade42f156252767ab465e66159444dd94`)

1. `3edbaa97` docs: D-483 counts the logical processors the operating system reports, less one; its
   rationale names 20 logical processors (M-1).
2. `ebd0ae2f` fix: a worker's answer after the pool failed settles nothing (M-3); the warning and the
   help take the reserve and a thread's memory from their constants (M-5); a case of `check-map` on
   two threads with two overlays (M-4); the threads test among the integration tests (M-6); the
   parameter `cores` renamed `processors` (M-1).
3. `ce276c93` docs: the skill's "Timing" from the fixed head's times and the base times measured
   alone (M-2).

## Files changed (added / removed lines, `bb0f527a` to `ce276c93`)

| File | + | − |
|---|---|---|
| `.agents/skills/loop2-balance/SKILL.md` | 15 | 15 |
| `.claude/skills/loop2-balance/SKILL.md` | 15 | 15 |
| `balance/cli.mjs` | 11 | 6 |
| `balance/threads.mjs` | 10 | 6 |
| `foundations/decisions.md` | 3 | 3 |
| `guidelines/testing.md` | 2 | 2 |
| `tests/balance/threads.test.mjs` | 110 | 32 |

## Findings

### I-1 — contested, with measurements

Where the time of the current code goes, measured on 2026-12-05 on this computer, with the evidence
in `reports/author-fix-1-evidence/`:

- **Thread profiles** (`node --cpu-prof --cpu-prof-dir=…`, one profile per thread, summed by
  `shares.mjs`, output in `profile-shares.txt`). The sampled time of each worker is split into the
  time V8 marks as garbage collector, idle, program, and the rest:
  - `check-map` on `balance/overlays/example.json`, 19 workers: code 1057.4 s, garbage collector
    32.9 s (3.0 % of busy time), idle 11.7 s in total over 19 workers.
  - full `progression`, 19 workers: code 5017.9 s, garbage collector 72.1 s (1.4 %), idle 36.7 s in
    total over 19 workers.
  - The workers wait almost never: about 0.6 s (`check-map`) and 1.9 s (`progression`) each. The pool
    is full all through both measurements, so a different split or order of the work frees no thread
    time. The garbage collector's time in the threads is small. The collection V8 does on its own
    helper threads is not in these samples; it is inside the processor time below.
- **Processor time** (`measure.ps1`, `TotalProcessorTime` of the process with all its threads):

  | Run (fixed head `ebd0ae2f`, 19 threads) | Wall s | Processor s | Peak working set MB | File |
  |---|---|---|---|---|
  | full `progression` | 230.3 | 3824.6 | 3295 | `head-full.time` |
  | `check-map` example overlay | 55.8 | 963.5 | 1818 | `head-checkmap.time` |
  | wall comparison Las — jar | 190.5 | 3190.4 | 3362 | `head-thing.time` |
  | `progression --maps forest --seeds 1-100` | 9.1 | 151.7 | 1172 | `head-forest100.time` |

  The base on one thread needs 1330.5 s for the full `progression` and 283.5 s for `check-map`. On
  threads the same work takes 3824.6 s and 963.5 s of processor time, 2.9 and 3.4 times as much,
  while the pool is never idle. Each thread works at about a third of the speed of a thread alone.
  This matches the review's probe of independent processes (`review-whole-evidence/probe.txt`: 19
  copies of one sweep take 3.3 times as long as one, 5.7× the work of one).
- **Settings of a worker's heap** (`check-map`, 19 threads, the commit under review, one run each):
  - default: 53.1 s (`cm-semi-default.time`);
  - `node --max-semi-space-size=64`: 54.8 s (`cm-semi-64.time`);
  - `resourceLimits: { maxYoungGenerationSizeMb: 64 }` in the `Worker` options: 58.3 s
    (`cm-young-64.time`);
  - the same at 192: 54.4 s (`cm-young-192.time`).

  None is faster than the default. The probe of the young generation was a temporary edit of
  `balance/threads.mjs`, removed before any commit: beside `workerData: { overlays }`, the option
  `resourceLimits: process.env.PROBE_YOUNG ? { maxYoungGenerationSizeMb: Number(process.env.PROBE_YOUNG) } : undefined`,
  run as `PROBE_YOUNG=64 powershell -File measure.ps1 cm-young-64 <evidence> balance/cli.mjs check-map --overlay balance/overlays/example.json`.
- **Ratios on the fixed head:**
  - `progression`: 1330.5 / 230.3 = **5.8×**. This run is 230.3 s; my earlier run of the same
    measuring code was 220.6 s. `git diff 24a01fe8 ebd0ae2f -- balance` touches only `cli.mjs` and
    `threads.mjs`, in the text of the help and the warning, the parameter's name and the handler of a
    late answer, so the difference is the computer's spread from run to run.
  - `check-map`: 283.5 / 55.8 = **5.1×**.
  - Both stay under 8×.
- **Memory:** a peak of 3295 to 3362 MB over 19 threads, about 175 MB a thread, within the 300 MB of
  D-483. The default number of threads is unchanged: 19 here, at 14.6 GB free.
- **Results:** identical to the fork point, checked again on the fixed head: `check-map` on the
  example overlay (`cmp` against a base run in a fresh worktree of the fork point) and
  `progression --maps forestDeep --seeds 1-100`. The full `progression` and the wall comparison were
  last compared to the character on `24a01fe8` (first report). The code that measures has not
  changed since (the diff above).

What is left: only less work could take the ratio further — work the measurement repeats, as the
review says. I found none that keeps the results identical beyond the stock reuse of `24a01fe8`:

- `check-map` repeats nothing between its rows;
- in `progression`, the two measurements of a map, from its own chain and from its opener's
  character, are both asked by D-448.

So the criterion stays out of reach on this computer, with the numbers above: 5.8× and 5.1×. What
to put before the human stays as the first report recommended: accept these figures, or restate the
threshold as a share of what this computer gives (5.7× for 19 copies of one sweep).

### M-1 — fixed

- D-483's binding sentence now reads "the computer's logical processors, as the operating system
  reports them, less one". Its *Verification* reads "logical processors" in place of "cores", and
  its rationale reads "20 logical processors".
- The code follows: `threadPlan({ jobs, processors, freeBytes })`, the comments of
  `balance/threads.mjs` and `balance/cli.mjs`, and the help.
- The skill's "Threads" section reads "the computer's logical processors, as the operating system
  reports them, less one".
- The test of the default changed its name and its argument (`processors:`) only; its `decision:`
  line quotes the start of the first sentence, which did not change.
- Check: `python -B .the-way/elements/common/foundation_check.py`, exit 0, 0 errors.

### M-2 — fixed

- "Timing" in both copies of the skill now gives the fixed head's times, each standing in
  `author-fix-1-evidence/*.time` with its standard error: 56 s, 230 s, 191 s and 9 s.
- Beside them stand the base times measured alone: `check-map` 284 s
  (`review-whole-evidence/base-checkmap.time`) and the full `progression` 1331 s
  (`author-evidence/base-alone-progression-full.time`).
- The wall comparison has no base time measured alone, so it stands without a figure before the
  change.
- The ceiling is now the review's probe, 3.3 times as long and 5.7×.

### M-3 — fixed

- In `balance/threads.mjs` the message handler returns where `busy` holds no piece for the worker,
  so a worker that answers after the pool failed settles nothing and throws nothing.
- Not probed, as the review says: no input of the instrument makes a worker fail outside a piece.

### M-4 — fixed

- New case in `tests/balance/threads.test.mjs`, citing `balance-instrument-threads`: the command
  `check-map` through `runCommand` with two overlay files, on one thread and on two, the tables equal.
  The first file adds a copy of Skraj lasu with a shorter streak; the second sets that map's air to
  5 °C. A precondition, on few seeds in the main thread, shows that the second overlay changes the row.
- Seen failing by three breaks of `balance/worker.mjs`, each made for a moment and restored:
  - dropping the first overlay: exit 1, `no map threadsEdge` (`t-break-drop.log`);
  - dropping the last overlay: exit 1, the tables differ (`t-break-droplast.log`);
  - laying the overlays in reverse: exit 1, the tables differ (`t-break-order.log`).
- After restoring: `npm test -- tests/balance/threads.test.mjs`, exit 0, 10 pass.
- The case adds about 15 s to the gate, since `check-map` takes no seeds through the command.

### M-5 — fixed

- `balance/threads.mjs` exports `BUDGET_TEXT`, made from `MEMORY_RESERVE_BYTES` and `THREAD_BYTES`
  ("4 GB, at 300 MB a thread"). The warning and the help of `balance/cli.mjs` take it.
- The warning's words changed from "less 4 GB, 300 MB a thread" to "less 4 GB, at 300 MB a thread".
  The expected literal in the test and the example in the skill changed with it.

### M-6 — fixed

`guidelines/testing.md`: the unit-test recipe's *Files* now leaves out
`tests/balance/threads.test.mjs` with the two files that start processes, and the integration
recipe's *Files* names it: "uruchamia polecenie przyrządu balansu jako proces potomny, `spawnSync`,
i wątki robocze".

## Checks run

| Command | Exit |
|---|---|
| `npm test -- tests/balance/<each>.test.mjs`, all 13 files, on `ebd0ae2f` | 0 each |
| `npm test -- tests/balance/threads.test.mjs`, with each of the three breaks of M-4 | 1 each, as described above |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` (after `ce276c93`) | 0 |
| `npm test -- tests/invariants/test_balance_instrument_file_writes.py` | 0 |
| `npm test -- tests/invariants/test_balance_instrument_repeatability.py` | 0 |
| `npm test -- tests/invariants/test_cross_part_imports.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `npm test -- tests/quality/test_node_test_selection.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn) |
| `npx eslint balance tests/balance`; Prettier on the changed files | 0 |

- The first run of the new M-4 case failed on its own precondition: a copy of the sample map at
  30 °C still died of cold on every seed, so the second overlay changed nothing. I fixed the case,
  not the code.
- Not run: the full gate, as the handoff binds.
- Not rerun on the fixed head: a full `progression` against the fork point to the character. The
  code that measures has not changed since `24a01fe8`, where it was identical.

## Defects left uncorrected

`tests/balance/campaign.test.mjs` starts a process too, and is not named among the integration tests.
This is the review's O-1, outside the task; I did not change it.

## Other places that state what changed

- "cores": searched `balance/`, the skill, the guidelines and the foundation for the word. Changed
  the places in `balance/threads.mjs`, `balance/cli.mjs`, D-483 and the skill. `foundations/decisions.md:1490`
  (another decision's "20 cores") is about another measurement and stays.
- "less 4 GB, 300 MB a thread": in the test and in both copies of the skill; all changed.

## Working copies

- `.runs/author/base`, a worktree of the fork point with `.the-way` and `npm ci`, made again for
  the identity checks: removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/author/` (profiles, probe outputs, the temporary backups of `balance/threads.mjs` and
  `balance/worker.mjs`): removed.
- Kept in `reports/author-fix-1-evidence/`: the time and standard-error files of every timed run in
  this report, `profile-shares.txt`, the logs of the three breaks, `shares.mjs` and `measure.ps1`.

## Unread material

The review's report `reports/review-whole-report.md`: I read the findings file and the evidence
files I cite, not the report itself.

## Searches not found or unclear

none
