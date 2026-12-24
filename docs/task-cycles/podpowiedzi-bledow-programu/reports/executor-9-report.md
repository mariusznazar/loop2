# Executor report, slice 9: the mark stands at the rule and unfolds its explanation

**Status:** blocked

Missing fact: at least 6 GB of memory free, for the walk in Chromium that the cycle's limits allow only then. Free memory read 5.05 GB, 5.14 GB, 4.84 GB (three readings, the last after a wait of about 20 minutes). The code and the focused checks are done and committed; the walk and the phone check at 360 px are not performed. Resume the executor for the walk once the memory is free.

## Files and commits

Commits on `task/podpowiedzi-bledow-programu` (worktree `the task's worktree`):

- `8182fec6` test: draw the mark of a rule's fault and its explanation under the row (the failing test first)
- `dd496fb9` feat: show the mark of a rule's fault and unfold its explanation under the row

| File | Added | Removed |
|---|---|---|
| `src/browser/view/rule-fault.tsx` (new) | 107 | 0 |
| `src/browser/view/rule-row.tsx` | 114 | 71 |
| `src/browser/view/rule-list.tsx` | 34 | 1 |
| `src/browser/view/program-panel.tsx` | 4 | 0 |
| `src/browser/program-panel.css` | 30 | 0 |
| `guidelines/coding-browser-module.md` | 1 | 0 |
| `tests/view/rule-fault.test.mjs` (new) | 180 | 0 |

The `rule-row.tsx` figure is mostly re-indentation: the row now returns a fragment, so that its explanation can be a sibling row. Prettier made that change.

## What the slice does

- `rule-fault.tsx`: `FaultMark` (the shared button, `variant="square"`, `kind="secondary"`, text „!”, `label` „Dlaczego ta reguła nie ruszy”, `expanded` and `controls` while the explanation stands), `FaultExplanation` (an `li` under the row, id `rule-fault-{id}`), `faultWords` (builds the context of `ruleFaultWords`, with the covering row of a covered rule), `markedName` (the character of the map run or of the outing).
- `rule-row.tsx`: the mark stands in the right column of the row, before the time and the count. Its pointer-down stops at the mark, so it starts no drag. The row's head comment now says a row holds no button but its mark (the orchestrator's request).
- `rule-list.tsx`: new props `faults` and `name`. One open explanation at a time (`openFault`). An effect folds it once its rule has no mark. The explanation's words are computed at each draw, so it follows a change of the numbers.
- `program-panel.tsx`: passes `standingMarks(state, shown)` and `markedName(state)` to the list. `standingMarks` already returns nothing beside any other program.
- `program-panel.css`: `.rule-fault-mark`, `.rule-fault-explain`, and in the phone layout (`width < 1280px`) a 48 × 48 px minimum for the mark's button.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Failing test first | `node --test --test-concurrency=3 tests/view/rule-fault.test.mjs` (before the code) | 1 | assertion failures: „rule 2 shows a mark: expected a true value, got null” and the same at the two other cases |
| Focused test after the code | same command | 0 | 6 of 6 pass |
| Build | `npm run build` | 0 | run after the gone-part typing fix and again in the batch |
| Rule view batch | `node --test --test-concurrency=3 tests/view/rule-fault.test.mjs tests/view/rule-editor.test.mjs tests/view/rule-drag.test.mjs tests/view/program-panel.test.mjs tests/view/program-editor.test.mjs tests/view/rule-signs.test.mjs tests/view/rule-plaques-look.test.mjs` | 0 | 250 of 250 |
| Rule view pair | `node --test --test-concurrency=3 tests/view/rule-fault.test.mjs tests/view/rule-editor.test.mjs` | 0 | 57 of 57 (after the last edit) |
| Token values | `python -B tests/invariants/test_browser_view_token_values.py` | 0 | 4 tests OK |
| Cross-part imports | `python -B tests/invariants/test_cross_part_imports.py` | 0 | |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors (twice) |

Not run: the walk in Chromium at 1280 × 720 and at 360 px (blocked, see Status). `npm run typecheck` (not in the slice's checks; `npm run build` runs the compiler). `tests/quality` and `npm test` (the cycle's limits). Nothing ran through `heavy.py`.

## Walk

Not performed. The cases to walk, from the task's To do 3 and 5 and this slice's *Goal*, are:

1. The mark after 15 seconds of a manual map run, at pace 2× with a pause between.
2. The mark goes after a change of another rule, and stays after a change of its own rule's number.
3. The mark stands after a reload.
4. The mark stands after a death and after „Zakończ”, also on Programy.
5. The explanation's words at 1280 × 720 and at 360 px; no text crosses its frame at 360 px.
6. The touch area of the mark at 360 px is 48 × 48 px or more (`phone-measure.js`).
7. A click on the mark, Enter and Space on it open no editing and begin no drag.

Walked: none. Unchecked, with the reason of each: all seven, for want of 6 GB of free memory.

## Choices

- **Mark kind.** `kind="secondary"` with `variant="square"`. Rejected: `kind="action"`, which the styleguide's `accent` would make look like something to do (D-499). Cost if wrong: a visual change only.
- **Explanation as a sibling `li`** under the row in the same `ol`, not inside the row's `li`. Rejected: inside the row, where a click on its words would open the editing (`clickedBare`). Cost if wrong: its list styles may need a fix in the walk.
- **Open state in the list, cleared by an effect** once the mark is gone. Rejected: keeping it open when the mark returns. Cost if wrong: one extra render.
- **A covered or gone-part rule gets no words.** `faultWords` returns null where the rule's action is a gone part (D-547), since such a rule carries no fault. A covered fault whose covering rule is missing throws in `ruleFaultWords`.
- **No group mark.** The folded group's mark comes with Slice 10, as the slice's *Goal* says.

## Other places that state what changed

Searched for the head comment of `rule-row.tsx` (it said a row holds no button but the collapser) and for `rule-list.tsx`'s head comment: changed the row comment; the list's comment names no button. The styleguide section "Program editor and the editing of a rule" (commit `65ee63e6`) already gives the look; nothing there changes. D-305 and the decisions of Slice 10 are not touched by this slice. Changed outside the *Change*: none. Named only: none.

## Working copies

None made. The logs of the build and the test runs are in `.runs/` of the worktree (`executor-9-*.log`), which git ignores; they are not working copies. No browser was opened, so no screenshot exists.

## Reaches beyond the dispatch

- `src/browser/sim/rule-faults.ts` lines 1-80 and 272-378 read by range (the type `RuleFault`, `ruleFaults`), not whole.
- `src/browser/view/controls/react-button.tsx`: kinds, variants and `ReactButtonCommon` read by grep and in ranges.
- `tests/view/page-document.mjs` exports by grep.
- `src/browser/sim/gone-parts.ts` (`isGonePart`) used as a type guard; read by grep only.

## Unread material

- `guidelines/coding.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`: named by the handoff and not read by me. A gap in my process; the code follows the nearby files, and the test follows the existing rule-editor test's helpers.
- `guidelines/styleguide-browser-view.md` lines 1-104 and 1058-1145 (the touch target and both layouts): not read. Only lines 1571-1600 were read.
- `foundations/decisions.md` D-93, D-305, D-308, the invariant `browser-view-token-values`: not read. The token check passes.
- `.claude/skills/loop2-play/SKILL.md`: read, lines 1-256 and 390-464. `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: read whole.
- `tests/view/rule-editor.test.mjs`: read lines 1-140 only.

## Searches not found or unclear

- No check that the explanation list item's own CSS from `.rule-list-rules` (the sibling rule at `program-panel.css:721`) draws no divider under the explanation. The walk must look at it.

## Stray edit, reverted

While I was adding the list's props, I edited `a place in the main checkout`, which is the main checkout, not this worktree. I reverted it with the reverse edit at once; `git status` and `git diff` of the main checkout then showed that file clean. Nothing of it reached a commit. The worktree copy is the one committed.

## Observed problems

- A count of 1 in the action sentence (`wymaga 1 patyków`) comes from the slice 7 words, known there; the explanation shows it as written. Not corrected here.

## Resumed: memory and the game (later in the same run)

- Free memory reached 6.58 GB after the wait; the local game started (`npm run local`, address read from its `Local game:` line) and was stopped again with `npm run local:stop` (exit 0).
- The walk is still not performed. Its cases need a saved state with a standing fault in a manual map run, and no script of mine builds one yet (`compose-state.mjs` builds a state without a faulty program). So the seven cases stay unchecked; the status stays `blocked` on that step, not on memory.
- Uncommitted changes found in the worktree after my commit `dd496fb9`: `src/browser/view/rule-fault.tsx` (+92/-14 lines in total with `rule-row.tsx` +35) add "Pokaż obie reguły" (D-811) and a group mark. I did not write them and did not commit them; they belong to another agent or to the orchestrator and need a decision before the next commit.
