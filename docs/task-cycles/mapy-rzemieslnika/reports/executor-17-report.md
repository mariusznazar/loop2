# Report: executor-17 (slice 17, the tests of the screens hold the rungs)

**Status:** done

## Files and commits

Commit `f7bd16b2` "test: :white_check_mark: hold the four order rungs in the tests of the screens" (not pushed).

| File | Added | Removed |
|---|---|---|
| `tests/view/catalog-lines.test.mjs` | 52 | 31 |
| `tests/view/end-window-lines.test.mjs` | 12 | 0 |
| `tests/view/map-catalog.test.mjs` | 16 | 16 |
| `tests/view/map-lines.test.mjs` | 5 | 1 |
| `tests/view/maps-screen.test.mjs` | 3 | 3 |
| `tests/view/region-strips.test.mjs` | 28 | 26 |
| `tests/view/strip-lines.test.mjs` | 49 | 11 |

Every changed expectation has its cause in the data: Slice 14 added four rungs (two in Las, two in Zbocze), so Las holds 19 maps, Zbocze 10, the data 37. No code of the screens or data changed.

Added coverage, beyond updated counts:
- `catalog-lines`: the case of the order maps' rows now also reads the four rungs' facts (9 ropes, 5 hatchets, the kit, 6 knives); its name says so.
- `end-window-lines`: each of the four order maps offers its rung and nothing else.

## Checks

- `npm run build` through the queue: exit 0.
- Before the change, `npm test -- tests/view/<file>` for the seven files and `maps-record`: `catalog-lines` 1 (5 fail), `map-catalog` 1 (4), `map-lines` 1 (1), `maps-screen` 1 (1), `region-strips` 1 (8), `strip-lines` 1 (4), `end-window-lines` 0, `maps-record` 0.
- After the change, `python .runs/heavy/heavy.py -- npm test -- tests/view/<file>.test.mjs`: `catalog-lines` 0 (18 pass), `map-catalog` 0 (14), `map-lines` 0 (19), `maps-screen` 0 (5), `region-strips` 0 (26), `strip-lines` 0 (9), `end-window-lines` 0 (12), `maps-record` 0 (10).
- `python -B .the-way/elements/common/foundation_check.py` after `git add tests/view`: exit 0, 0 errors.
- `node node_modules/prettier/bin/prettier.cjs --check` on the seven files: exit 0.
- Not run: the full suite (not this slice's run), mutation testing (no simulation code changed), a measurement (none needed for tests).

## Own-work check

Requirement: each rung stands in the lists right after the map it grows from. Check: moved `forestGlade2` behind `slopeScree2`'s opener in `map-rows-orders.ts` (ahead of `slopeScree2`), built, ran two files. `npm test -- tests/view/map-lines.test.mjs` exit 1 (1 fail, 18 pass): the full list of `sendMaps()` catches it. `npm test -- tests/view/strip-lines.test.mjs` exit 0, as expected: the strips group by region, and the move did not change the order within Las. The data file was restored with `git checkout`, the build rerun (exit 0).

## Walk

The change alters no behaviour a user sees: it changes tests only.

## Choices

- The rungs' facts and way-on buttons were added to the cases that Slice 11 had brought the base maps to, rather than left to the counts alone. Rejected: counts only. Cost if wrong: two small assertions to remove.
- The cases that solve no order map keep their lists of open maps as they were, since a rung stays closed there.

## Reach beyond the dispatch

- `task-cycle/change/slice.md` (named by the method).
- `tests/view/*.test.mjs`: the seven files of *Change*, whole.
- `git show b96bc55a -- tests/view`: to see what Slice 11 had changed, which the slice's *Goal* refers to.
- A dump of the built `MAPS` (ids, openers, names) and `src/browser/sim/data/maps.ts` by search: to read the data's order.

## Working copies

No worktree or clone. `.runs/executor-17/` in the task's worktree held the edit script, the mutation script and the test logs; it was removed.

## Other places that state what changed

Searched the files git lists (without `.the-way` and `assets`) for `N z 17|8|33`, `thirty-three`, `33 maps`, `seventeen maps`, `all 33`. The remaining hits are counts of Pustkowie (8, unchanged) and an unrelated sentence in `src/browser/sim/data/maps.ts:480`. No other place to change or name. No code was taken over.

**Unread material:** none. The first output of D-325, D-466, the part map, `src/browser/AGENTS.md` and the two coding guidelines was truncated by the tool; they were read whole afterwards, after the commit, and gave no cause to change it.

**Searches not found or unclear:** D-466, *Verification*, says no test checks the place of a line of rungs or the places it lists for the maps of Las and for Zbocze; the full list of `sendMaps()` in `tests/view/map-lines.test.mjs` does check them (the own-work check above saw it fail), and checked the order before this slice too. The sentence stands outside this slice's *Change* and was left as it is.
