# Report of executor 13 — slice 13, "Tests first: the condition in frames with its marks"

**Status:** done with concerns (the concerns are the markup contract below, which Slice 14 and Slice 27 must follow, and the choices to confirm).

## Commits

- `229a796e` test: read the condition of the editing as frames with their top line and the marks, the moves and actions of a row under its shared „⋯”, and the condition of a row and header as one sentence.

## Files changed (added / removed lines, `git show --stat`)

- `tests/view/condition-frames.test.mjs` — new, 541 added lines (six cases: frame look; top line with switch and line; „W nawias” and „Usuń nawias” in the top line; „poziom {n}” in the top line; marks in a manual run, in a group window and after the end; no marks and no place kept).
- `tests/view/condition-window.test.mjs` — rewritten where the controls change: 339 added, 202 removed before prettier; the git total of the commit for the three files is 1005 added, 334 removed.
- `tests/view/condition-lines.test.mjs` — the pure `conditionLines` cases replaced by `conditionSentence` cases; row and header cases read one sentence.

## Markup contract the tests fix for Slice 14 and Slice 27

Slice 14 (frames, window) must give:
- every list is `.condition-list` (a bracket also `.condition-bracket`); the frame look is read from the stylesheets: the whole condition `--highlight` with `--divider`, solid; a bracket `--bracket` with a dashed edge in `--bracket-border`.
- the top line `.condition-top-line` is the first element of a list of two parts or more, of every bracket and of a list from the fifth; it holds, in this order: `.condition-depth` („poziom {n}”, from the fifth list), `.joined-switch` (the shared switch: role group, named, buttons `.button.pace`, the chosen one `selected` and `aria-pressed`), `.condition-line` („muszą być spełnione naraz” for „wszystkie”, „wystarczy jeden” for „którykolwiek”), then the buttons „W nawias” (`aria-label` „Lista w nawias”, `button small`) and, for a bracket, „Usuń nawias” (`button destructive small`). A list of one part and a condition of one row have no top line (a bracket of one part has one, holding „Usuń nawias” alone, with no switch and no line).
- every row has its own shared „⋯” (`.more-menu > .button`, text „⋯”, `aria-label` „Działania warunku: {zdanie warunku}”) in its `.condition-item`; its menu `.more-menu-block` holds, in order, „Przesuń w górę”, „Przesuń w dół”, „W nawias”, „Usuń warunek” (destructive); the first two stand `disabled` at the ends of the list, „Usuń warunek” of the only row `disabled`. No `.condition-row-controls`, no „↑” / „↓”.
- after a move or „W nawias” of a row the focus is on that row's „⋯” in its new place (D-501); after „Usuń warunek” as before (the row now in its place, else the row before it, else „+ warunek”); after „W nawias” of a list on that button in its new place; the open row stays open as before.
- the mark of a condition is an element in the row's `.condition-item`, outside the row button (the row's `textContent` stays the sentence), with `aria-label` „spełniony teraz” (text ✓) or „niespełniony teraz” (text ✗); present only with `copy` true and a map run in `state` (running or ended), from `ruleSigns(state).judgement.marks`; none otherwise and no element with `mark` in its class kept empty.
- shared-control changes this needs: `ReactMoreMenu` takes the button's name (now fixed „Więcej”), `disabled` actions, and `takesFocus` for „Usuń warunek”.

Slice 27 (rows) must give: the condition of a row is the text of one `.rule-condition` and that of a header of one `.rule-list-condition` (the string of `conditionSentence`, no `.rule-line` / `.rule-line-cell` in it); the row's action stays on the `.rule-line` under it with `.rule-arrow` and `.rule-line-text` holding `.rule-action`. `conditionLines` is no longer tested, so it may go.

## Checks (command, exit code)

