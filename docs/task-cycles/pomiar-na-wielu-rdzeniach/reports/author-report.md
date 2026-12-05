# Report of the one author — task `pomiar-na-wielu-rdzeniach`

**Status:** `done with concerns`

The one concern: the second acceptance criterion (the full `progression` at least 8 times faster than
on `main` at the fork point, on this computer) is not met against a base measured alone — 1330.5 s
against 220.6 s, 6.0 times — and by a measurement of the hardware no code can meet it on this
computer (section "The concern", below). Against the first base run, which ran beside two other
measurements of mine, it reads 8.1 times; that comparison is not fair and I do not count it as met.

## Commits

On `task/pomiar-na-wielu-rdzeniach`, from the fork point `4d28da905c078481ee6f51b88bc92d1b9442435f`:

1. `cbf08729` docs: D-483 and the invariant `balance-instrument-threads` (the foundation step).
2. `3cd785e0` feat: `progression` and `check-map` on worker threads, `--jobs`, the warning and the line of
   the threads; the measuring functions and `runCommand` give promises; tests, guidelines table, skill.
3. `caa9daf4` perf: the measurement on threads in pieces — the stock of a program, the map runs of 25
   seeds, the earning loops of 5 seeds — put together in the main thread in the order of the seeds.
4. `24a01fe8` perf: the measurement of a map with its opener's character takes the stocks of the
   opener's rows (same candidates, same practice); a stock piece goes before the waiting map runs.
5. `bb0f527a` docs: the skill's "Timing" with the times measured after the change.

## Files changed (added / removed lines, fork point to `bb0f527a`)

| File | + | − |
|---|---|---|
| `.agents/skills/loop2-balance/SKILL.md` | 59 | 15 |
| `.claude/skills/loop2-balance/SKILL.md` | 59 | 15 |
| `balance/check-map.mjs` | 37 | 24 |
| `balance/cli.mjs` | 78 | 30 |
| `balance/engine.mjs` | 7 | 2 |
| `balance/loop.mjs` | 8 | 3 |
| `balance/progression.mjs` | 136 | 91 |
| `balance/threads.mjs` (new) | 215 | 0 |
| `balance/worker.mjs` (new) | 21 | 0 |
| `foundations/decisions.md` | 13 | 0 |
| `foundations/invariants.md` | 10 | 0 |
| `guidelines/coding-balance-instrument.md` | 2 | 0 |
| `tests/balance/check-map.test.mjs` | 6 | 6 |
| `tests/balance/cli.test.mjs` | 88 | 71 |
| `tests/balance/gear.test.mjs` | 6 | 4 |
| `tests/balance/loop.test.mjs` | 2 | 2 |
| `tests/balance/pieces.test.mjs` | 2 | 2 |
| `tests/balance/progression-feed.test.mjs` | 16 | 13 |
| `tests/balance/progression.test.mjs` | 54 | 51 |
| `tests/balance/threads.test.mjs` (new) | 294 | 0 |

## The concern: the 8× threshold on this computer

- Measured with `bash timed.sh` (wall-clock seconds by `date` outside the instrument, on
  `node balance/cli.mjs` after the game was built; script kept in `reports/author-evidence/timed.sh`):

  | Run | Code | Threads | Seconds | What else ran |
  |---|---|---|---|---|
  | full `progression` | fork point | 1 | 1926.7 | my two other base runs (`check-map`, the wall comparison), and a node process of another session on one core (started 13:07) |
  | full `progression` | fork point | 1 | **1330.5** | only the node process of another session |
  | full `progression` | `caa9daf4` | 19 (default) | 237.6 | the process of another session |
  | full `progression` | `caa9daf4` | 19 (default) | 225.2 | the process of another session (run right after the lone base) |
  | full `progression` | `24a01fe8` (= `bb0f527a` in code) | 19 (default) | **220.6** | the process of another session |
  | `check-map` on `balance/overlays/example.json` | fork point | 1 | **501.1** | my two other base runs and the process of another session |
  | same | `caa9daf4` | 19 (default) | **58.6** | the process of another session |
  | wall comparison `--maps forestRavine --thing-program ravineClub` | fork point | 1 | 1627.5 | my two other base runs and the process of another session |
  | same | `caa9daf4` | 19 (default) | 209.4 | the process of another session |

  Free memory at the start of the runs: 14.86 to 15.1 GB; the default came to 19 threads every time
  (the cores less one), so the criterion's `--jobs 15` case did not apply.
