# Executor of slice 20 — the links and the buttons of the screen Postać

**Status:** done

## Commits and files

Commit `6d5dc16268642f935e63f08a45c9706fbcb2435b` on `task/wyglad-wspolny`, base 129e4c5b (not pushed).

| File | Added | Removed |
|---|---|---|
| `src/browser/character-screen.css` | 18 | 28 |
| `src/browser/tokens.css` | 1 | 0 |
| `src/browser/view/character-screen.tsx` | 1 | 1 |
| `src/browser/view/character-trees.tsx` | 4 | 2 |
| `tests/view/character-screen.test.mjs` | 57 | 9 |

What changed:

- „Wybierz mapę →” stays a link to `#/mapy` and carries the classes `button main large`.
- „Kup” of each branch is `kind="action"`; „Cofnij” stays plain.
- „← Siedziba” stands in `text-secondary`, at least 36 px high (48 px on the phone), by the new token `--back-link-height` (source: `postac.html` line 40).

No trust boundary of the part map was touched.

## Checks

First failing run (cases written first), `npm run build` exit 0, `npm test -- tests/view/character-screen.test.mjs` exit 1, 27 pass and 4 fail, each for its expected reason:

- „Wybierz mapę →”: expected `var(--on-accent)`, got `var(--text)`.
- „← Siedziba”: expected `var(--text-secondary)`, got `var(--text-label)`.
- „Kup”: expected `var(--accent)`, got `var(--text)`.
- Frame lines: the link's classes without `button main large`.

After the code, one run exit 1 (30 pass, 1 fail): the new „Kup” case read a disabled „Cofnij” (no rank bought) as if it were enabled. The fault was in the case's input; it now buys one rank and asserts that „Cofnij” is enabled. No invariant test was changed.

Last runs:

| Command | Exit |
|---|---|
| `npm test -- tests/view/character-screen.test.mjs` (31 pass) | 0 |
| `npm test -- tests/view/character-skills.test.mjs` | 0 |
| `npm test -- tests/view/spell-trees.test.mjs` | 0 |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 |
| `npm test -- tests/view/character-gear.test.mjs` (15 pass) | 0 |
| `npm test -- tests/view/character-gear-pieces.test.mjs` (6 pass) | 0 |
| `npm test -- tests/view/character-gear-pick.test.mjs` (12 pass) | 0 |
| `npm test -- tests/view/account-screen.test.mjs` (135 pass) | 0 |
| `npm test -- tests/view/shared-controls.test.mjs` (128 pass) | 0 |
| `npm run typecheck` | 0 |
| `node node_modules/prettier/bin/prettier.cjs --check` on the five changed files (first run exit 1 on the test file, then `--write`) | 0 |
| `node node_modules/eslint/bin/eslint.js` on the three changed TS and JS files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 |

`foundation_check.py` shows 12 errors, the same 12 as on the base, none in a file of this slice; all are quotations that no longer stand in a binding sentence, for later slices:

- D-44: `account-screen.test.mjs:2885`, `end-question.test.mjs:259`, `end-window.test.mjs:554`, `maps-screen.test.mjs:1348`, `program-list.test.mjs:109` and `:467`, `program-panel.test.mjs:1408`, `rule-editor.test.mjs:467`, `run-header.test.mjs:205`, `trip-plan.test.mjs:406`.
- D-274: `maps-screen.test.mjs:1272` and `:1567`.

All of them lie under `tests/view/`. `node_modules` was present, so `npm ci` was not run. The full gate was not run (limit of the handoff). No check ran longer than 15 minutes.

## Own-work check

The requirement most likely not met: „Wybierz mapę →” is 52 px high with 17 px text also on the phone, where the phone block of `styles.css` gives every `.button` a least height of 48 px, and jsdom does not apply media queries. Check: the computed box in the real browser at 360 px. It showed 52 px and 17 px.

## Walk

The change alters what the screen Postać shows. Checked on Windows 11, Chromium through Playwright CLI 0.1.22, a local start at `https://127.0.0.1:56776` (stopped), a made-up account and a composed state (one character in the camp, trees known, ranks bought).

