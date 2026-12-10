# Report: executor-9, slice 9 — the window shows a joined condition as a list

## Status

`done with concerns` — the slice is made, its tests and checks pass and the walk passed in both layouts; the concerns are the departures from the mockup listed under "Choices and departures", which the request has to name, and the places outside the *Change* that still describe the window without the list (section "Other places that state what changed").

## Commits and files

Base `52d747b72a3adc7eec3afa35d577082bf27a485c`; one commit on `task/warunki-i-laczniki-regul`, not pushed:

- `76d5af0066a511e5c8f7201da4596ae20571e331` feat: :sparkles: draw the field „Warunek” of the window as a list of rows

| File | Added | Removed |
|---|---|---|
| `src/browser/view/condition-field.tsx` (new) | 216 | 0 |
| `src/browser/view/rule-panel.tsx` | 190 | 97 |
| `src/browser/program-panel.css` | 93 | 2 |
| `tests/view/condition-window.test.mjs` (new) | 483 | 0 |

`src/browser/view/rule-pick.tsx` of the *Change* needed no change: `FIELD_LABELS` and `PickGrid` serve the open row as they are.

## What the slice does

- `condition-field.tsx` draws the field „Warunek” as a list: over each list of two parts or more the switch „wszystkie / którykolwiek” (two `ReactButton`s, the chosen one `selected`, in a `role="group"` named „Łącznik”), then each part after a column holding the word of the list's connective („i”/„lub”, none before the first), a row being a `ReactButton` with `conditionSentence` of its condition, `selected` and `expanded` while open, and a bracket being a list of its own (`.condition-list.condition-bracket`). A condition of one row is a list of that row with no switch. It also holds `rowAt`, `openRowOf` (the first row in reading order, into brackets, or the one kept), `inRow` and `windowFields` (the open row's fields, then the action's).
- `rule-panel.tsx`: the hook `useOpenField` keeps the open row's address beside the open field and the keyboard's cell, so `RulePanelView` stays under the function threshold of D-425 (the size test passes); every edit of a row (`withConditionKind`, `…Resource`, `…Place`, `…Item`, `…Value`) goes with the row's path, the switch with `withConditionConnective` of Slice 8; after a row's last field `fieldAfter` over `windowFields` goes to the action in the window of a rule and finds none in the window of a group, which then stays on the row; a tap on a row opens it on its pick of a condition with the focus there. The pick of the open row's condition is its grid alone (the row above it shows its value), its number and target are the fields they were, standing under the row in `.condition-open`. The window of a saved game holding a joined condition now opens on its first row (the finding Slice 5 left).
- `program-panel.css`: the rules of the list, the switch, the column of the words, the row, the open part (line in `selected`, D-279) and the bracket (line in `text-label`, the colour of the words beside it, D-279); in the phone block the halves sharing the width, the word centred on the 48 px row, and the open part pulled out by the column of the words so its cells are as wide as the other fields' (as the mockup does). The comments that named `rule-panel.tsx` for `columnsOf` and `drawnColumns` (old lines 427 and 595) now name `rule-pick.tsx`.

## Checks

Tests written first: `npm test -- tests/view/condition-window.test.mjs` — exit 1 before the code, all 6 cases failing at the assertion „the window holds the field „Warunek”” (a joined condition drew no field); a first run had stopped on a `TypeError` of a helper, which I turned into that assertion before the run counted (log kept: `reports/executor-9-evidence/first-run.txt`). After the code, exit 0, 6 pass.

