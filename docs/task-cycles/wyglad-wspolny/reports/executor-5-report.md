# Report — executor of slice 5 (collapser, switch of a setting, switch „Opisy”)

**Status:** done

## Commit and files

Commit `609489ce` on `task/wyglad-wspolny` (base ccb3a2fd), 752 lines added, 20 removed.

| File | + | - |
|---|---|---|
| `src/browser/view/controls/react-button.tsx` (kind `collapser`, prop `ownTouchField`) | 57 | 7 |
| `src/browser/view/controls/react-switch.tsx` (new, `ReactSwitch`) | 38 | 0 |
| `src/browser/view/rule-window.tsx` („Opisy” is `ReactSwitch`) | 6 | 5 |
| `src/browser/styles.css` | 152 | 3 |
| `src/browser/tokens.css` (`--switch-padding-inline`, `--switch-gap`, `--chevron-stroke-width`) | 3 | 0 |
| `src/browser/kitchen-sink/control-samples.tsx` | 100 | 2 |
| `src/browser/kitchen-sink/kitchen-sink.css` (outside *Change*, see Adaptations) | 10 | 3 |
| `tests/view/shared-controls.test.mjs` | 386 | 0 |

## What later slices need to know

- A screen draws a collapser as `<ReactButton kind="collapser" label=… expanded=… />` in a row element of the class `collapser-row`. A click on the button bubbles to the row, also from the keyboard. A screen that gives the row its `onClick` gives the collapser none, or the fold toggles twice.
- The header of a rule group (Slice 11) asks for `ownTouchField` and does not take the class `collapser-row`.
- The own field is a `::after` pseudo-element with a margin around the square, so the phone measurement of `loop2-play` still lists the button as 40 × 40 in `controlsSmallerThan48`. The touch area is checked with `elementFromPoint`.
- `.collapser-row` is `display: flex` with `gap: var(--space-s)`; a screen may override it in its own stylesheet.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/shared-controls.test.mjs` before the code (a stub `ReactSwitch` drawing a plain `button`) | 1 | 107 pass, 12 fail: the new cases of the collapser and the switch, on missing classes, attributes and rules |
| `npm test -- tests/view/shared-controls.test.mjs` after the code, and again at the end | 0 | 119 of 119 |
| `npm test -- tests/view/rule-panel-descriptions.test.mjs` | 0 | |
| `npm test -- tests/view/descriptions-game.test.mjs` | 0 | |
| `npm test -- tests/view/rule-window.test.mjs` | 0 | |
| `npm test -- tests/invariants/test_browser_view_framework.py` | 0 | |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | |
| `npm test -- tests/invariants/test_application_build_kitchen_sink.py` | 0 | |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 | added, since `kitchen-sink.css` changed |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 | added, since `tokens.css` changed |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | added |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | added |
| `npm run build` then `node --test --test-concurrency=1` on the 17 files of `tests/view/` that read the stylesheets or the switch | 0 | 462 of 462; added, since `styles.css` changed |
| `node node_modules/prettier/bin/prettier.cjs --check` on the changed files | 0 | |
| `node node_modules/eslint/bin/eslint.js` on the changed `.ts`, `.tsx`, `.mjs` files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 15 errors, none in a file of this slice |

- The 15 errors of the foundation check are broken quotations of D-44, D-42 and D-274 in `tests/view/`: `account-screen`, `end-question`, `end-window`, `headquarters-screen` (3), `maps-screen` (3), `program-list` (2), `program-panel`, `rule-editor`, `run-header`, `trip-plan`. Not run on a copy of the base: this slice changes none of these files and nothing under `foundations/` or `guidelines/`, so they stand on the base as they are. The first run showed 18; three were my own quotations of D-500 that did not begin a sentence, corrected before the commit.
- `npm ci` not run: `node_modules` was present. The full gate not run (handoff).
- No command ran longer than 15 minutes.

## Own-work check

Requirement most likely not met: „the collapser asked for its own field holds a touch target of 48 × 48 px” — jsdom lays nothing out and does not match `::after`. Check: on the kitchen-sink page at 360 px with touch, `elementFromPoint` stepped out from the centre of the button and a tap 3 px left of the square. Result: the button takes the point up to 24.5 px left and up, 23.5 px right and down (48 px across), margin 4 px, and the tap outside the square opened it.

## Walk

The change alters what a player sees: „Opisy” in the window of a rule and of a rule group. The collapser stands on no screen yet; it was walked on the kitchen-sink page.

Where: Windows 11, Chromium of Playwright CLI 0.1.22. Game: `npm run local`, https://127.0.0.1:59053. Kitchen-sink page: built with `npm run kitchen-sink -- --build-only` and served with `python -m http.server` on http://127.0.0.1:8765, because `npm run kitchen-sink` opens the default browser of the computer. Computer layout 1280 × 720, phone layout 360 × 740 with touch.

| Case | By what | Verdict |
|---|---|---|
| Window of a rule on Programy holds „Opisy” as a switch, on: 32 px, 13 px text, track 26 × 14, knob 10 at the end, frame `selected`, track `accent` | game, computer | pass (measured; gap 6, side padding 10) |
| Under the pointer only the background changes | game, computer | pass |
| A click and Space turn it; off takes the off roles and the descriptions out of the cells | game, computer | pass |
| Phone: 48 px high, fits the heading of a rule window and a group window, nothing scrolls to the side, a tap turns it, no highlight left | game, phone | pass; the phone measurement listed no button under 48 px and no content wider than its box |
| Window of a rule group holds the same switch | game, phone | pass |
| Collapser folded and open: 32 px square, `control-border` frame, 16 px chevron of stroke 2.2, right folded, turned 90° open, `highlight` on the row under the pointer, ring on the button alone at focus | page, computer | pass |
| A click on the row text, on the row's far end and on the button, Enter and Space each toggle it once | page, computer | pass |
| Turn 0.15 s, 0 s under reduced motion | page, computer (emulated media) | pass |
| Collapser 40 × 40, row 48 high, a tap on the row toggles, no highlight left after it | page, phone | pass |
| Own touch field | page, phone | pass (own-work check) |
| Switch samples off, on and disabled, in their roles; 48 px on the phone | page, both | pass |
| Side observation | all | see below |

What I did not check: Firefox, Edge and a real phone; the window of a rule on the screen of a map run; the collapser in a real screen and in a header next to a grip (left to Slices 8, 9, 11, 12 and 15, with To do 11's „the collapser at every fold”); a disabled switch in the game (no screen disables it); persistence of the setting across a reload in the browser (its code is unchanged and its tests pass). The console held no line of the game's own; only the expected 401 before sign-in and a 404 for `favicon.ico` of the static server.

Noticed outside this slice: in the window of a rule „✕” measures 46 × 40 px and its „↑”, „↓” are 40 px high, while To do 4 asks for 32 × 32 squares there. I guess a later slice gives the places their variants; the orchestrator can confirm.

Screenshots:

- ![The window of a rule with the switch „Opisy” on, computer layout](https://github.com/mariusznazar/screenshots/blob/d3649c4a2469f632994b1c7d3691ef7d2db5154f/loop2/wyglad-wspolny/slice5-rule-window-computer.png?raw=true)
- ![The window of a rule group with the switch „Opisy”, phone layout](https://github.com/mariusznazar/screenshots/blob/d3649c4a2469f632994b1c7d3691ef7d2db5154f/loop2/wyglad-wspolny/slice5-rule-window-phone.png?raw=true)
- ![The kitchen-sink page: the collapser folded, open and with its own field, and the switch off, on and disabled](https://github.com/mariusznazar/screenshots/blob/d3649c4a2469f632994b1c7d3691ef7d2db5154f/loop2/wyglad-wspolny/slice5-kitchen-sink-collapser-switch.png?raw=true)

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The switch carries the class `button` beside `setting-switch`, so hover, focus, disabled and the touch target are those of every button | a class of its own with those rules written again | a change of selectors |
| The own touch field is a pseudo-element with a margin | a 48 px button with the 40 px square drawn inside it | a change of CSS; the phone measurement then stops listing it |
| A disabled switch that is on takes the colours of off and keeps its knob at the on end („tor i gałka jak w stanie wyłączonym” read as colours, D-40 being about roles) | the knob drawn at the off end | one rule |
| No transition of the knob, though the mockup draws 0.15 s (`program.html` line 144): To do 12 names its size and colours, no motion | the transition under reduced-motion guard | one rule |
| The chevron stands in `text`, the colour of the button's text (D-40, plan), though the mockup draws `--strong` | `text-strong` | one rule |
| New tokens `--switch-padding-inline` 10 px and `--switch-gap` 6 px, from `program.html` lines 141–146, which To do 12 names for the switch's size | reuse of `--button-padding-small` and a spacing step of 8 px | a token's source or value |
| 40 px of the phone collapser written as a layout dimension; 32 px read from `--control-height-small` | `--control-height`, whose meaning is the height of a button on a computer | two lines |
| A sample row „Zwijak z własnym celem dotyku” on the kitchen-sink page | showing the field only on Slice 11's screen | one row |
| A case of `RuleWindowTop` in `shared-controls.test.mjs` for „Opisy” as the switch | a new assertion in `rule-panel-descriptions.test.mjs`, outside *Change* | moving a test |

## Adaptations

- `src/browser/kitchen-sink/kitchen-sink.css` is not in the slice's *Change* and was changed: the focus sample's selector would have drawn the ring on the chevron's `svg` and `path` as well, so it now leaves them out; and the hover sample needs `highlight` on the collapser's row.
- The collapser is drawn by `ReactButton`, with `ownTouchField` as its own prop and not a `variant`, so no other kind can ask for it.

## Reach beyond the dispatch

- `task.md`: a search for „2,2”, „szewron”, „0,15”, „przełącznik” and lines 29–53 and 172 — for the sources of the token values and the folder of the mockups.
- The mockups `program.html` lines 139–147 and `postac.html` lines 104–106 and 312 (the folder `makiety_interfejsu` of line 172) — for the switch's padding, gap and order, and the chevron's path.
- `foundations/decisions.md` D-43 and D-425 — what counts as a value in place of a token, and the size limits.
- `guidelines/styleguide-browser-view.md` lines 597–700 — the rule of a token's source.
- `tests/view/game-stylesheets.mjs`, later parts of `shared-controls.test.mjs`, `kitchen-sink.css`, `sample-parts.tsx`, `program-panel.css` lines 600–660, the invariant tests of token values and focus outline — for the exemplars and the checks the change meets.

## Working copies

`.runs/executor-5/` (scripts, outputs), `.playwright-cli/` and `.runs/screenshots/` of the worktree: removed. The local game was stopped with `npm run local:stop` and the static server with the task tool; the browser session `slice5` was closed. Kept, as `loop2-play` gives: `.runs/checks/slice5-console.txt` and `.runs/checks/slice5-console-files.txt`.

**Other places that state what changed:** searched with `git ls-files | rg -U` for „selected in its group” and „wybrany w grupie” (with any whitespace), for „„Opisy””, for the lists of button kinds and shared controls („Rodzaj przycisku”, „`ReactNumberField`”, „nine looks”, „dziewięć”). Changed in my *Change*: the comment of `RuleWindowTop` in `src/browser/view/rule-window.tsx`, the count of looks in the comment of `src/browser/styles.css`, the lists of kinds in `react-button.tsx` and of samples in `control-samples.tsx`. Named only, outside my *Change*:

- `src/browser/program-panel.css` line 622: the comment still says the switch „Opisy” is „a shared button selected in its group while on”.
- `guidelines/coding-browser-module.md`, example „Kontrolki i ich aktualizacja” (lines 338–344 of the file): the kinds of `ReactButton` lack the collapser and the list of shared controls lacks `ReactSwitch` (task To do 18 covers it).

**Unread material:** none

**Searches not found or unclear:**

- To do 12 says a switch that cannot be used has its track and knob „as while off” and does not say where the knob of one whose setting is on stands.
- The styleguide's rule „Every value with its source” says a value is never taken from a mockup, while the answer to Q7 in `task.md` takes each spacing of a shared control as the mockup of its place draws it; the switch's gap and side padding stand in no *To do* item, so their source in `tokens.css` is `program.html` lines 141–146.
- The dispatch does not name the folder of the mockups; it stands in `task.md` line 172.
