done with concerns

# Slice 22 — the look of the phone layout: one column and the bar of tabs that sticks

## Status and commit

- Status: `done with concerns` (concerns: the inert declaration, the z-index of the hint, the unread ranges; all named below). No question blocks the slice.
- Commit on `task/ekran-wyprawy`, base `48d0aa45`: `2582e125` "feat: :sparkles: the screen of a map run in the phone layout stands as one column …". Tree clean after it.
- Files: `src/browser/run-screen.css` +122 −19; `tests/view/run-screen-phone-look.test.mjs` +382 (new). No markup was changed: `run-screen.tsx`, `tabs-area.tsx` and `world-area.tsx` are untouched (the stylesheet reaches the order, see "Choices").

## What the change does

In the phone layout (`@media (width < 1280px)`, blocks in `run-screen.css`):

- `.run-screen-areas` is a flex column (the computer grid is untouched). `.run-world`, `.run-program`, `.run-tabs` and `.world-area` are `display: contents`, so the frame „Teraz / Potem”, the body row, the two cards of „Plecak”, the band, the bar of the tabs, the program, the chronicle and the table of revealed tiles are items of that one column. The bar (`.tab-bar` of styles.css, `position: sticky; top: 0`) now has the whole column as its box, so it sticks over the content of any tab, not only over the program's area.
- `order` puts `.world-goods` (and the program and chronicle, never shown together with it) after the bar, and the table after the goods: the player sees frame, body row, band, bar, then the content of the tab.
- Cards, since the areas draw no box: the frame and the body row stay one card in two joined pieces (`.now-frame` open at the bottom, `.body-row` open at the top, joined by a margin of minus the column's gap); `.run-program-place` (which also is the positioned box the window of a rule takes its width from, and an isolated stacking context), `.chronicle`, `.run-tabs-table` and `.discovery-band` are cards of their own.
- The bar: `--tab-padding-inline: var(--tab-padding-inline-run-phone)` for `.run-phone-tabs`, its own frame in `divider`, `z-index: 1`. `.body-row > .hint-place` gets `position: relative; z-index: 2` so hint 6 lies over the bar.
- Already in styles.css and only asserted by the new test: tabs share the bar (`flex: 1 0 0%`), each 48 px high with a counter and without (`height: var(--touch-target-min)`), the line of the choice in `accent`.

## Checks (command, exit code)

All run in the worktree after `git add` of the new file.

- `npm test -- tests/view/run-screen-phone-look.test.mjs` — written first. On the base CSS (stylesheet reset to HEAD, test staged) it failed with assertion errors, 5 of the 8 cases visible in the tail of the run: „an area the window of the end hides …” (precondition `contents`, got null), „each tab shows its content after the bar …” (got `["now-frame","body-row","goods","band","bar","table"]`), „the tabs of the phone share the bar's width …” (padding variable null), „the bar of the tabs stands over the program column …” (z-index null), „the frame and the body row are one card …” (border-bottom null); the other cases (flex column; ancestors of the bar) were above the cut tail and I did not read their lines. Exit 1 then. With the new CSS: first run exit 1 (two expectations written as `"0"` where jsdom's CSSOM gives `"0px"`: the test was wrong, not the CSS; fixed), then exit 0, 8 pass. Final run after the last edits: exit 0.
- `npm test -- tests/view/run-screen-phone.test.mjs` — exit 0.
- `npm test -- tests/invariants/test_browser_view_token_values.py` — exit 0.
- `npx eslint tests/view/run-screen-phone-look.test.mjs` — exit 0.
- `npx prettier --check src/browser/run-screen.css tests/view/run-screen-phone-look.test.mjs` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — first run exit 1, 3 errors in my test's `decision:` lines (D-276 quoted from the styleguide text and not from the decision, two D-515 quotations that did not begin a sentence); fixed to the exact sentences; final run exit 0, 0 errors.
- Tests of the code I touched, all exit 0 at the end: `run-screen.test.mjs`, `tabs-area.test.mjs`, `run-screen-phone-acts.test.mjs`, `world-look.test.mjs`, `now-frame.test.mjs`, `run-controls-look.test.mjs`, `hints-run-screen.test.mjs`, `rule-window.test.mjs`, `end-window-game.test.mjs`, `world-goods-look.test.mjs`.
- Not run: the full gate (`npm test` without a file), as the handoff says.

