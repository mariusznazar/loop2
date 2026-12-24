# Report — Slice 7, stock runs cut short

- **Status:** done with concerns
- **Base:** 9e2ff63d. **Commit:** a40d87bc

## Concerns for the orchestrator

1. **The sentence of row 4 is a new decision, D-982, not a sentence of D-477.** Written into D-477 it made `foundation_check.py` report two errors: paragraph 1 with 4 sentences (at most 3) and 624 words in all (at most 600). The decisions' template, "Binding sentences" (WAY-05), gives the way out: a kept row its decision cannot hold is written as a new decision. D-982 `narrows D-477`, whose text says an attempt runs until the chest holds the list or the bound is reached. D-477 is unchanged, so undoing the slice leaves it whole. The tests quote `decision: D-982` in place of the planned `D-477`. Places that say D-477: plan, *Foundation entries* row 4 and Slice 7; the row 4 of the task.
2. **The gain may be small on the real maps.** One line of runs serves every list of a map, so it ends early only when every list has its answer; one list nobody completes from an empty chest runs every candidate to the bound of 100, as before. In a probe with 47 programs' lists (each candidate with a program written for it, no feed, one thread) the empty-chest runs took: before `forestDeep4` (3 candidates) all lists 1742/1623 ms before the change and 1490/1497 ms after; before `slope` (7 candidates) 3557/3762 ms and 3772/3533 ms. With the lists alone that some candidate completes: 977 to 300 ms and 3783 to 1968 ms. So the steps cost nothing measurable, and the gain hangs on the lists nobody completes. The orchestrator's measurements settle whether the piece is worth keeping.

## Files

| File | Added | Removed |
|---|---|---|
| `balance/lines.mjs` | 136 | 39 |
| `balance/progression.mjs` | 7 | 22 |
| `balance/stock.mjs` | 139 | 12 |
| `balance/threads.mjs` | 21 | 6 |
| `foundations/decisions.md` | 16 | 3 |
| `tests/balance/lines.test.mjs` | 6 | 1 |
| `tests/balance/stock-cut.test.mjs` | 419 | 0 |

## How it works

- `stockAttempts` takes `from` and `stepRuns` and gives `{ attempts, from }`; without them it is the uncut line. A step is one run (`STOCK_STEP_RUNS`).
- `stockWalk` in `balance/stock.mjs` holds one line's steps and asks `stockLimits`, shared by the candidates of one choice, before each step. One thread without lines takes a step of each line in turn (`stocksFor`); the pool and the lines go through `walkedBy`. So the full and the quick measurement follow one rule.
- `batchThrough` in `balance/lines.mjs` first learns every saved attempt of all the candidates, then counts the lists a line knows nothing of, then those whose saved "not within" does not suffice.

On threads a step already handed out is not called back, so a candidate can make a run or so beyond the best; the stock does not depend on it (spec, decision 12).

## Checks

| Command | Exit |
|---|---|
| `node --test tests/balance/stock-cut.test.mjs`, with the cutting switched off (`answers` never true for a given-up list) | 1: 5 of the 7 tests of the first draft failed on assertions, and 6 of the finished 9 with the same switch |
| the same, finished | 0: 9 of 9 |
| `npm run build` | 0 |
| `node --test --test-concurrency=2` on the seven files of the *Checks*, with `map-watch` and `fingerprint` | 0: 125 of 125 |
| the same with `progression-character`, `cli`, `pieces`, one run earlier | 1: 190 passed, 1 failed, a test of `stock-cut` whose set-up the waiting of given-up lists had made obsolete; I rewrote its set-up, and it passes. After that run only that test and the wrapping of a comment in `balance/stock.mjs` changed |
| `node tests/quality/eslint-size-rules.mjs` | 0: 0 over a threshold |
| `npx eslint balance tests/balance`, `npx prettier --check balance tests/balance` | 0, 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0: 0 errors, again after the commit |
| `python -B -m unittest test_balance_instrument_file_writes test_balance_instrument_repeatability` in `tests/invariants` | 0: 5 tests |

An earlier run of the batch failed one test, "a changed program of a supplier, or changed gear of a candidate, leaves the candidate's runs from an empty chest in use" (`tests/balance/quick-progression.test.mjs`): saved given-up lists were counted anew because the limit was not known yet. It was a fault of my code; the waiting in `batchThrough` mends it, and a test of `stock-cut` holds it.

