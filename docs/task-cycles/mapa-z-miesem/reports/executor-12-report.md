# Report — executor of Slice 12

**Status:** done with concerns

The concern: `tests/view/maps-who.test.mjs`, outside this slice's *Change*, still states 24 maps of „Las” (see "Other places").

## Files and commit

Commit `2fc519fd40cd60285639e74f088813bd46ab9a0b` (base 8c3a30818).

| File | Added | Removed |
|---|---|---|
| `tests/view/catalog-lines.test.mjs` | 23 | 19 |
| `tests/view/strip-lines.test.mjs` | 18 | 7 |
| `tests/view/region-strips.test.mjs` | 25 | 24 |
| `tests/view/end-window-lines.test.mjs` | 3 | 1 |

What changed: „Las — wykrot” stands in the expected lists right after „Las — wataha III” (on the strip) and after „Las — wataha II” among the open maps of „Postęp” and the end window buttons, where wataha III is not open. Numbers that follow from one more map changed (24 to 25, known maps plus one where „Las — wataha” is solved, strip width, path points, arrow end, edge counters, circle positions after the new one, its padlock „? · po: Las — wataha”). It joins the list of maps that open none. Comments and one test title that listed the order or the count follow. No assertion was removed or loosened.

## Checks

Memory was 9 to 11 GB free before each run. Each file is one test process.

| Command | Base (8c3a30818) | After |
|---|---|---|
| `npm test -- tests/view/catalog-lines.test.mjs` | exit 1, 6 of 21 fail | exit 0, 21 pass |
| `npm test -- tests/view/strip-lines.test.mjs` | exit 1, 3 of 11 fail | exit 0, 11 pass |
| `npm test -- tests/view/region-strips.test.mjs` | exit 1, 7 of 29 fail | exit 0, 29 pass |
| `npm test -- tests/view/end-window-lines.test.mjs` | exit 1, 1 of 12 fails | exit 0, 12 pass |
| `npm test -- tests/view/maps-scroll.test.mjs` | exit 0, 3 pass | exit 0, 3 pass |
| `npm test -- tests/view/end-window.test.mjs` | exit 0, 18 pass | exit 0, 18 pass |

- `npx prettier --write` on the four files: all unchanged. `npx eslint` on them: exit 0.
- Foundation check: not run. No `decision:` line and no quoted sentence changed; the one changed test title is quoted nowhere else (searched).

Failing on the base, all passing after:

- catalog-lines: „Postęp” gives every region of the data with its heading…; the facts of a row keep the old order…; „Postęp” gives an empty place for each map not yet opened…; „Postęp” shows the rungs of Las in the data's order…; „Postęp” shows the three walls…; the counter of „Postęp” declines…
- strip-lines: the regions stand in the order…; each circle is solved, waiting or a padlock…; a region's counter counts every map…
- region-strips: the counter of a region…; the bar of a region…; the circles stand in the order of the data…; a circle the search does not find…; a strip longer than its area scrolls…; the computer layout holds the arrows…; the counter „jeszcze {n} →”…
- end-window-lines: the way-on buttons after a completion of Las…

## Own-work check

Requirement most likely missed: the new map waits behind „Las — wataha” on the strip. The four files assert its padlock, not its waiting circle on the strip. A one-off probe of the built `stripLines` with `forestPack` solved gave, exit 0: previous circle `forestPack3`, then `{"id":"forestUprooted","state":"waiting","name":"Las — wykrot","icon":"wolf",…,"x":3020,"y":124}`, then `forestHunt`. No test was added for it: „Postęp” and the end window tests already assert that it is open once `forestPack` is solved.

## Walk

The slice alters no behaviour a user sees: it changes tests only.

## Other places that state what changed

Searched `tests`, `src`, `.claude/skills`, `foundations` and `guidelines` for `z 24`, `24 maps`, `twenty-four maps|circles` and `3380`, and `tests` for files naming `forestPack3` without `forestUprooted`.

- Named only, outside my *Change*: `tests/view/maps-who.test.mjs:170` and `:463` expect „Kuba: 1 z 24”, and the comment at `:449` says twenty-four maps of Las. With 25 maps both texts should read „1 z 25”. The bar values there (8 and 4) round to the same numbers with 25. I did not run this file (it is not among the files I may run), so this is from reading. If no other slice holds it, the orchestrator has to send someone to it.
- `tests/sim/catalog-maps.test.mjs` and `tests/sim/ore-mark.test.mjs` name `forestPack3` without `forestUprooted`; I did not read them and they are not of this slice.
- Changed: the counts and lists in the four files of *Change*.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`: the method sends a slice to it.
- `src/browser/sim/data/maps.ts`, search for the row names only: to see where the new row is spread into the data.
- `tests/view/maps-who.test.mjs`, two passages: the search above.

## Working copies

No worktree or clone. An edit script and the test logs stood in `.runs/executor-12/`; the directory is removed.

## Choices

- In the edge counter case that scrolls to 2820 px, I kept the scroll and changed the expected „jeszcze 2 →” to „jeszcze 3 →” (the plan allows the number to change). Rejected: scrolling 140 px further to keep 2, which would change the input instead. Cost if wrong: none for coverage.

## Unread material

- `guidelines/styleguide-browser-view.md`: read the opening and the roles table (lines 1-60) only; no look or product file was changed.
- `foundations/part_map.md`: did not read lines 3-35 beyond locating the part `browser-view`.
- The other files and passages of *Read*: read.

## Searches not found or unclear

none