- Ratios: full `progression` 1330.5 / 220.6 = **6.0×** against the lone base (8.1× against the
  loaded base of 1926.7 s); `check-map` 501.1 / 58.6 = **8.55×**, but that base ran beside two other
  measurements, so the fair ratio is lower; I did not rerun the `check-map` base alone.
- Why no code reaches 8× here: the processor is an Intel Core i7-12700H, 14 cores, 20 logical
  processors (6 performance cores with two threads each and 8 efficiency cores; read with
  `Get-CimInstance Win32_Processor`). One `node balance/cli.mjs sweep --map forestPack --program
  forestBest --seeds 1-4000` alone took 7.6 s; 19 copies of it started at once took 26.6 s, so 19
  independent copies of the same work give 19 × 7.6 / 26.6 = **5.4×** the work of one thread. The
  full `progression` on threads took 3856.8 s of processor time in 251.2 s of wall-clock time
  (`Start-Process … TotalProcessorTime`), 15.4 threads busy on average, against 1330.5 s of
  processor time alone: each thread works at about a third of the speed of one thread alone. The
  measured 6.0× is above that ceiling only because commit 4 removed duplicate work.
- Recommended answer (for the orchestrator to put before the human): accept 6.0× as the result on
  this computer, or restate the threshold as a share of what the computer gives (for example at least
  the work that 19 copies of one sweep give together, 5.4× here). I did not bend the code or the
  measurement toward 8×.

## Checks run

| Command | Exit |
|---|---|
| `npm test -- tests/balance/threads.test.mjs` with two breaks made for a moment (the worker skipped the first overlay; the rows of a map put back in the order their pieces ended) — the invariant's failing run | 1 (4 cases failed: the three cited `balance-instrument-threads`, with `deepEqual` differences and `no map threadsForest`, and the process case) |
| `npm test -- tests/balance/threads.test.mjs` after restoring the code | 0 |
| `npm test -- tests/balance/<each>.test.mjs` for all 13 files of `tests/balance/` on `24a01fe8` | 0 each |
| `npm test -- tests/invariants/test_balance_instrument_file_writes.py` | 0 |
| `npm test -- tests/invariants/test_balance_instrument_repeatability.py` | 0 |
| `npm test -- tests/invariants/test_cross_part_imports.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/quality/test_node_test_selection.py` | 0 |
| `npm test -- tests/quality/test_source_tool_scope.py` | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn) |
| `npx eslint balance tests/balance`, `npx prettier --check balance tests/balance` | 0 |

The first failing runs of the new test, before the code was right, were precondition failures of my
own (rows that did not differ on 4 seeds), fixed in the test, not in the code.

Not run: the full gate (`npm test` with no file), as the handoff binds; nothing else runs the tests
before the request but the cycle and CI.

## Own-work check

- Requirement most likely unmet: the 8× threshold. Check: the full runs above, base alone and after
  alone. Showed: 6.0×, unmet; see "The concern".
- Requirement: results identical to the character. Check: `cmp` of the outputs. Showed: the full
  `progression` identical to the fork point at 19 threads on `caa9daf4` and on `24a01fe8`, the lone
  base identical to the first base; `check-map` on `balance/overlays/example.json` identical; the wall
  comparison of Las — jar identical (on `caa9daf4`); `progression --maps forestDeep --seeds 1-100
  --jobs 1` on `24a01fe8` identical to the fork point (the reuse of the opener's stock changed the
  one-thread path too). The full `progression` at `--jobs 1` after the change was not run (about 22
  minutes); the cases of `tests/balance/` cover the one-thread path.
- The first after-run of the wall comparison ended with `ReferenceError: runSeeds is not defined`:
  I edited `balance/progression.mjs` while it ran. It was rerun on the finished code and is the one
  in the table.

## Walk through the running product

The change alters what a user sees in a terminal: a new flag, lines on standard error, the time.
Checked on Windows 11, Git Bash, in the worktree.

