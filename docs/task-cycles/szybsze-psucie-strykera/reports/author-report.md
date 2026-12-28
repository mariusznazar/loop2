# Author report — szybsze-psucie-strykera

**Status:** done

## Commits (base e93e1c49)

- `a2df1f73` test: give each older version of the save its own file of the test of the fields
- `2089d44e` build: run the initial test run of StrykerJS in several processes (also the foundation and the guidelines)
- `902fb55f` test: quote the sentence on the order of the tests that the comparison holds

## Files (added / removed)

- `foundations/decisions.md` 4/2 (D-94), `foundations/part_map.md` 1/0 (`build-tools`, one file)
- `guidelines/coding-saved-game.md` 10/3, `guidelines/testing.md` 25/9
- `scripts/stryker/parallel-tap-runner.mjs` 70/0 (new), `stryker.config.json` 6/2
- `tests/mutation-test-runner.test.mjs` 170/0 (new)
- `tests/sim/carried-fields-26.test.mjs` … `-34.test.mjs` 8/0 each (new), `tests/sim/carried-fields-fixture.mjs` 358/0 (new; moved code), `tests/sim/carried-fields-versions.test.mjs` 20/0 (new), `tests/sim/carried-fields.test.mjs` 8/373

No file of `src/` changed.

## Numbers for the request: the initial test run, before and after, in 4 processes

`concurrency` is 4 in both; before, the initial run went one file after another. Load sampled every 30 s (`evidence/load.log`), averages over the initial run.

| Load | Before (211 files) | After (221 files) |
| --- | --- | --- |
| heavier: CPU 47 % / 55 %, free 8.9 / 8.7 GB | **26 min 29 s** | **8 min 22 s** |
| lighter: CPU 36 % / 34 %, free 16.0 / 16.4 GB | **14 min 34 s** | **4 min 15 s** |

- The two runs in a row were at similar CPU and memory; the "after" one of the heavier pair had the slightly higher load. During the heavier "before" run I also ran my own small tests (1–2 processes) beside it; the load above contains them. The other session ran its own work at times (1–2 places of the queue in use).
- Further runs, lighter load: before 12 min 32 s, 11 min 45 s, 10 min 35 s (CPU 29, 25, 18 %); after 3 min 46 s, 3 min 49 s (CPU 34, 33 %).
- Whole run on the same 32 mutants of `program-check.ts`: 24 min 4 s before at the lighter load; 24 min 13 s after at the heavier load. These two are not at similar load, so they are no comparison. On 25 mutants of `carried-save.ts`, both at the lighter load: 15 min 20 s before, 6 min 53 s after.

## Acceptance evidence

1. **Same status for every mutant: 90 of 90, none different.** Command of each run: `node node_modules/@stryker-mutator/core/bin/stryker.js run --fileLogLevel debug --mutate <range>` through `heavy.py` (`evidence/stryker-run.sh`), old in a worktree of the base commit, new in the task's worktree. Compared by file, place, mutator and replacement from the JSON reports: `python evidence/compare.py evidence/old-statuses.json evidence/new-statuses.json` → same set, 81 killed, 7 survived, 1 without coverage, 1 runtime error on both sides, 0 different.

   | Range | Mutants | Old (exit, time) | New (exit, time) |
   | --- | --- | --- | --- |
   | `program-check.ts:143-183` | 32 | 0, 24:04 | 0, 24:13 |
   | `carried-save.ts:501-514,606-633` (`withCopyKept`, `understood`) | 25 | 0, 15:20 | 0, 6:53 |
   | `carried-save.ts:660-679` (`choices`) and `682-691` (`carriedHints`) | 14 + 19 | 0, 23:11 and 0, 22:43 | 0, 23:13 (both in one run) |

   `program-check.ts:143-183` is today's place of lines 138-178 of 2026-12-27 (`checkNumber`, its bounds and the type after it); found by the content at `0a71ef73`.
   **Not covered:** the other functions of `carried-save.ts` (676 mutants in the whole file). I took the four functions that carry whole fields of the save (the copy, the Understanding and what was seen, the assigned programs, the hints); the three survivors there passed every file of the field test, split and unsplit.

