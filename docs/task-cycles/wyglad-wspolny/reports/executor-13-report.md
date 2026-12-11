# Report of executor 13 (slice 13)

**Status:** done with concerns (the concerns are the two items under "Searches not found or unclear" and the unchanged `foundation_check.py` errors; no check of the slice failed).

## Commits and files

Base `a291bbde3ccd0d69ff708a161066726c0ed761f7`. One commit:

- `ee07909b` feat: :art: draw the buttons of a sign alone in the editor and the window of a rule as squares, the „✕” of a hint with no frame, „Usuń” and the buttons of the trip plan small, and the headings of the sections of a pick as group headings

Files (added / removed lines):

| File | + / − |
|---|---|
| `src/browser/view/rule-list.tsx` | 5 / 0 |
| `src/browser/view/rule-window.tsx` | 10 / 1 |
| `src/browser/view/trip-plan.tsx` | 4 / 0 |
| `src/browser/view/rule-pick.tsx` | 3 / 1 |
| `src/browser/view/controls/react-hint.tsx` | 1 / 0 |
| `src/browser/program-panel.css` | 9 / 5 |
| `tests/view/rule-editor.test.mjs` | 25 / 0 |
| `tests/view/rule-window.test.mjs` | 52 / 0 |
| `tests/view/trip-plan.test.mjs` | 25 / 0 |
| `tests/view/shared-controls.test.mjs` | 1 / 1 |

(10 files, 131 insertions, 8 deletions in all.) `tests/view/shared-controls.test.mjs` is outside the plan's *Change* and *Checks*: the test of the stack of hints there asserts the class of the hint's „✕”, which the slice changes (see Choices).

## What was made

- „↑”, „↓” of a rule row and „↑”, „↓”, „✕” of a group header: `variant="square"` (32 × 32 px; 48 × 48 px on the phone by the rules of `styles.css`).
- „✕” „Zamknij okno” and „↑”, „↓” of the bar of the window: `variant="square"`; „Usuń” and „Usuń z regułami” of the bar: `variant="small"`.
- „↑”, „↓” of a position of „Planu wyprawy”: `variant="square"`.
- „✕” of a hint (`react-hint.tsx`): `variant="close"` (40 px high, no frame, no side padding).
- The names of the sections of a pick carry `group-heading` beside `rule-panel-section-name`; in `program-panel.css` the label role, size and weight of `.rule-panel-section-name` are removed (the margin stays), so the group heading of `styles.css` rules; the comment of the panel's rule is changed to say so.
- `.rule-list-controls` gets `align-items: flex-start`, so „Usuń” of a row (a small button, 32 px) is never stretched to the height of what stands beside it.

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/view/rule-editor.test.mjs` | exit 0, 92 pass |
| `npm test -- tests/view/rule-window.test.mjs` | exit 0, 13 pass |
| `npm test -- tests/view/rule-panel-descriptions.test.mjs` | exit 0, 4 pass |
| `npm test -- tests/view/hint-frame.test.mjs` | exit 0, 14 pass |
| `npm test -- tests/view/trip-plan.test.mjs` | exit 0, 14 pass |
| `npm test -- tests/view/shared-controls.test.mjs` (not in *Checks*; asserts the class of the hint „✕”) | exit 0, 129 pass |
| `node --test --test-concurrency=2` on `tests/view/hints-*`, `program-panel*`, `condition-window*`, `rule-drag*`, `program-list`, `end-window*`, `focus*`, `kitchen*` (on the `dist/` the last `npm test` built from the changed code) | exit 0, 213 pass |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | exit 0 (4 tests) |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` (not in *Checks*; a stylesheet was changed) | exit 0 (3 tests) |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0 (2 tests) |
| `node node_modules/prettier/bin/prettier.cjs --check` on the 10 changed files | exit 0 |
| `node node_modules/eslint/bin/eslint.js` on the changed `.tsx`/`.mjs` files | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 2 errors, neither in a file of this slice: `tests/view/account-screen.test.mjs:2885` and `tests/view/end-question.test.mjs:259`, "the quotation stands in no binding sentence of `D-44`". The slice touches neither file nor D-44; they are the broken quotations that later slices move (by the reasoning of the handoff; I did not rerun on the base). |
| The full gate (`npm test` with no file) | not run, by the handoff's limit |

