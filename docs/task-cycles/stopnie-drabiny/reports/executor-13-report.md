# Executor report — Slice 13 of `stopnie-drabiny` (the view „Postęp” of the catalog takes the new maps)

**Status:** done

**Commit:** `adae5009` on `task/stopnie-drabiny` (slice base `6f6bda94`).

**Files changed:** `tests/view/catalog-lines.test.mjs` — 47 lines added, 37 removed (net +10). No product code, no foundation file, no data file touched.

## Checks

| # | Command | Where | Exit | Result | Log |
|---|---|---|---|---|---|
| 1 | `npm test -- tests/view/catalog-lines.test.mjs` | base `6f6bda94`, before any edit (failing run first) | 1 | 17 tests: 9 pass, 8 fail | `.runs/executor-13/run1.log` |
| 2 | `npm test -- tests/view/catalog-lines.test.mjs` | after the edits, commit `adae5009` | 0 | 17 tests: 17 pass, 0 fail | `...\.runs\executor-13\run2.log` |
| 3 | `python -B .the-way/elements/common/foundation_check.py` | worktree with the edit | 0 | `0 errors` | `...\.runs\executor-13\foundation.log` |

Timing: run 1 started 01:44:02 and ended 01:44:04; run 2 started 01:46:20 and ended 01:46:24 (about 4 s each). Nothing ran long.

The eight cases that failed on the base, all in `tests/view/catalog-lines.test.mjs`:
- „the pieces to hold in the backpack stand as „{n} × {Przedmiot}”…” (Zbocze header `0 z 2`, now 6)
- „the region's counter counts all ten maps of Las…” (`Las · 0 z 10`, now 15)
- „a solved map folds under one row that counts it…” (`Las · 1 z 10`, now 15)
- „the facts of a row keep the old order…” (open Las rows gained `forestPack2`)
- „„Postęp” gives an empty place for each map not yet opened…” (header and empty count)
- „„Postęp” shows the three rungs in the data's order…” (counter, Las, Zbocze, Pustkowie header and empties, new row)
- „„Postęp” shows the three walls in their regions…” (counter, headers, rows, empties)
- „the counters of „Dokąd” and „Postęp” decline…” (case with four solved maps: 9 → 10 open)

Checks not run: the full gate `npm test` with no file (held back by the orchestrator). The size rule in `tests/quality/test_function_and_file_size.py` was not run; it is not a check of this slice, and the file grew by a net 10 lines.

Extra focused runs, information only (not slice checks; `npm test` takes one file, so each file was run alone):
- `npm test -- tests/view/map-catalog.test.mjs`: exit 1, 15 tests, 6 fail (log `...\.runs\executor-13\map-catalog.test.mjs.log`).
- `npm test -- tests/view/maps-screen.test.mjs`: exit 1, 54 tests, 1 fails (log `...\.runs\executor-13\maps-screen.test.mjs.log`).
My commit changes only `catalog-lines.test.mjs` and no product code, so these two files fail the same way on the base. I did not check their causes beyond the same stale map counts (unverified).

## Failing run of each test written first

No new test was written; the slice changes expectations only. The base run (check 1) is the failing run of each changed case.

## Own-work check

- **Requirement:** each changed expectation is caused by the new rows of the data, no assertion is lost, and the cases still guard the D-466 order.
- **Check:** I derived every new expected value by hand from `src/browser/sim/data/maps.ts` (regions, `opensAfter`, and the data order checked by `tests/sim/data.test.mjs`) before running. Las has 15 maps, Zbocze 6, Pustkowie 8. The run then matched the hand values for every case.
- **Result:** assertion count in the file 73 before and 73 after; test count 17 before and 17 after. The removed lines in the diff are value swaps only. Run 2 shows 17 of 17 passing.
- **Mutation thought:** a rung put before its opener's jar (Las — wataha II before Las — jar), or a rung placed right after its opener, changes the row order asserted in the facts case and the rungs case, so those cases would fail.

## Choices

- **Empty places = maps of the region not yet opened** (total minus open). The base case „gives an empty place for each map not yet opened” already proves this: 15 − 1 = 14.
- **Wording changes in names and comments** (the handoff asks that they say what the cases hold now):
  - „the region's counter counts all ten maps of Las…” → „…all fifteen maps of Las…”.
  - The rungs case name now lists Las — głębiej II to IV, then the lair, the jar and Las — wataha II; its comment says the same.
  - The walls case comment no longer says „none left as an empty place”; the empties are now `[3, 3, 4]` (Las, Zbocze, Pustkowie).
  - The counters-case comment range becomes „one to ten open maps”.
- **Rejected:** splitting or deleting the rungs case, or asserting only the rows and not the empties. Either would drop an assertion the handoff says must stay.

## Reaches beyond the dispatch

- I read `guidelines/testing.md` (509 lines), `guidelines/styleguide-browser-view.md` (2429 lines) and `guidelines/coding.md` (416 lines) whole, as the orchestrator's note asks, in chunks.
- I read `src/browser/AGENTS.md` whole, `slice.md` and the method `make-change/SKILL.md` whole.
- When I first committed, a hook showed the git rules file `a file of the author's private notes`; I read it and retried the commit with an English message and a path-only `git add`.

## Working copies

None made as working copies. The logs above sit in the ignored `.runs\executor-13\` directory and are kept, not removed.

## Unread material

- `foundations/decisions.md`, D-465 and D-485: the handoff names them, and the orchestrator's note relies on D-465 for the rung names. I did not read either, because the slice's test expectations come from `maps.ts` and the data-order test, not from these entries.
- `tests/sim/data.test.mjs` from line 172 to its end: outside the named range `96-171`; I read to line 174 only.
- `foundations/decisions.md` D-466 (`6366-6380`): read.
- `tests/view/catalog-lines.test.mjs`: read whole.

## Searches not found or unclear

none

## Other places that state what changed

Search: `git grep` for the changed counts (`0 z 10`, `1 z 10`, `9 z 10`, `Zbocze · 0 z 2`, `Pustkowie · 0 z 3`, `ten maps of Las`, `all ten maps`, `10 poznanych · 4`, `11 rozwiązanych z 15`, `6 rozwiązanych z 11`, `9 poznanych · 4`) outside `.the-way`. Places found, none changed by me:

- `tests/view/map-catalog.test.mjs:116` — `"9 poznanych · 4 rozwiązane"` (the same counter as the Dokąd case I changed).
- `tests/view/map-catalog.test.mjs:122` — `"Zbocze · 0 z 2"`.
- `tests/view/map-catalog.test.mjs:123` — `"Pustkowie · 0 z 3"`.
- `tests/view/map-catalog.test.mjs:247` — `"Las · 0 z 10"`.
- `tests/view/map-catalog.test.mjs:293` — `["Las · 1 z 10"]`.
- `tests/view/map-catalog.test.mjs:686` — `"Las · 10 z 10"` (not examined further).
- `tests/view/maps-screen.test.mjs:241` — `"Las · 0 z 10"`.

These are outside my Change (`tests/view/catalog-lines.test.mjs`) and are named, not changed. Their file is failing now, see the extra runs above. Other `git grep` matches (`brak energii natury: 0 z 10`, `za małe zużycie: 9 z 10` and similar) state other counts and are unrelated.

## Defects left uncorrected

Not applicable: this is a slice, not a fix or a correction.

## Questions

None.
