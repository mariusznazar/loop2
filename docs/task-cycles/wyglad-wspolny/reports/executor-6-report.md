# Report — executor of slice 6 (the bar of tabs)

- **Status:** done
- **Commit:** a81d4fe8 on `task/wyglad-wspolny` (base 609489ce) — "feat: :art: add the bar of tabs, a shared control that stays at the top of the window and scrolls sideways, and use it for the switch of the login card and „Kronika” / „Teren”"

## Files changed (added / removed lines)

12 files, +691 / -78.

- `src/browser/view/controls/react-tab-bar.tsx` — new, +151
- `src/browser/view/controls/react-button.tsx` — 22 lines touched (the collapser's chevron is now the exported `Chevron`)
- `src/browser/view/account-card.tsx` — 36
- `src/browser/view/tabs-area.tsx` — 47
- `src/browser/styles.css` — 91
- `src/browser/tokens.css` — 5 (new `--tab-height` 52px, `--tab-height-dense` 46px, `--tab-fade-width` 44px; source comment of `--chevron-stroke-width` extended)
- `src/browser/kitchen-sink/control-samples.tsx` — 62
- `tests/view/shared-controls.test.mjs` — +292
- `tests/view/tabs-area.test.mjs` — +33
- Outside the slice's *Change* (adaptations below): `src/browser/run-screen.css` (19), `src/browser/account-card.css` (6), `src/browser/kitchen-sink/kitchen-sink.css` (5)

## Adaptations of the plan

1. `src/browser/run-screen.css`: `.screen-area.run-tabs` had `overflow-x: auto`, which made the area a scroll box, so a sticky bar in it never stuck to the window in the computer layout. The overflow moved to a new box `.run-tabs-table` round the table of revealed tiles (in `tabs-area.tsx`); the phone block follows. A case in `tabs-area.test.mjs` holds it.
2. `src/browser/account-card.css`: `.account-card-switch` now sits on the bar's frame; its `display: flex` and `gap` were the look of the control and would have stopped the container from scrolling. Only the space under it stays.
3. `src/browser/kitchen-sink/kitchen-sink.css`: the narrow frame of the sample bar (`.sample-narrow-tabs`), where `src/browser/AGENTS.md` puts a sample's class.

## Choices (way rejected; cost if wrong)

- The bar takes `tabs`, `chosen`, `onPick` and draws the buttons itself. Rejected: buttons as children — the bar could not tell a new choice from a redraw without reading the DOM at each render. Cost: the API of two callers.
- On the screen of a map run the bar stands on `panel`, since the area it lies in is a panel (as `przejscie.html` line 121 draws it). Rejected: `page`, which the parenthesis „(`page`, a na karcie logowania `panel`)” of the task can be read to ask for there — it would be a page-coloured strip inside the panel. Cost: one prop.
- In the phone layout every tab of a bar is `--touch-target-min` (48 px), on the login card too (styleguide: every control is 48 px there, the two exceptions listed do not name tabs). Rejected: 52 px on the card on the phone. Cost: one selector.
- The thin line moved from `.tabs` to the bar's frame; the scrolling container keeps 4 px round the tabs for the ring of focus and hangs by them below the frame. Rejected: no padding, which cuts the ring; an `outline-offset` rule of the tabs, which the invariant browser-view-focus-outline bars. Cost: the style rules of the bar.
- Tabs of a bar stand `--space-s` apart in both places (the card had that gap, „Kronika” / „Teren” had none). Cost: one line.
- Heights and the fade's width are tokens. Rejected: literals — `scroll-padding-inline` is no exempt property of D-43, and the fade and the padding must be one value. Cost: three lines.
- The bar scrolls to the chosen tab only when the choice or its own width changes and the tab is not clear of the fades, aligning it at its start. Rejected: centring as the script of `wiedza.html` does — snapping to whole tabs moves a centred tab anyway. Cost: one function.
- The chevron is one exported drawing of `react-button.tsx`, used by the collapser and the fades. Rejected: a second SVG.
- The kitchen-sink samples of a tab's states are drawn through `ReactTabBar`. Rejected: the hand-written `<div className="tabs">` they had, which no longer draws the line.

## Checks

Test first (stub component returning null):

- `npm test -- tests/view/shared-controls.test.mjs` — exit 1, 8 new cases failing on assertions (127 tests)
- `npm test -- tests/view/tabs-area.test.mjs` — exit 1, 2 failing (the changed first case and the new one)

After the code:

- `npm test -- tests/view/shared-controls.test.mjs` — first exit 1 (1 case: `flex` expected "none", jsdom writes it "0 0 auto"; expectation corrected), then exit 0, 128/128
- The case "a chosen tab scrolls into view clear of the fade" was added after the code and passed at its first run; without the padding in the code it would expect 156 and get 200 (reasoned, not run).
- `npm test -- tests/view/tabs-area.test.mjs` — exit 0, 15/15
- `npm test -- tests/view/account-screen.test.mjs` (135), `login-card-focus.test.mjs` (6), `run-screen.test.mjs` (23), `chronicle-game.test.mjs` (4), `end-window-game.test.mjs` (27), `hint-frame.test.mjs` (14) — each exit 0
- `npm test --` `tests/invariants/test_browser_view_framework.py`, `test_browser_view_token_values.py`, `test_browser_view_focus_outline.py`, `test_design_token_sources.py`, `test_application_build_kitchen_sink.py`, `tests/quality/test_function_and_file_size.py` — each exit 0
- `node node_modules/prettier/bin/prettier.cjs --check` on the changed files — once exit 1 (the new cases), formatted, then exit 0
- `node node_modules/eslint/bin/eslint.js` on the changed TS and test files — exit 0
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 15 errors. A first run showed 19, four of them quotations of mine, corrected. The 15 left are in files this slice did not change, against a foundation it did not change: broken quotations at `account-screen.test.mjs:2885`, `end-question.test.mjs:259`, `end-window.test.mjs:554`, `headquarters-screen.test.mjs:376, 467, 787`, `maps-screen.test.mjs:1272, 1348, 1567`, `program-list.test.mjs:109, 467`, `program-panel.test.mjs:1408`, `rule-editor.test.mjs:467`, `run-header.test.mjs:205`, `trip-plan.test.mjs:406` (all under `tests/view/`).
- Not run: `npm test` with no file (handoff); `npm ci` (`node_modules` present).

No check ran longer than 15 minutes.

## Own-work check

Requirement most likely unmet: "the bar stays at the top of the window while the content under it scrolls" on the screen of a map run, whose area was a scroll box. Check: the case of `tabs-area.test.mjs` (failed before, passes) and a reading in the browser at 1280 × 360: bar top 0 with the area's top at -24.

## Walk

Where: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at https://127.0.0.1:60513; the kitchen-sink page built with `--build-only` and served on 127.0.0.1.

| Case | By what | Verdict |
|---|---|---|
| Login card, computer: two tabs 52 px, chosen in `text-strong` with the `accent` line, on `panel` | browser reading and screenshot | pass |
| Card by keyboard: Tab reaches each tab, an arrow moves nothing, Space switches and focus goes to the address; ring whole; no `role=tab` | browser | pass |
| Card bar at the top while the card scrolls (1280 × 400) | bar top 0 at scroll 184 | pass |
| Run screen, computer: tabs 46 px on `panel`, „Kronika” / „Teren” switch, the table in its box, nothing scrolls sideways | browser reading | pass |
| Run screen: bar at the top while the chronicle scrolls (1280 × 360) | bar top 0, area top -24 | pass |
| The area hidden under the end-of-run window and shown again after „Restart” | phone: tabs measured, no fade | pass |
| Phone, 360 px: card and run screen tabs 48 px, no sideways scroll, no control under 48 px; bar at the top (360 × 220) | touch session, measurement | pass |
| Scrolling bar: fade and chevron 44 px at the edge with tabs beyond; a click on the fade reaches the tab under it; the picked tab scrolls into view; the ring of focus whole; Space picks; scroll `smooth`, `auto` under reduced motion | kitchen-sink page | pass |
| Tabs with a counter: `text-label`, `accent` when inviting, greyed when disabled | kitchen-sink page | pass |
| Side observation | — | on the phone session a tapped tab shows for a moment the browser's own blue tap highlight (`-webkit-tap-highlight-color` rgba(51,181,229,0.4)); the computed background stays transparent |

Nothing fell wrong. Console: only the expected 401 of the account request and a 404 of `favicon.ico` on my static server of the kitchen sink; saved in `.runs/checks/slice6-console.txt` and `slice6-console-files.txt`. The chronicle was not saved to a file (no error seen).

**What I did not check:** Firefox, Edge and a real phone; a swipe of a finger along an overflowing bar (no screen of the game overflows yet; the sample was walked by mouse and keyboard); the two fades at once in the browser (a test case holds it); reduced motion beyond the computed style; a screen reader; the bar on `page` in a game screen (none uses it yet). A possible cost, a guess not observed: a control scrolled just under the stuck bar counts as in view for the browser, so a move of focus back to it may leave it under the bar.

Requirements left to a later slice: none of this slice's; the walk of every screen stays with the last slice.

Errors outside the task's scope: none found.

Screenshots (repository `mariusznazar/screenshots`, branch `loop2/wyglad-wspolny`):

- ![the login card with its bar of tabs](https://github.com/mariusznazar/screenshots/blob/bdf1e955f53b905b16427e702e8a7633f4c69fc8/loop2/wyglad-wspolny/slice6-login-card-tabs.png?raw=true)
- ![the bar of „Kronika” and „Teren” stuck at the top of the window](https://github.com/mariusznazar/screenshots/blob/bdf1e955f53b905b16427e702e8a7633f4c69fc8/loop2/wyglad-wspolny/slice6-run-tabs-stuck.png?raw=true)
- ![tabs with counters on the kitchen-sink page](https://github.com/mariusznazar/screenshots/blob/bdf1e955f53b905b16427e702e8a7633f4c69fc8/loop2/wyglad-wspolny/slice6-kitchen-sink-tab-counters.png?raw=true)

## Other places that state what changed

Searched, line breaks included: "class `tabs`", "container of the class", "klas… `tabs`", `CollapserChevron`, `react-switch`, `account-card-switch`, `run-tabs-row`, "przycisk wybrany w grupie narysowany", "Wspólne kontrolki w", and "overflow" / "przewija w bok" beside tabs.

- Changed, in files of the work: the comments of `styles.css` (the list of controls, the tab, the new bar), `tabs-area.tsx`, `react-button.tsx`, `control-samples.tsx`, `tokens.css`, `account-card.css`, `run-screen.css`.
- Named only, outside my *Change*: `guidelines/coding-browser-module.md:341-344` lists the shared controls and lacks `ReactTabBar` (it already lacked `ReactSwitch` before this slice).
- Left as they are: the styleguide already describes the bar; the table "Files of this kind" of `coding-browser-module.md` gives no row to a file added after its audit, by its own sentence.

## Reaches beyond the dispatch

- The mockups in the author's notes (`wiedza.html` lines 30-60, 136, 183-205; `postac.html` 115-135; `przejscie.html` 120-125; `mapy.html` 60-66), for the drawing of the bar, the fades and the scroll to the chosen tab.
- `task.md`: lines 22-40 and a search for the tab heights, for the source addresses of the new tokens, and line 172 for the folder of the mockups.
- `run-screen.css`, `account-card.css`, `kitchen-sink.css`, `sample-parts.tsx`, `tabs-area.test.mjs`, `control-samples.tsx`, `tokens.css`, `styles.css`: the files the change touches or reads.
- The head of `test_browser_view_token_values.py`, the invariant function-and-file-size and `eslint-size-rules.mjs`: what a value and a size may be.
- `task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`.

## Working copies

All under the task's worktree, all removed: `.runs/executor-6/` (scripts, logs, the clone of the screenshots repository) and `.playwright-cli/` (snapshots, screenshots, console files, measurement script). The console files named above stay under `.runs/checks/`, as `loop2-play` gives. The local game and the static server are stopped.

## Unread material

- `guidelines/testing.md`: lines 1-165 and 246-511 read; lines 166-245 (the table of refusals under "Trust boundaries") not read — over the limit of one read, and the slice touches no trust boundary.
- Changed files not read whole: `src/browser/run-screen.css` (lines 1-175 and the search hits; the edits lie there), `src/browser/kitchen-sink/kitchen-sink.css` (lines 1-175).

## Searches not found or unclear

- The sentence „(`page`, a na karcie logowania `panel`)” of the task and the styleguide does not say which surface the bar of the screen of a map run takes, whose area is a panel (see Choices).
