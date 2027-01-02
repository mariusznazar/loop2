PASS f4f7dc1fb8cb411ea09fa0f7d33743f0c621ef83

Range `0b3b7d76ac4961565c9df1e25c9db88b503f5a52..f4f7dc1fb`, 7 commits, 10 files. Blocking: 0. Minor: 4. Out of scope: 3.

The verdict covers the code. The acceptance criterion of two consecutive full runs with no part over 12 min 30 s is not decided here: those runs are ordered after this review.

## Critical

none

## Important

none

## Minor

1. **Within the task. `tests/sim/carried-fields-fixture.mjs:635-637` — where the reader throws for a whole document under one version, the new test fails without naming the version or the fields.** `versionsReadingJourneyOtherwise` calls `watchedCarrying({ ...document, version })` for every version, and that call lets the error out, before the comparison that turns a throw into `THROWS`. With a throw planted for version 54 alone, the new test shows only `Error: planted` with a stack, while the old one shows `version 54 against version 50` and the list of fields. The fault is still caught, and it is none of the breaks the task lists (those throw only on a missing field), so this costs diagnosis, not detection. Evidence: `reports/review-whole-throws-54.txt`; input and command in `reports/review-planted-breaks.py`, break `whole-throws-54`. A version whose whole document throws could be taken out of the watching and named at once.
2. **Within the task. `scripts/build.mjs:157` — a failure nothing handles still ends the build by the path the change calls unsafe.** The comment the change adds at `scripts/drawings.mjs:222-224` says that in Node.js 24 a failure left to Node may end in a process that never ends, and the drawings command therefore catches it. `buildGame` is awaited with no such catch, so an error of esbuild, of a copy or of starting the compiler leaves that way. The named test is not touched by it: its path returns 1. By reading; no hang was brought about on this path.
3. **Within the task. `guidelines/testing.md:498-501` — the rule on weighing the parts was not changed with the comment that now says more.** The guideline says to count from the times of several runs, since the machines differ "nawet o połowę"; `scripts/test.py:90-92` now says near twice and to compare the slowest runs of each part. The next author who follows the guideline alone may weigh by averages, which the author's own runs on `6570cf111` showed is not enough (three parts at 755-760 s).
4. **Within the task. `scripts/drawings.mjs:219-228` and `scripts/test.py:327-329` — neither has a test.** The ending of a failed drawings build without `process.exit`, and the number of processes of a part's Node tests, can be undone with every test green. The author's report says both openly. The second shows only as time.

## Out of scope

1. **Beyond the task: `deploy/loop2-backup`.** `test_each_failed_end_calls_pusher_once_with_the_one_fixed_notice [signal_the_script_has_no_trap_for]` failed run 53220520126 and can fail an acceptance run or the run of the request. The cause is explained in `author-report-flaky.md`, so D-432 asks for no entry in the register. The need "a run does not fail for reasons unrelated to the change" is therefore met for the two causes the task's *To do* names, and not for this one; the request has to say so.
2. **Beyond the task: `scripts/local-start.mjs:418, 426, 435, 511`** call `process.exit`, when a start is stopped and when its server failed. By the change's own explanation such a call may now and then not return. The author's list of remaining calls leaves this file out. No hang was seen there.
3. **Beyond the task: the *Rationale* of D-431** still says the start is ready when "a server of its own process" takes a connection; the proxy is now left out of that. The binding sentences hold, and the task orders D-431 unchanged.

## Declined to judge

- The spread of speed between machines of GitHub: a property of the service, and the task has its own rule for a slow machine.
- The shapes of `PARTS` beyond "every share stands in one part": the numbers are judged by the acceptance runs.

## Against the task

| Point | Judgement |
|---|---|
| 1, short journey test | Met. 756 s before, 65 s after in 53220530482, both read from the logs by me. The set of documents and versions is unchanged, and a new version needs nothing written. Per compared version it is about 9 s in that run and, by the author's table, 7-13 s, which is at and over the edge of "a few seconds"; the accepted 1-3 minutes cover the total, and the request has to say what takes the rest. |
| 2, equal parts | Code met. In the two runs on the head the longest part took 10 min 31 s and 8 min 55 s. Acceptance runs pending. |
| 3, port | Met. Both new tests fail on the old script, and each safeguard taken out alone fails only its own test. |
| 4, build over 300 s | Met. The stop path no longer needs `process.exit`; the new test fails on the old build; the limit of 300 s stays. That the hang on GitHub was this one is an inference, and the author says so. The Node.js issue and the merged fix exist under the numbers given. |
| No test lost | Met. Node 10743 before and after, browser 72 and 72, Python 102/131/215/254 before and 102/132/218/254 after, counted from the logs of 53205033993 and 53220530482. |
| Nothing under `src/`, `balance/`, `tests/balance/`, `tests/sim/reference-programs.mjs` | Met, by the diff. |

