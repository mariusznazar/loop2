# Report — executor of slice 12 (the section „Plan wyprawy”)

- **Status:** done

## Commits (base 38e4d291)

- `20d0b88361b2252377532602ec1dd39ce0e9e67c` refactor: :recycle: move the folded line of the trip plan into a component of its own, with no change of behaviour
- `c722a6a025077b546b715c7461f746d8da91e268` feat: :art: fold „Plan wyprawy” by the collapser at the start of its row, with the section heading, the line of icons while folded, „Zabierz” and „Wynieś” as group headings and the lower select lists

## Files changed (against the base, added / removed)

- `src/browser/view/trip-plan.tsx` 62 / 39
- `src/browser/program-panel.css` 20 / 13
- `tests/view/trip-plan.test.mjs` 80 / 3
- `tests/view/program-panel.test.mjs` 3 / 3

## Checks

Base (38e4d291): `npm test -- tests/view/trip-plan.test.mjs` exit 0 (11 pass); `foundation_check.py` exit 1 with 6 broken D-44 quotations (account-screen 2885, end-question 259, program-list 109 and 467, program-panel 1408, trip-plan 406).

After the move: prettier `--check` exit 1 once (layout of one line), fixed by `--write`, then exit 0; eslint exit 0; `npm test -- tests/view/trip-plan.test.mjs` exit 0; `npm test -- tests/view/program-panel.test.mjs` exit 0 (62 pass).

Tests first (before the feature): `npm test -- tests/view/trip-plan.test.mjs` exit 1 (3 fail: no heading in the empty row, the row is not a `collapser-row`, no group headings); `npm test -- tests/view/program-panel.test.mjs` exit 1 (2 fail: no heading in the row). The empty-plan case and the two program-panel cases stopped on reading `textContent` of the missing heading, the two new cases on their assertions.

Final:

| Command | Exit |
|---|---|
| `npm test -- tests/view/trip-plan.test.mjs` | 0 (13 pass) |
| `npm test -- tests/view/program-panel.test.mjs` | 0 (62 pass) |
| `npm test -- tests/view/trip.test.mjs` | 0 (8 pass) |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/view/<f>.test.mjs` for account-screen, rule-editor, rule-window, program-list, hints-program-panel, descriptions-game, end-question, uncaught-failure, screen-registry | 0 each |
| `node node_modules/prettier/bin/prettier.cjs --check` on the 4 changed files | 0 |
| `node node_modules/eslint/bin/eslint.js` on the 3 changed script files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 |

`foundation_check.py` still reports 4 broken D-44 quotations, all in files this slice does not change and all failing on the base: `tests/view/account-screen.test.mjs:2885`, `tests/view/end-question.test.mjs:259`, `tests/view/program-list.test.mjs:109`, `tests/view/program-list.test.mjs:467`. One intermediate run also showed my own new D-499 line (a quotation that did not begin a sentence); fixed before the commit.

Not run: the full gate (`npm test` with no file), as the handoff gives. `npm ci` was not needed, `node_modules` was present.

## Own-work check

Requirement judged most at risk: the whole row folds on a click or a touch and takes `highlight` under the pointer, and the keyboard stops at the collapser alone. jsdom proves neither the highlight nor the tab order, so checked in Chromium: the row's background under the pointer `rgb(41, 34, 28)`; a mouse click on its free right end opens and closes; Enter on the focused collapser opens; Tab from it goes to „Zabierz: dodaj przedmiot”, Shift+Tab returns to the collapser; with touch, a tap on the free end opens, a tap on the collapser closes, a tap on the heading opens. Met.

## Walk

Where: Windows 11, Chromium through Playwright CLI 0.1.22, the local start `https://127.0.0.1:52247` (account `executor12@example.test`, state of `compose-state.mjs`); computer layout 1280 × 720, phone layout 360 × 740 with touch.

| Case | By what | Verdict |
|---|---|---|
| Folded, empty: collapser first (32 px), then the heading at 18 px in `text-strong` with a 4 px belt in `accent`, no card | computed styles on Programy | passed |
| Whole row highlights and folds; keyboard stops at the collapser | mouse, keyboard, touch (above) | passed |
| Open: „Zabierz” and „Wynieś” at 15 px in `text-strong`; no line of icons in the row | Programy | passed |
| Select lists 36 px (48 px on the phone) | box heights | passed |
| Add positions; focus goes to the new select | clicks on „Dodaj przedmiot” | passed |
| Folded with positions: icons and counts behind „Zabierz” and „Wynieś” | screenshot after the icon files loaded | passed |
| Phone, folded: line of icons wraps under the heading, nothing scrolls to the side; collapser 40 px in a row of 48 px or more | the phone measurement and screenshot | passed |
| Phone, empty, folded and open (a new program) | tap and screenshot | passed |
| Side observation | console | only the ordinary 401 before sign-in |

