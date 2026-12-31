# Slice 3: the blank room at the end of a phone's page

## Status

**done with concerns.** Commit `6d8143e9e13598f70967fd14f41ffe96582964a4` on `task/podpowiedzi-grupy-funkcje`, base `b1b6caf626f0c2d5a484ba2be837c09a265567ec`. Not pushed.

Concerns:

1. The second acceptance criterion (a scroll by the hint leaves an open sheet, a scroll of the player closes it) is not held by the browser scenario, although the plan asks for that. No screen shows a later step beside a real sheet. The three sheets are the chest (Siedziba), „Autorzy grafiki” (the signed-out card) and a Wiedza card. A chest sheet opened on Siedziba closes on the way to the run screen (tried at 360 x 740). What holds the criterion is jsdom: `tests/view/over-screen.test.mjs` (a hint's scroll leaves the sheet, a player's act closes it) and the new case that the scroll back is marked as the hint's.
2. `foundation_check.py` exits 1 with three errors, none from this slice's lines. `tests/view/tutorial-window.test.mjs:176` and `:376` quote the old D-482 sentence (left to slice 4). `tests/view/tutorial-layer.test.mjs:720` quotes D-536 from the middle of a sentence; it came with `b1b6caf62` (slice 2) and needs the quotation widened to the start of its sentence.

## Files changed (added / removed)

| File | + | - |
|---|---|---|
| `src/browser/view/controls/react-tutorial-step.tsx` | 93 | 19 |
| `src/browser/styles.css` | 15 | 3 |
| `src/browser/view/controls/tutorial-reach.ts` | 10 | 3 |
| `tests/view/tutorial-step.test.mjs` | 69 | 0 |
| `tests/browser/tutorial-phone.test.mjs` (new) | 158 | 0 |

Beyond the dispatch's Change list:

- `tutorial-reach.ts`: `scrollPageForHint` takes an optional scroll `behavior`. The scroll back must be instant: while a step stands the stylesheet makes scrolls smooth, so the room would be gone before the scroll had moved.
- `tutorial-step.test.mjs`: three new cases (the room, the scroll back, the wait for fonts).
- Wait for fonts before the one scroll (`onceFontsStand`): a defect of slice 2's scroll that the walk found (below).

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/browser/tutorial-phone.test.mjs` with `src/` reverted to base | 1 ("rules never in reach, by number [7, 8]") |
| same, with the change | 0 (1 pass) |
| `npm test -- tests/view/tutorial-step.test.mjs` with `src/` reverted to base | 1 (35 pass, 3 fail: the three new cases) |
| same, with the font wait broken on purpose | 1 (the font case alone) |
| same, with the change | 0 (38 pass) |
| `npm test -- tests/view/tutorial-step-place.test.mjs` | 0 |
| `npm test -- tests/view/tutorial-window.test.mjs` | 0 |
| `npm test -- tests/view/over-screen.test.mjs` | 0 |
| `npm test -- tests/view/tutorial-layer.test.mjs` | 0 |
| `npm test -- tests/view/tutorial-step-reach.test.mjs` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm run typecheck`; `npx eslint` and `prettier --check` on the changed files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 (concern 2) |

The first code was written before its test; the failing runs above were made by reverting `src/` afterwards. The last edit of a source file was a re-wrap of the top comment; after it typecheck, the step test, the browser scenario and prettier ran again, eslint and the other files did not.

Not run: the full gate (handoff: CI on the request is the gate). No command ran over 15 minutes; no long measurement is left.

## Own-work check

Requirement most likely unmet: the room is there before the first scroll is measured, so that the one scroll lands right in a real browser. A probe of a fresh page load showed it did not: the scroll was measured while fonts still loaded (rule bottom 1460 px, then 1478 px), and the frame ended above its element instead of at the bottom (`y 950`, frame 211-420, rule 432-528). Fixed with the font wait; after it `y 968`, frame 523-732, rule 414-510.

## Walk

Built game through `tests/browser/local-game.mjs`, headless, one browser, 360 x 740 unless said; a paused map run, one group of eight rules, hint „Pomarańczowy pasek”. Script and log: `reports/slice-3-walk.mjs`, `reports/slice-3-walk.log` (the script ran from `.runs/executor-3/`, its relative imports resolve from there).

| Case | Verdict |
|---|---|
| Lit rule first, and lit rule last: the frame at the bottom, the room 229 px, one scroll | pass after the font fix |
| Player scrolls to the top and to the end: the room stays | pass |
| All rules, the group header, „+ reguła” reachable on 48 x 48 | pass (browser scenario) |
| „Rozumiem” with the page at its end: room gone, page moves back 229 px, no frame | pass |
| Computer 1280 x 720, resized to 360 and back with no step due: no room | pass; resize while a step stands not walked |
| First visit (Siedziba): no room | pass for „no room”; no step with a frame was seen there |
| Sheet with no room (script-made element): frame hidden, room kept, frame back when it goes | pass |
| Low sheet with page at the end (script-made element): frame above it, „Rozumiem” removes room | pass for place and room; a made element does not close on scroll |
| Real sheet closed by a player's scroll beside a hint | not checked (concern 1) |
| Screenshot with the page at its end: „+ reguła” and „+ grupa” above the frame | pass |

Pace buttons in the phone layout: 1x, 2x, 4x, 8x, 16x are 48 x 48 paused with a hint, running with a hint and paused without one; „Wznów” is 48 x 48. No button below 48 x 48 except the collapser with its own touch field (40 x 40 box), which is no pace button. So none was mended. Running without a hint was not measured.

What I did not check: a real phone or touch scrolling with momentum, browsers other than the headless Chromium of the tests, a narrower or lower window than 360 x 740 beyond the script-made sheets, a tab switch while a hint stands.

Side observation: none.

## Choices

- The room is as high as the frame at the bottom takes over the pinned zones, not over an open sheet. A player's scroll closes a sheet, after which the frame comes down. Counting the sheet would make a larger jump at „Rozumiem”.
- Only pinned (fixed or sticky) zones count, so the room depends neither on the scroll nor on itself.
- The room stays while the step waits, and goes when the step unmounts.
- The one scroll waits for loading fonts. A player who scrolls in that short time is still moved once. The rejected way, measuring again after the scroll, would scroll twice.

## Other places that state what changed

Searched the repository without `.the-way` for „moves nothing”, „lengthens the page / nothing”, „nie wydłuża”, „niczego nie przesuwa”, `scrollPageForHint`, `onceFontsStand`. The top comment of `react-tutorial-step.tsx` and the comment over the step in `styles.css` are corrected. D-482 already states the room. The old D-482 quotations in `tutorial-window.test.mjs` are slice 4's. The other hits are about other things.

## Working copies

All stood under `.runs/executor-3/` of the worktree (scripts, patch, backup of one source file, logs, screenshots); the folder is removed. Kept in `reports/`: `slice-3-walk.mjs`, `slice-3-walk.log`.

## Unread material

`guidelines/styleguide-browser-view.md` from line 1119 to its end was not read after a truncated read.

## Searches not found or unclear

A real sheet beside a later step: not found (concern 1).
