# Report — executor of slice 22

**Status:** done

## Commit and files

Commit `a291bbde3ccd0d69ff708a161066726c0ed761f7` on `task/wyglad-wspolny`, base c722a6a0.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/run-screen.tsx` | 10 | 9 |
| `src/browser/view/programs-entry.ts` | 4 | 3 |
| `src/browser/run-screen.css` | 5 | 3 |
| `src/browser/programs-screen.css` | 9 | 0 |
| `tests/view/run-screen.test.mjs` | 57 | 0 |
| `tests/view/program-list.test.mjs` | 95 | 2 |

What changed:

- Screen of a map run: `.run-screen-areas` carries `card-stack dense-place`, and the three areas carry `card`. The `gap: var(--space-l)` of `.run-screen-areas` is gone, since it overrode the gap of `.card-stack`.
- Programy: the screen section carries `card-stack dense-place`, and the list and the program panel carry `card`.
- `programs-screen.css`: the last part of the list adds no margin under itself inside its card.
- `program-list.test.mjs`: the two quotations of D-44 moved to the entry's words ("the main button and the action of a section", „Restart” no longer listed). No assertion changed. The cause is the entry, changed by the cycle's foundation step.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/run-screen.test.mjs`, before the code (new case failed: expected `[true,true,true]`, got `[false,false,false]`) | 1 |
| `npm test -- tests/view/program-list.test.mjs`, before the code (new case failed: expected `[true,true]`, got `[false,false]`) | 1 |
| `npm test -- tests/view/run-screen.test.mjs` (24 pass) | 0 |
| `npm test -- tests/view/program-list.test.mjs` (26 pass; run again after the quotation edit) | 0 |
| `npm test -- tests/view/tabs-area.test.mjs` (15 pass) | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` (4 tests) | 0 |
| `node node_modules/prettier/bin/prettier.cjs --check` on the changed files | 0 |
| `node node_modules/eslint/bin/eslint.js` on the changed `.ts`, `.tsx`, `.mjs` files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 |
| `python -B .the-way/instruction-files/check_instructions.py` (0 error, 0 warn) | 0 |

`foundation_check.py` shows 2 errors, both in files this slice does not change: `tests/view/account-screen.test.mjs:2885` and `tests/view/end-question.test.mjs:259`, quotations that stand in no binding sentence of D-44. Before the quotation edit it showed 4; the other two were in `program-list.test.mjs`.

Not run: the full gate (forbidden by the handoff). `npm ci` was not needed, `node_modules` was present.

## Own-work check

Requirement most likely missed: the gap between the cards is 16 px on the computer and 10 px on the phone, which a screen's own rule can override. Check: computed style in the running game, and an assertion on the declared `gap` in both new cases. Showed 16 px and 10 px on both screens.

## Walk

The change alters what a user sees. Checked on Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:60340`, page areas 1280×720 (mouse) and 360×740 (touch), made-up account `agent@example.test`.

| Case | By what | Verdict |
|---|---|---|
| Run screen, computer: three cards, `panel`, 1 px `divider`, radius 4 px, padding 16 px, gap 16 px, none inside another | computed styles | pass |
| The scene stands whole in the world card, computer | box of `.scene`, 672×304 inside a 706 px card | pass |
| Run screen, phone: padding 12 px, gap 10 px, no scroll to the side | computed styles | pass |
| The scene keeps its place, phone | box of `.scene`, 336×152 at x 12 | pass |
| The bar of tabs stays at the top of the window, both layouts | scroll of the page into a long tabs area (made with a 2000 px filler element, not with chronicle entries); bar top 0 | pass |
| The window of a rule opens inside the program card, computer | box of `.rule-panel` 739–1263 within the card 738–1264, and a look | pass |
| A hidden area is not shown, though it is a card | `hidden` set by script on the world area, computed `display: none` | pass |
| Programy, computer: two cards, padding 16 px, gap 16 px, none inside another | computed styles | pass |
| Programy, phone: padding 12 px, gap 10 px, no scroll to the side | computed styles | pass |
| The list's card ends 16 px plus the frame under its last part (acts; name field) | boxes | pass |
| Side observation: console | `console debug` | only the expected 401 before sign-in |

What I did not check:

