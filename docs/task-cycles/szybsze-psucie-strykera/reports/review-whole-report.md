PASS 902fb55face22ffc3ee5076ed5bb89c3a7cbac74

Range `e93e1c49..902fb55f`, three commits, 19 files. No blocking finding.

## Critical

none

## Important

none

## Minor

1. `scripts/stryker/parallel-tap-runner.mjs:49-50` (within the task) — **The wait for the test files already started is held by no test, and the tool does the same work without it.** The comment at line 19 gives the wait as the reason no process is left behind. With `await Promise.all(working)` removed, all three tests of `tests/mutation-test-runner.test.mjs` still pass (exit 0), the third in 2.3 s in place of 5.1 s: StrykerJS itself ends the runner's process with its whole tree (`tree-kill` in `core/dist/src/utils/object-utils.js`, called by `child-process-proxy.js:223`). So the test holds the requirement (no process stays) but not this line, and its comment gives a reason the run does not bear out. The cost is that a failed initial run waits for the longest file already started. Either drop the wait, with the sentence „gdy skończą się pliki już uruchomione” in `guidelines/testing.md:341-342`, or keep it and correct the comment. Seen on Windows only. The author says openly that this third test was never seen failing on broken runner code. Evidence: `reports/evidence/review-whole/probe.sh`, `b.txt`.

## Out of scope

2. `src/browser/sim/carried-save.ts:647` (Minor, outside the task: the line is not changed, and `carried-save.test.mjs`, the one file that covers it, is not changed) — **No test sees that an opened map that is no text marks the list as unreadable.** The mutant `read = true` survives: such a document would lose the entry with the player not told. A real gap, older than this change. Evidence: `reports/evidence/review-whole/mutation-carried-save.json`.

## Judgement against the task

- **To do 1** — met. `concurrency` files at once; the package's own loop still builds the result in the listed order; the runner test compares a whole run with the package's own runner. My run: 221 files in 4 min 0 s, overhead 0. The test fails when the bound on processes is removed.
- **To do 2** — met. Compared with the base: the moved code is the same line for line, but for the exports, the wrapper `checkFieldsOfVersion` and its precondition on the file name. Test names, skipped rows and `invariant: saved-game-reader` stay; versions 26-34 each have a file, and the nine files differ only in the version and the import.
- **To do 3** — met in both guidelines.
- **To do 4** — met. `mutant-test-planner.js:124`: limit = factor × net time + `timeoutMS` + overhead. 155 s covers the largest overhead measured, 147 s, and the default 5 s. The author states that a heavier load than any measured could have given more.
- **To do 5** — met. Seen failing with `29` when that file is moved away; versions come from `SAVED_GAME_VERSION`.
- **Same result for every mutant** — met on 90 mutants. I ran the author's comparison again on the two saved result files: same set, 0 different. The two files are the author's; I did not repeat the old side. The task's words do not say that every function of `carried-save.ts` is meant, and the author names what is left out.
- **The field test still fails** — the lost field seen by me (below); the skipped field that changes the outcome is the author's evidence, not repeated.
- **Times for the request** — measured, in pairs at similar load (26:29 to 8:22; 14:34 to 4:15). My 4:00 at a light load agrees with the second pair.
- **Settlements** — row 1 in D-94, row 2 in `stryker.config.json`, row 3 in `guidelines/coding-saved-game.md`: all there and true to the code.
- **Reserved choice** — none taken: no new dependency. **Code made for a test** — none found. **Invariant tests** — the test of `saved-game-reader` was moved and split, not weakened.
- **Own-work check** — it names the order of the tests, which is where this change is weakest, and its test compares with the package's runner. The judgement that no behaviour a user sees changes is right: no file of `src/` is touched.
- **Other places that state what changed** — search repeated with `git grep` for `carried-fields`, `tap-runner`, `initial test run`, `initial run`, `dryRun`, `timeoutMS`, `13 minut`: nothing left stale. The fact `stryker-initial-test-run` speaks of the package's runner and stays true.
- **Structure** — `carried-fields.test.mjs` 407 to 42 lines, the shared file 358, the runner 70, its test 170; the size test names nothing. No code was moved because of a size threshold.

## Declined to judge

- A whole run still takes about 23 minutes on some ranges, because a surviving mutant runs all its files: the task changes the initial run only, and the number of processes is out of its scope.

## Parts neither checked nor named

none — the two new sentences of D-94 are each held by a test with its line `decision:` in `tests/mutation-test-runner.test.mjs` (lines 98 and 131); I opened both.

## Checks the product gives this review