**Failing run of each test written first** (command: `npm test -- tests/view/<file>.test.mjs` on the unchanged code, exit 1 each; logs were in `.runs/executor-13/`, removed):

- `rule-editor.test.mjs`: "every button of the list that carries a sign alone is a square" and "the actions stand in the six groups …" (the new assertion that each section name is a group heading) failed.
- `rule-window.test.mjs`: "the window draws „✕”, „↑” and „↓” as squares and „Usuń” and „Usuń z regułami” of its bar small" failed with `expected "button square", got "button"`; "the name of a section of the pick of actions is drawn as the heading of a group" failed with `expected "var(--text-strong)", got "var(--text-label)"`.
- `trip-plan.test.mjs`: "the arrows of a position are squares and the buttons of the section that carry words are small" failed.
- `shared-controls.test.mjs`: the hint-stack case (class `button close`) failed.
- No test of an invariant was written; no invariant test changed.

Each of these tests' break: a button of a sign left a plain button (a bug against To do 4, sizes of a sign alone); the section name left in `text-label` at the size of a label, by a missing class or by a rule of `program-panel.css` that still overrides it (the case reads the real stylesheet's last declared colour, size and weight); the hint „✕” left with a frame and side padding. None of the new assertions holds a constant only a deliberate decision could change: each rests on the task's rule for the control.

## Own-work check (section 3)

Requirement most likely not met: "„Usuń” of a rule row is a small button 32 px high, no longer stretched to the height of what stands beside it", and the square sizes on the phone (48 × 48 px), which a jsdom test cannot show. Check: measured in Chromium (below). Result: „Usuń” of a row 52.5 × 32 px, arrows 32 × 32 px at 1280 × 720; on the phone the arrows and „✕” of the window 48 × 48 px and „Usuń” 52.5 × 48 px. Met.

## Walk (make-change `walkthrough.md`)

