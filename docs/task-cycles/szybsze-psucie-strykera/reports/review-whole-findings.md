# Findings to fix — review of the whole change (PASS 902fb55f)

## Minor

1. `scripts/stryker/parallel-tap-runner.mjs:49-50` (within the task) — **The wait for the test files already started is held by no test, and the tool does the same work without it.** The comment at line 19 gives the wait as the reason no process is left behind. With `await Promise.all(working)` removed, all three tests of `tests/mutation-test-runner.test.mjs` still pass (exit 0), the third in 2.3 s in place of 5.1 s: StrykerJS itself ends the runner's process with its whole tree (`tree-kill` in `core/dist/src/utils/object-utils.js`, called by `child-process-proxy.js:223`). So the test holds the requirement (no process stays) but not this line, and its comment gives a reason the run does not bear out. The cost is that a failed initial run waits for the longest file already started. Either drop the wait, with the sentence „gdy skończą się pliki już uruchomione” in `guidelines/testing.md:341-342`, or keep it and correct the comment. Seen on Windows only. The author says openly that this third test was never seen failing on broken runner code. Evidence: `reports/evidence/review-whole/probe.sh`, `b.txt`.

