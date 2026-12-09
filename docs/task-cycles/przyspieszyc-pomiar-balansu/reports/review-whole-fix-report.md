PASS 60bc339ddab0cd59cca2c5b92a8fc72ee9704312

# Review of the fix of the findings of the review of the whole change — task `przyspieszyc-pomiar-balansu`

Range `42d75721..60bc339d` (`git rev-parse HEAD` = `60bc339ddab0cd59cca2c5b92a8fc72ee9704312`, the head given), three commits: `449f716e` (tests, I-1, I-2, M-2), `50427d83` (the pool's `programStock` chunk, M-1), `60bc339d` (D-488, the skill, M-3, M-4, M-5). Read: `.the-way/task-cycle/review/SKILL.md` and `fix.md`, the findings file `reports/review-whole-findings.md`, the fix report `reports/author-fix-report.md`, and the full diff `git diff 42d75721..60bc339d` (6 files) with `git log` of the range.

Both blocking findings are fixed; the five Minor findings are fixed; the fix brings no new Critical or Important finding. One new Minor note on a doc the fix left saying what it altered.

## Each finding of the findings file

| Finding | Verdict | Evidence |
|---|---|---|
| I-1 — the test of D-488 could not tell the built character from the practice given | **fixed** | The test now gives 100 practice of gathering, with two preconditions: that practice alone buys no rank of „Obchód” (`patrolRank(given)` 0) and the built character's `practiceIn` does (1). My mutant m3 (`usesEveryRule(best.programId, practice)`), applied to the head with `git apply reports/review-whole-probes/m3-d488-starting-practice.patch`: `node --test --test-name-pattern="a map fails where its best program" tests/balance/progression.test.mjs` exit 1, 0 pass, 1 fail, on `assert.equal(deep.usesEveryRule, true)` (actual false, expected true, no precondition message); reverted, exit 0. D-488's `tests:` clause now names what the test holds ("passing where that character bought it though the practice given to the measurement alone buys no rank"), so the contradiction I marked no longer stands. |
| I-2 — the test of `--tuning-seeds` missed the opener and the map with the opener's character on other seeds | **fixed** | Tuning seeds 9–11, with two preconditions that the opener's best share and Las's share with the opener's character differ there from those on 1–8; new assertion on `withOpenerShare` against independent sweeps. My mutants, same way: m1 (`seeds,` in the call of `withOpenerOf`) exit 1, fails on `withOpenerShare` (actual 87.5, expected 66.7); m2 (`openerSeeds: undefined`) exit 1, fails on `openerBestShare` (actual 100, expected 66.7); neither on a precondition; each reverted, the two tests exit 0 (2 pass). |
| M-1 — the pool's `programStock` chunk had no user | **fixed** | `balance/threads.mjs`: `programStock` left `CHUNKS` and the import, `measureProgramInChunks` takes `measurement.stock`; `balance/progression.mjs:281` doc and `stocks.get` without `?.`. `measureProgram`'s own fallback stays, used by tests. Results unchanged against the base by my narrowed comparisons (below). See N-1 for one doc left behind. |
| M-2 — the line with several maps untested | **fixed** | The failing case measures Las — głębiej and Las — wataha and asserts `2 maps checked, 2 failed: Las — głębiej, Las — wataha.` |
| M-3 — D-488's pair covered a part a test holds | **fixed** | The *violates* item "the line printed only where a map fails" is gone; the `tests:` clause names the line "on a measurement where maps fail and on one where none does", which the test holds. `foundation_check.py` 0 errors. |
| M-4 — *Rejected* turned the source's figure | **fixed** | "several minutes to a dozen or more", for „rzędu kilku do kilkunastu minut”. |
| M-5 — two sentences of the skill | **fixed** | Both copies byte-identical (`cmp` exit 0). The spread now reads as "about 19 draws of 20 (two standard deviations)" and says the seeds 1-100 are a fixed slice, "not a bound"; the narrowed-run item says a late map "takes a large part of the full run's time", with `forestLair` the 21st of the 29 maps (index 20 in the built data, as I read earlier). |

## New findings in the fix diff

### Minor

**N-1 (within the task). `withThreads`'s doc still says its `measureProgram` gives what the function of that name gives for the same input.** `balance/threads.mjs:227-229`: after `50427d83`, on more than one thread `measureProgram` gives that only for a measurement that holds its `stock` (`measureProgramInChunks`, `balance/threads.mjs:182-183`, now reads `measurement.stock` with no fallback), while on one thread it is `measureProgram` itself, which brings the stock out where none is given. The fix changed this behaviour and left the sentence that states it (WAY-420). No caller passes a measurement without a stock today, and one that did would stop with a `TypeError` in `wornFromStock`, not give a wrong number, so Minor: the doc of `measureProgramInChunks` says it, the doc of `withThreads` should too.

No new Critical or Important finding: the removal touches only a path no measurement of `progression` took (every `measureFrom` call passes a stock: `measureMap` from `runStocks`, `withOpenerOf` from the opener's rows for every program measured), and the narrowed outputs against the base are unchanged.

## Declined to judge

- `programStock` staying exported from `balance/progression.mjs` though only `measureProgram`'s fallback in the same file calls it: the author names it under "Defects left uncorrected"; M-1 asked only for the pool's chunk, and the function has a user.

## Checks run

| Check | Command or method | Result |
|---|---|---|
| Head | `git rev-parse HEAD` in the reviewed worktree | `60bc339d…`, the head given |
| Working copies | `git worktree add --detach …/.runs/review-whole/head 60bc339d` and `…/base 8e70d4b7`, each `git submodule update --init -- .the-way`, `npm ci`, `npm run build` | exit 0 each |
| Mutants m1, m2, m3 against the fixed tests | as in the table above | each exit 1 on a real assertion; reverted, exit 0 |
| Balance tests (head) | `node --test tests/balance/*.test.mjs` | exit 0; 202 pass, 0 fail |
| Instruction files (head) | `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| Foundation (head) | `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| Size rule (head) | `node tests/quality/eslint-size-rules.mjs` | 0 functions and files over a threshold in 480 files |
| Format and lint (head) | `npx prettier --check balance tests/balance`; `npx eslint balance tests/balance` | both clean, exit 0 |
| Skill copies | `cmp` of the two `SKILL.md` | exit 0 |
| Narrowed comparisons, base against head | `bash compare.sh compare-list.txt` (kept in `reports/review-whole-probes/fix-compare.sh`, `fix-compare-list.txt`, `fix-compare.log`) | exit 0 each side. `progression --maps forestDeep2 --seeds 1-20` (19 threads), `--maps forestPack --seeds 1-10 --thing-program forestDeepSettledPatrol --holder-programs forestBest --jobs 3` and `--maps wasteland --seeds 1-10 --jobs 4` differ only by the empty line and the line of the D-488 check (before the third table with `--thing-program`), as before the fix; `check-map --overlay balance/overlays/example.json --programs forestBest,forestNaive,forestDeepSparkBest` byte-same. Base 36 s, 24 s, 125 s, 8 s; head 23 s, 7 s, 32 s, 6 s. |
| Search for places stating what the fix altered | `grep -rn "programStock\b" balance tests` and reading the docs of `threads.mjs` | N-1 |

Not run: the full `npm test` (the cycle's run) and any full `progression` (the human's rule; none is needed: the fix removes a path the measurement did not take, and the narrowed runs show the same output). No check ran longer than 15 minutes.

## Reach beyond the dispatch

None beyond the files the fix diff touches and the probes of my earlier review.

## Working copies

- `.runs/review-whole/head` (detached worktree of `60bc339d`) and `…/review-whole/base` (detached worktree of `8e70d4b7`), each with `.the-way` initialized, `npm ci` and build; the mutants applied and reverted with `git apply` / `git apply -R`, `git status --short` empty in both before removal. Both removed with `git worktree remove --force` (exit 0) and `git worktree prune` (exit 0); `git worktree list` names neither.
- `.runs/review-whole/` — logs and scripts; removed (exit 0).
- Kept in `reports/review-whole-probes/`: `fix-compare.sh`, `fix-compare-list.txt`, `fix-compare.log`, and the outputs of the three mutants against the fixed tests, `fix-m1-tuning-with-opener-on-full-seeds.out`, `fix-m2-tuning-opener-share-on-full-seeds.out`, `fix-m3-d488-starting-practice.out` (the patches are the ones already there).
- The reviewed worktree: no file of the repository changed (`git status --short` empty).

## Unread material

None of the findings file, the fix report or the fix diff. The earlier review's selection of decisions and guidelines stands; D-488 re-read whole after the fix.

## Searches not found or unclear

none