2. **The field test still fails**, each seen once on broken `src/browser/sim/carried-save.ts`, compiled, then restored:
   - version 30 made to lose the hints (`hints: version === 30 ? base.hints : …`): `node --test … carried-fields-30.test.mjs carried-fields-31.test.mjs` → version 30 fails naming `game.hints`, `game.hints.shown`, `game.hints.shown.*`, `game.hints.restored`; version 31 passes.
   - the skipped field `game.realMsCarry` made to change the pace: `carried-fields-30.test.mjs` fails naming `game.realMsCarry`; `carried-fields.test.mjs` fails with "game.realMsCarry: listed as skipped, yet changes the outcome".
   I read the pass and fail lines; the exit codes of these two runs were hidden by a pipe.

3. **Limit of one mutant.** Stryker's limit is 1.5 × the time of the mutant's tests + `timeoutMS` + the overhead of the initial run. Overhead one after another: 147 s at the heavier load, 52–95 s at the lighter; in several processes 0. `timeoutMS` was the default 5 s and is now 155 s = 147 + 5, rounded up. Limits read from the debug logs: `program-check.ts` heavier 557 s before (the 8 mutants started) and 628 s after for the longest; `carried-save.ts` 762–878 s before and 1076–1109 s after. An overhead above 150 s, at a load heavier than any measured here, would be over the fixed value.

## Checks

| Command | Exit |
| --- | --- |
| `node scripts/test-node-file.mjs tests/mutation-test-runner.test.mjs` | 0 (3 tests, 17 s) |
| `node --test --test-concurrency=2 tests/sim/carried-fields*.test.mjs` | 0 (12 tests, 195 s) |
| `python -B -m unittest discover -s tests/quality -p "test_[mnsfg]*.py"` | 0 |
| `python -B -m unittest discover -s tests/quality -p "test_quality_*.py"` (ESLint, Ruff, ShellCheck, formats, audit) | 0 (16 tests) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors on the last commit |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 2 warnings (not compared with the base) |

The quality tests ran before the last commit, which changes one comment line; Prettier and the foundation check ran after it.

Failing runs of the new tests, each on code broken for a moment:

- one process instead of `concurrency`, and the package's own runner in the configuration → "takes as many test files at once" fails (after the first of these I bounded the waiting in the test, so it now fails in about 34 s with the note `alone` instead of at the 180 s limit);
- one process too many → the same test fails;
- results put together in the order the files ended, and the coverage dropped → "gives each change the outcome and the tests, in their order" fails;
- `carried-fields-29.test.mjs` moved away → the test of the versions fails with `29`.
- The third test of the runner (a failing file ends the run with its name, no process stays) I did not see fail for broken runner code. It failed once during writing, because of the test's own environment (below).

**Stopped or failed runs:**

- old configuration, `program-check.ts:143-183`, first try: stopped by me at the 30-minute limit, in the mutants; the initial run had taken 26:29. The second try at the lighter load ended in 24:04.
- new configuration, `carried-save.ts` with four ranges and `carriedSave` (83 mutants): stopped at the 30-minute limit with 64 mutants started; I split it and left out `carriedSave`.

**Longer than 15 minutes:** the Stryker runs above. After this change the time goes to surviving mutants, each of which runs all its files one after another (about 10 minutes for one of `carried-save.ts`); mutants already go 4 at once.

**Not run:** the full gate (CI runs it, by the handoff); the new test on Linux.

## Own-work check

The requirement most likely not met was "the order of the tests on a mutant stays", since files now end in another order than they start. The check compares a whole run with the package's own runner on a small project whose first and last file are slowest; it passes, and fails when the results are put together in the order of ending. The 90 mutants above confirm it on the game.

The change alters no behaviour a user sees in the running product: it touches tests, the configuration of a tool and documents only. No walk.

## Foundation entries