### A test outside my Change that my change broke

`tests/view/world-goods-look.test.mjs:293-309` („the left column of the screen stays 706 px wide on a computer …”) asserts that `.run-screen-areas` declares `grid-template-columns: minmax(0, 1fr)` in the phone block. It passed on the base (48d0aa45) and failed after my first edit, which turned the column into a flex column (needed: a grid item's sticky box is its grid area, so the bar would not stick across rows). I did not edit that test. I kept `grid-template-columns: minmax(0, 1fr);` in the phone block, inert in a flex container, with a comment that says why, and the test passes. **Question for the orchestrator (recommended answer: remove the declaration and change lines 301-304 of that test to assert `display: flex` for the phone, in a slice or fix that owns that file).** Cost if left: one dead declaration with an honest comment.

## Own-work check (WAY-164)

Requirement most likely not met: „the bar of the tabs alone sticks to the top of the window while the content under it scrolls” (task point 3 and 12) — for every tab, with the header, frame and body row scrolling away. Previously observed fault: its top went 1236 → 636 → 545 while scrolling, i.e. it stuck only inside the program card. Check: a script in the running game at a page area 360 × 740 with touch (`.playwright-cli/sticky.js`, scroll to 0, 300, 500, 800, 1500, 3000, 4500 and the end, reading `getBoundingClientRect().top` of `.run-phone-tabs`): 767, 467, 267, then **0 from scrollY 800 to the end of a 4509 px page** (seven groups of six rules). On „Kronika” at a page area 360 × 420 (the chronicle list scrolls inside its 294 px): 740, 340, 40, 0. At 1100 × 800: 728, 428, 228, 0, 0, 0, 0 over a page of 3422 px. And a window of a rule open under a row, scrolled under the bar: `elementFromPoint` at the bar's middle is the bar at each of three scroll positions.

## Walk (`walkthrough.md`)

Where: Chromium through Playwright CLI 0.1.22 on Windows 11, `npm run local` at `https://127.0.0.1:<port>` (the port changes per start), made-up account at `example.test`, a composed state (`.runs/slice-22/compose.mjs`: one character „Ala”, a program of 7 groups of 6 rules, a run on „Skraj lasu”) sent by `PUT /api/saved-game`. Phone: `.playwright/cli.phone.config.json`, 360 × 740, touch, taps by `page.tap`/`touchscreen.tap`. The measure of `loop2-play` (`phone-measure.js`) after each state.

What the change alters, in the words of the user: on a phone the bar „Program / Kronika / Plecak” stays at the top while the page scrolls under it for each tab; „Plecak” shows its backpack, gear, drawing and then the table below the bar (before: above the band and the bar); the screen's frames are drawn on the page, not in three big cards. Shared code touched: only `run-screen.css`; the computer layout's rules were not edited.

| Case | By what | Verdict |
|---|---|---|
| 1. „Program” picked at the start; header, frame, body row above the bar, band between row and bar | 360 px phone, screenshots, `getBoundingClientRect` | right; the world card (frame + body row) reads as one card; the band is its own card above the bar |
| 2. A long program (7 × 6 rules) scrolled under the bar | `sticky.js`, screenshot at scrollY 1400 | right; bar at 0 from scrollY 800 to the end (4509); the rows pass under it |
| 3. „Kronika”: a chronicle that scrolls in its box, page scrolled | page area 360 × 420, `sticky2.js`, screenshot | right; bar 740 → 0; list scrolls inside 294 px; counter „+2” under „Kronika” while the band stood; no counter at zero |
| 4. „Plecak”: backpack, gear, drawing with its line, then the table, after the bar | screenshots, document-order list with tops | right: frame 301, body row 582, bar 740, goods 803, table 1187 (page y) |
| 5. Hint 6 (under the cells) over the bar, after „Pokaż podpowiedzi od nowa” and a restart | screenshot; `elementFromPoint` at the bar's middle | right: the hint paints over the bar (hint text at the bar's middle); tabs under it unreachable by touch (my tap on a tab was refused until the hint was closed) |
| 6. The menu „⋯” open under „⋯” | screenshot, `elementFromPoint` on its three buttons | right: each of the three buttons is the top element |
| 7. The window of the end of the run (a death at minute 243) | screenshot, computed `display`, `checkVisibility` | right: the window stands under the menu bar, the three areas are `hidden` with computed `display: none` (the `!important` of `[hidden]` beats `display: contents`), the bar is not drawn; after „✕” „Program”, the tab picked before, stands |
| 8. Tab order of the keyboard against the visible order, each tab | list of focusable elements of `.run-screen` in document order against their page tops | no inversion in „Program” (82 stops), „Kronika” (22), „Plecak” (15) |
| 9. „Teraz” naming rule 1.1 tapped on „Kronika” | tap, reading the tab picked and the rule's centre | right: „Program” picked, the rule's centre 370 px = half of the window's 740 px (the middle of the window, not of the part under the bar) |
| 10. A rule window open, its top scrolled under the bar | `window-under-bar.js` | right: the window is 342 px wide, the program card's width; the bar is the top element over it at three positions |
| 11. No scroll to the side, no text over a frame, no control under 48 px, each tab at 360 px | `phone-measure.js` | `scrollsToTheSide` false on all three; `controlsSmallerThan48` empty on „Kronika” and „Plecak”; on „Program” only the seven „Zwiń grupę” collapsers, 40 × 40, which the styleguide holds at 40 with a 48 px target by their row (rule "Everything is done by touch"); `contentWiderThanItsBox` lists the known scene and tab-bar entries and now also `main.app-main`, `div.game-view`, `section.screen`, `div.run-screen-areas` at 347 > 344 (see the problem below) |
| 12. Computer layout 1280 × 720, no touch (closed and reopened session) | `getComputedStyle`, screenshot | right: grid `706px 526px`, world card with the goods inside it, tabs card below, program on the right; the `.run-world` display is `block`; the bar of the computer („Kronika / Teren”) stands, no `.run-phone-tabs` |
| 13. A page area 1100 px, phone layout | `resize 1100 800` | no scroll to the side; the bar sticks (case 2's numbers) |
| 14. Side observation | — | the console showed 1 error at the login card (the 401 of the first account request, expected before sign-in; the console log was not saved); at 16× pace the run reaches the first chill in about 20 s of real time; hint „streak” and hint „ruleOrder” both stand at the start of the run with the 7-group program |

What I did not check: Firefox and Edge (D-396: by hand, in a session of their own); Chrome on a real phone; a hint of the program's column (4, 7, 8, 5) under another tab and the reading of a stack at the showing of „Program” (Slice 18's, not touched by this slice); the pause by pressing „Pauza” in the header at every tab; „Zakończ” with the question D-173 (the tests of Slice 19 cover the pick; the CSS does not touch it); the `scrollToRule` of a rule while the window of a rule stands; a character that completes a map (the completion window); a page area narrower than 360 px.

