# Report: executor of slice 14

**Status:** done with concerns

The rule of D-1352 works. One sentence of the slice's *Goal* does not hold in full: the carrier does not reach the stock of a list with „pemikan” (see *Concern for Slice 15*).

## Commit and files

`e76c7b295` on `task/kolejne-mapy-kucharza-s14`

- `balance/character.mjs` +9 -4
- `balance/craftwork.mjs` +88 -8
- `balance/stock.mjs` +88 -8
- `tests/balance/craftwork.test.mjs` +17 -3
- `tests/balance/dishes.test.mjs` +4 -2
- `tests/balance/meat-stock.test.mjs` +289 -0

## What was made

- `rawListOf` counts meat as wolf carcasses: all meat of the list is added first and then rounded up. The entry is marked `forMeat`.
- For such a list, a candidate or supplier measured with the cook, whose map leaves the carcass, runs with the carcass added to „Wynieś”, up to the list's count. This holds for first, second and fed attempts. A supplier also brings the carcasses that its candidate's own program needs.
- Carcasses are dressed one at a time when a dish or the list needs the meat.
- Lists with no meat share the same chunk with the same arguments as before.

## Concern for Slice 15: the carrier's fiber

The *Goal* says the stock of a list with „pemikan” on `wastelandWreck` holds the parts of the carrier too, out of the runs of „Las — wataha” alone. It holds meat, berries, sticks and hides, but no fiber. „nosidło” takes 2 hides and a rope, which takes 3 fiber. `forestPackCook` has no rule that gathers fiber, though it names fiber on „Wynieś”, so this was so before the change.

Probe (`executor-14-probe-carrier.mjs`), for 3 pemmican and 10 sticks, with the practice of a solved „Las — głębiej” and, where fed, the supplier `forestEdge` with `forestBest`:

| List | Candidates | Runs | Complete | Chest |
|---|---|---|---|---|
| no carrier | `forestPack`, no supplier | 100 | no | empty |
| no carrier | `forestPack` fed by `forestEdge` | 26 | yes | 2 carcasses, 11 berries, 20 sticks |
| carrier | `forestPack` fed by `forestEdge` | 230 | no | 2 carcasses, 11 berries, 14 sticks, 2 hides, no fiber |

- The supplier in the probe is my choice. Which map supplies `forestPackCook` in a real measurement was not measured. Of the reference programs of the first three maps, run with no practice, the four that fill its sticks and berries brought no fiber.
- „Las — wataha” from an empty chest alone did not fill the list. On the seeds 1 to 100 the cook solved it on 95 with supplies and no carcass on „Wynieś”, on 35 with supplies and a carcass, and on 1 with a carcass and no supplies. In the probe the stock therefore rests on a fed attempt.
- An incomplete stock is still used, so the character would start with pemmican and no carrier.

**Question 1.** What does the program of Slice 15 do about the carrier?
- a) `wastelandWreckPemmican` names no carrier. The list completes, and the program has fewer places. **Recommended**, if it solves the map so.
- b) It names the carrier and goes without it. The report says the stock was not gathered in full, and the stock takes about 230 runs.
- c) `forestPackCook` gathers fiber. This goes against Slice 15's *Goal* (no program of an older map changes) and may move results that stand.
- d) The stock rule brings the carrier's parts from another map. This needs a wider decision than D-1352.

A second limit for Slice 15: a carcass takes 5 places and the chest has 60. A list of 6 pemmican, 15 sticks, a second lantern and the carrier takes 66 and is given up with no run.

## Checks

