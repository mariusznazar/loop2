# Report: executor-12, slice 12 — the rows and headers of the list show a joined condition in lines

**Status:** done with concerns

The concerns are small and named under "Concerns" at the end: a „(” in `text-label` beside a „)” in the colour of the condition, and two places outside the slice's *Change* that still call the row „one sentence”.

## Commits and files

- `a1ad1414caf9399ce528c010ea31282508a0d82f` feat: :sparkles: show the condition of a rule's row and of a group's header in lines, the connective's word at the start of a line, a bracket set in, the action under the conditions (base `f201341a82b60ed63922cf084b3c315ba9856f01`)

| File | Added | Removed |
|---|---|---|
| `src/browser/program-panel.css` | 73 | 2 |
| `src/browser/view/rule-list.tsx` | 114 | 32 |
| `src/browser/view/rule-sentence.ts` | 70 | 1 |
| `tests/view/condition-lines.test.mjs` (new) | 356 | 0 |

## What the slice did

- `rule-sentence.ts`: new `conditionLines(condition, columns)` beside `conditionSentence`. Each line holds one condition of the closed list. It has a column for each list the line stands in, holding the connective's word („i”, „lub”), „(” where a bracket opens, or nothing. Then comes the text, with the „)” of each bracket the line ends. Past `columns`, the first word or „(” stands in the last column and each further „(” stands before the text. Both functions word a condition through the one `closedConditionSentence`, so the list, the chronicle and the end window say the same thing.
- `rule-list.tsx`:
  - `ConditionLines` draws those lines.
  - `RuleLines` draws a rule's row: the condition lines, then the line „→ action”, with the reason, time and count after the action. „→” stands in the column of the words, so the actions of all rules stand in one column.
  - The header of a group: its name, number of rules and count on the first line, then its condition in lines under it.
  - `INDENTED_LISTS = 4` columns, as many as the window sets in.
  - The row still has two children, `rule-list-body` and `rule-list-controls`. The class names the tests read (`rule-condition`, `rule-list-condition`, `rule-arrow`, `rule-action`, `rule-reason`, `rule-time`, `rule-count`) stay.
- `program-panel.css`:
  - The number box has `min-width: var(--space-xl)`, so the lines of every rule and group start at one place.
  - The lines are flex rows. Each column is `calc(var(--space-xl) + var(--space-xs))` wide, its word at the right and in `text-label`.
  - Each bracket column draws a line at its left: `--bar-width`, in `text-label`, as the window's bracket has.
  - Rows and headers align on the baseline, so the handle, the number and the buttons stand on the first line. In the phone layout the row keeps `align-items: center` and the body aligns on the baseline.
  - No new role and no new token value.

## Choice: a rule of one condition takes two lines

Chosen: two lines, the condition and then „→ action” under it, on every rule. A header of one condition puts it under the name.

Why:
- At 360 px the one-line layout broke after „→”. The screenshot shows „Zapas poniżej 5 szt. · Patyk →” / „Zbierz — Patyk 10 min”, which is the fault point 3 of the mockup's notes names. So on the phone two lines cost almost no height. Measured `scrollHeight` of Programy at 360 px with two lines: 1849 px. The one-line screenshot is about the same height; I did not read its `scrollHeight`.
- On the computer the actions of all rules then read down one column, as the task's direction asks.
- Cost: on the computer at 1600 × 1000 the page of this program grows from about 1111 px to 1220 px, read from the full-page screenshots, about 10 %.
- Way rejected: one line „condition → action” for a rule of one condition. Cost if this choice is wrong: one remark on the request, and a revert of `RuleLines` and of the header to the branch the comparison screenshots show (about 20 lines).

Both layouts were drawn on the same program from the same build, the one-line layout by a temporary change that was reverted before the commit. The screenshots are in `mariusznazar/screenshots`, branch `loop2/warunki-i-laczniki-regul`, commit `1e76a4e4b657c0a54d178c09fb07e77241434b58`:

- One line, computer (1600 × 1000 window, full page): `![Programy, a rule of one condition on one line, 1600 px](https://github.com/mariusznazar/screenshots/blob/1e76a4e4b657c0a54d178c09fb07e77241434b58/loop2/warunki-i-laczniki-regul/slice12-programy-1600-one-line.png?raw=true)`
- Two lines (chosen), computer: `![Programy, a rule of one condition on two lines, 1600 px](https://github.com/mariusznazar/screenshots/blob/1e76a4e4b657c0a54d178c09fb07e77241434b58/loop2/warunki-i-laczniki-regul/slice12-programy-1600-two-lines.png?raw=true)`
- One line, 360 px: `![Programy, a rule of one condition on one line, 360 px](https://github.com/mariusznazar/screenshots/blob/1e76a4e4b657c0a54d178c09fb07e77241434b58/loop2/warunki-i-laczniki-regul/slice12-programy-360-one-line.png?raw=true)`
- Two lines (chosen), 360 px: `![Programy, a rule of one condition on two lines, 360 px](https://github.com/mariusznazar/screenshots/blob/1e76a4e4b657c0a54d178c09fb07e77241434b58/loop2/warunki-i-laczniki-regul/slice12-programy-360-two-lines.png?raw=true)`
- The screen of a map run, computer, with the signs (winning row, bars, reasons) and rules three and five brackets deep: `![The screen of a map run, rules in lines with their signs, 1600 px](https://github.com/mariusznazar/screenshots/blob/1e76a4e4b657c0a54d178c09fb07e77241434b58/loop2/warunki-i-laczniki-regul/slice12-przejscie-1600.png?raw=true)`
- The same at 360 px: `![The screen of a map run, rules in lines with their signs, 360 px](https://github.com/mariusznazar/screenshots/blob/1e76a4e4b657c0a54d178c09fb07e77241434b58/loop2/warunki-i-laczniki-regul/slice12-przejscie-360.png?raw=true)`

Every screenshot shows the program of group 4 „Głęboko”, a rule three brackets deep (4.1) and one five brackets deep (4.2). That is the case of the limited indent that the mockup's verdict asks to show. I looked at every screenshot before the push: no address, password or token. The account shown in the corner is only „Konto”.

## The bracket and the limit of the indent

- A bracket stands set in by one column, as in the window (hint 2 of the verdict, the second way): its column draws a line at its left in `text-label` and holds „(” at its right, next to the text. Its conditions start in one column and nothing shifts the first of them, which was the misalignment the verdict named. „)” follows the bracket's last text. D-288 asks for a bracket indented and in parentheses, so both stand.
- The indent stops after 4 lists, the whole condition counting as the first. Measured in the running game at 360 px on rule 4.2: the text box is 232, 204, 176 and 148 px wide at 1, 2, 3 and 4 columns. The names of the conditions, measured in Geist at 13 px: „Zostało mniej niż — ognisko” 164 px, „Przeciwnik ma poniżej” 133, „Energia natury poniżej” 132, „Temperatura poniżej” 120. At 148 px every name but „Zostało mniej niż — ognisko” fits on one line. A fifth column would leave 120 px, too narrow for „Temperatura poniżej”. 4 is also the window's `INDENTED_LEVELS`, so the list and the window set in alike.
- Past the limit, a deeper bracket's lines share the columns of the bracket it is in. Its word stands in the last column, its „(” opens the text („i (Mam co najmniej 2 szt. · Jagoda”), and the parentheses show the depth.
- „+ nawias” is not touched; depth stays unlimited.

## Departures from the mockup (for the request)