- **D-94**, row 1. English: the initial test run takes as many test files at once as `concurrency` gives, and each mutant meets its tests in the order the tool lists them. Polish: pierwszy przebieg testów idzie w tylu procesach, ile podaje `concurrency`, a kolejność testów przy zepsutej wersji zostaje. Written as a paragraph of its own, since the first one already has three sentences. *Rationale* loses the 13 minutes and takes the 26 and 8 minutes measured here; *Rejected* gains "the fastest tests first" from the row. Two tests hold the two sentences by lines `decision:`.
- **Row 2** → `stryker.config.json`, `timeoutMS`; the reason stands in `guidelines/testing.md`, since JSON takes no comment.
- **Row 3** → `guidelines/coding-saved-game.md`, step 4 of the author of a change of the shape, and `guidelines/testing.md`, "Trust boundaries".
- **Part map**, `build-tools`: one file, `tests/mutation-test-runner.test.mjs`; its responsibility already names mutation analysis. No row carries it: `the cycle's`.

## Choices

- **The runner overrides `run` and `runFile` of the package's `TapTestRunner`** and lets the package's own loop put the result together. Rejected: a copy of the loop, which would drift from the package. Cost: both methods are private in the package's types, so an upgrade of StrykerJS can break it; the test on the real tool would show it.
- **On a failure the files already started run to their end**, and no new one starts. Rejected: killing them, which the package gives no handle for. Cost: a failing run ends later, by at most the longest file; and a failure is noticed only when the files listed before it have ended.
- **`concurrency` must be a whole number**; a percentage, which StrykerJS allows, is refused with a message.
- **The runner stands in `scripts/stryker/`**, not directly in `scripts/`, where a module may not import a package (`node-script-rules`).
- **Shared code of the field tests in `carried-fields-fixture.mjs`**; each version's file passes its own address, and a precondition fails when a copied file checks another version than its name says.
- **The presence of the files is checked in a file of its own**, listed as an integration test, since it reads the disk.

## Other places that state what changed

Searched with `rg -U` over the files git lists without `.the-way`: `13\s+minut`, `one\s+after\s+another`, `jeden\s+po\s+drugim`, `initial\s+(test\s+)?run`, `pierwsz\w+\s+przebieg`, `carried-fields`, `test\w*\s+pól`, `timeoutMS`; and `stryker`, `tap-runner`, `dryRun`. Changed: `guidelines/testing.md` (Mutation testing, Trust boundaries, the files of the unit and integration tests, Where in code), `guidelines/coding-saved-game.md` (twice), D-94. Left: the fact `stryker-initial-test-run`, which speaks of the package's runner and stays true; `README.md`, which states nothing of this.

No code was taken over as a copy: the field test's code was moved, and nothing of it stays behind.

## Reaches beyond the dispatch

- `src/browser/sim/carried-save.ts` and the history of `program-check.ts`, for the ranges; the sources of StrykerJS 10.0.0 in `node_modules`, for the limit, the order and the ending of processes.
- The facts `stryker-*` and `glob-pattern-negation` and D-413, linked from the named entries; the skills and templates of decisions and of the part map, and `elements/common/rules.md` and `way_of_working.md`, for the entries.

## Unread material

- `elements/decisions/template.md`: its last lines, of recovered decisions, were cut in my output; `elements/part-map/template.md` and `elements/environment-facts/` beyond the skill file not read. `src/browser/AGENTS.md` not read: no file there is changed in the end.

## Searches not found or unclear

- The handoff asks for "the whole functions of `carried-save.ts` the field test holds" without naming them, and the field test reaches nearly every function of the file; the choice is named under the first point of the evidence.

## Working copies

All stood in `.runs/author/` of the task's worktree and are removed: the worktree of the base commit (`git worktree remove --force`, `git worktree prune`), the scripts and the results of the runs. `stryker.log` and `.stryker-tmp/` in the root are removed. Kept in `reports/evidence/`: the statuses of both sides, the script and output of the comparison, the script of a run, the log of the load. The tool's own `.runs/stryker/` and the ignored `dist/`, `node_modules/` and `.runs/quality-venv/` stay.

## Problems seen

- A test file started under `node --test` hands `NODE_TEST_CONTEXT` to its children, and test files run by Stryker then do not print TAP: every killed mutant came out as a runtime error. The new test removes the variable; seen before and after.
- One mutant of `checkNumber` (`value >= max`) ends in a runtime error on both sides: a file fails while it loads, as the task describes.
