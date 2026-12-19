# Executor report — slice 20 (tests first: the editing in place of the list, in the tests of the editor)

**Status:** done with concerns

**Commit:** `756fdd53` on `task/edycja-reguly` (files `tests/view/rule-editor.test.mjs`, `tests/view/hint-frame.test.mjs`, added by path).

## Files changed

- `tests/view/rule-editor.test.mjs` — about +240 / -800 lines (git stat of the working diff before the commit: 238 insertions, 804 deletions, then a few citation lines).
- `tests/view/hint-frame.test.mjs` — the window-over-frame cases replaced by one case, comment fixed.

## What was done

`rule-editor.test.mjs`
- The 19 cases that failed after slice 12 plus the case at old line 2269 (clicks „✕”), each handled:
  - rewritten to the picks of the editing (a pick opens by a click on the row of a condition or of the action, names of groups over the cells, no move on by itself): 16× redraw of a typed number, unit beside the number, range and step of the number (kept; it still passed), a pick handing a whole new program with ids kept, the four reasons of greyed cells, a held value outside the pick, prices at the cells, the row of the action with price and time, „Wyrzuć” prices, the editing of a group, the editing of a copy (kept, passed), close by „Gotowe”, „← Program” and Escape with no „✕”, another rule given to the editing shown with no pick open.
  - the acceptance criterion rewritten through the program panel (`wiredRun`, built as the game view builds it): a click on the row 1.2 puts the editing in place of the list (`.rule-list` gone), the rule is written with picks, and „Gotowe” brings the list back with the sentence. It no longer counts actions (the old "six actions" came from picks that moved on by themselves; D-306 now says one pick at a time).
  - deleted, because the picks of the editing already hold them (`rule-pick-view.test.mjs`, `rule-editing.test.mjs`): the number field selected on focus (the editing no longer focuses the number; no `select()` left in `src/browser/view/controls/react-number-field.tsx`), the order of fields by labels, the editing opening on the condition and its focus, the arrow keys over a two-column grid of conditions, the six groups of actions with their times (`rule-pick-view.test.mjs:454`), the two-column unnamed sections of conditions.
- „+ reguła” (list level): the open it asks for is `{ groupId, ruleId, field: "condition" }`; its `decision:` lines quote D-124 as it now stands. The reading "the editing opens in place of the list on that pick" stands in `tests/view/program-panel.test.mjs:471` and `tests/view/rule-pick-view.test.mjs:1023`, not repeated here.
- Deleted the cases of the window under its row and of its marks in the list (old lines 331 and 2305-2583: the panel seated right after the open row or header or after the header of a folded group, a click/key/drag over it, the same element after a fold, one panel at a time, `role="presentation"` slot). They read what slice 21 stops doing. Their new readings stand in `tests/view/rule-editing-place.test.mjs` (in place of the list, folding, the list back scrolled) and `tests/view/program-panel.test.mjs:411` (D-350, folding on the other screen), so no duplicate was written.
- Citations: all `decision:` lines of the cases I wrote or kept in this area pass. I repointed four lines to the current sentences (D-306 and D-296 on the click opening the editing; D-274 „Gotowe”/„Zapisz w programie”).

`hint-frame.test.mjs`
- Comment named `tests/view/rule-window.test.mjs` (deleted by slice 15): now names `tests/view/hints-program-panel.test.mjs`, which has the `layOut` helper the comment speaks of.
- Deleted the three cases of a window of a rule over a frame (close button out of reach, covering the whole button only, frame not shown while covered whole) and the case of the stack counting in the next frame while a window opens. Added one case: a frame held by the editing takes out of reach the control of the editing under its box as any control, and keeps its own „✕” in reach (D-482). `windowOver`, the `.rule-panel` box and the probe `in-over` are gone.

## Checks (each with command and exit code)