- `npm test -- tests/view/condition-frames.test.mjs` — exit 1; 1 case passes (no marks, no place kept — true of today's code too), 6 failing cases on assertions about the top line, the frame look and the marks (13 `✖` lines counting the summary).
- `npm test -- tests/view/condition-window.test.mjs` — exit 1; 11 pass (cases of picks, „+ warunek” / „+ nawias”, depth, unchanged by the slice), 12 fail, all on assertions: the shared switch, the „⋯” of each row, the top line.
- `npm test -- tests/view/condition-lines.test.mjs` — exit 1; 5 pass (the three `conditionSentence` cases, the one-condition case and the count case, true today), 4 fail on the sentence.
- Failing runs first seen with the stops on a missing element (`TypeError`) turned into assertions (`moreOf`, the switch lookup): the last runs have only assertion failures (checked with `grep "TypeError"` on the first run's log before the fix; the final logs are in `reports/executor-13-files/final-*.log`).
- `npx prettier --check tests/view/condition-frames.test.mjs tests/view/condition-window.test.mjs tests/view/condition-lines.test.mjs` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1 (157 errors, all in other files, later slices'); none names `condition-frames`, `condition-window` or `condition-lines`. Run after `git add` of the new file. A first run listed two in `condition-lines.test.mjs` (old D-288 wording); fixed, second run lists none.
- Not run: the full `npm test` (the cycle's).

## Own-work check (section 3)

Requirement most likely unmet: D-300 „no mark … beside a saved program, on Programy and in an earning loop, and no place kept”. Check written: `on Programy and at a saved program no mark stands…` (no run; and a run with `copy` false). It passes today, since no mark exists; it fails if Slice 14 draws a mark or keeps an empty element named `*mark*` there. Not tested: an earning loop screen (the window's `copy` flag is all the view gets; I did not find a loop state to build in the fixtures within the reading of my slice).
Second: the marks after a part that decides its list (D-300 „a mark beside the conditions after one that already decided their list”): `any(all(NEVER, ALWAYS), ALWAYS, NEVER)` expects ✗ ✓ ✓ ✗; the expected marks were checked against `judgeProgram` by a probe (`reports/executor-13-files/probe-marks-and-end.mjs`: marks true/false per part, and the same marks after the run ended by death at minute 243; run with `node`, exit 0).

Mutations in the head: a ✗ shown for ✓ (caught by `marksOf`), the line text swapped (caught), „W nawias” of a list left under „⋯” (caught by the count of buttons named „W nawias” and by the menu list), a menu action not disabled at an end (caught), focus left on the page after a move (caught), a deep list without „poziom” (caught). Not caught: the colours `positive` / `text-label` of ✓ / ✗ (jsdom reads a rule only if I name the element's class, which the slice does not fix; left to the browser check / ui_check).

## Walk

None (the slice's handoff says none; the slice changes no behaviour a user sees, only tests).

## Choices (with the way rejected and the cost if wrong)

1. Markup names (`.condition-top-line`, `.condition-line`, `.joined-switch`, `.more-menu`) chosen by me, reusing the existing `.condition-list`, `.condition-bracket`, `.condition-item`, `.condition-adds`, `.condition-depth` and the shared controls' classes. Rejected: reading by roles only (no accessible role exists for a top line or frame). Cost if wrong: Slice 14 renames in the three tests.
2. „⋯” at every row, not only the open one (D-288: the controls of a row stand under its „⋯”; named with the sentence so that rows tell apart). Rejected: only the open row's. Cost: if the plan wants only the open row's, the cases `every row … has the shared „⋯”` change.
3. Focus after a move or „W nawias” of a row on its „⋯” (D-501 gives it back to „⋯” after an action that leaves the player on the screen). Rejected: on the menu item (it closes with the menu).
4. Menu items named by their text, with `disabled` for ends and the only row (D-288 „work as today”). The menu control has no `disabled` today (shared control change for Slice 14).
5. Frame look read from declarations `border`, `border-color`, `border-style`, `background`, `background-color` joined: a frame built with other properties (e.g. `outline`, `box-shadow`) fails the case.
6. The deeper-list case keeps `margin-left: calc(-1 * (…` as a pattern, not the old exact string with `--bar-width`, since a frame has an edge of `--frame-width`; weaker than before on purpose, the requirement changed (frames).
7. Removed from `condition-window` as obsolete by the requirement: the 'line at the left' assertions (`border-left` of the bracket), the pill classes, the square arrows, `.condition-row-controls`. Removed from `condition-lines`: the four `conditionLines` cases (the lines of the old row), their facts now held by `conditionSentence` cases.

## Mismatches with the plan or the code

- The handoff's *Checks* line says the three runs "fail only in the cases of the frames, the marks and the sentence": true; but cases of the window that stand today and stay (picks, adds, depth labels) pass, as intended.
- `condition-frames` has no earning-loop case (see own-work check).

## Reach beyond the dispatch

- `foundations/decisions.md` D-501 (read for the ⋯ and joined-switch contract; named only through D-516 in the dispatch) — whole entry at 5759-5775.
- `src/browser/view/controls/react-joined-switch.tsx` and `react-more-menu.tsx` (whole), `src/browser/view/rule-list.tsx:300-530`, `src/browser/view/rule-sentence.ts:100-214`, `src/browser/sim/program.ts` diff of commit `0003d5a1` (via `git show`), `src/browser/sim/game.ts:150-300` — to learn the markup and the marks the tests fix. Why: the *Read* names the tests and the old field only; the tests need the shared controls' real markup.
- `tests/view/end-window-game.test.mjs` head and `tests/sim/condition-marks.test.mjs` head, `tests/sim/understanding-fixture.mjs` — for the fixtures that start and end a map run.

## Other places that state what changed

Searched the repository (outside `.the-way`) for `condition-row-controls`, `Warunek w górę`, `Lista w nawias`, `condition-list-controls`, `combiner-pill`, `condition-switch`, `conditionLines`. Found, outside my *Change* and not changed:
- `tests/view/rule-window.test.mjs:271-278` — reads `.condition-row-controls` and „Warunek w górę”, „Warunek w dół”, „Warunek w nawias”, „Usuń warunek”: will fail when Slice 14 removes them; a later slice's (or Slice 14's) to change.
- `tests/view/shared-controls.test.mjs:1734, 1810` — `combiner-pill` as a variant of the shared button; stays true unless Slice 14 deletes the variant.
- `src/browser/view/condition-field.tsx`, `src/browser/view/rule-list.tsx` (`ConditionLines`), `src/browser/view/rule-sentence.ts` (`conditionLines`), `src/browser/styles.css`, `src/browser/program-panel.css`, `src/browser/kitchen-sink/control-samples.tsx`, `guidelines/coding-browser-module.md`, `foundations/decisions.md` mention the old names: product code and prose of the slices after this one, not named by my *Change*.
No repeated code taken over: the frames test repeats small helpers of the window test (`mountWindow`, `rowsOf`, `ownIn`, `programWith`), since a shared helper file is outside my *Change*; named here for the orchestrator: a `tests/view/condition-window-fixture.mjs` would merge them if the plan allows a new file.

## Unread material

- `guidelines/coding.md` (432 lines), `guidelines/styleguide-browser-view.md` (1745 lines) — not read at all: the slice changes tests only, `coding.md` governs product code, and the styleguide governs files of `browser-view`; tests are not in it. `guidelines/testing.md` read whole.
- `src/browser/view/condition-field.tsx:1-60` — read whole (713 lines).
- `tests/view/condition-window.test.mjs` and the other two files — read whole before the change.
- Foundation entries D-288, D-300, D-507, D-516, D-517 read whole; D-517 (hints) is not used by this slice.
- The plan, the mockup `program.html` — not available to me (the mockup is outside the repository); the markup is therefore my design, not the mockup's.

## Searches not found or unclear

- The line „muszą być spełnione naraz” / „wystarczy jeden” is in no data file of the game today (`CONNECTIVES` holds only label and word); the tests write it as literals.
- The mockup lines 99–113 and 235–245 the frozen task cites are not in the repository, so where ⋯ stands in the row (beside the sentence, every row or open one) is unclear: I chose every row (choice 2).
- How an earning loop gives the window its state: not found within the reading; no loop case.

## Working copies

Directory `.runs/executor-13/` held the probe, the edit scripts and the run logs; removed. Kept in `reports/executor-13-files/`: `probe-marks-and-end.mjs` and `final-frames.log`, `final-window.log`, `final-lines.log`.
