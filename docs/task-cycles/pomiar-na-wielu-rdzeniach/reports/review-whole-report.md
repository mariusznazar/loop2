FAIL bb0f527ade42f156252767ab465e66159444dd94

# Review of the whole change — task `pomiar-na-wielu-rdzeniach`

Range `4d28da905c078481ee6f51b88bc92d1b9442435f..bb0f527ade42f156252767ab465e66159444dd94`, five commits
(`cbf08729`, `3cd785e0`, `caa9daf4`, `24a01fe8`, `bb0f527a`), one author, no plan, no spec, no slice
review. `git rev-parse HEAD` in the reviewed worktree is the head given.

Summary: the change does what the task asks of its behaviour — the results stay the same to the
character on one thread and on many (checked again by me on base and head, below), `--jobs`, the
warning, the line of the threads, the skill and the gate test are there — but the second acceptance
criterion is not met, for `progression` and still more for `check-map`, and no change of the code in
the task's scope can meet it on this computer. That needs the human's decision on the criterion; it is
the one blocking finding.

## Findings

### Important

**I-1. The second acceptance criterion (at least 8 times faster than `main` at the fork point) is not met: `progression` 6.0 times, `check-map` 4.8 times.**

- Place: the change as a whole — `balance/threads.mjs`, `balance/progression.mjs`, `balance/cli.mjs`;
  the criterion in the task, *Acceptance criteria*, second bullet, and *Questions to settle* 4.
- What is wrong: the task requires the full `progression` with the default threads to take at least 8
  times less than the same command on `main` at the fork point, on the same computer, and the same
  threshold for `check-map` on one overlay. Measured:
  - full `progression`: head at 19 threads (the default here) 220.7 s in my run
    (`review-whole-evidence/head-full.time`), 220.6 s in the author's; base alone 1330.5 s (the
    author's lone run, `author-evidence/base-alone-progression-full.time`; I did not repeat the 22-minute
    base run). Ratio 6.0.
  - `check-map --overlay balance/overlays/example.json`: base alone, one thread, 283.5 s
    (`review-whole-evidence/base-checkmap.time`, nothing else of mine running); head, 19 threads,
    59.3 s (`head-checkmap.time`). Ratio **4.8**. The author's report gives 8.55 from a base run of
    501.1 s made beside two other measurements and says the fair ratio is lower without measuring it;
    alone it is 4.8, far under the threshold. The skill's former Timing gave 284 s for this very check,
    which agrees with my run.
- Why it matters: it is a requirement of the task, the one by which the human was to know that the
  hour per request is gone; a review cannot pass an unmet acceptance criterion.
- What a fix can and cannot do, verified: the processor is an i7-12700H (6 performance cores with two
  threads, 8 efficiency cores, 20 logical processors). My probe, one `sweep --map forestPack --program
  forestBest --seeds 1-4000` alone and N copies started at once (`review-whole-evidence/probe.sh`,
  `probe.txt`): 1 copy 7.7 s, 8 copies 14.9 s, 14 copies 20.4 s, 19 copies 25.7 s — 19 independent
  copies give 19 × 7.7 / 25.7 = **5.7 times** the work of one. So no division of work on threads
  reaches 8 times here; the author's 6.0 is above that ceiling only through the removal of duplicate
  work in `24a01fe8`. The author's claim "no code can meet it" is too broad: further removal of
  repeated work could in principle add more, but that is optimisation outside what the task asks
  (threads, results unchanged), and the 1.4 times still missing would have to come from it. The
  author's recommended answer — accept 6.0 on this computer, or restate the threshold as a share of
  what the computer gives — is a decision for the human; for `check-map` the number to put before the
  human is 4.8, not 8.55.
- Evidence: the timing files and probe named above in
  `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/review-whole-evidence/`.
- Contradiction: no

### Minor (all within the task)

**M-1. `foundations/decisions.md:13373` (D-483) says "the computer's cores less one", while the code counts logical processors; its rationale (`foundations/decisions.md:13381`) says the computer has "20 cores".**
`balance/cli.mjs` passes `availableParallelism()` as `cores`, which is the number of logical processors
(20 here); the computer has 14 cores, as the author's own report says ("it has 14 cores and 20 logical
processors"). Read as cores, the sentence gives 13 threads here, the code gives 19. The skill says
"20 logical cores" (`.claude/skills/loop2-balance/SKILL.md:370`), so a reader of the skill gets it
right, and the task's own row used "rdzenie" for the same 20, so the code follows the human's intent;
it is Minor because of that, but the decision is the binding text and the author knew the word is
ambiguous on this very computer. Fix: "the computer's logical processors, as the operating system
reports them, less one", and "20 logical processors" in the rationale.

