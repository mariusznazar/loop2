PASS 4b111fd5005af88556429930daf0730708796a25

Review of the return step, range `e25276f8..4b111fd5`: one guideline point and three comments; no running code, no test assertion and no foundation entry changed.

## Findings

### Critical

none

### Important

none

### Minor

1. **The new styleguide point promises more than the scroll does.** `guidelines/styleguide-browser-view.md:1554` says the button „przewija stronę, aż okno stoi całe”. `windowScroll` (`src/browser/view/controls/react-tutorial-window.tsx`) scrolls until the window stands whole, *and no further than what stands above it leaves the browser's window*. A tutorial window taller than the screen therefore never stands whole; it takes the full room and scrolls inside. Evidence: the test case `windowScroll({ takenBottom: 1743, height: 900, viewport: 740 })` gives 1743, not enough for 900 px in 740 px. The focused button is still reachable, since the window then scrolls inside, so the player loses nothing. Suggested wording: „aż okno stoi całe albo ma cały ekran pod sobą wolny od zdania i nagłówka”.
2. **Comments of the same kind left without the exception.** The step corrected three comments that said only a hint's own buttons answer, but these still give the reach with no exception for „Zamknij”: `src/browser/view/tutorial-tracker.ts:249` („The window and the steps keep everything out of reach”), and, less plainly, `src/browser/view/page-places.ts:216` and `src/browser/view/tutorial-layer.tsx:11` (the menu bar and the block of the screens as what a modal hint takes out of reach, though the sentence of a loss stands in that block). Each speaks of another matter, and `tutorial-reach.ts` holds the full rule, so a reader is not led to a wrong change; the marks themselves are set as the comments say.

### Out of scope

none

## Compared

- The new point against the code: the condition (room less than the button and 8 px at each side), focus from the keyboard only (`:focus-visible`), no scroll at the opening (the frame itself takes the focus and is left out) — all agree; only finding 1 differs. The reason cited, D-42, holds 2.4.7 Focus Visible.
- The place of the choice: a rule for the look goes to the styleguide; D-529's sentence (the window stands below the sentence and scrolls inside where the room is less) stays true beside it.
- The three comments against `outOfReachOf` and `goRound`: true.
- The four rows of *Settlements to record*: each stands where the return step's report says: styleguide for 1, 3 and 4; D-482, D-529 and D-536 with the styleguide for 2. Each agrees with the code of the whole change, read as a diff.
- *Verification* of D-482, D-529 and D-536: names the tests of the exception. None of the three lost a pair of examples in this range.
- Glossary „hint of the tutorial” and „step of the tutorial” still hold; no missing term that a sentence is misread for.
- The author's judgment that nothing the user sees changed agrees with the diff. No reserved choice, no screenshot among the commits, no invariant test changed.

## Declined to judge

- A focused button of a tutorial *step* out of view after the player scrolls away: the return report leaves it to the human; it is no part of the return step's texts.

## Checks

- `npm test -- tests/view/tutorial-window.test.mjs`: 0 (15 pass)
- `npm test -- tests/view/tutorial-step-reach.test.mjs`: 0 (19 pass)
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, exit 0
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings (read from its output)
- `npm run typecheck`: 0
- `npx eslint` on `src/browser/view/controls` and the two test files: 0
- `npx prettier --check` on the four files: 0
- `git status --short`: clean

Not run: the full gate, forbidden by the handoff; a real browser, since the range changes no running code. The scroll was judged from the code and its tests. No check took over 15 minutes.

## Reaches beyond the dispatch

- `git diff 31fa7b98..HEAD` of `src`, `foundations`, `guidelines`: to compare the entries and rows with the code they describe.
- `tutorial-reach.ts`, `react-tutorial-window.tsx` whole; passages of `page-sentences.tsx`, `page-places.ts`, `tutorial-layer.tsx`, `tutorial-tracker.ts`: the repeated search for „out of reach”, „own buttons”, „poza zasi”.
- D-42, the environment fact `wcag-focus-visible`, two glossary entries: the reason the new point cites, and the terms.

## Working copies

None made; `.runs/review-return/` was not created.

## Unread material

- `guidelines/styleguide-browser-view.md`: the changed passages and the part „Hints of the tutorial” in part, not the whole file.
- `guidelines/coding.md`, `guidelines/testing.md`: not read; the range changes only comments in code and tests.
- D-482, D-529 and D-536: the changed paragraphs and *Verification*, not each whole. D-286: as quoted in the task. The other decisions the return report lists as unchanged (D-402, D-546, D-507, D-501, D-526, D-528, D-499, D-47) were not reopened.

## Searches not found or unclear

none