| Case | By what | Verdict |
|---|---|---|
| The default takes the cores less one where memory allows, and says so on standard error | the full runs above: stderr `balance: counting on 19 threads`, 15 GB free, 20 logical cores | pass |
| `--jobs` above the budget counts on N and warns with both numbers | `npm run --silent balance -- check-map --overlay balance/overlays/example.json --programs forestBest --jobs 60` | pass: warning `… more than the memory budget holds, 36 threads …`, then `counting on 60 threads` |
| `--jobs 0` and `--jobs` on `sweep` refused | `node balance/cli.mjs check-map … --jobs 0`, `sweep … --jobs 2` | pass: `--jobs: "0" is no whole number of 1 or more`, `--jobs is no flag of sweep`, exit 1 |
| `--out` writes the result alone; stdout empty; stderr the line and `wrote 1 file` | `npm run --silent balance -- progression --maps forestEdge --seeds 1-3 --jobs 2 --out …` | pass (0 bytes on stdout) |
| `help` lists `--jobs` for both commands | `npm run --silent balance -- help` | pass |
| Results identical, times | the table above | identity pass; time 8× fail on the fair base |
| side observation | — | a `--jobs 60` starts 60 workers even for one row of the check; the warning is what guards it |

Not checked: a run on a computer with less free memory than the reserve (the default of 1 thread is
held by the unit test only); `check-map` base alone.

## Foundation step

- **D-483 (decision), `row 1`.** EN: `progression` and `check-map` count by default on the smaller of
  the cores less one and (free memory at the start − 4 GB) / 300 MB, at least one; `--jobs N` sets
  exactly N, above that too, with a warning on standard error where N exceeds the memory budget; each
  writes one line with the number of threads on standard error. PL: Tryby `progression` i
  `check-map` liczą domyślnie na mniejszej z liczb: rdzenie minus jeden albo (wolna pamięć przy
  starcie minus 4 GB) / 300 MB, najmniej na jednym; `--jobs N` ustawia dokładnie N, także ponad tę
  liczbę, z ostrzeżeniem na wyjściu błędów, gdy N przekracza budżet pamięci; każdy wypisuje tam
  jedną linię z liczbą wątków. Section "Balance measurement", after D-477. Added beyond the row, for
  the orchestrator to weigh whether it makes the entry `the cycle's`: *Based on*
  `node-worker-threads` (the fact the choice of worker threads rests on), and the units "a GB counted
  as 1024³ bytes and a MB as 1024² bytes" in the binding sentence (the row says only GB and MB).
  *Rejected* holds the *Not chosen* of questions 1, 2, 3, 5 and 6; question 5 b's cost is one of the
  process (the cycle checking a threshold), so it reads `no cost to the product known`. Verification:
  the invariant and the clause `tests:`; no pair of examples (a process case holds the line on
  standard error).
- **`balance-instrument-threads` (invariant), `row 2`.** EN: the result of `progression` and
  `check-map` on standard output and in the file of `--out`, for the same flags, overlays and seeds,
  is the same to the character whatever number of threads they count on. PL: Wynik `progression` i
  `check-map` na wyjściu zwykłym i w pliku `--out`, dla tych samych flag, nakładek i ziaren, jest ten
  sam co do znaku przy każdej liczbie wątków. *Part* `simulation · balance-tools`: a change of the
  simulation that adds state kept between map runs in a module could make the result depend on the
  threads. *Derives from* D-483. Tests citing it: three cases of `tests/balance/threads.test.mjs`.

## Choices (with the way rejected and the cost if wrong)

1. **How the work is split** (question 1 carried to the cycle): a piece is the stock of one program
   on one map measurement, the map runs of up to 25 seeds, or the earning loops of up to 5 seeds of a
   row; within one map the programs, and the measurement with the opener's character, run side by
   side, and maps whose openers are measured run side by side too. Pieces inside one map survive
   change 6.1 c of task 14. Rejected: one piece per program and map (my first commit) — 237.6 s, the
   long programs of a stage left threads idle; the branches of the map tree alone — vanish after 6.1
   c. Cost if wrong: more messages between threads; the results are put together in seed order and
   the invariant's tests hold it.
2. **Overlays in the workers** (question 2): the main thread reads the overlay files once and hands
   the parsed overlays to each worker, which lays them in the same order before its first piece.
   Rejected: each worker reading the files again — a file changed between the reads would give
   another game. `progression` takes no `--overlay`, so it hands none.
3. **Asynchronous** (question 3): `measureProgression`, `runCommand` and `withOverlays` give promises;
   20 cases in `tests/balance/progression.test.mjs` and the cases that call `runCommand` in five other
   files now `await`, and their refusals use `assert.rejects`; helpers that lay an overlay around a
   measurement wait for it before restoring. The cause lies in the requirement (threads give results
   later). Rejected: keeping a synchronous copy of the orchestration beside an asynchronous one — two
   copies of the measurement to keep alike. Cost if wrong: a caller that lays an overlay and does not
   await reads restored data; the changed helpers show the pattern.