- StrykerJS on the code that moved tests hold (`guidelines/testing.md`, "Mutation testing"; D-94): **run**, on two whole functions the author left out, `openedMaps` and `carriedSave`: 49 mutants, 47 killed, 2 survived, no timeout, no error. Not on the whole of `carried-save.ts` (676 mutants by the author's count), for its time.
  - 647 `read = true`: a real gap, older than the change (finding 2).
  - 645 `list ?? ["Stryker was here"]`: not worth holding; it needs an entry no code makes.
  - The author's 7 survivors and 1 without coverage, in code this change does not touch: `program-check.ts` 151 and 167, the text of a message; 149, a guard before a fault of the code; 155, equivalent, since `Number.isFinite` refuses the same values; 165, equality at a rounding tolerance; `carried-save.ts` 683, equivalent, since the added entry is no hint and is filtered out; 671 and 674, not worked out further, older than this change.
- The pair of each version in `carried-versions.test.mjs` and its field file (`guidelines/coding-saved-game.md`): **run**, by reading; no shape of the save changes here.
- Comments against `### Comments`: **run**; finding 1 only.
- Review of fonts, preview server, workflow files, Docker files: **not run**, no such file is changed.

## Checks run

The probes ran in a worktree of the head after `npm ci`; the scripts are in `reports/evidence/review-whole/`.

| Check | Result |
| --- | --- |
| `node --test tests/mutation-test-runner.test.mjs` | 0, 3 pass |
| the same, wait for started files removed | 0, 3 pass (finding 1) |
| the same, all files started at once | 1, "takes as many test files at once" fails |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | OK, 2 tests (exit code hidden by a pipe) |
| ESLint `--max-warnings 0` and Prettier `--check` on the changed `.mjs` files | 0 and 0 |
| `node --test … carried-fields-30 carried-fields-31`, version 30 made to lose the hints | 1: 30 fails naming the four `game.hints` fields, 31 passes |
| `node --test … carried-fields-versions` with the file of 29 moved away | 1, names 29 |
| `node --test … carried-fields carried-fields-26 carried-fields-versions` | 0, 4 pass |
| `stryker.js run --mutate "src/browser/sim/carried-save.ts:636-657,src/browser/sim/carried-save.ts:854-869"` | 0 |
| `python evidence/compare.py` on the author's two result files | 0 different |
| `python -B .the-way/instruction-files/check_instructions.py` in the reviewed worktree | 0: 0 errors, 0 warnings, 154 info (the author's report names 2 warnings; I saw none) |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py e93e1c49 902fb55f` | 0 |

Not run: the full gate (CI, by the handoff); the runner test on Linux, which CI will be the first to show.

## Checks longer than 15 minutes

- The StrykerJS run above: 22 min 34 s (06:30:51 to 06:53:25), of it 4 min 0 s the initial run. It already runs 4 mutants at once by `concurrency`; the rest is the mutants themselves.

## Reaches beyond the dispatch

- `node_modules/@stryker-mutator/`: `tap-runner/dist/src/tap-test-runner.js`, `core` `mutant-test-planner.js`, `3-dry-run-executor.js`, `child-process-proxy.js`, `object-utils.js` — for the order, the limit and the ending of processes.
- `src/browser/sim/carried-save.ts` and `program-check.ts`, parts — for the ranges and the survivors.
- `scripts/test.py`, first 140 lines — how new Node test files enter the gate.
- `guidelines/coding-node-script.md`, whole — whether the runner is of that kind; it is not, since it does not lie directly in `scripts/`.

## Working copies

`.runs/worktrees/szybsze-psucie-strykera/.runs/review-whole/`, with the worktree `head` in it: removed with `git worktree remove --force`, `git worktree prune` and the removal of the directory. Kept: `reports/evidence/review-whole/`.

## Unread material

- Decisions of the index read whole: 6 of 93 (D-49, D-73, D-94, D-95, D-206, D-950). Decisions that bear on the change and stayed unread whole: D-77, D-83 and D-84, read by their binding sentences.
- Of the index, 280 decisions stand by heading alone; I opened none, since no question pointed to the change.
- Invariants: read whole only those that hold the changed files (`mutation-test-selection`, `saved-game-reader`, `function-and-file-size`, `node-script-rules`), not every invariant of the parts `build-tools` and `simulation`. Part map: the paragraph of `build-tools`, the first lines of its file list, and the line that gives `tests/sim/**` its part.
- Guidelines: `testing.md`, `coding.md`, `coding-saved-game.md` and `coding-node-script.md` read whole. `coding-simulation-module.md`, `coding-content-data.md` and `coding-python-script.md` not read: no file of their kinds is changed.
- `.the-way/product-guidelines/testing/template.md`: the section on mutation testing and its neighbours only.

## Searches not found or unclear

- The task asks for "whole functions of `carried-save.ts`" and does not say which.
- The mutation report names the killing test by a number, which I did not match to its file.