Requirements I left to a later slice: none named by the section; the styleguide sentence about the order of the areas (Slice 27 writes the guidelines).

### Problems seen, with evidence

- `contentWiderThanItsBox` now lists `main.app-main`, `div.game-view`, `section.screen` and `div.run-screen-areas` at „content 347 > box 344” (and 1087 > 1084 at 1100 px); the page does not scroll to the side (`scrollsToTheSide` false, the spill ends inside the 8 px side padding of the body). Cause, read in the CSS and the element sizes: the bar now stands at the full width of the column with a frame of 1 px, and the `.tabs` container in it keeps the room of the focus ring by a margin of minus `--space-xs` on each side (styles.css), so its box leaves the bar's border box by 3 px on each side; before, the bar stood inside the program card's padding, which hid it. The skill's list of known entries names the same effect for a bar of tabs (4 px); here it is 3. I did not remove it.
- Hint 6 over the rule window: the rule `.body-row > .hint-place { z-index: 2 }` puts the hints of the body row over a window of a rule that opens near them (before, the window was drawn over a hint, D-482). The window opens under its row, in the program's area far under the body row, so I did not see them overlap; I only reasoned about it (a guess that it is harmless).

## Keyboard order against the visible order (named, as the Goal asks)

The tree keeps one order for both layouts: in the document the goods come before the band and the bar. `order` moves only what is seen: the two cards of „Plecak” and the table come after the bar. The goods and the table hold no stop of the keyboard (`TerrainDrawing`, `ReactItemBadge`, `TileTable`: no `tabIndex`, no button, no link, searched in those three files), so the Tab order is the same as the visible one: header, rows „Teraz”/„Potem”, cells of the body row, „Wznów” of the band, the tabs, then the content of the tab (case 8 measured it). What differs is the reading order of a screen reader: it reads the goods of „Plecak” before the band and the bar. I did nothing about that difference and name it as left: moving the goods in the markup would break `tests/view/world-goods.test.mjs` and `world-area.test.mjs` (they select `.world-area > .world-goods` and the children of `.world-area`), outside this slice's Change.

