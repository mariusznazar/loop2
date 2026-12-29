# Report: executor of slice 7

**Status:** done with concerns

The concern is the 5 s limit of D-247. Both arrangements of the slice stay under it. A variant of the second, where the sets come whole so often that the six hardly wait, takes 6.2 s. Twelve loops that never wait take 7.4 s, on the task's base too. See *Question*.

## Files and commits

Commit `c8e45ed57` on `task/czekaj-na-komplet`:

| File | Added | Removed |
|---|---|---|
| `guidelines/coding-saved-game.md` | 2 | 0 |
| `src/browser/sim/loop.ts` | 22 | 8 |
| `src/browser/sim/types.ts` | 9 | 0 |
| `src/browser/sim/waiting-loop.ts` | 41 | 4 |
| `tests/sim/waiting-report.test.mjs` (new) | 243 | 0 |

- `types.ts`: `LoopWaited = { minutes, missing: TripEntry[] | null }` and the optional key `waited` of `AwayReportLine`.
- `loop.ts`: `passTogether` counts the minutes each loop waited; `catchUpPart` writes them into the line.
- `waiting-loop.ts`: `waitedInReport` adds the minutes to the line's and reads what is missing from the state at the end.
- `camp-minutes.ts`, named in *Change*, needed no change.
- The things taken at a setting off were already in the chest's change since Slice 6. Nothing was done twice; the first test asserts them.

## Checks

| Command | Exit code |
|---|---|
| `node --test tests/sim/waiting-report.test.mjs` before the code | not zero; 0 of 8 passed (see below) |
| the same after the code | 0, 8 of 8 |
| `npm run build` | 0 |
| `node --test --test-concurrency=2` over the six files of *Checks* | 0, 140 of 140, 19 s |
| `python -B .the-way/elements/common/foundation_check.py`, after `git add` | first run 1, last run 0 |
| `test_function_and_file_size.py` through the queue | OK, 2 tests |
| `npx eslint src/browser/sim tests/sim/waiting-report.test.mjs` | 0 |
| `npx prettier --check` over the changed code files | 0 |

- **Failing run before the code:** four tests failed on an `AssertionError`. Two stopped on a `TypeError`, since they read `waited.minutes` of a missing key. Two stopped on a wrong name of a constant in the test, `BALANCE.resurrection.uses`, corrected since; these two were never seen failing for their own reason.
- **First test:** its preparation was wrong at first. The character died of cold before the end of its first map run. I moved that end from minute 100 to 75; the expected 480 and 180 stayed.
- **Foundation check:** it failed once on my line `decision:` that did not begin a sentence of D-246. I removed the line, and then ran the new test file again: 8 of 8.
- **Breaks of the built files**, each run against the new test file, all caught:

| Break | Tests that failed |
|---|---|
| the key present with 0 minutes | 1 |
| the minutes of an earlier absence dropped | 2 |
| `missing` always null | 3 |
| the minute of setting off not counted | 4 |
| `missing` read from the chest before the absence | 3 |

- Not run: the full gate and `npm test`, as the handoff orders; view tests other than `away-report`, and balance tests.

## The two measurements

Script: `.runs/task-cycles/czekaj-na-komplet/reports/executor-7-measure.mjs`. Run it from the worktree's root after a build: `node <script> 5`; `ONLY=2b` picks arrangements by the start of their name. Its output is in `executor-7-measure.txt` beside it. Node 24.17.0, 5 repeats, 12 characters, 43 200 minutes, two other sessions possibly at work on the computer. The script gives the resurrection uses that never run out, so no loop stops, as the dearest measurement of D-247 did.

| Arrangement | Median | Longest |
|---|---|---|
| **1.** 6 wait for a lantern nobody makes, 6 go on „Las” | 2.86 s | 3.10 s |
| **1.** the same, the 6 on „Las — głębiej” | 3.90 s | 4.61 s |
| **2a.** 6 wait and work, 6 bring and take; the food runs out and the work soon stands | 3.86 s | 4.13 s |
| **2c.** as 2a with food and fire for 30 days, a lantern in each set, so all 6 wait to the end | 3.16 s | 3.20 s |
| **2d.** as 2c, the work never standing | 4.01 s | 4.05 s |
| **2e.** as 2c without the lantern, the sets asking for sticks that only the loops bring | 3.79 s | 4.34 s |
| **2b.** the sets come whole at once: 300 settings off, waiting 0.2 to 18 % of the time | **6.20 s** | 6.23 s |
| control for 2b: the same 12, nobody waits | 6.34 s | 6.87 s |
| control: 12 go on „Las — głębiej”, nobody waits | 7.41 s | 7.55 s |

