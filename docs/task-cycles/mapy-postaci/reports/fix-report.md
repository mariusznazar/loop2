# Report of the fix of the review's findings: mapy-postaci

## Status

done. All six findings are fixed; one of the reviewer's breakages is answered with evidence (finding 1).

## Commits and files

Commit `328f7fc82` fix: :bug: break a long name in the counters of Postęp and hold the picked character's screen by tests (on `d22d69e56`).

| File | Added | Removed |
|---|---|---|
| guidelines/styleguide-browser-view.md | 7 | 5 |
| src/browser/maps-screen.css | 11 | 4 |
| src/browser/character-portrait.css | 1 | 1 |
| src/browser/view/catalog-lines.ts | 2 | 2 |
| src/browser/view/map-catalog.tsx | 2 | 2 |
| src/browser/view/maps-screen.tsx | 1 | 1 |
| src/browser/view/maps-who.tsx | 1 | 1 |
| src/browser/view/region-strips.tsx | 3 | 3 |
| src/browser/view/strip-lines.ts | 2 | 2 |
| src/browser/view/viewer-lines.ts | 2 | 2 |
| tests/view/maps-who.test.mjs | 183 | 2 |

No foundation entry changed: each sentence the findings name is now held by a test with its `decision:` line.

## The findings

1. **The card's fallback (D-1015).** New test: the picked character in an earning loop and in the manual map run, the team's own pick set to another character; the card picks the first that takes one. The reviewer's breakage „falls back to the team's old pick” now fails it. The breakage „stays empty” still passes, and I hold it equivalent: it gives `null` only while the page has no pick of its own, the hook sets that pick during the render, and the second pass then passes `null` through `pickAfter` to the first that takes one, so the player sees no difference. The same breakage applied on every pass (`null` whenever the character picked over the maps takes none) fails the new test: exit 1, 11 passed, 1 failed.
2. **Where and when a strip opens (D-1014).** New tests: every change of the pick opens the strip anew and between changes it stays, also over „← Mapy”; with no open map left the strip opens where the team's does; the rows keep the team's order in „Co daje” and „Postęp”; „Rozwiązana” on the strip and in the list at a map the picked character completed. The three breakages of the reviewer each fail now.
3. **The counters (D-325).** New test: the bar of a region, the counter of a region in „Postęp”, the counters under the tab names and the counter of „Co daje”. The four breakages each fail now.
4. **A long name in „Postęp” on a phone.** `.maps-catalog-counter` and `.maps-catalog-region-count` get `overflow-wrap: anywhere`, the second also `min-width: 0`. New jsdom test of both declarations. The reviewer's probe with a 60-letter name, in Chromium at 360 and 1280 px, both tabs: no side scroll, no text over its frame.
5. **Minor, the styleguide list.** The rule „No value in place of a design token” names the switch's button as a fourth place, with its sizes.
6. **Minor, comments.** The comments on what D-1013 and D-1014 decide now cite them, in the four places named and in the others of my diff with the same fault.

## Checks

Through `heavy.py`, tests in 2 processes, more than 5 GB free before each run; none longer than 15 minutes.

| Command | Exit |
|---|---|
| `node --test --test-concurrency=2 tests/view/maps-who.test.mjs` before the fix of finding 4 | 1: 10 passed, 2 failed |
| the two failures: the long-name test (`overflow-wrap` „normal”, the defect) and the new counters test (a fault of the test: the bar's share is not rounded) | |
| the same after the fix | 0 |
| `python review-whole-probe-mutations-1.py` and `-2.py` (each breakage) | exit 1 of the tests for every breakage but „card stays empty” (see finding 1) |
| `node names.mjs` (the reviewer's long-name probe) | 0 |
| all view tests (4398 of 4398) | 0 |
| `tests/browser/screen-layout.test.mjs`, `screen-acts.test.mjs` (34 of 34) | 0 |
| invariants design_token_contrast, design_token_sources, browser_view_token_values, browser_view_focus_outline | 0 each |
| quality function_and_file_size, quality_invariants, styleguide_length, guideline_tables | 0 each |
| `eslint src tests`, `prettier --check src tests`, `npm run typecheck` | 0 each |
| `foundation_check.py`, `check_instructions.py` | 0 errors |

Not run: `npm test` (forbidden locally; CI runs it), the simulation tests and the other invariant and quality tests.

## Own-work check

Each finding's requirement is checked as listed above. A fix reports no walk.

## Reaches beyond the dispatch

None.

## Working copies

`.runs/author/` (edit scripts, the adapted name probe, a breakage script, test logs): removed. The breakages and the probe's change of `standing-figure.js` were made in the built `dist/`, which was rebuilt afterwards. No browser is left open.

## Other places that state what changed

Searched tracked files outside `.the-way` and `foundations` for the other lists of the places a character's picture takes („na jej kafelku w karcie”, „obrazek postaci na”, „card on Siedziba, header”): the styleguide rule (changed), `character-portrait.css` and `character-portrait.tsx` (already name four places), the `decision:` lines of D-272 in `tests/view/character-screen.test.mjs` (named only: they quote the entry, whose quoted sentence is unchanged).

## Defects left uncorrected

none

## Unread material

The reviewer's report was read in its section „Working copies” and the lines after it; `review-whole-probe-long-name.mjs` and the two mutation scripts whole.

## Searches not found or unclear

none

## Choices

| Choice | Rejected way | Cost if wrong |
|---|---|---|
| the long name held by a jsdom test of the two declarations | a scenario in `tests/browser/` with a long name | jsdom lays out nothing, so another cause of a wide page would pass it |
| the new tests in `maps-who.test.mjs` | spread over the test files of the strips, lists and card | one long file for the switch |

## Problems

None.