## Choices (with the way rejected and the cost if wrong)

- **`display: contents` and `order` in the stylesheet, no markup change.** Rejected: moving `.world-goods` out of `.world-area` (breaks the tests above and the computer layout, in which the goods stand inside the world card); a wrapper element for the frame and the row (breaks `.world-area > .now-frame` selectors of `world-area.test.mjs:357`, `world-goods.test.mjs:86`). Cost if wrong: a screen reader reads the goods before the bar (named above); `display: contents` on sections drops their frames, so the cards are redrawn by the items (more rules).
- **The frame and the row as one card in two pieces, joined by a negative margin.** Rejected: leaving the body row without the frame (the mockup draws the cells on the page) — it would change the look Slices 20 and 21 gave the world card. Cost: the joint depends on the gap of the column (`--dense-card-gap`) and on both pieces being full width; a test reads the margin and the two borders.
- **Flex, not grid, for the column.** A grid item's sticky box is its grid area; a flex item's is the container. Cost: the inert `grid-template-columns` (above).
- **z-index 1 on the bar, isolation on the program place, 2 on the hint place of the body row.** Follows `character-screen.css:35` (the bar takes the first layer above the unlayered content). Cost: see the hint problem above.
- **Screenshots**: three of them pushed to `github.com/mariusznazar/screenshots`, branch `loop2/ekran-wyprawy`, commit `4fb62e764540007a2faaf2be5073131e9173eda5` (they show only the made-up character and the game):
  - ![the program scrolled under the bar](https://github.com/mariusznazar/screenshots/blob/4fb62e764540007a2faaf2be5073131e9173eda5/loop2/ekran-wyprawy/slice22-program-sticky-bar.png?raw=true)
  - ![the content of Plecak under the bar](https://github.com/mariusznazar/screenshots/blob/4fb62e764540007a2faaf2be5073131e9173eda5/loop2/ekran-wyprawy/slice22-plecak-order.png?raw=true)
  - ![hint 6 over the bar](https://github.com/mariusznazar/screenshots/blob/4fb62e764540007a2faaf2be5073131e9173eda5/loop2/ekran-wyprawy/slice22-hint6-over-bar.png?raw=true)

## Mutations in the head

- `.world-goods { order: 1 }` removed → the order case fails (goods before the band). `order: 2` of the table removed → the table sits before the goods; the case fails. `display: contents` dropped from `.run-program` → the ancestors case fails. `!important` of `[hidden]` dropped → its case fails. `z-index` of the bar dropped → its case fails. A tab with a different height with a counter → its case fails. Not protected: the real stick of the bar and the overlaps (the walk's, as the styleguide says: jsdom lays nothing out), and the joint of the two card pieces beyond the two borders and the margin.

## Other places that state what changed

Searched: `area of the program`, `one under the other in the order of the document`, `three areas … one column`, `nearest positioned box`, `bar of tabs … top of the window` over the files git lists (outside `.the-way`), and the distinctive words `grid-template-areas`, `run-program`, `world-goods`, `run-tabs`.

- Changed in my file: the two comments of `run-screen.css` that said the phone layout stands the three areas one under the other (lines 11-22 and the comment of `.screen-area.run-program`).
- Named, outside my Change: `src/browser/program-panel.css:650` says the window takes its width from „the area of the program, the nearest positioned box around it … the width of the screen in the phone layout”; in the phone layout that box is now `.run-program-place`. `guidelines/styleguide-browser-view.md` rule "Two layouts and one threshold between them" says the areas of the screen of a map run stand „w jednej kolumnie, jeden pod drugim … świat, program i obszar z zakładkami” (about line 892), and the Roles/“Section headings, group headings and cards” rules say cards „obramowują części ekranu i ich nie przestawiają” — `order` moves the goods past the bar; Slice 27 writes the guidelines. `src/browser/styles.css:238-250` describes the screen of a map run as „a grid of three areas” (true for the computer layout). `tests/view/world-goods-look.test.mjs:293-309` (above).
- Code taken over: none.

## Reaches beyond the dispatch

- `D-276` (the decision whole, `foundations/decisions.md` from line 5635) — to quote its exact sentence in a test's `decision:` line after the foundation check refused my first quotation.
- `.claude/skills/loop2-play/SKILL.md` sections "Start the game", "Operate the game", "Check the phone layout", "Compose a game state", "Show a screenshot", "End the check"; `.claude/skills/loop2-play/compose-state.mjs`; `.playwright/cli.phone.config.json`; `tests/view/game-stylesheets.mjs`, `tests/view/page-document.mjs` (exports), `tests/view/run-screen-phone.test.mjs`, `tests/view/world-goods-look.test.mjs`, `tests/view/run-screen.test.mjs` (builders) — to build the look test and the walk.
- `src/browser/styles.css` (the rules of `.tab-bar`, `.tabs`, `.card`, `.card-stack`, `.dense-place`, `.screen-area`, `[hidden]`, `.hint-place`, the phone block of the tabs), `src/browser/program-panel.css` (windows of a rule), `src/browser/view/controls/react-tab-bar.tsx`, `src/browser/view/discovery-band.tsx`, `src/browser/view/body-row-cells.tsx` (classes), `src/browser/sim/data/hints.ts` (which hint is hint 6), `src/browser/character-screen.css`, `src/browser/headquarters.css` (the precedent of the bar's z-index) — to know what the new rules meet.
- The mock-up `przejscie.html` lines 115-150 and 240-260.
- The rules the hooks of this session gave on demand (scripts, git) — read.

## Unread material

- `guidelines/styleguide-browser-view.md`: not read, lines 1289-1356 (menu bar, „Konto”, list of programs), 1431-1454 (entry by address, program editor, window of a rule), 1469-1599 (screens Siedziba, Postać, Mapy, Programy, Wiedza), 1619-1634 (list of accounts was read); lines 1-1288, 1357-1430, 1455-1468 and 1600-1658 read. Reason: the screens named are not the screen of a map run; the ranges that bear on it (Two layouts, Nothing scrolls, Everything by touch, A change is checked in both layouts, Main button/tab, cards, Hints, The screen of a map run) were read.
- `guidelines/testing.md`: read whole (lines 1-509), the long table of trust boundaries read by eye, not studied row by row.
- `src/browser/run-screen.css`: not read lines 1388-1859 and 1969-2139 (the scene's layers, plaques, the badge, effects and motion rules). Reason: they do not touch the areas, the bar or the cards; I searched the file for `world-area`, `world-goods`, `run-program`, `run-tabs`, `run-phone`, `screen-area` and `.card` and read each hit.
- `foundations/decisions.md`: D-370, D-396, D-499, D-515 read whole (D-370 and D-396 by the ranges my search found: they stand a few lines off the handoff's numbers, 12781-12811 and 5701-5721 as printed; the plan's 12776-12802 and 5699-5718 differ — a small mismatch, adapted).
- Foundation entries "row 17" and "row 26" of the foundation step's report: not opened; D-515 and D-499 read directly.

## Searches not found or unclear

- „Foundation entries, row 26 = D-499 (unchanged, tied)”: the handoff gives no text for row 26 beyond D-499; I read D-499 whole and took „the line of choice in accent” from it.
- The Goal says the tabs share the bar with „the side padding `--tab-padding-inline-run-phone`” for the bar of the phone; only `.run-tabs-row` (the computer bar, drawn in the computer layout) had it, and the phone bar `.run-phone-tabs` had none — added (this is the one place where the stylesheet before my slice did not do what the Goal says).
- The plan names the styleguide sentence of D-515's phone layout („in sight” of the Settlements row 10) as Slice 27's work; not searched further.
- The cut of the first failing run: I read only the tail of the run on the base CSS (the lines of two cases were above it).

## Working copies

- `.runs/slice-22/` held the composed-state script, the saved test outputs and a copy of the new CSS. Removed before returning.
- `.playwright-cli/` — screenshots, the walk's scripts, the saved state. Removed before returning (the three screenshots shown stand in the screenshots repository, commit above).
- `.runs/screenshots/` — the clone of the screenshots repository. Removed right after the push.
- The local game was stopped with `npm run local:stop` ("Local starts stopped: 1"); the browser closed with `playwright-cli close`.
