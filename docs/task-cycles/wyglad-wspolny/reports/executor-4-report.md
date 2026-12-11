# Report — executor of slice 4

**Status:** done with concerns

The concerns are five sizes of To do 4 that stand outside the slice's list of variants (see "Left for the orchestrator").

## Commit and files

`ccb3a2fd939568d48c5307879a9966af1d4414a1` — feat: :art: give the shared button its three levels, the accented tab and the variants of size, and the fields their base size (on 2a2a62da).

| File | Added | Removed |
|---|---|---|
| `src/browser/styles.css` | 191 | 35 |
| `src/browser/tokens.css` | 21 | 2 |
| `src/browser/programs-screen.css` | 4 | 4 |
| `src/browser/view/controls/react-button.tsx` | 57 | 5 |
| `src/browser/view/controls/react-select-list.tsx` | 4 | 1 |
| `src/browser/kitchen-sink/control-samples.tsx` | 109 | 10 |
| `src/browser/kitchen-sink/kitchen-sink.css` | 10 | 0 |
| `tests/view/shared-controls.test.mjs` | 508 | 0 |

Adaptations of the plan (small mismatches): two files outside the slice's *Change*. `react-select-list.tsx` takes the prop `dense`, without which the 36 px list has no way to be asked for. `kitchen-sink.css` takes one rule, without which the hover sample of a main button was painted `highlight`. No trust boundary file was touched.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/view/shared-controls.test.mjs` before the code | 1 | 23 of 106 failed, each at an assertion |
| same, after the code | 1 | 23 failed: the new test helper split a selector list inside `:not(…)` and jsdom threw `SyntaxError`; helper corrected |
| same, after that | 1 | 3 failed: jsdom gives the weight `inherit` from `font: inherit`; the expectation corrected |
| same, last run, at the committed state | 0 | 106 of 106 |
| `node --test --test-concurrency=2 --test-reporter=spec <screen files>` | 0 | 1073 of 1073. The files: every `tests/view/*.test.mjs` that reads the game's stylesheets or names a button or a select list, with `menu-bar` and `account-screen`, less `shared-controls`. The plan's `npm test -- tests/view/menu-bar.test.mjs` and `… account-screen.test.mjs` ran inside this batch, not one by one |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 | |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 | |
| `npm test -- tests/invariants/test_application_build_kitchen_sink.py` | 0 | |
| `npm test -- tests/invariants/test_design_token_contrast.py` | 0 | beyond the plan's list |
| `npm run kitchen-sink -- --build-only` | 0 | the type check of the page |
| `node node_modules/prettier/bin/prettier.cjs --check` on the changed TS and test files | 1, then 0 | two files reformatted with `--write` |
| `node node_modules/eslint/bin/eslint.js` on the changed files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 15 errors, the same 15 as on the base before any edit; none in a file of this slice |

The 15 broken quotations, for later slices: `tests/view/account-screen.test.mjs:2885`, `end-question.test.mjs:259`, `end-window.test.mjs:554`, `headquarters-screen.test.mjs:376`, `:467` (D-42), `:787`, `maps-screen.test.mjs:1272` (D-274), `:1348`, `:1567` (D-274), `program-list.test.mjs:109`, `:467`, `program-panel.test.mjs:1408`, `rule-editor.test.mjs:467`, `run-header.test.mjs:205`, `trip-plan.test.mjs:406`; D-44 where no other entry is named.

The quotations of D-274 and D-44 that already stood in `shared-controls.test.mjs` still hold word for word, so none moved.

Not run: `npm ci` (`node_modules` is present), the full gate (forbidden by the handoff). One attempt to call `node_modules/typescript/bin/tsc` failed with `MODULE_NOT_FOUND` (the compiler stands under another name); the type check came with the builds. No check ran longer than 15 minutes.

## Own-work check

The requirement most likely not met: the main button keeps its fill under the pointer on a device that cannot hover, and loses its underline there. Checked in the built game, in the phone layout with touch, with the pointer on „Zaloguj się”: `:hover` matched, fill `rgb(232, 168, 56)`, no underline, 48 px high. It holds.

## Walk

Windows 11, Chromium through Playwright CLI, `npm run local` at `https://127.0.0.1:51109`; the computer layout at 1280 × 720 px, the phone layout at 360 × 740 px with touch. State: an account at `example.test` and the composed state of `compose-state.mjs`.

| Case | By what | Verdict |
|---|---|---|
| Login card: fields 40 px, side 16 px, radius 6 px; „Zaloguj się” filled amber, dark text; chosen tab strong with an amber line, the other secondary | browser, computed styles and screenshot | passed |
| Main button under the pointer underlined with its fill kept; pressed, a 1 px frame inside the fill | browser, computed styles | passed |
| Disabled main button: „Zakładanie konta…” while the request waits, „Wejdź” while a manual run waits: no fill, `text-disabled`, frame `control-border`, normal weight | browser, computed styles | passed |
| Menu bar: the place's item strong with an amber line, the others `text-secondary` | browser | passed |
| Programy: the chosen program's bar amber | browser | passed |
| Destructive „Usuń” and „✕”: red text and frame; disabled „Usuń” grey | browser | passed |
| Kitchen-sink page: the new kinds and variants in their states | page built and served on loopback, screenshot | passed |
| Phone layout of the login card, start, Programy, Mapy and the run screen: no control under 48 px, no sideways scroll | browser, measurement | passed |
| Side observation | | see below |