| Command | Exit |
|---|---|
| `npm test -- tests/view/condition-window.test.mjs` (after the code, twice, the second after `git add`) | 0, 0 |
| `npm test -- tests/view/rule-editor.test.mjs` | 0 (87 pass) |
| `npm test -- tests/view/rule-window.test.mjs` | 0 (11 pass) |
| `npm test -- tests/view/program-panel.test.mjs` | 0 (62 pass) |
| `npm test -- tests/view/item-verb-panel.test.mjs` | 0 (7 pass) |
| `npm test -- tests/view/gear-rule-panel.test.mjs` | 0 (4 pass) |
| `npm test -- tests/view/rule-panel-descriptions.test.mjs` | 0 (4 pass) |
| `npm test -- tests/view/hints-program-panel.test.mjs` | 0 (33 pass) |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`, before the commit; the commit holds exactly the staged files) | 0, „0 errors” |
| `npx tsc -p tsconfig.browser.json --noEmit` | 0 |
| `npx eslint` on the three changed TS/JS files | 0 |
| `npx prettier --check` on the four changed files | 0 (after `prettier --write` of two new files) |
| the phone measurement of `.claude/skills/loop2-play/SKILL.md` at 360 px, a condition of a list with a bracket open in the window | `scrollsToTheSide` false, the three lists empty (see the walk) |

Not run: `npm test` without a file (the whole gate), as the handoff forbids; the full `progression` measurement, as the handoff forbids. No check ran longer than 15 minutes (the ten focused files ran 14:04–14:05).

## Own-work check

- Requirement most likely missed: „Every control holds the touch target of 48 × 48 px in the phone layout (D-396), and at a page area 360 px wide nothing scrolls to the side and no text crosses its frame, with a condition of a list and a bracket in it” — jsdom applies no phone block, so no test reaches it. Check: the measurement of the skill run in Chromium at 360 × 740 with touch, with the window of rule 1.1 open on its first row inside the bracket (the condition pick open, measure-1), on its third row (number and target, measure-2), with the window of the group open on its second row (measure-3), and on the screen of the map run (measure-4). Result: `scrollsToTheSide` false and `contentWiderThanItsBox`, `outsideTheWindow`, `controlsSmallerThan48` empty on Programy; on the map run screen `contentWiderThanItsBox` lists `div.world-area` (330 > 318) and `div.scene-sheet` (256 > 64), which measure-5 shows the same with the window closed (and `outsideTheWindow` then lists the scene's `img`), so they are the scene's and not this slice's.
- Mental mutations: a wrong or missing path at an edit, the number committed to the first row, the first row taken without descending into a bracket, the window of a group moving on, the switch acting on the wrong list, the switch's chosen half not selected, the words missing or before the first part, the bracket drawn flat, the open line in another role, the action fields lost — each fails a case of the new file. Not caught by any test: `openRowOf` falling back to the first row where the kept address names no row any more (nothing in this slice removes a row; Slice 11's deletions will reach it), and `aria-expanded` on the row. `browser-view` has no mutation tool (testing guidelines), so nothing more ran.

## Walk (walkthrough.md)

What the user sees differently: in the window of a rule and of a group, a condition of several stands as rows under the switch, a bracket set in with a line, one row open with its pick; a condition of one row stands as one row with its pick under it (every window changes look). Shared code touched: `RulePanelView`, used by both program panels (Programy and the screen of a map run).

Where: Windows 11, Chromium of Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:59464`, a made-up account `@example.test`, the state composed by `reports/executor-9-evidence/compose-joined.mjs` (full Understanding; group „Ogień” with the condition „Sytość poniżej 40 % lub Temperatura poniżej 36,5 °C” and rule 1.1 „(Temperatura poniżej 36,5 °C lub Zostało mniej niż — ognisko 20 min) i Mam co najmniej 1 szt. · Patyk → Zbierz — Patyk”), checked by `loadSavedGame` before it was sent, sent with the save request (200, revision 1). Readings by `reports/executor-9-evidence/read-window.js` and the phone measurement.

