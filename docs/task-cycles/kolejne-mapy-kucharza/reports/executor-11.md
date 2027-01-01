# Report: executor of slice 11

**Status:** done

**Commit:** 736eb59b3598e0cc0f09cf32dda7f7b5da8c715f on `task/kolejne-mapy-kucharza-s11`, on the base bfafbbdaf. Not pushed.

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/catalog-lines.test.mjs` | 56 | 22 |
| `tests/view/strip-lines.test.mjs` | 69 | 28 |
| `tests/view/region-strips.test.mjs` | 11 | 11 |
| `tests/view/end-window-lines.test.mjs` | 13 | 0 |

What changed:

- Numbers that follow from one more map in Zbocze (17 to 18) and in Pustkowie (6 to 7): counters, empty places, strip widths (2400 to 2540 px; on the phone 592 to 688 px), positions of the circles behind the new one, circles beyond the right edge.
- The full list of circles of Zbocze has the hut after Zbocze III with the condition „? · po: Las — rozstaje”; the list of Pustkowie has the wagon after Pustkowie III.
- New case in `catalog-lines`: with every map around them open, „Postęp” shows neither map before its opener is solved, and each in its place after it. Quotes D-1351, both sentences.
- New case in `strip-lines`: the circle of each map is a padlock before and waits after. Quotes D-1351.
- `end-window-lines`: „Las — rozstaje” offers „Zbocze — chata”, which offers „Pustkowie — rozbity wóz”; the wagon joins the maps that open none. Quotes D-1351.

No assertion was removed, turned into a containment or given a tolerance.

## Checks

Each of the four commands is `npm test -- tests/view/<file>.test.mjs`, run one after another, after a loop that waits for 5 GB of free memory and disk.

| File | On the base | After the change |
|---|---|---|
| `catalog-lines` | exit 1, 4 of 21 fail | exit 0, 22 pass |
| `strip-lines` | exit 1, 4 of 11 fail | exit 0, 12 pass |
| `region-strips` | exit 1, 4 of 29 fail | exit 0, 29 pass |
| `end-window-lines` | exit 0, 12 pass | exit 0, 12 pass |

The 12 failures on the base are the ones Slice 7 leaves for this slice.

- `npx prettier --check` on the four files: exit 0. `npx eslint` on the four files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npm ci` through the shared queue: exit 0.
- Not run: the whole suite, `tests/quality` and any directory of tests, as the constraints say.
- No check ran longer than 15 minutes. No long measurement is left to the orchestrator.

## Own-work check

Requirement most likely missed: each map waits behind the map that opens it and is offered after it. The old cases held only counts and places, and `end-window-lines` passed on the base, so it knew nothing of the new maps.

Check: for a moment in `src/browser/sim/data/map-rows-cook.ts` the hut was opened by `slope` and the wagon by `wasteland`. Then `catalog-lines`, `strip-lines` and `end-window-lines` each ended with exit 1, the two new cases and the case of the buttons among the failures. The file was restored with `git checkout` before the commit. A wrong place in the data was not tried by a break.

Walk: the slice alters tests alone, so it alters no behaviour a user sees.

## Choices

- `region-strips`, the case of a strip that fits its area: the width of the window went from 2400 to 2540 px, the new width of the strip of Zbocze, so the case still checks the exact fit. Rejected: using another region, which changes what the case is about. Cost if wrong: one number.
- The two new cases stand apart from the existing ones, because adding „Las — rozstaje” to the solved maps of an existing case would change what that case is about.
- The short demand of the two maps in „Postęp” (such as the words for the fed residents) is not asserted here: the slice's goal names places and openings only.
- A comment in `region-strips` named a map „Las — wąwóz”, which the data does not hold, as the opener of the rest of Pustkowie. It now says that the maps that open it are not solved.

## Reaches beyond the dispatch

- `tests/sim/hut-and-wreck-maps.test.mjs:100-160`, for how Slice 7 quotes D-1351.
- `.the-way/elements/decisions/template.md`, passages on the line `decision:` and *Verification*, for the form of the quotation.
- `plan.md`, lines found by a search for D-1351, `map-catalog.test` and `maps-screen.test`, to see which slice owns the places below.

## Working copies

`.runs/worktrees/kolejne-mapy-kucharza/.runs/wt-11/.runs/executor-11/` held a run script, the edit script and logs. Removed. No worktree or clone was made.

**Other places that state what changed:** searched over the files git lists, without `.the-way`, for „z 17”, „0 z 6”, and "six", "sixteen" and "seventeen" maps in Polish and English. Found and changed: the places in the four files. Found and only named, outside this slice's *Change* and in the *Change* of the slice at line 154 of the plan:

- `tests/view/map-catalog.test.mjs:242-243`, `:258`, `:378-379`, `:811`
- `tests/view/maps-screen.test.mjs:90-91`

Code taken over: none.

**Unread material:** none

**Searches not found or unclear:** none

## Problems observed

- `foundations/decisions.md`, D-1351, *Verification* says "No invariant and no test checks any part of this decision". Since Slice 7 `tests/sim/hut-and-wreck-maps.test.mjs:121` and `:132` quote it, and now three files of this slice do too, so the sentence no longer holds. The foundation check does not report it. It is outside this slice's *Change*.