**M-2. The skill's Timing compares the after-time of `check-map` with a loaded before-time: `.claude/skills/loop2-balance/SKILL.md:378` (and its copy) "took 59 seconds; on one thread, before the change, it took 501 seconds, with two other measurements beside it".**
The figure replaces the former fair 284 s of the same check; a reader takes the speed-up for about 8.5
times where it is 4.8 (I-1). The qualifier is there, but the number the reader compares with is the
wrong one; give the lone time, 284 s (my 283.5 s, the former skill's 284 s). Also: the 209 s of the
comparison of Las — jar (`SKILL.md:383`) and the 59 s of `check-map` stand in no file the author kept
(`author-evidence/after-checkmap-example.time` holds 63.7 s and `after-thing-ravine.time` a run that
ended with exit 1); my run confirms 59 s for `check-map`, the 209 s stays unverified and was measured
on `caa9daf4`, before `24a01fe8` changed that path.

**M-3. A worker that fails outside a piece turns the next answer of another worker into a TypeError that can hide the cause: `balance/threads.mjs:103` and `:109-110`.**
`fail` empties `busy`, but the other workers stay running until `close()` ends them, which happens only
after the rejection has travelled up through `work`. A worker that answers in between reaches
`const piece = busy.get(worker)` with `undefined`, and `piece.resolve(...)` throws inside the event
listener — an uncaught exception that can end the process with "Cannot read properties of undefined"
in place of the error that made the worker fail (for example a worker out of memory, which the memory
rule of D-483 makes the likely case). The process still ends with a failure, so nothing passes
silently; the fix is one line (ignore an answer with no piece). Found by reading; not probed, since
no input of the instrument makes a worker fail outside a piece.

**M-4. The overlays of `check-map` reach the workers through a line no test holds: `balance/cli.mjs:515`, and the worker lays them in order at `balance/worker.mjs:11` with only one overlay ever tested.**
Probe: with `balance/cli.mjs:515` changed to hand the workers `overlays.slice(1)`
(`review-whole-evidence/probe-overlays.diff`), `tests/balance/threads.test.mjs` (9 pass),
`tests/balance/check-map.test.mjs` (8 pass) and `tests/balance/cli.test.mjs` (31 pass) all pass
(`probe-overlays-tests.txt`); only a real run fails, loudly, with `Error: run: no map sampleMap`
(`probe-cm.err`). The invariant's check-map case calls `withThreads` directly with an overlay object
(`tests/balance/threads.test.mjs:236`), and the cli tests run `check-map` on one thread. The loud
failure makes the common break visible, so Minor; a silent difference needs two overlays, one of them
dropped or laid in another order in the workers, which no test has. A case of the command on two
threads with two overlays, one changing numbers that the other's map reads, would hold both.

**M-5. The reserve and the size of a thread stand as text beside the constants that hold them: `balance/threads.mjs:72` ("less 4 GB, 300 MB a thread") and `balance/cli.mjs:136-137` (usage), while `MEMORY_RESERVE_BYTES` and `THREAD_BYTES` hold the numbers.**
`guidelines/coding-balance-instrument.md`, rule "Jedno miejsce wspólnej rzeczy": a constant changed in
one place leaves the warning and the help saying the old number. Derive the text from the constants.

**M-6. `tests/balance/threads.test.mjs` starts a process (case at its line 94, `spawnSync`), so it is an integration test by D-81, but `guidelines/testing.md:375` counts every `tests/balance/*.test.mjs` as a unit test and the integration recipe's *Files* (`guidelines/testing.md:387`) does not name it.**
The author named the gap and left it; it is one line of the recipe, within the change that adds the
test. (`tests/balance/campaign.test.mjs`, which already started a process before the change, is the
same gap outside the task — O-1.)

### Out of scope

**O-1. `tests/balance/campaign.test.mjs` starts a process and is not named in the integration recipe of `guidelines/testing.md:387`** — the gap stood before the change; outside the task, Minor.

## Declined to judge

- The other modes of the instrument (`sweep`, `trace`, `loop`, `campaign`, `programs`) staying on one
  thread — the task's *Out of scope*.
- How the measured character and the candidates of the stock will be built after change 6.1 c of task
  14 — the task's *Out of scope*; I judged only that the division of work survives it, as the task's
  *Context* asks.
- Further removal of repeated work in `progression` to reach 8 times — optimisation beyond the task's
  requirement; named under I-1 only as the one way the threshold could still be reached.

## Against the task, item by item

- To do 1 (`progression` and `--thing-program` on threads, result identical): met. My checks, base at
  the fork point against head: `progression --seeds 1-100` (all maps, all programs) identical at
  `--jobs 1` and at 19 threads; `progression --maps forestRavine --thing-program ravineClub --seeds
  1-100` identical at `--jobs 1` and at 19 threads (`cmp`, exit 0 each). The full 500-seed run I timed
  on the head but did not compare with a base run of my own; the author reports it identical.
- To do 2 (`check-map` on threads with the overlays laid in each): met; `check-map --overlay
  balance/overlays/example.json` base and head at 19 threads identical (`cmp`). See M-4 for the test
  gap.
- To do 3 (default, `--jobs N`, warning): met; `threadPlan` and `threadLines` follow D-483 and the task
  (floor, at least one, `--jobs` above the budget with the warning naming both numbers).
- To do 4 (one line on standard error, output unchanged): met; seen in each of my runs
  (`*.err`: "balance: counting on 1 thread" / "19 threads"), outputs identical to base.
- To do 5 (skill, both copies byte-identical, `--jobs`, warning, line, default rule, `--jobs` by hand
  beside the gate, Timing after the change): met (`cmp` of the copies, exit 0); see M-2 on the figures.
  "progression --maps forest on seeds 1-100 took about 8 seconds" — mine 9.2 s, agrees.
- To do 6 (fixed small test in the gate, `--jobs 1` against several): met by
  `tests/balance/threads.test.mjs`, three cases citing `balance-instrument-threads` (progression of
  three maps with a wall's comparison, the progression command, the map check with an overlay).
- Acceptance 1 (identity): met as above. Acceptance 2 (8 times): not met — I-1. Acceptance 3 (the test
  passes in the gate): the file passes alone (my run, 9 pass); the full gate not run (handoff).
- Settlements to record: row 1 → D-483, says what the code does (but M-1); row 2 → invariant
  `balance-instrument-threads`, Method test, three cases cite it. No invariant test changed. The tests
  holding D-428, D-429, D-438, D-448, D-468, D-477 changed only to `await` the asynchronous calls and
  `assert.throws` to `assert.rejects`; no expectation changed, so nothing was weakened.
- The stock reuse of `24a01fe8` (the measurement with the opener's character takes the stocks of the
  opener's rows): `stockFor` takes only the take list, the candidates, the practice and the gear, and
  `withOpenerOf` builds the candidates from the same summaries and the same `practiceIn` the opener was
  measured with, so the stock is the same value; confirmed by the identical outputs above, which cover
  every comparison with an opener.
- D-483's extras beyond the row (the units 1024³ / 1024², *Based on* `node-worker-threads`) agree with
  the code (`MEMORY_RESERVE_BYTES`, `THREAD_BYTES`) and with the environment fact.
- Reserved choices: worker threads of Node.js are a built-in module of the runtime the instrument
  already uses; the task's *Context* leaves the choice to the cycle. No reserved choice taken.
- Trust boundary: none touched (`balance-tools` has none); no operation that cannot be undone.
- Invariants of the part: `balance-instrument-repeatability` — `freemem` and `availableParallelism`
  are read in `balance/cli.mjs`, no clock and no random draw; `balance-instrument-file-writes` — no new
  writer, the worker writes no file; `cross-part-imports` — the new files import the instrument and
  the built simulation only (the author's runs of these tests pass; I did not repeat them).
- Code that passes a test without meeting its requirement: none found.
- The author's own-work check names the weakest requirement (the threshold) and its check caught it
  unmet; correct, except the `check-map` ratio, which it reported on an unfair base (I-1).
- The author's walk: the change alters what a user sees in a terminal, and its cases follow from the
  task's requirements; the cases it left unchecked give reasons.

## Structure of the code

- `python -B .the-way/task-cycle/change_file_sizes.py <base> <head>` (reviewed worktree): exit 0;
  `balance/progression.mjs` 879 → 924 lines, `balance/cli.mjs` 678 → 726, new `balance/threads.mjs`
  215 and `balance/worker.mjs` 21, `tests/balance/threads.test.mjs` 294 (`review-whole-evidence/sizes.txt`).
- Lines of code without comments and blank lines (ESLint `max-lines`): `balance/progression.mjs` 649 →
  673, `balance/cli.mjs` 568 → 602, `balance/threads.mjs` 147 — all under the file threshold of 800;
  the longest function touched, `measureProgression`, 69 → 67 lines.
- `npm test -- tests/quality/test_function_and_file_size.py` in a worktree of the base and one of the
  head: exit 0 both (the invariant is not marked violated), nothing over a threshold before or after.
- No code left without a user: `sweep` and `loopBalance` keep their callers (`balance/cli.mjs`,
  `balance/loop.mjs`), `withFeedMaps` in `tests/balance/progression-feed.test.mjs` keeps two. Names
  still true.

## Checks run

| Check | Where | Result |
|---|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` | reviewed worktree, head | exit 0; 0 error, 0 warn, 122 info |
| `python -B .the-way/elements/common/foundation_check.py` | reviewed worktree | exit 0; 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py 4d28da90… bb0f527a…` | reviewed worktree | exit 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | worktree of base / of head | exit 0 / exit 0 |
| `npx eslint --no-config-lookup` with only `max-lines` / `max-lines-per-function` at low limits, to read the counts | base / head worktrees | counts above |
| `bash timed.sh … progression --seeds 1-100` base, `… --jobs 1` head, and the same for `--maps forestRavine --thing-program ravineClub`, four side by side | base / head | exit 0 each; outputs identical by `cmp` (`phaseA.sh`) |
| `check-map --overlay balance/overlays/example.json` base alone, then head default | base / head | 283.5 s / 59.3 s, outputs identical |
| `progression --seeds 1-100` and the Las — jar comparison on seeds 1-100, head default | head | 76.7 s / 72.2 s, identical to base |
| `progression --maps forest --seeds 1-100`, head default | head | 9.2 s |
| full `progression`, head default (19 threads, 14.33 GB free) | head | 220.7 s, exit 0 |
| processor probe, 1 / 8 / 14 / 19 copies of one sweep (`probe.sh`) | head | 7.7 / 14.9 / 20.4 / 25.7 s |
| `npm test -- tests/balance/threads.test.mjs` | head worktree | exit 0, 9 pass |
| probe M-4: `balance/cli.mjs:515` handing `overlays.slice(1)`, then `npm test --` threads, check-map, cli test files, and `check-map … --jobs 2` | head worktree, change undone after | tests exit 0 (9, 8, 31 pass); command exit 1, `no map sampleMap` |
| `cmp` of the two skill copies | reviewed worktree | identical |

Free memory before my runs: 13.98 to 14.64 GB (in each `*.time` file). The other session's node
process (started 13:07) ran on one core beside all my runs, as beside the author's.

Not run: the full gate (`npm test` with no file), by the handoff; a full 500-seed `progression` on the
base of my own (22 minutes; the author's lone 1330.5 s is used), so the identity of the full 500-seed
result rests on the author's `cmp`; the author's runs of `tests/invariants/test_balance_instrument_*`,
`test_cross_part_imports.py` and the other quality tests, not repeated. Nothing but the cycle and CI
runs the tests before the request.

## Reaches beyond the dispatch

- `foundations/part_map.md` whole, `foundations/glossary.md` (entries `overlay`, `wall`),
  `foundations/environment_facts.md` entry `node-worker-threads` (D-483's *Based on*),
  `foundations/invariants.md` entry `function-and-file-size` (whether its test is an expected
  failure) — my selection by "Reading the foundation".
- `balance/engine.mjs` `prerequisitesOf` (`balance/engine.mjs:136`) — to judge the order of the maps
  measured side by side.
- `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/author-evidence/` — the author's time files and
  scripts, to check the figures of the report and the skill.

## Working copies

- `.runs/review-whole/base` (worktree of the base,
  `.the-way` initialised at `a1037baf`, `npm ci`, game built) and `.runs/review-whole/head` (the same
  of the head): removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/review-whole/` (decision index, results,
  scripts, logs): removed.
- Kept beside this report: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/review-whole-evidence/`
  — the time and standard-error files of every run, the scripts `timed.sh`, `phaseA.sh`, `phaseBC.sh`,
  `probe.sh`, the probe's output `probe.txt`, the M-4 probe (`probe-overlays.diff`,
  `probe-overlays-tests.txt`, `probe-cm.err`) and `sizes.txt`. The outputs of the measurements are not
  kept (D-429).
- The reviewed worktree, its index and branch are unchanged (`git status --short` empty).

## Unread material

Decisions read whole: 13 of the 35 listed in full in the index of my selection (sections "Balance
measurement" and "Code rules, exemplars and static checks", parts balance-tools, agent-workflow,
product-foundation and simulation, and the decisions the task names): D-425, D-437, D-438, D-448,
D-428, D-429, D-468, D-477, D-483, and from the headings run D-77, D-81, D-84, D-22. Of the 237
listed by heading, none other bears on the change. Guideline files: `guidelines/coding.md`,
`guidelines/coding-balance-instrument.md` and `guidelines/testing.md` read whole. Beyond that: none.

## Searches not found or unclear

- The 237.6 s, 58.6 s and 209.4 s of the author's table stand in no file of `author-evidence/`; the
  `after-*.time` files there hold the first-try values (250.6 s, 63.7 s, and an exit-1 run of 0.3 s).
- The task's *Context* "20 rdzeni" — the computer has 14 cores and 20 logical processors (M-1).