| Case | By what | Verdict |
|---|---|---|
| The window of rule 1.1 opens on the first row in reading order, inside the bracket, its pick of a condition open under it, the focus on „Temperatura poniżej” | Programy, 1280 × 720, click on the row; DOM reading (walk-1) | pass |
| Two switches, top „wszystkie” chosen, bracket „którykolwiek” chosen; words „”, „lub” in the bracket, „i” before the third row; the action and its target under the condition | same reading (walk-1) and screenshot | pass |
| Third row tapped opens on its pick; Enter through it goes condition → number → target → „Czynność” → „Cel czynności” | keyboard in Chromium (walk-2) | pass |
| Top switch „którykolwiek” changes the rule's row to „… lub …”, the words to „lub”; „wszystkie” back | click, row text of the list (walk-3) | pass |
| Window of the group: opens on its first row; second row, number 35, Enter: stays on that row's number, the header reads „… lub Temperatura poniżej 35 °C” | computer (walk-3) and phone with tap (walk-7) | pass |
| Phone 360 × 740 with touch: the same window, the same order of rows, open row and focus | tap (walk-4), screenshot | pass |
| Phone: third row tapped → its pick; its condition held → number; target „Patyk” → focus on the action; bracket's „wszystkie” makes it „(… i …)” | tap (walk-5, walk-6) | pass |
| Phone measurement with a list and a bracket open, on Programy (rule and group) and on the map run screen | measure-1 to measure-4 | pass (the scene's entries on the map run screen stand there without the window too, measure-5) |
| Map run screen, computer layout: the window with the note of the copy and the list | DOM reading (walk-9), screenshot | pass |
| Side observation | console of both sessions | only `401 (Unauthorized)` of `/api/account` before sign-in, ordinary; no `uncaught` line. On the map run screen three hints of the tutorial lie over the rule list and keep its rows out of reach until closed — the tutorial's ordinary behaviour, not this slice |

What I did not check: Firefox and Edge, a real phone (D-396: a person's check); the hint 7 in a window with a list (no case of this slice touches the hint); a condition nested three brackets deep (To do 7, left to Slice 10 as the handoff gives); To do 1, To do 3 in the chronicle and the end window and To do 4, left by Slices 5 and 8 to this slice and passed on to Slice 10 as the handoff gives, where a joined condition is built in the window; „+ warunek”, „+ nawias”, the deletions, „W nawias” and the arrows of a row (Slices 10 and 11). Nothing fell wrong, so nothing was corrected.

Screenshots shown to the human (commit `d8d7473c677e08d8bf2a22b282979c491771ac87` of branch `loop2/warunki-i-laczniki-regul` of `mariusznazar/screenshots`); they hold the window alone, no address:

- `![Okno reguły 1.1 z warunkiem z nawiasem, układ komputera](https://github.com/mariusznazar/screenshots/blob/d8d7473c677e08d8bf2a22b282979c491771ac87/loop2/warunki-i-laczniki-regul/s9-komputer-okno-reguly.png?raw=true)`
- `![To samo okno przy 360 px, otwarty pierwszy wiersz w nawiasie](https://github.com/mariusznazar/screenshots/blob/d8d7473c677e08d8bf2a22b282979c491771ac87/loop2/warunki-i-laczniki-regul/s9-telefon-okno-reguly.png?raw=true)`
- `![Przy 360 px otwarty trzeci wiersz: liczba i cel warunku](https://github.com/mariusznazar/screenshots/blob/d8d7473c677e08d8bf2a22b282979c491771ac87/loop2/warunki-i-laczniki-regul/s9-telefon-trzeci-wiersz.png?raw=true)`

Errors outside the task's scope: none found.

## Choices and departures

Departures from the accepted mockup (threshold of question 4), for the request:

1. The rows span the width of their list; the mockup draws them as boxes 360 px wide on the computer. A fixed width needs a length no token holds, and the pick under the row spans the list anyway. Cost if wrong: one rule of width.
2. The rows, the halves of the switch and the words of the connectives stand in the shared button's size (`--font-size-detail`); the mockup sets them in the body's size. The shared button's look stays in `styles.css` (D-44); the words take the rows' size so they stand on the rows' line.
3. The chosen half of the switch is drawn over the other half, so its frame in `selected` shows on all four sides; in the mockup the frame of the chosen left half is half hidden under its neighbour.
4. The open row unfolds its fields as the window had them: in the computer layout the condition's pick, then „Liczba” and „Cel warunku” as value buttons while the pick of the condition is open; the mockup shows one moment only. „Usuń warunek”, „+ warunek” and „+ nawias” are not drawn: Slices 11 and 10.
5. The switch's group carries the accessible name „Łącznik”, a word of mine.

Other choices, with the way rejected:

- The open row's address is kept in the window's state, not in `RulePanelOpen` of the page: the page opens a rule, the window picks the row. Rejected: a field `row` in `RulePanelOpen` — the page would keep a path it never needs. Cost if wrong: Slice 10's „+ warunek” may want to open the new row from outside; then the field is added.
- A row is a plain `ReactButton` with `selected` and `expanded`, not a `ReactPickCell`: the pick cell is a position of a pick, and the row opens a block under it. Cost if wrong: an `aria-pressed` beside `aria-expanded`, which a reader of the screen reads twice.
- The bracket's line stands in `text-label`, the role of the words of the connectives beside it (D-279), as the mockup has it; `divider` would almost vanish on `panel`.

Adaptations (section 4): none; the plan and the code agreed. Invariant tests changed: none.

## Reaches beyond the dispatch

- `src/browser/view/condition-edits.ts` whole (the handoff named three ranges), to see `withPart` keep a path valid after the row edits and the connective switch.
- `src/browser/view/rule-window.tsx` whole and `src/browser/view/program-editor.ts` (lines 1–72 and 440–773), for the window's parts, `conditionFields`, `ruleFields`, `fieldAfter` and the re-exports.
- `src/browser/styles.css` lines 300–460 and 605–815, for the shared button, the pick cell and their phone block.
- `guidelines/styleguide-browser-view.md` lines 862–884 ("A line at a text takes the colour of that text"), to choose the roles of the two new lines.
- `.the-way/elements/decisions/template.md` lines 196–207 and 268–282, for the form of a line `decision:`.
- `tests/view/rule-editor.test.mjs`, `tests/view/rule-window.test.mjs`, `tests/view/page-document.mjs`, `tests/view/game-stylesheets.mjs`, `tests/quality/eslint-size-rules.mjs` in part, for the helpers and the thresholds; `.claude/skills/loop2-play/compose-state.mjs`, `src/browser/sim/data/conditions.ts` (connectives and defaults), `src/browser/sim/saved-game.ts` (the type `LoadedGame` only); `foundations/part_map.md` (lines with `src/browser/view`, `tests/view`).
- The mockup's `makieta.html` (lines 20–189 and 318–367), beyond the named pictures and note, for its widths and the structure of the list.

## Working copies

- `.runs/executor-9/` of the worktree (logs, readings, the compose script): what the report needs is kept in `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-9-evidence/` (the compose script and the reading script with their outputs, the measurements, the first failing run, the foundation check); the directory was removed.
- `.playwright-cli/` (state document, send script, measurement script, screenshots) and `.runs/screenshots/` (the clone of the screenshots repository): removed.
- `.runs/checks/executor-9-desk-console.txt`, `executor-9-desk-console-errors.txt`, `executor-9-phone-console.txt`: kept until the end of the cycle, as the skill gives.
- The local start was stopped (`npm run local:stop`: 1 stopped); its database under `.runs/local-start/` stays until the next start, as the skill gives. The browser session was closed. No worktree was made.

## Other places that state what changed

Searched (Git Bash, `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U`) for: `none\s+of\s+those\s+three`, `no\s+field\s+here`, `columnsOf`/`drawnColumns` followed by `rule-panel`, `until\s+a\s+test\s+holds`, `shownCondition`, `pole\s+„Warunek”`, `field\s+„Warunek”`; and by the list's own words `którykolwiek` and `nawias` over the guidelines.

- Changed, in the *Change*: `src/browser/view/rule-panel.tsx` header (it said a list of conditions has no fields in the window); `src/browser/program-panel.css` comments of the rule panel and of the phone block (`columnsOf`, `drawnColumns` now in `rule-pick.tsx`).
- Named only, outside the *Change*:
  - `guidelines/styleguide-browser-view.md:1541` — „`drawnColumns` w `src/browser/view/rule-panel.tsx`”: Slice 11's, as the plan gives.
  - `guidelines/styleguide-browser-view.md`, rule "The window of a rule and of a rule group" (lines 1549–1643) and rule "Program editor" (lines 1536–1541): neither describes the field „Warunek” as a list, its switch, the open row with its line in `selected` or the bracket's line in `text-label`; no word `którykolwiek` stands in the styleguide.
  - `foundations/decisions.md:10283` (D-288 *Verification*) — „until a test holds them, for the field „Warunek” as a list”, and `foundations/decisions.md:10914` (D-306 *Verification*) — „until a test holds it, for the rows of a condition”: the new tests now hold the switch, the rows, the bracket and the order of fields of a row; the clauses `tests:` and the examples are the foundation step's to update.

## Unread material

none

## Searches not found or unclear

- The handoff's *Change* names `src/browser/view/rule-pick.tsx`, but nothing of the slice needed a change there; the plan does not say what it expected to change in it.
- The handoff calls each row „a cell with the sentence of its condition”; whether „cell” means the shared pick cell or a plain button was unclear. I took the plain shared button (see the choices).