1. The bracket: a line at its left and „(” in its own column, rather than „(” at the start of the text shifted right of the column (hint 2 of the verdict).
2. A deep bracket: the indent stops after 4 lists and deeper levels show by parentheses. The mockup had no rule for depth (hint 3).
3. „→” of the action line is in the colour of the row's text, as it stood between condition and action before. In the mockup it is in `text-label`.
4. Left to slice 13, as the plan's *Goal* gives: the bigger header and the indent of the rules under it, the role of the condition (`text` in the mockup, `text-secondary` kept here), time and count at a smaller size with „·”, the dashed „+ reguła”, the lines between rules on the computer, and the wider space between groups.
5. The number gets a minimum width so the text of every rule starts at one place. The mockup has a column of its own for the number, which belongs to slice 13's readability. Here only what the one column of actions needs was done.

## Checks run

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/condition-lines.test.mjs` (first, with `conditionLines` returning `[]` and the list not yet changed) | 1 | 8 of 8 failed: 7 at their assertions, and the signs case with a `TypeError` on `undefined.contains`, the line it reads being absent. I then rewrote that assertion as `?.contains(…) === true`, so it fails as an assertion. |
| `npm test -- tests/view/condition-lines.test.mjs` (after the code, before the cap test was corrected) | 1 | 7 pass, 1 fail: in the cap case my hand-written expectation for `columns = 1` put „(” in the text where the column was empty. I judged the code's placement right (the first word or „(” takes the empty column, so „(” sits next to the text) and changed the expectation, the case's name and the doc comment to say so. |
| `npm test -- tests/view/condition-lines.test.mjs` | 0 | 8 pass |
| `npm test -- tests/view/condition-lines.test.mjs` (after the two-line choice, with the new case for a rule of one condition) | 0 | 9 pass |
| `npm test -- tests/view/program-panel.test.mjs` | 0 | 62 pass |
| `npm test -- tests/view/rule-signs.test.mjs` | 0 | 6 pass |
| `npm test -- tests/view/group-arrows.test.mjs` | 0 | 9 pass |
| `npm test -- tests/view/run-screen.test.mjs` | 0 | 23 pass |
| `npm test -- tests/view/chronicle-entries.test.mjs` | 0 | 16 pass |
| `npm test -- tests/view/end-window-lines.test.mjs` | 0 | 12 pass |
| `npm test -- tests/view/rule-editor.test.mjs` (reads the row and the header) | 0 | 87 pass |
| `npm test -- tests/view/item-verb-panel.test.mjs` (reads `.rule-action`, `.rule-time` and the row's text) | 0 | 7 pass |
| `npm test -- tests/view/hints-program-panel.test.mjs` | 0 | 33 pass |
| `npm test -- tests/view/rule-window.test.mjs` | 0 | 11 pass |
| `npm test -- tests/view/condition-window.test.mjs` | 0 | 20 pass |
| `npm test -- tests/view/account-screen.test.mjs` (reads `rule-count`) | 0 | 135 pass |
| `npm test -- tests/view/end-question.test.mjs` | 0 | 17 pass |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | 4 tests OK |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK; `node tests/quality/eslint-size-rules.mjs`: 0 over a threshold |
| `npx eslint` on the three changed TS/JS files | 0 | — |
| `npx prettier --check` on the four files | 0 | after `--write` on `rule-sentence.ts` and the test |
| `python -B .the-way/elements/common/foundation_check.py` (after the commit) | 0 | 0 errors |
| The measurement of "Check the phone layout", 360 × 740, touch, Programy, with rules three and five brackets deep, the window of rule 4.2 open and closed | — | `scrollsToTheSide` false; `contentWiderThanItsBox`, `outsideTheWindow` and `controlsSmallerThan48` empty |
| The same measurement on the screen of a map run | — | `scrollsToTheSide` false, `controlsSmallerThan48` empty. `contentWiderThanItsBox`: `div.world-area` 330 > 318, `div.scene` 339 > 336, `div.scene-sheet` 256 > 64. `outsideTheWindow`: one `img` 287..543. Each is the scene's picture, the sign the skill names; none is an element of the program column. I did not measure the base, so whether they stood before is unknown. |

The 14 view files ran in one batch from 15:24:56 to 15:27:03. No check ran longer than 15 minutes.

Not run:
- the full `npm test`, which the handoff forbids (the whole gate is the cycle's);
- the full `progression` measurement, which is forbidden and not needed here;
- `check_instructions.py`, since no instruction file changed.

The existing tests that read the row stayed green with no change. Their class names stand where they stood, and the text of `.rule-condition` for a condition of one row is still the condition alone, the empty column adding no text. No existing test was changed.

Each test of the new file names the break it catches in a comment above it: a column word on the first line, the wrong connective, a bracket not set in, a lost „(” or „)”, a deep indent that never stops, the action beside the conditions, a header of several conditions in one string, and the signs moved off the row. Mutations checked in my head:
- a lost `closes`: the bracket case fails;
- `cells.slice(1)` in place of the first-line replacement: the bracket case fails;
- the cap off: the indent case fails;
- the arrow outside the cell: the row case fails;
- a header condition inline: the header case fails, since it reads the lines.

The browser-view part has no mutation tool (D-94).

## Own-work check

- **Requirement most likely unmet:** To do 7 — the editor at 360 px with no scroll to the side and no text over its frame, also for a condition in several brackets, every control at least 48 × 48 px.
- **Check:** the skill's measurement at 360 × 740 with touch, on Programy and on the map run screen, with rule 4.1 three brackets deep and rule 4.2 five deep, and with the window of 4.2 opened by a tap on a line of its text.
- **Result:** clean on Programy, closed and open. On the map run screen only the scene's picture is listed, no element of the list.
- **Second check:** the text width per column at 360 px, measured, which gives the limit above.

## The walk (walkthrough.md)

Where checked: Windows 11, Chromium of Playwright CLI 0.1.22, the local start `https://127.0.0.1:60835`. Programy and the map run screen of „Skraj lasu”, in a 1600 × 1000 window without touch and at 360 × 740 with touch (`.playwright/cli.phone.config.json`). The state was composed with `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-12-state-lines.mjs`, the mockup's program plus group 4 „Głęboko”, and sent by the save request.

What the user sees differently: in the list of rules a condition of several stands one condition to a line, with „i” and „lub” at the start of the lines and a bracket set in with a line at its left and in parentheses. The action stands under the conditions after „→”, for a rule of one condition too. The header of a group writes its condition in lines under its name. Shared code touched: `rule-sentence.ts`, which the chronicle, the end window and the window's rows read through `conditionSentence`, whose text did not change.

What I did not check:
- Firefox and Edge (D-396: by hand).
- The keyboard focus ring on a row of several lines.
- The drag of a rule of several lines by its handle (mouse).
- The end window's list `unfiredRules`: its text comes from the unchanged `conditionSentence`, which its tests cover.
- The folded group: the header shows its lines in the folded state too, by the same code, which a unit test reads unfolded.
- The base, for the entries of the scene in the measurement of the map run screen.

| Case | By what | Verdict |
|---|---|---|
| To do 3, Programy, computer: rules 1.1, 1.2 and 2.3 one condition to a line, „i”/„lub” at the start, the bracket of 1.2 set in with its line and „(…)”, „→ action” under them, the actions of all rules in one column; the headers of groups 1 and 4 in lines under the name | screen at 1600 × 1000, screenshot and the positions read in code: number at 521, text column 581 for every rule and header | pass |
| To do 3, the map run screen, computer: the same lines; the row that wins (3.1) on its background, the bars of every row and header, the reasons „tu nie leży patyk” and „tu nie leży jagoda” on the action's line | classes and reasons read in code, screenshot | pass |
| To do 3, a tap or click on a line of a rule in lines opens its window under the row | click on the cell „lub” of 1.2 on the computer; tap on a line of text of 4.2 at 360 px; the window under the row, heading „Reguła 1.2 …” / „Reguła 4.2 …” | pass |
| To do 3, the chronicle gives the same sentence in one string after a change | switch „wszystkie → którykolwiek” in the window of 1.2 on the map run screen; the chronicle reads „Zmieniono regułę 1.2: „(Temperatura poniżej 36,5 °C lub Zostało mniej niż — ognisko 20 min) i Mam … → Zasil — Szczapa” na „(… ) lub Mam … → Zasil — Szczapa””; the row redrew with „lub” | pass |
| To do 7, Programy at 360 px, three and five brackets deep, no scroll to the side, no text over its frame, controls ≥ 48 | measurement, window closed and open | pass |
| To do 7, the map run screen at 360 px | measurement | pass for the list; scene entries noted above |
| Hints 1–3 of the verdict: the comparison of one or two lines, the bracket in the column, the limited indent shown | the screenshots above | pass (shown) |
| Side observation | — | The tutorial's hint frame over the top of the program column on the map run screen hides the header of group 1 until it is closed. That is existing behaviour of the hints, outside the task. In the console no line `uncaught` or `saved-game-load`. |

Nothing fell wrong in the walk that needed a correction. The baseline alignment of the number to the first line was fixed during the drawing, before the walk, because an empty first column gave the line no baseline; `.rule-line-text { align-self: baseline }` corrects it. No requirement is left to a later slice beyond what the plan's *Goal* gives to slices 13 and 14. The console and the chronicle were saved to `.runs/checks/slice12-console.txt`, `.runs/checks/slice12-console-files.txt` and `.runs/checks/slice12-chronicle.txt`. The last is empty: the phone session had been loaded anew, and the change of the chronicle was read in the computer session, quoted above.

## Reach beyond the dispatch

- `src/browser/view/condition-field.tsx`, lines 1–200: for the window's `INDENTED_LEVELS` and its bracket, so the list matches the window.
- `src/browser/sim/types.ts`, lines 55–75, and `src/browser/sim/programs.ts`, lines 196–270: the shape of `ConditionList`; whether a list of one part can stand (yes, inside, and at the top around one bracket).
- `src/browser/sim/data/conditions.ts`, `items.ts`, `actions.ts`: labels and ids for the test's inputs.
- `src/browser/tokens.css`: the spacing values.
- `tests/quality/eslint-size-rules.mjs`: the thresholds, 800 and 200.
- The head of `tests/invariants/test_browser_view_token_values.py`: whether `min-width` may hold a length.
- Tests that read the row: `tests/view/rule-editor.test.mjs` (helpers and the cases at lines 185–300, 395–440, 755–775, 1370–1390), `tests/view/rule-signs.test.mjs` (head), `tests/view/condition-window.test.mjs` (lines 95–112), `tests/view/item-verb-panel.test.mjs` (lines 410–425). These were for the "tests that read the row stay green" part of the *Goal*.
- The mockup's `zrodlo/stan-przed.mjs`, the base of my composed state.
- `.claude/skills/loop2-play/compose-state.mjs`.

## Working copies

- `.runs/executor-12/` in the worktree held the state script, a copy of `rule-list.tsx` of the one-line variant, and the outputs of the test runs. Removed. The state script is kept as `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-12-state-lines.mjs`, the input of the walk.
- `.playwright-cli/`, with the screenshots, the measurement script and the state document: removed.
- `.runs/screenshots/`, the clone of the screenshots repository: removed after the push.
- The browser session was closed and `npm run local:stop` stopped 1 start.
- Left on purpose, as the skill gives: `.runs/checks/slice12-*` until the cycle's end, and the start's database under `.runs/local-start/`.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U` for:
- `\{condition\}\s+→\s+\{action\}`, `warunek\s+→\s+czynność`, `condition\s+→\s+action`, `in\s+one\s+line`, `w\s+jednej\s+linii`, `jednym\s+wierszu`;
- the class names `rule-condition|rule-list-condition|rule-arrow` outside the tests and my files.

I read the hits.

- Changed, in my *Change*: `src/browser/view/rule-sentence.ts`, the doc of `ruleSentence`. It said the row reads „{condition} → {action}”; it now says the chronicle and the end window read that, and the row draws lines.
- Named, outside my *Change*:
  - `src/browser/view/chronicle-entries.ts:77`, „A rule's row as one sentence: „{condition} → {action}”” — the chronicle's string is still that sentence, but the row is no longer drawn as one line.
  - `tests/view/chronicle-entries.test.mjs:5`, the same wording.
  - `foundations/decisions.md`, D-288, *Verification*: „…and, until a test holds them, for the field „Warunek” as a list and for a condition of several in lines, an agent compares…”. `tests/view/condition-lines.test.mjs` now holds the lines of a condition of several. Its cases quote D-288 by `decision:` lines, and a rewording of the verification is a foundation change for the orchestrator.
- The other hits (styleguide lines 1243, 1364, 2055, 2072, 2296, 2480, `headquarters.css`, the deploy reference, `testing.md`, the balance test) speak of other screens. No change.
- The styleguide's rule "Program editor" still holds as written: condition in `text-secondary`, the text of the row in an element of its own with the controls beside it. Its rewrite is slice 14's.

## Unread material

- `guidelines/testing.md`: read whole, including the long tables.
- The mockup: `notatka.md` and the five pictures named were read whole. `makieta.html` and the other `po/` pictures, not named, were not opened.
- `.runs/task-cycles/warunki-i-laczniki-regul/task.md` and `plan.md`: only the passages the handoff copies.
- Everything else named: read whole, or in the range named.

So: none beyond these.

## Searches not found or unclear

- The verdict's hint 2 offers two ways for a bracket on the list. The first, "conditions begin in the column of the others", reads against D-288's "a bracket indented". The second way, with parentheses kept, is what was taken.
- The handoff's *Checks* name a rule "three brackets deep". I read that as three brackets within the whole condition, four lists, which is rule 4.1. A five-deep rule, 4.2, was measured too.

## Concerns

- „(” stands in its column in `text-label`, the colour of the words of the connectives, while „)” ends the text in the colour of the condition (`text-secondary`). The two are close greys, but a reviewer may want both in one role. Moving „)” into a cell of its own would cost a column at the end of a line.
- The two doc places outside the *Change* named above still call the row „one sentence”.
