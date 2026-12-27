PASS bd2657fada8dd2b2a1d093bcad111d6e525a5f0e

Review of the correction, range `5dd510c37ec31d6472c08f2bfee57852e99dbbe2..bd2657fada8dd2b2a1d093bcad111d6e525a5f0e` (one commit, 4 files, +124/−21). Both remarks are made. New findings: 1 Minor, nothing blocking.

## The remarks

| Remark | Made? | Evidence |
|---|---|---|
| 1. On a phone the sheet stays at a scroll of the page while the focus is in its text or number field, and closes as before otherwise; a test of both; manual steps for Mariusz | **made** | In Chromium at 360×740, with the number field focused and the page scrolled, the sheet stays open and takes typing. The new test in `tests/view/over-screen.test.mjs` holds: text and number field, the field left, a checkbox, a field outside the sheet. It fails when the new rule is removed, when it counts any field of the page, and when it counts any type of input. The manual steps stand in the author's report; the orchestrator still has to put them into the request. |
| 2. The window beside a tile fits at 1280×720, a longer content scrolls inside, the controls are reached with no scroll of the page; checked in Chromium on sticks, with a screenshot | **made** | In Chromium at 1280×720 I opened the details of all 32 tiles of a chest holding every item of the game: each window lay whole on the screen, beside its tile and not over it, each control could be hit at its middle, the page did not scroll. The tallest window was 574 px, so nothing scrolls inside at that size today. At 1280×500 the content scrolls inside the window, which stands from 8 to 492 px. The author's screenshot opens and shows the sticks. |

`src/browser/sim` is unchanged in the range, so by the remarks the full measurement of the maps is not repeated.

## What the shared part does to the other blocks

- **Explanation of the resurrection plaque** (a window in both layouts): at 360×740, 360×560, 740×360 and 1280×720, with the plaque at three heights each, it stood whole on the screen and never over its plaque. The old place under or over the plaque holds wherever one of them has room.
- **„Autorzy grafiki”**: a window in the middle, or a sheet with no field to type in; neither new rule reaches it.
- **Card of the screen Wiedza**: only a sheet, with no field to type in; it closes at a scroll as before.
- **A page scrolled while the window stands at the side of its tile**: the window moves with the tile. When the game redraws it, it stays with the tile and does not jump.

## Findings

### Critical, Important

None.

### Minor

**1. No test holds that the right edge of the tile is measured.**
- Place: `src/browser/view/over-screen.tsx`, `measuredPlace`, `right: rect.right`.
- Reason: with `rect.left` in its place, all of `tests/view/over-screen.test.mjs` passes, though the window would then lie over most of its own tile. The new cases call `windowPlace` with numbers given by hand; none draws the block at the side of its tile.
- The code is right: in Chromium no window lay over its tile.
- Fix, if wanted: one case that draws the block with a window too tall for both rooms and reads its `left`.

## Notes, no findings

- In a window lower than about 590 px, „✕” lies over the text that scrolls under it (`a screenshot of the details window at a height of 500 px, showing its close button over the scrolling text, kept only in the working record`), which the styleguide forbids. D-396 says that a fault of the computer layout below 720 px is not fixed, and at 720 px nothing scrolls today. It would become a finding if the details of some item grew past 704 px.
- The window at the side covers neighbouring tiles and, at 1280×720, part of the heading of the screen. The author names this cost. It follows from the window having to be whole on the screen.
- The number of pieces is typed first and the red button touched next. That touch takes the focus out of the field, so a scroll of the page made by the keyboard as it closes would still close the sheet. The remark asks for no more than the field, and the author's step 5 has Mariusz look for this.

## Declined to judge

- The behaviour of a real phone's on-screen keyboard: no phone was used.
- Firefox and Edge, which D-396 names too: only Chromium was run.

## Checks run

| Command or method | Result |
|---|---|
| Type check and build of the browser code at the head, in my copy | exit 0 |
| Probe in headless Chromium through `playwright-core`, one browser, closed after it: the real screen Siedziba with the real stylesheets, without the menu bar, on a made-up game state | as given above; no error of the page |
| `node --test --test-concurrency=2` on view over-screen, headquarters-screen, chest-discard, knowledge-kind-tab, character-screen | exit 0, 173 pass |
| Seven hand-made faults in the built `over-screen.js` | six make a test fail; the seventh is finding 1 |
| `python -B tests/quality/test_styleguide_length.py`, `test_guideline_tables.py`, `test_function_and_file_size.py` | exit 0 each |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| Search for other places that state when a sheet closes or where the window stands, in `src`, `foundations`, `guidelines`, `tests` | none left stale |

To repeat the probe: put `review-correction-probe-entry.mjs` as `.runs/p/entry.mjs` in a built tree, bundle it with esbuild to `.runs/p/b.js` (format esm, `process.env.NODE_ENV` set to production), put `review-correction-probe-run.mjs` in the root of that tree and run it with `node`.

Not run: `npm test` whole and `tests/browser/`, left to CI (the author reports the five browser files as exit 0); ESLint and Prettier, reported by the author as exit 0; `tests/sim` and `progression`, since the simulation is unchanged.

## Long commands

None over 15 minutes.

## Reaches beyond the dispatch

- `src/browser/item-details.css`, `headquarters.css`, `credits.css`, `resurrection-plaque.tsx`, `credits-section.tsx`: what the shared part does to each block.
- The author's screenshot, downloaded from its public address.

## Working copies

- `.runs/review-whole/corr`, a detached worktree of the head: its link to `node_modules` removed first, then the worktree, then `git worktree prune`.
- `.runs/review-whole`: removed. Nothing remains.

## Unread material

- D-40 and D-217: read by their binding sentences in the index, not whole.
- D-396: its binding sentences read whole, its rationale and rejected variants not.

## Searches not found or unclear

None.