| Command | Exit code |
|---|---|
| `node scripts/test-node-file.mjs tests/balance/meat-stock.test.mjs`, before the code: 8 of 9 cases fail on assertions | 1 |
| The same file in its last form, against a copy of the old code: 8 of 9 cases fail on assertions | 1 |
| `npm test -- tests/balance/meat-stock.test.mjs`, 9 cases | 0 |
| `npm test -- tests/balance/dishes.test.mjs` (1 case failed before its change: the two new dishes) | 0 |
| `npm test -- tests/balance/craftwork.test.mjs` (1 case failed before its change: the two new maps) | 0 |
| `npm test -- tests/balance/progression-feed.test.mjs` | 0 |
| `npm test -- tests/balance/progression-character.test.mjs` | 0 |
| `npm test -- tests/balance/progression.test.mjs` (99 s) | 0 |
| `npm test -- tests/balance/agreement.test.mjs` | 0 |
| `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (first run: 1 error, a quotation of mine that began mid-sentence; corrected) | 0 errors |
| `npx eslint balance tests/balance`; `npx prettier --check` on the changed files | no findings |

- The case „a candidate with no creature … give no meat” passes on the old code too, where no run brings a carcass. It guards the limit of the rule.
- The case on the filled list failed once after the code was written. It first ran „Las — wataha” alone, with no practice and with the carrier in the list. It now has practice and a supplier, and asks for hides in place of the carrier, for the reasons in the concern above.
- While the listed tests ran, I rewrapped comments in `balance/craftwork.mjs` and `balance/stock.mjs` and corrected the quotation in `meat-stock.test.mjs`. Of the tests only `meat-stock` ran again after that; ESLint and the foundation check did too.
- Memory and disk were waited for in a loop before each of the seven `npm test -- tests/balance/…` runs of the list. The size test went through the queue. My direct `node` runs, the build, the probes and the last run of `meat-stock` had no check of their own; 12.9 GB of memory and 50 GB of disk were free when I looked before the build.
- „Tests in 2 processes” was not set by a switch: each run was of one file.
- Not run: the full suite and the measurement of the maps, which are not this slice's.

## Own-work check

Requirement most at risk: no result that stands moves. `executor-14-probe-same.mjs` brought out the stocks of every reference program's list on `wastelandWreck`, for the cook and for the mage, from four candidates (three of the cook, two with wolves), at most 8 runs an attempt, with the old and with the new code. The digests of lists and stocks are equal: cook `43f099ee…`, mage `0f3f66f6…`, 38 different lists each, 15 stocks of each from fed attempts. This is no full measurement.

## Walk

The change alters nothing a user sees in the running product: it touches the balance instrument and its tests alone.

## Choices

- **Meat counts as the carcass that gives the fewest pieces, the wolf's.** A candidate whose map has bears alone would bring none. No map measured with the cook has a bear today. Rejected: counting either carcass, which needs a second way of counting in every comparison of stocks. Cost if wrong: a later cook's map with bears alone gives no meat until this is widened.
- **The mark `forMeat`.** It tells meat from a carcass that a list names itself, which D-1352 leaves as it was. Rejected: no mark, which would bring out carcasses for a list with no meat.
- **The changed „Wynieś” goes in the chunk's arguments,** so the key of a saved result differs for a list with meat. Rejected: a change inside the runs, which a saved result would not show.
- **Where a program already names the carcass, the larger count holds,** not the sum, which would take more of the backpack than the list needs.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-1352, D-952 and the starts of D-480 and D-1311, for the rule itself and what it stands on.
- `balance/extraction-stock.mjs` whole, and parts of `lines.mjs`, `fingerprint.mjs` and `progression-text.mjs`: who else reads a stock's list, and the key of a saved result.
- `src/browser/sim/`: parts of `trip.ts`, `loot.ts`, `map-loot.ts` and the data of dishes, maps, skills and actions.
- `plan.md`: searched for the carrier, which showed the *Goal* of Slice 15.

## Other places that state what changed

Searched in `balance/`, `tests/balance/`, `.claude/`, `guidelines/` and `README.md`, not in the whole repository, for `D-1292`, „raw ingredients”, „four dishes” and `forestUprooted`, not each in every place. Changed: comments and cases in the files of my *Change*. Named only, outside it:
- `.claude/skills/loop2-balance/SKILL.md:370` (the point „Dishes”) and the paragraph on fed stocks from line 404 say nothing of meat or carcasses.
- `foundations/decisions.md`, D-1352, *Verification*: „No invariant and no test checks any part of this decision” no longer holds; `meat-stock.test.mjs` carries `decision:` lines for its three sentences.
- `balance/progression.mjs`: its head comment tells how a dish is gathered and not meat; the plan keeps this file unchanged.

No code was taken over.

## Working copies

`.runs/wt-14/.runs/executor-14/` held the probes, the logs and a copy of the old `balance/` with the build. Removed. The two probes stand beside this report. To run one, put it in a directory two levels below the worktree's root, as `.runs/<name>/`; `executor-14-probe-same.mjs` also takes the path of a tree with `balance/`, `dist/` and `tests/`, relative to itself.

**Unread material:** `tests/sim/reference-programs.mjs:2405-2620`, the plan's range, was read whole. `plan.md` and `task.md` were read only in the passages named and by search. All else that the dispatch names was read whole.

**Searches not found or unclear:** none

# Follow-up: the crash on „Las — wykrot”, `dishes.test.mjs` and the measurement

**Status:** done with concerns („Las — wykrot” is measurable again and its share is 61 %, not the 57 % of main; see below)

## Commits on `task/kolejne-mapy-kucharza-s14`

- `e0bcc883e` the crash: `balance/stock.mjs`, `tests/balance/meat-stock.test.mjs`
- `a2791819a` merge of `task/kolejne-mapy-kucharza` (`ae3c7ed1b`, berry density of the wasteland back at 0.3)
- `18096810c` `tests/balance/dishes.test.mjs`
- `34b069924` the findings of the review, reported in `fix-1.md`

## The crash

Cause, verified by the failing test with the same message and stack: in a fed attempt the supplier's carcasses come from two lists, the measured one and the fill target of the candidate. Where both ask for meat, `wolfCarcass` stood twice on the list „Wynieś”, which the game refuses (D-181). It happens on „Las — wykrot” since `wastelandWreckPemmican` also counts there. The entries of one carcass are now added together, as D-952 adds the needs. Only lists that crashed before get another result; this is by reasoning, no comparison of digests was run.

## `dishes.test.mjs`

The case now names, for each reference program, the exact dishes it holds and the exact dishes it asks the stock for; `slopeHutTwoDishes` (berry soup, mushrooms with berries) and `wastelandWreckPemmican` (pemmican) are both in it. Every other program is held to none, as before.

## The measurement

GitHub run 53124112423 on `18096810c`, `--maps slopeHut,wastelandWreck,forestUprooted --tuning-seeds 1-100`, success, 1808 s of the command on 4 threads. `34b069924`, the commit after it, changes no code of the game or of the instrument.

| Map | Program | Solved (seeds 1-100) | Median game minutes | Deaths by cause | Runs at the cap |
|---|---|---|---|---|---|
| Zbocze — chata | P67 | 28 % | 1853 | cold 57, hunger 7 | 8 |
| Pustkowie — rozbity wóz | P68 | 45 % | 360 | cold 47, hunger 8 | 0 |
| Las — wykrot | P69 | 61 % | 640 | cold 26, combat 13 | 0 |

| Map | Best share | Opener | Opener's best share | With the opener's character | Harder than the opener |
|---|---|---|---|---|---|
| Zbocze — chata | 28 % | Las — rozstaje | 84 % | 18 % | yes |
| Pustkowie — rozbity wóz | 45 % | Zbocze — chata | 28 % | 44 % | no |
| Las — wykrot | 61 % | Las — wataha | 95 % | 4 % | yes |

- The rows of the two new maps are the same, digit for digit, as in run 53116324520 before the fix. The 30 % of the wasteland belonged to the lower berry density, since reverted.
- **Concern: „Las — wykrot” went from 57 % on main (run 53118870633) to 61 %** (combat deaths 20 to 13, cold 22 to 26). Point 12 of the task says that the results of the existing maps do not change. Likely cause, not verified: the two new maps stand before it in the data and are measured with the cook, so the cook comes to it with the practice of two more first solvings. The fix of the crash cannot be compared there, since without it the map gives no number. Its share with the opener's character is 4 % on both. To see what does it, the map would have to be measured with the new maps left out of the practice.
- The program is P69 and not P67 because two programs stand before it in the list; whether it is the same program was not checked.

## Checks

| Command | Exit code |
|---|---|
| `npm test -- tests/balance/meat-stock.test.mjs`: new case before the fix, 1 fails; after, 10 pass | 1; 0 |
| `npm test -- tests/balance/progression-feed.test.mjs`, 26 pass, before the merge | 0 |
| `npm test -- tests/balance/dishes.test.mjs`: before the repair 1 fails; after, 11 pass | 1; 0 |
| `npm test -- tests/balance/craftwork.test.mjs`, 42 pass, after the merge | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py`, through the queue | 0 |
| `foundation_check.py`, 0 errors | 0 |

Not run: the full suite, `progression-feed` again after the merge, any map measurement on this machine. A first measurement run, 53123842419, was cancelled: it was on the old berry density.

The measurement took 30 minutes of its command. It ran on 4 threads; `--jobs` sets the number.

**GitHub:** the branch was pushed only for the measurement; its remote copy is deleted.

**Working copies:** `.runs/wt-14/.runs/executor-14/` (scripts, logs, downloaded results) is removed.