The change alters what a user sees (sizes of buttons, a heading's colour and size), so the walk was made.

**Where:** Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:54063` (closed afterwards, `npm run local:stop` said 1 stopped). Computer layout: page area 1280 × 720 px, no touch. Phone layout: `.playwright/cli.phone.config.json`, 360 × 740 px, touch, taps by `tap()`. A made-up account at `example.test`; the state was composed from `.claude/skills/loop2-play/compose-state.mjs` with two groups, three rules and a trip plan added, loaded by `PUT /api/saved-game` (answer 200).

**What I did not check:** Firefox and Edge (the styleguide leaves them to a human); a real phone; the trip plan on the screen of a map run (it stands only on Programy); the end-of-run window's „✕” (it uses `variant="close"` since an earlier slice; its test passed; not walked); the condition field's controls and the field-value buttons of the window (not this slice's); the mouse hover and focus ring of the new squares (the rules are the shared ones); the kitchen-sink page in the browser (its tests passed).

| Case | By what | Verdict |
|---|---|---|
| Rows and headers, computer: „↑”, „↓” of a row 32 × 32, „Usuń” 32 high not stretched, „↑”, „↓”, „✕” of a header 32 × 32, the collapser 32 × 32 | Screen of a map run and Programy, `getBoundingClientRect` of each button | right: all 32 × 32; „Usuń” 52.5 × 32 |
| Hint, computer: „✕” 40 high, no frame, no side padding | Screen of a map run, computed style | right: 12.3 × 40, border 0, side padding 0 |
| Window of a rule, computer: „✕” 32 × 32; pick cells 7 px / 10 px, radius 6 px; number field 6 px / 10 px, no height of its own | Window of rule 1.1 | right: „✕” 32 × 32; pick cells padding 7/10, radius 6; number field 84 × 35, padding 6/10, radius 6 |
| Window of a group, computer: „✕” 32 × 32; no bar | Window of group 2 | right |
| Headings of the sections of the pick of actions | Pick of „Czynność”: computed style and a screenshot | right: 15 px, weight 500, `text-strong` colour, 4 px under; the six names Ruch … Czary |
| Programy: „↑”, „↓” of „Planu wyprawy” 32 × 32; „Usuń” and „Dodaj przedmiot” small (32 high); the editor's rows as above | Programy with the section unfolded, buttons measured, full-page screenshot | right |
| Phone, run screen: nothing scrolls to the side; hint „✕” 48 × 48 | Measurement of the skill (`phone-measure.js`) | right: no scroll to the side; hint „✕” 48 × 48; the list of controls under 48 px held only the collapser (40 × 40, the drawing D-500 gives) |
| Phone, window of a rule: „Opisy” and „✕” 48 high, „↑”, „↓” 48 × 48, „Usuń” 48 high, cells and number field 48 high where they are fields; no overflow | Window of rule 1.1 opened by tap, measurement and screenshot | right: „✕”, „↑”, „↓” 48 × 48; „Usuń” 52.5 × 48; number field 69 × 48; nothing crosses a frame except entries the skill names as expected |
| Phone, window of a group: „↑”, „↓” 48 × 48, „Usuń z regułami” 117.9 × 48 | Window of group 2 | right |
| Phone, Programy with the trip plan: „↑”, „↓” 48 × 48, „Usuń” and „Dodaj przedmiot” 48 high, no overflow | Programy at 360 px, measurement and screenshot | right; the buttons of a position wrap under the select and the number field |
| Console | `playwright-cli console debug` | 3 lines, none beginning `uncaught` or `saved-game-load` |
| side observation | — | see below |

Side observations: the buttons of a position of the trip plan are top-aligned against the 36 px select and the 35 px number field (their square 32 px), so the row's controls sit a few pixels higher than the select's text on the computer; no requirement of the task names this. A hint covers the row it stands over on the phone until its „✕” is tapped; that is the existing behaviour (`inert` under the frame).

**What fell wrong and what I corrected:** nothing fell wrong. **Left to a later slice:** the controls of the field „Warunek” (Slice 23, as the plan says).

**Screenshots shown to the human** (public repository `github.com/mariusznazar/screenshots`, branch `loop2/wyglad-wspolny`, commit `7ae8a88a04aa1fa0a1658259a3fc5870365ebcf5`; the branch already existed, so my commit stands on the earlier ones; both show the made-up data only):

- `![Programy at 1280 px: „Plan wyprawy” unfolded, the rows and headers with square arrows and „✕”, „Usuń” small](https://github.com/mariusznazar/screenshots/blob/7ae8a88a04aa1fa0a1658259a3fc5870365ebcf5/loop2/wyglad-wspolny/slice13-programy-computer.png?raw=true)`
- `![Window of a rule at 360 px: the bar with square „↑”, „↓” and a small „Usuń”](https://github.com/mariusznazar/screenshots/blob/7ae8a88a04aa1fa0a1658259a3fc5870365ebcf5/loop2/wyglad-wspolny/slice13-window-bar-phone.png?raw=true)`

## Choices (with the way rejected and the cost if wrong)

1. **The buttons of the trip plan that carry words — „Usuń” and „Dodaj przedmiot” — are small (`variant="small"`).** The slice's *Goal* names only the signs, but the passage of the task it gives (To do 4, second dash) says the editor on Programy with „Plan wyprawy” takes the sizes of the program column, "mały przycisk, lista wyboru 36 px", and the task binds where the plan says less. Both stood at 40 px after Slices 11 and 12. Way rejected: leave them at 40 px, as the Goal's text only lists signs — the section would keep two button heights. Cost if wrong: a one-word revert of two props in `trip-plan.tsx` and one assertion in `trip-plan.test.mjs`.
2. **`align-items: flex-start` on `.rule-list-controls`, in addition to the squares.** The squares alone make every item 32 px, so the stretch could no longer show, but the rule states the goal directly. Way rejected: no CSS change. Cost if wrong: one declaration.
3. **The test of the stack of hints in `shared-controls.test.mjs` changes from class `button` to `button close`** (the goal: "where a test asserts the old classes or text, its case changes with it").
4. **The section-name rule keeps its margin, loses its size, weight and colour**, so the group heading of `styles.css` rules without an override of equal specificity declaring the label role. Way rejected: a more specific selector that restores the group heading in `program-panel.css` — it would hold a second copy of the group heading's look.

No adaptation of section 4 of `slice.md` was needed: plan and code agreed (line ranges were found by their names; nothing shifted in a way that mattered).

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`: read as `SKILL.md` names them for a slice, its walk and a changed screen (the handoff names `walkthrough.md` and `SKILL.md` only; `slice.md` is the variant row of `SKILL.md` section 1, `ui_check.md` its section 3). Not a gap in the selection.
- `src/browser/styles.css` whole, `src/browser/view/controls/react-button.tsx` whole: read to know what `square`, `small`, `close` draw and what the phone block gives them; not in the dispatch's *Read*, needed to judge the sizes.
- `tests/view/*`: the tests that assert classes of the controls I changed (found by searching for the controls' texts).
- `src/browser/view/rule-panel.tsx` (lines 372–440 only): to open the action field in a test.
- The task's To do 4 passage was in the dispatch; nothing else of the task was opened.

## Other places that state what changed

Searched, from the repository root, for the pick section names' look ("nazwy grup czynności", "groups of actions", "names of the sections", `rule-panel-section-name`) and for the button sizes of the editor (`↑`, `↓`, `✕`, `Usuń`, `variant=`) in `guidelines`, `foundations`, `src`, `tests`, `.claude`:

- `src/browser/program-panel.css:578` stated that the names of the groups of actions stand in `text-label`: changed (in this slice's *Change*).
- `guidelines/styleguide-browser-view.md:1221-1222` already states that the headings of the sections of a pick are group headings, and `:987-992` that the signs of the editor, of the trip plan and of the windows are squares and the „✕” of a hint has the plain height, no frame, no side padding: no change needed; they agree with the code now.
- `guidelines/styleguide-browser-view.md:1807-1811` (the arrows and „✕” in the row and the header) states no size: no change.
- No other place found.

## Unread material

- `foundations/decisions.md` D-44 (5185–5209) and D-425 (865–883), `foundations/invariants.md:478-497` and `foundations/part_map.md:3-33`: read whole.
- `guidelines/testing.md`: read whole (in three parts).
- `guidelines/styleguide-browser-view.md:799-911`, `912-1037`, `1864-1947`, `2041-2050`: read as ranges; the last range ended mid-bullet at 2050, so I read to 2057 (the next 7 lines).
- `src/browser/program-panel.css:499-572`, `574-750`, `908-1080`: read; the whole file was read.
- None unread.

## Searches not found or unclear

- The value buttons of the fields in the window of a rule (`rule-panel.tsx:410-418`, „Czynność: Zbierz …”) are plain 40 px buttons in the computer layout; the styleguide says the small button stands "w oknie reguły i oknie grupy", and To do 4 says the window takes the small button. `rule-panel.tsx` is not in this slice's *Change* and the *Goal* names no such button, so I left them. If no later slice (the one of the field „Warunek”, the one that rebuilds the window) takes them, they are 40 px high in a window whose other buttons are 32.
- The plan's line ranges for the phone layout (`:901-1074`) and others were shifted by 7 lines; the handoff's current ranges were used. No gap.

## Problems as observed

None beyond the above. The two `foundation_check.py` errors are in files this slice did not touch.

## Working copies

- `.runs/executor-13/` (my directory: test-edit scripts, `compose.mjs`, `state.json`, run logs) — removed before returning.
- `.runs/executor-13/screenshots` (clone of the screenshot repository) — removed after the push.
- `.playwright-cli/` in the worktree root — removed. `.playwright-mcp/` never existed.
- `.runs/checks/executor13-console.txt` — the console saved before closing the browser; stays under `.runs/checks/` as `loop2-play` gives, until the end of the cycle (git ignores it).
- The game start was stopped with `npm run local:stop`; both Playwright sessions (`executor13`, `executor13p`) were closed.
