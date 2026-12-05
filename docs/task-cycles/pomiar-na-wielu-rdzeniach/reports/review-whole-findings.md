# Findings of the review of the whole change — to fix

Cut from `reports/review-whole-report.md` (first line `FAIL bb0f527ade42f156252767ab465e66159444dd94`) in the reviewer's words: the one blocking finding, I-1, and the Minor findings of that review within the task, M-1 to M-6.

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