- The end-of-run window over the screen of a map run was not reached; the hiding of the areas under it is held by the jsdom cases and the script check above.
- The window of a rule in the phone layout was not opened.
- The confirmation of „Zacznij od zera” under the list: the account has no previous-save privilege, so its lower margin was not seen.
- No real phone.

Side observation, outside this slice: at 360 px the first hint of the tutorial on the run screen covers the whole scene until it is closed. The rule that places the hint stack under the header was not touched.

Nothing fell wrong. No requirement left to a later slice.

## Screenshots

Pushed to branch `loop2/wyglad-wspolny` of `mariusznazar/screenshots`:

- ![Screen of a map run, computer: the world and the program as cards](https://github.com/mariusznazar/screenshots/blob/2893331eaa29734494bd268c3dc763a4fba08c23/loop2/wyglad-wspolny/s22-run-computer-1280.png?raw=true)
- ![Programy, computer: the list and the program panel as cards](https://github.com/mariusznazar/screenshots/blob/2893331eaa29734494bd268c3dc763a4fba08c23/loop2/wyglad-wspolny/s22-programs-computer-1280.png?raw=true)
- ![Programy, phone: the two cards one under the other](https://github.com/mariusznazar/screenshots/blob/2893331eaa29734494bd268c3dc763a4fba08c23/loop2/wyglad-wspolny/s22-programs-phone-360.png?raw=true)

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| `dense-place` stands on the box of the cards (`.run-screen-areas`, the Programy section), so the areas and the gap take it | `dense-place` on each area, which leaves the gap at 16/12 px | one class moved |
| The list of programs takes the dense spacing too, as the orchestrator's note says. The task names the program editor for it and does not name the list of programs | 20/14 px for the list, as for the list of accounts | one class on the list and one on the panel's side |
| The areas keep `screen-area` beside `card` | replacing it, which breaks the selectors that read it (hint stacks, rule window) | none known |
| The margin under the last part of the list is removed in `programs-screen.css` | leaving 8 px more under the list's card than under the others | one rule |

Effect to know: on the computer the areas' top and bottom padding grows from 12 px to 16 px. `.card` sets `border-box`, so the `min-height: 120px` of `.screen-area` now counts padding and frame.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-44 whole: to move the two quotations.
- `src/browser/view/program-list.tsx` whole, `tabs-area.tsx` whole, parts of `program-panel.tsx` and `world-area.tsx` by search: what stands inside the areas (no `card` among it).
- `src/browser/styles.css`, lines 234–499 and searches: the rules of `.screen`, `.screen-area`, `.card`, the tab bar.
- `screen-registry.ts`, `screen-address.ts`, `game-view.ts` by search: how to build the Programy entry in a test.
- `tests/view/headquarters-screen.test.mjs`, lines 120–230, and `account-screen.test.mjs`, lines 4840–4880: how card cases and Programy cases are written.
- `guidelines/styleguide-browser-view.md`, lines 1525–1554: a statement about `screen-area` blocks.
- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`: named by the method.

## Working copies

`.runs/executor-22/` (walk scripts, screenshots, a clone of the screenshots repository) and four check logs `.runs/executor-22-*.log` stood in the worktree's `.runs/`; all removed, `.playwright-cli/` with them. The logs stood beside my directory instead of inside it. `.runs/checks/executor-22-console.txt` stays, as `loop2-play` gives. The chronicle was not saved: it held no entry at the last look. The game was stopped.

## Other places that state what changed

Searched: `screen-area`, `run-screen-areas`, `programs-screen`, "the area and its frame", "the phone block of `.screen-area`", the Polish "obszary" with frame, block or card, over the tracked files without `.the-way`.

- Changed: the header comment of `run-screen.tsx`; the comment on the grid and the comment on the place of the scene in `run-screen.css`.
- Named only, outside my *Change*: the comment on the phone layout in `src/browser/styles.css`, about lines 280–287, speaks of the side padding of "an area". Its numbers still hold, but on these two screens the padding now comes from `.card` and `.dense-place`.

## Unread material

- `guidelines/testing.md`, lines 166–245 (the table under Trust boundaries): too large for the reads I made; the slice touches no trust boundary. Lines 1–165 and 246–511 read.
- `tests/view/run-screen.test.mjs` (1262 lines): read lines 1–340, which cover the named range, though the method asks for a changed file whole.

## Searches not found or unclear

none
