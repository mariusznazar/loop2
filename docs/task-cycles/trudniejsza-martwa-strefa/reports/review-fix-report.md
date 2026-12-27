PASS 4c4f809438ab36b7f4ec4168f57855bf78d2dd33

Review of the fix, `b0966fa4739c2625b415485a418d78a90d338720..4c4f8094`, two commits. The findings file holds Minor findings alone, so only a new Critical or Important finding would fail it; there is none.

## The findings of the file

1. **Header of a map run wraps on pause — remains in part (Minor, blocks nothing).** The case the finding opens with is mended: at 1280 x 720, paused, „Agent” on Martwa strefa III has a header of 40 px in one line with „Zakończ” in it, where with the old gap it has 88 px (measured on the same page, the gap alone switched). „Ala” and „Agent” now keep 40 px on every map with two requirements or more, paused and running. With the nine-letter „Magdalena” three maps still go from 40 to 88 px on a pause: Martwa strefa II, Martwa strefa III and Zbocze — rumowisko II. Before the fix it was seven maps. I agree with the author that the rest is no defect to chase here: the name is the player's and has no bound, and the rationale of D-311 accepts „a long header, which with the bar of the solving condition and three buttons may break”.
2. **Comment of `ready` — fixed.** It says that for `BANDAGING` alone the mage also holds what `armed` puts on, which is what the code does.
3. **Unwrapped comment in `map-lines.test.mjs` — fixed.** Words unchanged, lines wrapped.

None was contested.

## New findings in the fix diff

Critical: none. Important: none.

Minor:

1. **`src/browser/run-screen.css:420-424`: two declarations without effect.** The phone layout's block sets `column-gap: var(--space-xs)` and `row-gap: var(--space-s)` on `.run-header`, now the very values of the base rule at line 243. A reader takes them for a difference between the layouts that no longer exists. Removing them changes nothing drawn; the comment above them, which reckons the row of 344 px from `--space-xs`, would then have to point at the base rule. Leaving them is defensible too, since they keep the phone's reckoning safe if the computer's gap changes again.
2. **`reports/fix-report.md`, not the code:** it says that „Magdalena” breaks the header only on Martwa strefa II and III. Its own `fix-header-heights.json` and my run show Zbocze — rumowisko II as well (88 px paused), a map already in the game that broke before too. The number for the description of the request is three maps, not two.

What I checked that the fix could have broken: the phone layout (every part of the header has the same place and size with the old and the new rule, III paused, 360 x 740); the computer header's look, in my own screenshot (parts 4 px apart, still told apart by their frames, „Zakończ” in `danger` beside „Restart”; the warnings and „Koniec przejścia” stand in the same row and were not looked at); no value in place of a token and no token changed, in line with the styleguide's rule „A fault of one screen is fixed in its component”, whose good example is this very mend. No other place states the header's gap in the computer layout: searched for `run-header` in the stylesheets and the styleguide, and D-311 names no gap. No code made to pass a test.

## Declined to judge

- Reserving the width of „(pauza)” or letting the words over the bars break, so that no name makes the header jump: a design choice beyond the finding, named by the author for the human.

## Checks

In a worktree of the head, unless noted.

- `npm ci`: exit 0. `npm run build`: exit 0.
- The header probe `review-whole-2-header-probe.mjs`, run again in Chromium: exit 0; its output is identical to the author's `fix-header-heights.json`.
- An added case of the probe, comparing the place and size of each part of the header with the new and the old gap, phone and computer, with a screenshot: exit 0; phone identical, computer 40 against 88 px.
- `node --test` on `tests/sim/saved-game-suppression.test.mjs` and `tests/view/map-lines.test.mjs`: 27 pass, 0 fail.
- `node --test tests/browser/screen-layout.test.mjs`: 28 pass, 0 fail.
- `npm test -- tests/quality/test_quality_invariants.py`: 8 tests, OK. `npm test -- tests/invariants/test_browser_view_token_values.py`: 4 tests, OK.
- In the reviewed worktree, `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn.

Not run: the full `npm test` (forbidden by the handoff); the test of the rule of size (the fix changes a stylesheet and comments of tests, no function); a new measurement (no game data and no reference program changed).

Checks over 15 minutes: none.

## Reaches beyond the dispatch

- D-311 in `foundations/decisions.md`: whether it accepts a header that breaks, as the fix and its comment say. D-515 as far as it speaks of the header: the phone layout.
- `guidelines/styleguide-browser-view.md`, the rule „A fault of one screen is fixed in its component” and the lines on spacing: the change is one of style.
- `reports/fix-handoff.md`: what the fix was allowed to change.

## Working copies

`.runs/review-fix/`, with a git worktree of the head in `head/`: removed, `git worktree prune` run. One copy of my screenshot stays in the session's scratch directory, outside the place the rule gives: `a file in the session scratch directory`; removed after this report was written.

## Unread material

`guidelines/styleguide-browser-view.md` was read only in the rule and the lines named above, not whole; the dispatch names no guideline file. Of the dispatch itself: none.

## Searches not found or unclear

- none
