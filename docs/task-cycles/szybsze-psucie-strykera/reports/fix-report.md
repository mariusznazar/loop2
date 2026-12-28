# Fix report — the finding of the review of the whole change

Status: done. Commit 8e5230b5 on top of 902fb55f, not pushed.

## Findings

1. **Fixed** — the wait for the test files already started is dropped.
   - `scripts/stryker/parallel-tap-runner.mjs`: `await Promise.all(working)` is gone; the comment now says that no further file starts and that the tool ends those that still run together with the runner's process.
   - `guidelines/testing.md`: the sentence on a failed initial run says the same.
   - `tests/mutation-test-runner.test.mjs`, third test: the file beside the failing one lasts 30 s, not 3 s, so it cannot end by itself before the check.

## Seen failing

- With tree-kill replaced by a kill of the runner's process alone (a temporary edit in `node_modules`), the third test still PASSED (exit 0). Why the process ended then was not looked into.
- With that edit and the test file's process also started `detached`, the third test failed (exit 1). The output kept was filtered and does not show which assertion failed; a process of `beside.test.mjs` from that run was seen alive afterwards, which fits the check on the process.
- So the test notices a process that stays, but it took two changes in the packages, not one in this repository's runner. Seen on Windows only.

## Checks

On the committed content, through the shared queue, 17.2 GB free shortly before:
- `node scripts/test-node-file.mjs tests/mutation-test-runner.test.mjs`: exit 0, 3 pass; third test 2.2 s (5.1 s before, by the review).
- `tests/quality`, `test_[mnsfg]*.py`: exit 0, 23 tests; `test_quality_*.py`: exit 0, 16 tests.
- `check_instructions.py`: 0 errors, 0 warnings.
Before the commit: ESLint and Prettier on the changed scripts, exit 0; `foundation_check.py`: 0 errors.

Not run: the full gate, anything on Linux, and the comparison of 90 mutants again (only the initial run's code changed; the second runner test compares outcomes with the package's runner).

## Departures from the handoff

- The first four runs of the runner test (two whole, two of the third test alone) ran in the foreground, outside the shared queue and without the check of free memory. The whole test was run again through the queue.

## Changed outside git and put back

- `node_modules/@stryker-mutator/core/dist/src/utils/object-utils.js` and `node_modules/@stryker-mutator/tap-runner/dist/src/tap-test-runner.js` in this worktree: restored from copies, equal by `cmp` to the files of the main checkout. The copies in `.runs/` (`keep-kill.js`, `keep-tap.js`) and the outputs `f.txt`, `f2.txt` are removed.
- The run broken on purpose left a process (32044), which ended by itself, and a directory `loop2-mutation-rqKzgJ` in the system's temporary directory, which I removed.
- No working copy was made in `.runs/author/`.

## Defects left uncorrected

None known.

## Unread material

`reports/review-whole-report.md` was not read; of the evidence, only the start of `probe.sh`.

## Searches not found or unclear

Search of tracked files for "już uruchomion" and "run to their end": no other place states the dropped wait.
