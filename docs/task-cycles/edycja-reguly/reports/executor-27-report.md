# Executor report — slice 27, task "edycja-reguly"

**Status:** done with concerns (concerns: files outside the slice's *Change* that I had to touch, and leftovers named below).

**Commit:** `2fff7d76` on `task/edycja-reguly`.

## Files changed (added / removed lines)

In the slice's *Change*:
- `src/browser/view/rule-row.tsx` — row, header and `GroupSection` rewritten (no arrows, no „Usuń”/„✕”, no `open` state, no panel seat, the condition as one text in `.rule-condition`, `.rule-side` column).
- `src/browser/view/rule-list.tsx` — heading line, legend, phone-only hold sentence, „+ grupa”, panel seat and arrow/delete edits removed.
- `src/browser/view/rule-sentence.ts` — `ConditionLine`, `linesOf`, `conditionLines` removed (−67).
- `src/browser/program-panel.css` — list rules rewritten, legend rules added, leftovers (`.rule-list-panel`, `.open`, controls, arrows, lines and columns of a condition) removed.
- `tests/view/rule-signs.test.mjs`, `tests/view/rule-editing.test.mjs` (the focus case after deleting the last group now reads „+ grupa”).

Outside the slice's *Change* (reasons below, under "Plan and code disagree" and "Choices"):
- `src/browser/view/program-panel.tsx` (+3 −1): `useDescribed`, `legend={copyShown && described}`, `open={null}` dropped.
- `tests/view/condition-lines.test.mjs` (Slice 13's case named in the Goal): the case "the number of a rule stands before its lines, its time and count together after its action on the action's line, …" now reads time and count in `.rule-side` (children `rule-time`, `rule-count`, outside the sentence) instead of `.rule-meta` inside the action's `.rule-line`; the title and the header comment changed with it. Nothing else of that file.
- `tests/view/hints-program-panel.test.mjs`: the two cases „↑” and „Usuń” "of a row that puts the focus on a control under a frame gives it to that frame's „✕”" pressed buttons this slice removes; they passed on the base. Replaced by one case with a drop of the second row above the first (mouse pointer events, the boxes of `layFramesOverRows`), and the unused `gameWithThreeRules` removed. Seen failing once: with `focusClearOfHints(element)` replaced by `element.focus()` in `rule-list.tsx` the new case fails (1 fail); restored before the commit.
- `tests/view/run-screen-phone.test.mjs`: the case "a screen given the layout of the page listens to the resize … its dispose takes its listeners off" failed (`expected 0, got 1`) because the list of rules now listens to the layout (`usePhoneLayout`) and the helper builds the program panel as a separate root that the case never disposed (production: `run-entry.ts` disposes both). The case now also calls `panel.dispose()`; passes on the base and now.

## Checks (command → result)

All run in the worktree, `npm test -- <file>` alone:
- `tests/view/rule-legend.test.mjs` → pass 6, fail 0 (base: 4 failing)
- `tests/view/rule-editor.test.mjs` → pass 51, fail 0 (base: 17 failing)
- `tests/view/program-panel.test.mjs` → pass 62, fail 0 (base: failing)
- `tests/view/account-screen.test.mjs` → pass 135, fail 0 (base: 5 failing)
- `tests/view/hints-program-panel.test.mjs` → pass 39, fail 0 (base: 1 failing)
- `tests/view/rule-plaques.test.mjs` → pass 8, fail 0 (base: 1 failing)
- `tests/view/rule-plaques-look.test.mjs` → pass 7, fail 0 (base: 1 failing)
- `tests/view/condition-lines.test.mjs` → pass 9, fail 0 (base: 4 failing)
- `tests/view/rule-signs.test.mjs` → pass 6; `tests/view/chronicle-entries.test.mjs` → pass 16; `tests/view/rule-drag.test.mjs` → pass 55; `tests/view/rule-editing.test.mjs` → pass 19; all fail 0
- Also run, being tests of the code touched: `end-question`, `hints-run-screen`, `item-verb-panel`, `rule-editing-place`, `rule-panel-descriptions`, `rule-pick-view`, `run-screen-phone-acts`, `run-screen`, `program-editor` → all fail 0; `run-screen-phone` → 1 fail before the harness fix above (base: pass), pass 12 after.
- `npm test -- tests/quality/test_function_and_file_size.py` → OK (2 tests).
- `npx eslint` on the three files of the slice, `program-panel.tsx` and the changed tests → exit 0. `npx prettier --check` on the files of the slice, `program-panel.tsx`, the css and `tests/view/*.mjs` → exit 0.
- `python -B .the-way/elements/common/foundation_check.py` → exits 0 with 38 errors, none in a file I changed or created (grep of its output for each changed file: no line). They are in files of later slices, for example `tests/view/program-editor.test.mjs:2252` (quotes the old D-93 heading), `repair-pick.test.mjs`, `spells-pick.test.mjs`. Not measured on the base (they name files I did not touch).
- The full gate (`npm test` with no file) not run, as the handoff says.

## Own-work check

Requirement most likely not met: "no row stands on `highlight` as open", "no arrow, no deletion and no „✕” in any layout" and the legend standing only with the list. Checks: `rule-editor.test.mjs` (row and header classes and `aria-current`, buttons of rows and headers in both widths, text `/[↑↓✕]|Usuń/`), `rule-legend.test.mjs` (legend gone while the editing stands, back after „Gotowe”), `rule-signs.test.mjs` (no `.rule-list-row.open` / `.rule-list-header.open` in the stylesheet), and in the running game (below) the same on both layouts. All passed.

## Walk (walkthrough.md)

The change alters what the user sees, so the walk was made, in Chromium through Playwright CLI at `https://127.0.0.1:<port>` of `npm run local` on this Windows computer, 1280 × 720 without touch and 360 × 740 with touch (`.playwright/cli.phone.config.json`). The state was composed with the game's own functions (an account at `example.test`, a map run on Las with three groups: a condition of several in a bracket, an always group, an empty group).

| Case | By what | Verdict |
|---|---|---|
| Rows read as number / sentence / action under it / right column (time, count; plaques over them), the bar at the left, in the colours of the state (the winning row on `rule-winning`) — against the mockup `program.html` lines 60–80, 229–232 | screen of a map run, 1280 and 360; screenshots | as the mockup draws; the sentence of rule 1.1 wraps by the width, „→ Eksploruj” under it, „20 min” and „Wykonano 0×” at the right |
| Plaques „teraz” and „potem” at the right of the row over its time and count | 1280 and 360, run going | stands as the mockup draws |
| Header: number, name, „2 reguły · Wykonano n×”, condition as one sentence under the name | both layouts | correct |
| No arrow, „Usuń”, „✕”, no open row, header holds its collapser alone | DOM read through `eval` on both screens and layouts | correct (buttons in the list: collapsers, „+ reguła”, „+ grupa”, „zwiń wszystkie”) |
| Line „sprawdzany od góry — …” over the list on both screens | Programy and run screen, 1280 and 360 | correct |
| Legend: four states, each beside a sample, over the list on the screen of a map run; none on Programy; gone with „Objaśnienia” off; gone while the editing of a rule stands, back after „Gotowe” | 360 (all four), 1280 (legend present, none on Programy) | correct |
| „Przytrzymaj regułę, żeby ją przenieść.” on the phone layout only, over the groups, both screens, gone during the editing | 360 and 1280 | correct (stands at 360 on Programy and on the run screen, absent at 1280, gone while the editing stands, back after „Gotowe”) |
| „+ grupa” at the foot, action of a section | both layouts | correct |
| Measurement at 360 (`phone-measure.js`) | run screen, program tab | `scrollsToTheSide` false; `outsideTheWindow` only the scene image; `contentWiderThanItsBox` and `controlsSmallerThan48` list only the known items (the 4 px of the tab bar and its hosts, `div.scene-sheet`, and the 40 px collapser with its own 48 px touch field), no row or header element |
| Console | `playwright-cli console error` | one 401 of `/api/account` before the sign-in; nothing else |
| Side observation | — | with the hint frames of the tutorial standing, the first frame covers the line „sprawdzany…” and the legend on the 1280 run screen until closed; not a fault of this slice. |

Not checked: the real drag by mouse and the 0.4 s touch hold on the new markup (the drag is Slice 26's and its tests pass on the new rows; I only checked that a tap opens the editing and „Gotowe” brings the list back); Firefox and Edge; the running row (`running` class: another rule winning while an action runs) in the browser — covered by `rule-plaques.test.mjs` and `rule-plaques-look.test.mjs`. Nothing left to a later slice that the Goal gave me.

Screenshots shown (public repo, commit `4f28c6d38109ccf7280d1da7cbf56a963ab4a21f`, branch `loop2/edycja-reguly`; only the made-up account and „Ala” are on them):
- `![The screen of a map run at 1280 px: the rows as number, sentence, action under it and the column at the right; plaques „teraz” and „potem” over time and count; the order line and the legend over the list](https://github.com/mariusznazar/screenshots/blob/4f28c6d38109ccf7280d1da7cbf56a963ab4a21f/loop2/edycja-reguly/slice-27-run-1280.png?raw=true)`
- `![The program column at 360 px: the order line, the legend, „Przytrzymaj regułę, żeby ją przenieść.”, rows with the plaques over the time and the count, and „+ grupa” at the foot](https://github.com/mariusznazar/screenshots/blob/4f28c6d38109ccf7280d1da7cbf56a963ab4a21f/loop2/edycja-reguly/slice-27-panel-360.png?raw=true)` (the held bar of tabs overlaps the top of the element screenshot; that is the capture, not the page)

## Plan and code disagree (small)

- The legend needs the setting of „Objaśnienia”, which only `program-panel.tsx` holds; that file is not in the slice's *Change*. I took the smallest way: `RuleListView` has the new prop `legend`, and `ProgramPanelView` passes `copyShown && described` (`useDescribed` of `rule-editing.tsx`). Cost if wrong: one more file in the slice; the alternative (the list reading the setting itself) would need a new prop of the same size.
- `tests/view/program-panel.test.mjs:729` already presses „+ grupa” (line after it); the line named holds only the assertion that no button of the old name stands, which now passes. No edit there.

## Choices

- Legend stands only with the copy of a map run shown (`signs !== null`), not for a saved program picked during a map run, since its rows show no state (D-486 "stands only during a map run, when they do"). Rejected: legend in every run-mode panel. Cost if wrong: a saved program picked in a map run shows no legend.
- Hold sentence is chosen by `phoneLayout()` in JavaScript (the test counts its text, so CSS hiding is not enough) and followed on `resize` by a hook in `rule-list.tsx` (as `map-catalog.tsx` does). Rejected: reading it at each draw only (stale after a resize on Programy).
- The line over the list is a `<p class="rule-list-heading">` (was `h3`), a note, as the styleguide calls the old line.
- Header condition no longer set back under the collapser (the negative margin went with the columns); it stands under the name as in the mockup.
- Legend sample: a small block with the bar of the state at its left, the running and winning ones on the background their row takes; tokens only, no new token.
- `.rule-side` holds `.rule-plaques`, `.rule-time`, `.rule-count` as direct children, and the "·" between time and count is dropped for rows (they stand one under the other). A row with none of the three draws no `.rule-side`.
- Dropped from `ListParts`: `program`, `open`, `panel`, `seatPanel`; from `ListEdits`: move, moveGroup, remove, removeWholeGroup; focus after deleting is gone with „Usuń”.

## Other places that state what changed

Searched (POSIX shell, `git ls-files -z -- ':!.the-way' | xargs -0 rg -U`): `sprawdzane od góry`, `dodaj grupę`, `rule-list-arrows|rule-list-controls|rule-list-spacer|rule-line-cell|rule-meta|carries-plaques|rule-list-panel|seatPanel|conditionLines|ConditionLine|INDENTED_LISTS`, `„W górę”`/`„W dół”`/`Grupa w górę`, and the users of `ruleArrows`, `groupArrows`, `moveRule`, `moveGroup`, `removeRule`, `removeGroup`.

Changed (in the *Change*): comments of `rule-list.tsx`, `rule-row.tsx`, `rule-sentence.ts` and of `program-panel.css`; the test case title and comment of `condition-lines.test.mjs`.

Named, not changed (outside the *Change*):
- `guidelines/styleguide-browser-view.md:1509` (rule "Program editor") still says the row's text stands beside buttons (`rule-list-arrows`, `rule-list-controls`, `rule-list-gap`) and that a tap would move or delete a rule; now only the header's collapser stands beside the text. Also `:1113` lists „+ dodaj grupę” among the actions of a section (D-304: „+ grupa”), `:1452` calls „sprawdzane od góry” a note (the line now is the longer one), `:985–998` and `:1030–1034` (rules "Everything is done by touch…") still say rules move by „↑” and „↓” and that arrows stand in the row.
- `src/browser/view/rule-editing.tsx:170` comment: "else „+ dodaj grupę”" → „+ grupa”.
- `src/browser/view/program-editor.ts`: `ruleArrows`, `groupArrows`, `moveRule` and `moveGroup` have no user left in `src/` (`ruleArrows` and `moveRule` are still tested in `tests/view/program-editor.test.mjs`; `groupArrows` and `moveGroup` have no test).
- `tests/view/program-editor.test.mjs:2252` quotes the old D-93 heading (foundation check error, a later slice's file); `tests/view/rule-editor.test.mjs:321` and `tests/view/condition-lines.test.mjs:164,233,265` still select `.rule-line-cell` in `querySelector(".rule-line, .rule-line-cell")` to assert absence; harmless.
- Code taken over: none; the new `usePhoneLayout` repeats the pattern of `useStripLayout` in `map-catalog.tsx` (a `useState` with `phoneLayout` and a `resize` listener); I did not merge them (different return type; the merge would touch `map-catalog.tsx`, outside the *Change*). Say if you want a shared hook.

## Reach beyond the dispatch

- `Reading`: read `.runs/ui-makiety/program.html` (lines 40–100, 205–300) — the Goal names "makieta" without a path; found by `find` in the main checkout's `.runs/`.
- Read D-486 and D-516/D-517 whole as the handoff names; D-306, D-296, D-308, D-334 and D-396 not read whole (only their quoted sentences in tests).
- `guidelines/testing.md` read lines 1–260 only (the rest is the trust-boundary table and the cases of other parts).

## Unread material

- `guidelines/testing.md` lines 260–508 (after the heading "AI in tests"): not read.
- `guidelines/styleguide-browser-view.md`: lines 1–900, 900–1079, 1230–1300, 1420–1530, 1640–1745 read; lines 1079–1230 ("Main button…" rest, section 1100–1230), 1300–1420 (menu bar, programs list) and 1530–1640 (screens Siedziba, Postać, Mapy) not read, being rules of other screens.
- `.claude/skills/loop2-play/SKILL.md`: lines 1–290 and 396–622 read; 290–396 (reading and saving the console) not read, I used `playwright-cli console error` only.
- `.runs/task-cycles/edycja-reguly/task-frozen.md` lines 75–79, 89–90, 264–266, 279, 312–313: the handoff copies these passages word for word, and I read them from there and, for the lines, with `sed`.

## Searches not found or unclear

- The plan's *Change* does not name `program-panel.tsx`, which the legend (the setting of „Objaśnienia”) cannot do without; see above.
- The plan says `tests/view/program-panel.test.mjs:729` "still presses „+ dodaj grupę”"; the line is an assertion of the old name's absence and the case already presses „+ grupa”.
- The task's Goal says time and count in Slice 13's case stand "inside the action's `.rule-line`"; the code at the base did so, and the other cases of that file did not need a change.
- `foundation_check.py` exits 0 but prints 38 errors; the handoff asks that none be in files I change, which holds. I did not measure them on the base.

## Working copies

- `.runs/executor-27/` (a composing script, the local-start log, the tail of `rule-row.tsx`) — removed before I returned.
- `.playwright-cli/` (screenshots, measurement file, state file) and the clone `.runs/screenshots/` — removed. The local start was stopped with `npm run local:stop` ("Local starts stopped: 1"); its database under `.runs/local-start/` stays by the skill's rule. The Playwright browsers were closed (`playwright-cli close`).
- No worktree or clone of the base was made: the base results above are those of my first run before any change.