Not run: the measurements of the real maps (the orchestrator's) and the full gate. No check ran longer than 15 minutes.

Mutations tried by hand in `lines.mjs` and `stock.mjs`, ten in all — the mark not carried on, saved attempts not learned first, records not handed over when changed, a larger "not within" lost, no waiting, a given-up list taken under any limit, a draw cut, cuts at a wrong run, given-up answers left among the attempts, no cutting: each fails a test of `stock-cut`.

## Own-work check

Requirement most at risk: every stock stays what it is, on real programs with things, fed attempts and draws. Check: `slice-7-compare.mjs` beside this report, the stocks of all 47 programs by the `stock.mjs` of the base against the new one, on one thread and on two, for the candidates before three maps, with a made-up practice and feed. All equal: `forestDeep4` (3 candidates, 1 list fed), `slope` (7, 4 fed), `forestPack3` (13, 8 fed). Its times are no measure: other work ran beside it. `slice-7-time.mjs` gave the times of concern 2; it was cut off by my limit of 280 s before its third map would have ended, so `forestPack3` has no time. Both need the base's file as `old-stock.mjs` beside them, `git show 9e2ff63d:balance/stock.mjs` with its imports pointed at the repository, and stood in `.runs/slice-7/`.

## Walk

None: the change alters no behaviour a user sees. The command's result, flags and lines are the same; only its time and the counts of the line on saved results change.

## Foundation entries

- **D-982**, Foundation entries, row 4; Settlements to record, row 4; marked `the cycle's`, since D-477 cannot hold it within the limits. EN: an attempt at a stock from an empty chest is given up once it needs more runs than another candidate's that holds the whole list; draws and lists nobody completes run on; the stock is the same. PL: próba zebrania zapasu z pustej skrzyni zostaje przerwana, gdy potrzebuje więcej wypraw niż próba innej mapy, która ma całą listę; remisy i listy, których nikt nie kompletuje, liczą się do końca; zapas jest ten sam. *Rejected* takes the way kept under question 5 of the task; for the cycle's second sentence it reads `unknown`.
- **D-981**, *Verification* only, no mark. The field now names one part no test checks: that the fingerprint covers the code of the game a map run loads and the code of the instrument. Tests of `tests/balance/fingerprint.test.mjs` do check it, but none carries a line `decision: D-981`, and by the template a part without that line reads as unchecked. The plan asked the field also to name the tests that stand; the template forbids that ("gives no test's path, name or number"), so it does not. The pair of examples is cut to that part.

## Choices

- A step is one run. Rejected: longer steps, fewer messages; a probe showed a run at 2-10 ms and a copy of the state at 0.08 ms. Cost if wrong: a constant.
- The chunk's name stays `stockAttempts`, so `balance/fingerprint.mjs` is unchanged.
- A list saved as given up waits until the other candidates have their answers. Rejected: counting it at once, which breaks the test named above. Cost: some waiting on threads.
- Between two "not within" of one list the larger is kept, else a repeat could count again.

## Adaptations

- `tests/balance/lines.test.mjs`, outside my *Change*: one entry reads `.attempts` of `stockAttempts`, whose result gained the state. No assertion changed.
- The *Checks* expected `eslint-size-rules.mjs` to print nothing; it prints a line of 0.

## Other places that state what changed

Searched with whitespace between words: "bound of stock runs", "100 (manual) runs", "manual runs of"; and `stockAttempts`, `programStocksBy`, `stockSteps`. Changed: the comments of the four files of `balance/`. Named only: `guidelines/testing.md:460` lists the integration tests of `tests/balance/`; `tests/balance/stock-cut.test.mjs` starts worker threads and belongs there and in the list of line 472. The skill `loop2-balance` (both copies, lines 204-211, 306, 595) stays true. Its times are those before this slice, as the plan settles. No code was taken over, so no repeat.

## Reaches beyond the handoff

`balance/fingerprint.mjs`, `balance/map-watch.mjs`, `balance/best-share.mjs`, part of `balance/cli.mjs`, the tests that use the stock chunks (what the key and the watch cover); `task.md`, lines on the stocks and question 5 (the *Rejected* of D-982); `plan.md`, lines on row 4; `.the-way/elements/decisions/template.md` and `.the-way/task-cycle/skill/foundation_step.md:28-75` (the limits and the mark); the last lines of `slice-6-report.md`; the author's `scripts.md` and `git.md`.

## Working copies

`.runs/slice-7/` (edit scripts, probes, outputs, the base's `stock.mjs`): removed. The two probes are kept beside this report.

## Unread material

- `guidelines/testing.md`: the wide tables of its trust boundaries and the recipes below the file lists, read in part or not at all; its rules were read.
- `guidelines/coding.md`, `.the-way/elements/decisions/template.md` and `.the-way/elements/common/rules.md`: some parts read only after the commit; nothing in them called for a change.

## Searches not found or unclear

- The plan and the handoff ask for a sentence of D-477 that its limits do not admit; neither names the limits.
- The plan asks *Verification* of D-981 to name tests, which the decisions' template forbids.