**Evidence of the planted breaks.** `reports/planted-breaks-compared.txt` ends each row with `same False` and compares only the version and the number of fields as printed, so it does not by itself show the "same fields" the author's report claims a script compared. My own two breaks of the same kinds gave the same version and the same fields in both tests. The request should not cite that file as proof of equal names without that line being explained.

**Trust boundary, `scripts/local-start.mjs`.** No new input is read. The held port listens on 127.0.0.1 alone, drops each connection unread and is released before the server starts; a client that connects to it gets nothing and cannot keep it from closing. A connection counts as proof only when a server of this process other than the proxy takes it, and the proxy marks its socket before the channel publishes it, as the test of the case shows. No crafted value reaches the change.

**Tests.** No existing expectation was weakened: the case of another program's port keeps every assertion, moved in part into `assert_ends_by_the_taken_port`. No code of the product makes a case for a test. No invariant test lost an assertion; `test_local_start_access.py` and `test_application_build_drawings.py` gained cases. No reserved choice is taken.

**Own-work check of the author.** It names the limit of 12:30, the weakest place, and its runs did catch it unmet twice. **Walk.** It agrees with the change and gives a reason for each unchecked case.

**Structure.** `carried-fields-fixture.mjs` 650 to 743 lines, `loop2_invariant_support.py` 1269 to 1299, `test_local_start_access.py` 868 to 931, `local-start.mjs` 504 to 512, `test.py` 383 to 387, `build.mjs` 154 to 158, `drawings.mjs` 228 to 237. No function or file is over a threshold, so the base was not run. No dead code, no code moved for a threshold.

## Parts neither checked nor named

none — the range changes no binding sentence of a decision and takes no invariant away.

## Checks the product gives this review

- Mutation testing by the reviewer of the whole change (D-94): not run, not due, since no rule of the game in `simulation` changes.
- Review of a change of `.github/workflows/tests.yml`, `deploy.yml`, `compose.yaml`, `Dockerfile`, fonts and the preview server: not due, none changed.
- Conditions of return of the excluded test categories (D-89): none touched.

## Checks I ran

| Check | Result |
|---|---|
| Two port tests and the new build test on the base's `scripts/local-start.mjs` and `scripts/build.mjs` | exit 1, all three fail for the intended reason |
| Two port tests with only the skip of the proxy taken out | fails only the test of no address |
| Two port tests with the port released at once | fails only the test of two ports |
| `reports/review-planted-breaks.py`, `farthest-lost-from-54` | new and old fail: version 54, `game.journey.farthest` (19 s, 192 s) |
| same, `later-pocket-absent-53` (a later place of `gear.*`) | new and old fail: version 53, `character.gear`, `character.gear.*` (12 s, 120 s) |
| same, `whole-throws-54` | new and old fail, only the old names version and fields: Minor 1 |
| same, `nothing` | new test passes, 62 s |
| `test_function_and_file_size` | 0, 2 tests |
| `test_invariant_support.CommandOverItsTime` | 0, 1 test |
| `check_instructions.py` on the reviewed worktree | 0; 0 errors, 0 warnings |
| `foundation_check.py` | 0 |
| ESLint on the four changed `.mjs` files | 0 |
| `change_file_sizes.py` on the range | 0, numbers above |
| Results and times of 53220530482 and 53220520126 read with `gh` | passed; failed in part 1; both on the head |

**Not run:** the whole suite (held back by the handoff); the hang of `process.exit` in Linux, whose evidence I read and did not repeat; the other tests of the changed files, which 53220530482 ran on this commit. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `tests/sim/carried-reading.mjs`, `tests/quality/test_gate_parts.py`, `tests/flaky-tests.md`, parts of `src/browser/sim/carried-outings.ts` and `carried-save.ts`: to judge what the new walk can miss, the parts and the register, and to plant breaks.
- Logs of the GitHub runs 53205033993 and 53220530482: to count the tests.
- The Node.js issue 64274 and pull request 66171 by number: to see that they are what the report says.

## Working copies

- `.runs/review-whole/head` and `.../review-whole/port`, worktrees of the head: removed.
- The rest of `.runs/review-whole/` (indexes, logs, results): removed.
- Kept in `reports/`: `review-planted-breaks.py`, `review-whole-throws-54.txt`.
- **A mistake of mine in the reviewed worktree:** a `cd` into a copy that did not exist yet failed, and the `npm ci` after it ran in the root of the reviewed worktree. It replaced the ignored `node_modules` there from the same `package-lock.json` (392 packages, exit 0, no missing or invalid package by `npm ls`). No tracked file, index or branch changed.

## Unread material

10 decisions of the index read whole: D-49, D-77, D-206, D-405, D-406, D-431, D-432, D-600, D-950, D-951. Decisions that bear on the change and stayed unread: none; the other 67 listed in full were read by their binding sentences, and the 393 by heading. Guideline files not read whole: none of those selected (`coding.md`, `coding-node-script.md`, `coding-python-script.md`, `testing.md`); the kinds of `simulation` do not match, since only its tests change.

## Searches not found or unclear

- What `same False` in `planted-breaks-compared.txt` stands for: the script that wrote it is not kept.
