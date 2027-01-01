# Slice 31 — the headers of the table of tiles stay in their cells on a phone

**Status:** done

## Change

Commit `3d6507a94` on the branch of slice 31, not pushed.

| File | Added | Removed |
|---|---|---|
| `src/browser/styles.css` | 58 | 2 |

In the phone layout only (inside `@media (width < 1280px)`), where the table has five resources or more, the header row is a grid on two lines: names 1, 3 and 5 on the upper line, names 2, 4 and 6 on the lower one. Each name has the width of two columns (its own and the one before it) and keeps the right edge of its numbers. Font sizes, the body rows, the markup and the computer layout are unchanged. With four resources or fewer nothing changes.

`guidelines/styleguide-browser-view.md` is not changed: it states nothing of the look of this header. Its rules on the table („przestawia kolumny”, no sideways scroll, the same text sizes in both layouts) still hold.

## Screenshot

`docs/task-cycles/pierwsza-podroz/reports/screens/terrain-long-phone-after.png` (360 x 740, full page, tab „Teren”). Not pushed to the screenshots repository. The state is a journey at minute 180, not the 1852 of the old picture, so the table is shorter.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python .runs/heavy/heavy.py --free 6 -- npm test -- tests/browser/journey.test.mjs` | 0 | 6 pass, 0 fail |
| `python .runs/heavy/heavy.py --free 6 -- npm test -- tests/browser/screen-layout.test.mjs` | 0 | 36 pass, 0 fail |
| `npm run build` | 0 | |
| `npx prettier --check src/browser/styles.css` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

I did not run the two browser tests before the change; their failing run on this base is in the report of Slice 25 (F1). No test added: jsdom does not apply the phone layout, and the two browser tests are the test of this fault. No code was broken on purpose.

Not run: `tests/quality`, `tests/invariants` (among them the token-value test that reads the stylesheets), `tests/view` (some of its files parse `styles.css`), the whole suite. None is named in the slice's *Checks*.

## Own-work check

Requirement most at risk: „żaden napis nie wychodzi poza swoje miejsce”, with the computer layout unchanged and each name still over its numbers. A temporary browser probe on a journey with six resources read `phone-measure.js`, the right edges of the header cells and of the first row, and the display of the header row. Its first run failed (exit 1) on the computer case only, a fault of the probe (it did not open the tab „Teren” there); the second run passed 3 of 3 (exit 0).

## Walk

System: Windows 11, headless Chromium through playwright-core, the local game of the browser tests (`https://127.0.0.1:<port>`). The change alters what the player sees: the header of the table of tiles on a phone.

| Case | By what | Verdict |
|---|---|---|
| 360 px: no name over its cell, no sideways scroll | tab „Teren”, `phone-measure.js` | pass: `textOverItsFrame` empty, `scrollsToTheSide` false |
| 360 px: each name over its numbers, readable | right edges read in the page; screenshot | pass: six pairs of edges equal |
| 1100 px (phone layout, wide window) | the same reading and a picture of the table | pass; the two lines stay although the names would fit on one |
| 1280 px: computer layout unchanged | the same reading | pass: the header row is `table-row`, all names on one line; the new rules stand only in the phone block |
| Map run with six resources | the screen of a journey stands for it: same component and rules | not walked on a map run |
| Side observation | screenshot | nothing new |

**What I did not check:** a map run on a map with five or six resources (no separate walk); a table with five resources; Firefox, Edge and a real phone.

No requirement is left to a later slice. No error outside the task's scope.

## Choices

- Two staggered lines of names. Rejected: a smaller font of the headings in the phone layout (the styleguide keeps the same text sizes in both layouts, and by proportion even 13 px would give „włókno” about 44 px in a cell of about 40 px); vertical names (harder to read); three columns per line (every row of the table twice as tall); breaking a name inside the word (unreadable). Cost if wrong: low, one block of the stylesheet.
- The two lines start at five resources, by `:has(> :nth-child(7))`, so a table of four keeps its look. Five resources at 360 px give a column of about 50 px for a name of about 51 px, by the measured widths.
- The two lines hold at every width of the phone layout. Rejected: one line from some width up, since D-396 as the styleguide applies it allows no other width threshold. Cost if wrong: a header taller than needed in a wide window of the phone layout.

## Reach beyond the handoff

- `.claude/skills/loop2-play/phone-measure.js`, `tests/browser/local-game.mjs`, `screens.mjs`, `journey.test.mjs`, `screen-layout.test.mjs` (in part), `known-game.mjs` (in part), `tests/sim/journey-fixture.mjs`: to compose the state of the probe.
- `guidelines/styleguide-browser-view.md`: searched and read the sections on layouts, sideways scroll, touch, checks of both layouts and stylesheets.
- The report of Slice 25 and its screenshot `terrain-long-phone.png`: the fault.

## Working copies

`.runs/slice-31/.runs/executor-31/` (an edit script, the probe, its logs and one picture): removed. The local games were stopped by the test harness.

## Other places that state what changed

Searched for `tile-list`, „column heading”, „table of tiles” and the Polish words for a header of the table or of a column. The one place that states the look of the header is the comment above the phone block in `src/browser/styles.css`, which I changed. Nothing else found; no code was taken over.

## Unread material

- `guidelines/styleguide-browser-view.md`: read in part, as under *Reach*.

## Searches not found or unclear

- The handoff sends the screenshot to `reports/screens/`, while `ui_check.md` says a shown screenshot is never a file of the cycle's record. I followed the handoff.