- `npm test -- tests/view/rule-editor.test.mjs` — exit 1: 75 pass, 1 fail. The one failure is the acceptance criterion at the assertion "the editing stands in place of the list" (expected null, got `<div class="rule-list">`), the case of the editing in place of the list. Before my change the run failed 19 cases (list in `.runs/re.txt`). The same case with its list assertions switched off passed against the present code (probe file `tests/view/zz-probe-20.test.mjs`, removed), so it fails only for the in-place reading. Exit 1 was also the first run, with the new cases of the group (a wrong expected label list, fixed) before the rerun.
- `npm test -- tests/view/hint-frame.test.mjs` — exit 0: 11 pass, 0 fail. It does not fail until slice 21 (see concerns).
- `python -B .the-way/elements/common/foundation_check.py` — exit 1 for the repository (122 errors before, other files included); in `tests/view/hint-frame.test.mjs` 0 failures; in `tests/view/rule-editor.test.mjs` 36 failures left, all in cases that stay for later slices (below).
- `npx prettier --check tests/view/rule-editor.test.mjs tests/view/hint-frame.test.mjs` — exit 0.
- `npx eslint tests/view/rule-editor.test.mjs tests/view/hint-frame.test.mjs` — exit 0 (not asked by the slice).
- Base measurement for the failures of the rewritten cases: those 19 cases failed on the base (slice 12's `after-failing-view-tests.txt`) and the rewritten forms pass at the head except the acceptance case.

## Own-work check

- Requirement most likely not met: the Goal says the cases that read the editing in place of the list fail until slice 21, and the file leaves no case failing for the old pick. Check: run the file; read the failing case's message. Showed: one failing case, for the in-place reading only; no case fails for the old pick.
- Second: the acceptance criterion must not depend on anything slice 21 does not make. Check: the probe copy with the in-place assertions off, run. Showed: 76 pass, 0 fail.

## Walk

None (the slice has none; it changes tests only).

## Concerns and decisions to look at

1. **Citation failures remain in `tests/view/rule-editor.test.mjs` (36 lines)**, against the slice's check "no failure of a citation in a file of this slice's *Change*". They sit in the cases the Goal leaves to slice 22: drag, arrows, buttons of the rows and headers, their focus after an edit, `+ dodaj grupę` (D-304 now „+ grupa”), the heading and counts (D-93 now „sprawdzany od góry …”), and the cover elements of rows (line 389, `.drag-handle`, „Usuń”, „✕”). Their quotations cite sentences about arrows, handles and „✕” that D-288/D-297/D-296/D-304 no longer hold; repointing them to the current sentences would claim the cases read a behaviour (drag of the whole row, no arrows) they do not. They must be rewritten in slice 22 (and 24/27 for „+ grupa” and the line over the list). Lines: 180, 285, 389, 471, 472, 489, 511, 537, 559, 574, 575, 588, 589, 598, 612, 626, 720, 737, 738, 749, 828, 957, 974, 989, 1002, 1022, 1039, 1051, 1078, 1102, 1127, 1152, 1171, 1219, 1255, 1274 (as of `fc4`; line numbers move with edits).
2. **`hint-frame.test.mjs` does not fail until slice 21.** `ReactHints` still takes `over` and `countsNextFrame` (`src/browser/view/controls/react-hint.tsx`) and `program-panel.tsx` still passes `over={standingEditing}`; slice 21's *Change* does not list `react-hint.tsx`. A case that fails until slice 21 would need `over` gone from the control, which nothing in the plan does. So I deleted the cases that read a window over a frame and wrote one that reads the editing taking no exception. The mechanism (`over`, `countsNextFrame`, and D-482's sentence "save where a window … covers that „✕” whole", still binding) is now untested while its code stands. Recommend a later slice removes `over` and `countsNextFrame` with their code, and that task 6 settles the D-482 sentence.
3. The plan says the acceptance case reads "six actions"; there is no such count now, see above.
4. `tests/view/program-editor.test.mjs:3` and `tests/view/item-at-least-editor.test.mjs:3` name `rule-editor.test.mjs` in comments; still true.

## Choices (way rejected, cost if wrong)

- Deleted the covered duplicates instead of rewriting them (rejected: rewriting each over `RulePanelView`; cost if wrong: duplication across `rule-pick-view.test.mjs`). If the orchestrator wants any of them kept, they come back from `git show 756fdd53^:tests/view/rule-editor.test.mjs`.
- Did not add a D-350 case to this file (rejected: a second copy of `rule-editing-place.test.mjs:397`); D-124 is cited in the „+ reguła” cases, D-288 in the acceptance case.

## Reaches beyond the dispatch

- Read `tests/view/rule-pick-view.test.mjs` (1-715, 956-1020), `tests/view/rule-editing-place.test.mjs` (1-215, 392-435), `tests/view/rule-editing.test.mjs` (1-140), `src/browser/view/rule-pick.tsx`, `rule-panel.tsx` (head), `open-rule.ts`, `program-panel.tsx` (parts), `controls/react-hint.tsx` (head), `controls/react-number-field.tsx`; decisions D-93, D-274, D-289, D-290, D-293, D-296, D-297, D-300, D-302, D-304, D-306, D-363, D-376, D-482, and `.runs/task-cycles/edycja-reguly/plan.md` slices 20-22. Why: to learn the DOM of the new pick, what other slices' tests already hold, and the sentences to quote.

## Other places that state what changed

Searched `rule-window\.test` and `rule-editor\.test` in the files git lists (not `.the-way`): `rule-window.test` appears nowhere now; `rule-editor.test` is named in comments of `tests/view/program-editor.test.mjs:3` and `tests/view/item-at-least-editor.test.mjs:3`, which stay true. Nothing changed outside the two files. The „rule-window” word in `guidelines/styleguide-browser-view.md` was not searched for text beyond the file-name pattern; none found by that pattern.

## Working copies

The probe `tests/view/zz-probe-20.test.mjs` (in the worktree's tests directory, never committed) was removed; `.runs/executor-20/` (the tail file) removed. Kept: `.runs/re.txt`, `.runs/re2.txt`, `.runs/fc*.txt`, `.runs/*.out` in the ignored `.runs/` of the worktree, outputs of the runs.

## Unread material

- `guidelines/styleguide-browser-view.md` (1745 lines): not read (a change of tests only, no file of the part's code; searched it for `rule-window` by file name only).
- `guidelines/coding.md`: not read whole (tests only; searched nothing in it).
- `guidelines/testing.md`: I opened it but read only its opening (the 105 KB output was truncated); the rules I leaned on were those of the method (`.the-way/task-cycle/change/SKILL.md`).
- `tests/view/rule-editor.test.mjs` before the change: read whole; `tests/view/hint-frame.test.mjs`: read lines 1-200, 195-330, 460-589, not 330-460.
- Frozen task: lines 31-44 read; lines 256-261 not read separately (their decisions D-124, D-288, D-350 read in the foundation).

## Searches not found or unclear

- No count of actions for the acceptance criterion in the task or the foundation (D-306 now has one pick at a time); I dropped the count.
- The plan's claim that `tests/view/hint-frame.test.mjs` "fails until Slice 21" cannot hold, see concern 2.
- The handoff check "no failure of a citation in a file of this slice's Change" conflicts with the Goal's "the cases of the drag, the arrows and the rows stay for Slice 22", see concern 1.