The phone measurement lists the collapser „Plan wyprawy” 40 × 40 under `controlsSmallerThan48` (its row holds the target, D-500), and the group header's „Zwiń grupę” 40 × 40 and content 43 > box 38, which is its own touch field from slice 11, not this slice.

Not checked: the screen of a map run in the browser (the section's absence there is held by `program-panel.test.mjs`, and no shared style changed); Safari and Firefox; a real phone.

Left to a later slice: the small buttons and the square „↑” and „↓” of „Planu wyprawy” are Slice 13's (read from its section of the plan); „Dodaj przedmiot”, „Usuń” and the arrows keep today's size here.

Screenshots (pushed to the public screenshot repository, branch `loop2/wyglad-wspolny`, made-up game, no address visible):

![Programy, „Plan wyprawy” folded with its line of icons, computer layout](https://github.com/mariusznazar/screenshots/blob/aa366305dc723df8c71c9930ed51fb2f16a5fc88/loop2/wyglad-wspolny/slice12-trip-plan-folded-computer.png?raw=true)
![Programy, „Plan wyprawy” open, phone layout](https://github.com/mariusznazar/screenshots/blob/aa366305dc723df8c71c9930ed51fb2f16a5fc88/loop2/wyglad-wspolny/slice12-trip-plan-open-phone.png?raw=true)

## Choices made

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The words „Zabierz” and „Wynieś” take the group-heading look in the folded line too, not only over the open lists | the folded words staying small in `text-label` | one class in `TripPlanLine` |
| The heading keeps today's text in both states, „Plan wyprawy: pusty” while both lists are empty (also open) | „Plan wyprawy” while open | one expression |
| The collapser's accessible name is the heading's text | a fixed „Plan wyprawy”, which would lose „pusty” for the keyboard user | one attribute |
| The line of icons is not drawn while the section is open (the Goal: „its line of icons while folded”); before, it stayed in both states | icons in both states | one condition |
| The icons of both lists stand in one wrapper (`trip-plan-icons`), which wraps under the heading as a whole | each list as an item of the row | a few lines of CSS |

## Adaptations

- The plan names `.the-way` ranges and lines; the dispatch's ranges held. `account-screen.test.mjs` also reads `.trip-plan-line button`; the collapser answers that selector, so it needed no change (135 pass).

## Reach beyond the dispatch

- `docs/task-cycles/wyglad-wspolny/plan.md`: a search for „Plan wyprawy” and Slice 13's section, to learn whose job the sizes of the section's buttons are (the styleguide asks for small and square buttons there). A search in `task.md` for the same returned only lines too long to print.
- Styleguide: the collapser rule (about lines 421–443), the heights of the computer layout (963–999) and „Section headings, group headings and cards” (1197–1241), for the form of the heading and of the empty and folded row.
- `foundations/decisions.md`: D-499 and D-307, for the quotations of the tests.
- `src/browser/styles.css`, `controls/react-button.tsx`, `controls/react-select-list.tsx`, `map-catalog.tsx`, `compose-state.mjs`, `ui_check.md`, `walkthrough.md`, `slice.md`.

## Working copies

`.runs/executor-12/` (logs, two helper scripts, screenshots), `.runs/screenshots/` (clone of the screenshot repository) and `.playwright-cli/`, all directly in the worktree; all removed. The local start was stopped and the browser session closed. Kept as the play skill gives: `.runs/checks/executor-12-console.txt`, and the database of the start under `.runs/local-start/`.

## Other places that state what changed

Searched: `trip-plan-label`, `trip-plan-line`, „folded line”, „line of icons”, „linia/linii ikon”, `trip-editor`. Changed: the module comment of `trip-plan.tsx` and the comment over the trip-plan rules in `program-panel.css`. The entries D-180, D-307 and the styleguide already say what holds now. Nothing else to change.

Named, not changed (not caused by this slice): the rules `.trip-editor`, `.trip-editor h3, h4` and `.trip-editor section` in `src/browser/program-panel.css` (about lines 114–130) match no element of `src/browser/`; dead CSS that also still writes `text-label` for headings.

## Unread material

- `guidelines/testing.md` lines 166–250 (the trust boundaries and the authorization table) were read after the code, not before: the file is larger than one read takes and my second range failed. They name no file of this slice; nothing changed from them.
- Nothing else: the other files and ranges the dispatch names were read before the code.

## Searches not found or unclear

none

## Problems observed

- A screenshot taken right after the section first shows its icons has empty places for them; one taken about 1.5 s later shows them. A guess: the icon files had not loaded yet.
