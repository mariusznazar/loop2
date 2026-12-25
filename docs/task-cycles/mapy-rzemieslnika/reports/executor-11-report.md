# Report: executor-11 (Slice 11 — the tests of the screens hold the four orders)

**Status:** done

## Files and commits

Commit `b96bc55a` `test: :white_check_mark: hold the four order maps in the tests of the screens` (not pushed). Tests only, no code of the screens changed.

A second commit, `be9bbaa4` `test: :memo: bring the width of the path of Las up to date`, changes one comment in `tests/view/maps-scroll.test.mjs` (1 added, 1 removed), a file outside my *Change*, on the orchestrator's message.

| File | Added | Removed |
| --- | --- | --- |
| `tests/view/catalog-lines.test.mjs` | 52 | 26 |
| `tests/view/end-window-lines.test.mjs` | 5 | 1 |
| `tests/view/map-catalog.test.mjs` | 26 | 17 |
| `tests/view/map-lines.test.mjs` | 11 | 2 |
| `tests/view/maps-screen.test.mjs` | 3 | 3 |
| `tests/view/region-strips.test.mjs` | 28 | 26 |
| `tests/view/strip-lines.test.mjs` | 47 | 9 |

- The counts now read 33 maps: Las 17, Zbocze 8, Pustkowie 8.
- The lists and strips hold „Las — polana” and „Las — wilczy trop” after „Las — wyręb II” and before „Las — matecznik”, and „Zbocze — rumowisko” and „Zbocze — przełęcz” after „Zbocze III” (D-466).
- The window of the end after Zbocze holds six buttons in the data's order.
- A new case in `catalog-lines.test.mjs` reads the first two facts of the rows of the four orders, among them „4 h · 4 × Toporek do zrobienia” and „4 h · komplet do zrobienia”.

The cause of each changed expectation is the data: Slice 7 added four maps opened by Zbocze.

## Checks

Before the change, on the slice's base (each of the seven files, `npm test -- <file>`): all exit 1, 24 cases failing (catalog-lines 5, map-catalog 4, map-lines 1, maps-screen 1, region-strips 8, strip-lines 4, end-window-lines 1). These are the failures the earlier slices left to this one.

After the change:

| Command | Exit | Result |
| --- | --- | --- |
| `npm test -- tests/view/catalog-lines.test.mjs` | 0 | 18 pass |
| `npm test -- tests/view/map-catalog.test.mjs` | 0 | 14 pass |
| `npm test -- tests/view/map-lines.test.mjs` | 0 | 19 pass |
| `npm test -- tests/view/maps-screen.test.mjs` | 0 | 5 pass |
| `npm test -- tests/view/region-strips.test.mjs` | 0 | 26 pass |
| `npm test -- tests/view/strip-lines.test.mjs` | 0 | 9 pass |
| `npm test -- tests/view/end-window-lines.test.mjs` | 0 | 12 pass |
| `npm test -- tests/view/maps-record.test.mjs` | 0 | 10 pass |
| `npm test -- tests/view/order-page.test.mjs` | 0 | 7 pass |
| `npm test -- tests/view/order-header.test.mjs` | 0 | 4 pass |
| `npm test -- tests/view/maps-scroll.test.mjs` (beyond the slice's checks) | 0 | 3 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx --no-install eslint` on the seven files | 0 | |
| `npx --no-install prettier --write` on the seven files, then `--check` on `catalog-lines.test.mjs`, edited again after it | 0 | |

The full suite and `tests/quality` were not run: they belong to the cycle. The new case passed on its first run, since the data already existed; no invariant test was written or changed.

## Own-work check

Requirement most likely not met: "a screen that is wrong with a real order goes into the report with its fault". The seven files draw the orders in lists, strips and buttons, but none draws the page of a real order map. A one-off jsdom probe mounted the page of each of the four orders (`tests/view/map-page-setup.mjs`, `propsOf(id, ["forestEdge","forest","forestDeep","slope"])`) and I read its text: the goal sentence, the bars „Passa 0 / 4 h” and „Zrobione tutaj: {przedmiot} 0 / {n}” (three for the kit), the sentence of the same minute once, the solving sentence, „Teren”, „Co tu jest” and „Na tę mapę nie wniesiesz: …” all match the data rows. Probe exit 0, no fault found. jsdom shows no layout; nothing was looked at in a browser.

## Walk

The slice alters no behaviour a user sees: it changes tests only.

## Other places that state what changed

Searched the tracked files (without `.the-way` and `assets`) for "twenty-nine", "29 maps", "29 z 29", "fifteen maps", "six maps", "six of Zbocze", and `tests/view` for "z 15", "z 6", "2120" and "no map of the data".

- Changed: the places in the seven files (counts and comments).
- Changed outside my *Change*, sent back by the orchestrator: `tests/view/maps-scroll.test.mjs:15`, the comment on the width of the path of Las, from 2120 px to 2400 px (comment only). `npm test -- tests/view/maps-scroll.test.mjs` after it: exit 0; commit `be9bbaa4`.
- Named only, outside my *Change*:
  - `tests/view/order-header.test.mjs:5-6`: says no map of the data holds an order (your handoff leaves it to Slice 13).
  - `.claude/skills/loop2-balance/SKILL.md:346`, `:641`, `:676` and the same lines of `.agents/skills/loop2-balance/SKILL.md`: "29 maps". Lines 641 and 676 read as records of past measurements; line 346 is a quoted output line.
- Left as records: the *Rationale* at `foundations/decisions.md:15172`.

No code was taken over, so there is no repeat to merge.

## Choices

- Bar share expected as `300 / 17` (three of seventeen), an exact equality as before; rejected: a tolerance. Cost if wrong: a change in how the share is rounded fails the case.
- In the counter case of `region-strips.test.mjs` the scroll position for "one circle left" moved from 1700 to 1980, since the last circle now stands at 2320 px; the other expectations there are recounted for seventeen circles.
- Added the case on the facts of the real order rows, because the goal names their wording and the existing case in `order-page.test.mjs` uses rows of its own. Rejected: leaving it to that file. Cost if wrong: one redundant case.

## Reaches beyond the dispatch

- `src/browser/view/catalog-lines.ts` (the types and `rowFacts`): the shape of the facts of a row.
- `src/browser/view/strip-lines.ts` and `region-strips.tsx` (the lines with `share`): how the share is written.
- `src/browser/sim/data/items.ts` (names only) and `maps.ts` around line 200 and its map keys: names of the items and the order of the data.
- `tests/view/maps-scroll.test.mjs`: run and read at its head, since it draws the strip whose width changed.
- A listing of the built `MAPS` (identifier, name, region, opener, resources, attackers), to see the data's order.

## Working copies

`.runs/executor-11/` held run logs, a one-off edit script and the probe with its output; removed whole. `npm test` rebuilt `dist/` in the worktree, the product's own output.

## Unread material

none

## Searches not found or unclear

none