What I did not check: Firefox and Edge; the pressed frame by touch; a tab's counter and every variant of size on a game screen, since no screen asks for them yet; the kitchen-sink page in the phone layout.

Noticed on the way, outside this slice:

- On the run screen at 360 px, `span.now-text.warning` holds 276 px of content in a 265 px box; on Mapy `span.maps-catalog-state` „Otwarta” holds 13 px in 12. Neither stands inside a control this slice changes. I did not compare with the base, so I do not know when it came.
- „Restart” is still drawn as a destructive button, now framed in red as well. D-44 makes it a plain one; the levels of the buttons that stand are not part of this slice.

The browser's console files stand in `.runs/checks/wyglad-slice4-console-files.txt`; no line begins `uncaught`. No screenshot was pushed to the screenshots repository: the screens are in a middle state that later slices change, and the plan ends with a walk of every screen.

## Left for the orchestrator

To do 4 names these sizes; the slice's *Goal* lists none of them, and I added no variant for them:

1. Tabs 52 px (Mapy, Postać, Wiedza, login card) and 46 px (run screen). A tab is 40 px today, the base of a button. The plan has the bar of tabs as a new control; its slice, or another, has to set these.
2. Pace buttons 36 px with 13 px text.
3. Condition row, 6 px over and under and 8 px at the sides.
4. Pick cell on Postać, 8 px and 12 px. The cell's base is 7 px and 10 px, that of the editing of a rule.
5. „← Siedziba” 36 px high.

Also: „✕” of the hint frame, of the end-of-run window and of the other signs on screens is still the framed plain button, with 16 px sides; the variants `close` and `square` are there for the slices that set the places.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The plain button's text is the body's 15 px: the task gives 13 px to the small button and the other dense controls alone, and the styleguide tells the small button apart by its text | keep 13 px | one line of `.button` |
| One prop `variant` on the button (`small`, `dense`, `square`, `close`, `combiner-pill`, `filter-pill`, `large`), each a class | a prop for size and another for shape | a rename in one component |
| The pills' round ends from `border-radius: 1lh`; the task gives no radius value | a token with a length no source names | one declaration |
| 52 px and 17 px take `mapy.html` line 49 as their source (Q4) | the heading token for the 17 px, which means a name | two tokens |
| „✕” `close` has no width of its own, as „no side padding” reads: about 12 px wide in the computer layout, 48 px on a phone; its hover background and focus ring are narrow | a least width of 40 px | one declaration; worth a look before a screen takes it |
| The number field (6 px and 10 px, no height) and the pick cell (7 px and 10 px, no height) take their own base paddings (To do 4) | the button's 40 px and 16 px on them | two rules |
| The tile of a gear slot keeps 13 px text, from which its width `4lh` is counted, so its size stays | let the tile grow with the button's text | one declaration |
| The tab takes the prop `counter` (`text`, `invites`) now, as part of the look of one tab | leave it to the bar of tabs | a prop and three rules |
| The kitchen sink gets a row „Akcja sekcji” with the judging's waiting text; the row „Przycisk oceny” stays plain, as the screen draws it today | turn that row into an action now | one row |

## Other places that state what changed

Searched, line breaks included: a line or bar in `selected`, a tab or menu item in `text-label`, „main look”, „eight looks”, „item of the menu bar”, text and frame in `danger`.

Changed, inside the files of the slice: the comments of `styles.css` (menu bar, shared controls, destructive button, main button, tab, touch rule), the doc comment of `ReactButton`, the sources of `--font-size-detail` and `--font-size-body` in `tokens.css`, the comment of the program list in `programs-screen.css`.

Named only, outside the slice's *Change*:

- `src/browser/character-screen.css:29-41` — „← Siedziba” stands in `text-label` „as an item of the menu bar that does not mark the place”; such an item is `text-secondary` now, and the styleguide's rule of the screen Postać says `text-secondary`.
- `guidelines/coding-browser-module.md:330-344` — the kinds of the button lack the action of a section, and the variants are not named (To do 18).

`src/browser/program-panel.css:717` (the line under an open condition in `selected`) still holds.

## Reaches beyond the dispatch

- D-396 and D-48, whole: the touch target the tests quote and the naming of the new tokens.
- Invariant design-token-contrast: stood inside the dispatched range of lines.
- `account-card.css`, `headquarters.css`, `maps-screen.css`, `program-panel.css`, `character-screen.css`, `run-screen.css`, by search: which screen rules size a shared control.
- `kitchen-sink.css`, `sample-parts.tsx`, `react-select-list.tsx`, `react-text-field.tsx`, `scripts/kitchen-sink.mjs`, `tests/view/game-stylesheets.mjs`, `tests/view/page-document.mjs`, the head of the token-values test.
- The styleguide's rule of the screen Postać, the lines on „← Siedziba”.

## Working copies

`.runs/executor-4/` (scripts, logs, screenshots) and `.playwright-cli/` of the worktree: removed. The local game was stopped with `npm run local:stop`, the loopback server of the kitchen-sink page was stopped, the browser session closed.

**Unread material:** `docs/task-cycles/wyglad-wspolny/task.md`, the frozen task: lines 1-79 and the passages on Q3 to Q7, beyond the passages the handoff copies; the rest not read. Everything else the dispatch names was read.

**Searches not found or unclear:**

- No radius value for the pills of To do 4: the task says „zaokrąglona pigułka” and names no length.
- The width of the „✕” of a block over the screen: To do 4 and the styleguide give its height and „no side padding”, no width.