- The two controls run on a build of the base `b36ae9aa2` gave medians of 6.21 s and 7.49 s. So the excess was there before this task.
- 2b costs no more than its control, so the time goes into map runs and not into the check of the set. I found no cheaper check that would repair it.
- 2b to 2e needed a chest with more room and stock than the game gives (capacity raised in the script). With the real chest the camp eats it empty, as 2a shows.
- In 2e only one set came whole in 30 days. No arrangement lies between it and 2b.

## Question

**Does 2b count as the second arrangement of the task, and what happens to the limit of D-247?** Twelve characters in loops that never wait are over 5 s already on the task's base, while D-247 records 4.8 s for its dearest case. I did not check why it grew.

Recommended: accept the slice, since in the arrangements as worded, half the characters waiting, every run is under 5 s; and put the 7.4 s of twelve running loops before the human as a finding outside this task, which D-247 asks for. The other way, making a map run's minute cheaper, is a rebuild of the simulation outside this slice's *Change*.

## Own-work check

- **Requirement most likely missed:** parts of a catch-up give the report of one whole catch-up, where a part's border falls on the end or the start of a wait.
- **Check:** the last test compares the whole state, both reports included, for absences of 10, 20, 35 and 400 minutes cut into parts of 1, 7 and 20.
- **Result:** equal in every case.

## Walk through the running product

No walk. The view does not show `waited` before Slice 19, and a player cannot turn on „Czekaj na komplet” before Slice 12. Point 13 of the task is left to the walk of Slice 19, as the *Goal* says.

## Choices

- **The minute of setting off counts as waited.** The character spends it at the camp, and its map run counts from the next one. Rejected: leaving it out. Cost if wrong: one minute for each wait.
- **`missing` can be an empty list:** the loop still waits, but only for the character's own action to end. Slice 9 has to accept `[]`, and Slice 19 has to leave out „brakuje” for it. Rejected: null, which the *Goal* keeps for a loop that does not wait.
- **A loop that begins to wait in the last minute** has no key yet, as the minutes start from 1. Where the line has the key already, `missing` is renewed.
- **A line stopped by a death in the absence** keeps its minutes waited, with `missing` null.
- **A stop in the open game, or „Zatrzymaj”, after an absence** leaves `waited` as that absence ended, like the rest of the line.

## Reach beyond the dispatch

- The plan's goals of Slices 9, 11, 17 and 19 and one row of its table of choices came up in a search for `waited`; I used 9 and 19 to see which shape they expect.
- `src/browser/sim/saved-game.ts` (the reading of a report line), `camp-pick.ts` and `camp-landing.ts`, `tests/sim/catch-up.test.mjs` in part: the shape of the line and the cost of a minute.
- `tests/sim/reference-programs.mjs`, listed by a script: the programs of the measured loops.
- `tests/quality/eslint-size-rules.mjs`: the limits of size.

## Working copies

- `.runs/executor-7/` held the scripts and, in `base/`, an export of `b36ae9aa2` with its build, made with `git archive` and not as a worktree. A junction to `node_modules` stood there for the build and was removed first. The whole directory is removed.
- A probe file `tests/sim/zz-probe.test.mjs` stood for a moment among the tests, outside my directory; removed, never committed.
- Kept on purpose: the measurement script and its output in `reports/`.

## Other places that state what changed

Searched over the files git lists: `AwayReportLine`, `awayReport`, `resurrectionUsed`, "time waited".

- Changed: the comments of `passTogether` and `catchUpPart`, and the list of optional keys in `guidelines/coding-saved-game.md`.
- Named only, outside *Change*: `foundations/decisions.md`, D-246, *Verification*, says that no test checks the time waited. The new file now checks it in the simulation; the loops counted apart stay unchecked until Slice 19.
- For Slice 9: `reportLine` in `src/browser/sim/saved-game.ts` refuses the key until then.
- Repeat, not merged: `game`, `withLoop`, `practised`, `waiter` and `maker` of the new test are close to those of `tests/sim/waiting-minutes.test.mjs`, which is outside *Change*. They differ: the new `withLoop` starts a changed map run with a chest that lets it go, so that a loop with the switch can begin in a map run.

**Unread material:** none; a part of the section *Recipes* of `guidelines/testing.md` was read only after the commit.

**Searches not found or unclear:** none