| Case | By what | Verdict |
|---|---|---|
| „Wybierz mapę →” in the camp: a link to `#/mapy`, 52 px, 17 px, `accent` fill, `on-accent` text, left edge on the lines above | 1280 px and 360 px, computed styles and box | passed (52 px, 17 px, left 50 px as „W obozie”) |
| The same under the pointer and pressed: fill kept, underline, pressed with the inner frame; no underline left after a tap | 1280 px hover and mouse down; 360 px after a tap | passed |
| Keyboard: Tab from „← Siedziba” reaches the link, with the focus outline | 1280 px | passed (2 px solid `focus`) |
| The link leads to Mapy | click and tap | passed |
| „← Siedziba”: 36 px (48 px on the phone), `text-secondary`, no underline, `highlight` under the pointer, leads to Siedziba | both layouts | passed (36 px and 48 px) |
| „Kup” in `accent` text and frame with no fill; disabled „Kup” in `text-disabled` with a `control-border` frame; „Cofnij” plain | open trees, both layouts | passed |
| „Kup” still buys, and a button that disables itself hands the focus to „Cofnij” | 1280 px, „Długi krok” | passed |
| „Kup” and „Cofnij” 40 px on the computer, 48 px on the phone | box | passed |
| Phone: nothing scrolls to the side, no control under 48 px | the measurement of `loop2-play` | passed; the lists name only the figure's sprite, clipped by its frame |
| Character in a manual map run: no link to the maps | 360 px, sent to „Skraj lasu” | passed |
| Side observation | — | see „Problems observed” |

What I did not check: Firefox, Edge and a real phone; a character in an earning loop and „Zatrzymaj” (the code of the frame's loop branch is unchanged and the cases of the screen hold that no link stands there). The console held only the ordinary 401 before sign-in (`.runs/checks/executor-20-console.txt`).

Left to other slices: the folds of the tree rows (still „▸” and „▾”, Slice 19) and the cells of the gear pick (Slice 21).

Screenshots, pushed to the screenshot repository:

- `![The screen Postać on the computer: „Wybierz mapę →” as the larger main button, „Kup” as the action of its section](https://github.com/mariusznazar/screenshots/blob/1474419cb0600dd55117163321777d4f89cb315d/loop2/wyglad-wspolny/s20-computer-1280.png?raw=true)`
- `![The screen Postać on the phone at 360 px](https://github.com/mariusznazar/screenshots/blob/1474419cb0600dd55117163321777d4f89cb315d/loop2/wyglad-wspolny/s20-phone-360.png?raw=true)`

## Reaches beyond the dispatch

- `task.md` lines 40-69 read in one range, wider than the lines named: no further use.
- `makiety_interfejsu/postac.html`, lines 10-16 and 38-54, in the author's notes: the source of the 36 px and of the margin of „← Siedziba”.
- `styles.css` lines 385-440, 640-694 and 1150-1270: the base, disabled and phone rules of the button, to see that the classes on a link and the action's disabled look hold.
- `.the-way/task-cycle/remarks_check.py`, a search for the form of the report.

## Working copies

`.runs/executor-20/` (edit scripts, logs, the composed state, a clone of the screenshot repository) and `.playwright-cli/` in the worktree: both removed. `.runs/checks/executor-20-console.txt` stays until the end of the cycle, as `loop2-play` gives.

## Other places that state what changed

Searched: `character-screen-maps-link`, `character-screen-back`, „Wybierz mapę”, „← Siedziba”, and statements of the role of „← Siedziba” or of the look of „Kup”.

- Changed: the comments of `src/browser/character-screen.css` and of `BranchTile` in `src/browser/view/character-trees.tsx`.
- Found true as they stand: the styleguide (lines 916, 944-946, 975, 1529, 1541-1569), the header of `character-screen.tsx`, `kitchen-sink/control-samples.tsx:177-188`, `coding-browser-module.md`.
- Named only, outside my *Change*: `src/browser/styles.css:458-462`, the comment of the main look, names the submit button and the kind `main` and not the link; the comment at `:495-499` covers links, so I judge it not stale.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| „← Siedziba” takes the mockup's margin of 4 px over and under (it had 8 px under) | keep 8 px under | one line |
| Its 4 px side padding stays, so `highlight` has room round the text (the mockup draws none) | no padding, as the mockup | one line |
| 36 px is a least height | a fixed height | one line |
| „Wybierz mapę →” keeps its own width in the frame and no longer reaches left of the lines above | the full width of the frame, as the mockup's variant P-B | one rule |

## Unread material

none

## Searches not found or unclear

none

## Problems observed

- Outside the task's scope, not compared with the base: right after a tap on the phone the row of a tree stands in a blue-teal fill (guess: the browser's own tap highlight on the clickable row). Slice 19 changes those rows.
- Outside the task's scope, not compared with the base: after a reload and a move to `#/postac/1` by address, a light frame stood round the whole screen (guess: the focus ring of the screen's element, which takes focus on a change of screen).