4. **Worker threads, not child processes**: data goes by structured clone, one process, no second
   start of Node per thread. Rejected: child processes — JSON over a channel and a process start per
   thread.
5. **`--jobs 1`**: the plain `measureProgram` and `measureRow` in the calling thread, no worker.
6. **Stock reuse** (commit 4): the measurement with the opener's character takes the stocks of the
   opener's own rows, which `programStock` would compute again from the same candidates, practice and
   gear; it changes the one-thread path too, checked identical on `forestDeep`, seeds 1-100. Rejected:
   computing them again — the same work twice.
7. **Threads from `main`**: `main` reads the cores and free memory once, writes the lines and passes
   `options.threads`; `runCommand` counts on one thread where it is not given, so tests calling it
   stay on one thread unless they say otherwise.
8. **The line of the threads on stderr is tested by running the command as a process** in
   `tests/balance/threads.test.mjs`, so D-483 needs no pair of examples. Rejected: a pair of
   examples — the entry would turn `the cycle's`.
9. **Size**: no function or file over the threshold of D-425 before or after (the size run reports
   0); no move was needed.
10. **Piece sizes are an option of `withThreads`** (`sizes`), so the test cuts a small measurement
   into pieces of two seeds.

No invariant test changed; the three new ones cite `balance-instrument-threads`. The tests that hold
sentences of D-428, D-429, D-438, D-448, D-468, D-477 by a line `decision:` changed only to `await`
the now asynchronous calls; their lines stand as they were.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/walkthrough.md` (the change alters a command in a terminal);
  `.the-way/elements/decisions/` and `.the-way/elements/invariants/` (`SKILL.md`, `template.md`,
  `skill/read.md`, `skill/decide_entry.md`, `skill/draft.md`, `skill/write.md`, `examples.md`) and
  `.the-way/elements/common/way_of_working.md`, `rules.md` — the foundation step sends there.
- The environment fact `node-worker-threads` (one line found by a search for "worker") — for *Based
  on* of D-483.
- `balance/engine.mjs`, `balance/loop.mjs` (the parts I changed), `tests/invariants/balance_source_scan.py`
  and `tests/invariants/test_balance_instrument_repeatability.py` (the names the scan forbids),
  `tests/balance/campaign.test.mjs` (how a test there starts a process).

## Working copies

- `.runs/author/base`, a worktree of the fork point with `.the-way` populated and `npm ci`: removed
  with `git worktree remove --force` and `git worktree prune`.
- `.runs/author/` (results, probe scripts, `asyncify.py`, logs): removed. The time files, the free
  memory read before each run and the two scripts stand in
  `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/author-evidence/`. The command of the probe of
  the hardware is quoted in "The concern".

## Other places that state what changed

Searched the repository (outside `.the-way`) for "one core", "5 minutes", "284", "1626", "1303",
"27 minutes", "--jobs", "on one thread", "counting on":

- `.claude/skills/loop2-balance/SKILL.md` and its copy: "Timing" and the step "about 5 minutes for
  one map" — changed.
- `balance/cli.mjs`: the usage text — changed.
- `guidelines/coding-balance-instrument.md`: the table of the kind — two rows added (D-437).
- `guidelines/testing.md`, recipe "integration test", *Files*: names no file of `tests/balance/`,
  though `tests/balance/threads.test.mjs` now starts the command as a process (as
  `tests/balance/campaign.test.mjs` already does) — named only, not changed.

## Unread material

- `.the-way/foundations/decisions.md` WAY-03: read up to the middle of its *Rationale* (an example).
- `.the-way/foundations/invariants.md`: of the six examples, read `instruction-file-imports`,
  `gate-exit-code`, `script-imports`; not `fingerprint-definition`, `return-step-record`,
  `cross-part-imports` of the-way.
- Otherwise none.

## Searches not found or unclear

- The task's *Context* says the computer has "20 rdzeni"; it has 14 cores and 20 logical processors,
  of which 8 are efficiency cores, which is what puts the 8× threshold out of reach here.
- The criterion compares with "the same measurement on `main`" but says nothing of what runs beside
  it; a base run beside two other measurements and one alone differ by 45 % (1926.7 s and 1330.5 s).
