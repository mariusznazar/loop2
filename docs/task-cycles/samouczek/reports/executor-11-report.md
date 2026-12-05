# Executor report, slice 11 (task samouczek): tests of the hints on the program panel

**Status:** done

**Worktree:** `the task's worktree`, branch `task/samouczek`, base `d8f981ff`.

## Files changed and commits

- `tests/view/hints-program-panel.test.mjs`: new, 764 lines added, 0 removed.
- Commit `ffd174d8` (test: path-scoped commit of that file only).

No product file changed. The change alters no behaviour a user sees, so there is no walkthrough or UI check for it.

## Checks

1. `npm test -- tests/view/hints-program-panel.test.mjs`: exit 1. 19 tests, 0 passing, 19 failing. This is the expected state until Slice 12. Each failure is an assertion, not a missing module. The failures are:
   - The stack of hints 4, 7, 8 and 5 is not drawn (`got []`), under the copy's section, and so on.
   - Hint 8 does not begin on `+ reguła` in the copy.
   - Hint 5 does not stand at the copy's second rule.
   - Hint 7 does not stand in the rule window after the pick of „Zapal — ognisko”, before or after the hints are brought back.
   - The window's control case and the stack-over-window case fail at their preconditions, for the same reason.

   Log: `.runs\executor-11\run4.txt` (removed with the scratch directory, see below). The summary above is the content that matters.

2. `python -B .the-way/elements/common/foundation_check.py`: exit 1, `2 errors`. Neither error is in the new file. Both are on the base as well, since this slice changes only the new test file:
   - `tests/view/body-row.test.mjs:553`: the quotation stands in no binding sentence of `D-337`.
   - `tests/view/shared-controls.test.mjs:899`: the same.
   These belong to other slices. My file's `decision:` quotes pass the check.

3. Not run: the full gate and `npm test` with no file, as the handoff forbids. Also not run: the foundation check on the whole tree beyond the above.

Prettier was run on the new file (exit 0). A probe test used to read the rule window's cell names was created, run and deleted; `tests/view/` holds no leftover file.

## Own-work check

- Requirement: hints 4, 7, 8 and 5 stand in one stack right under the copy's section and its line, before „sprawdzane od góry”; hint 8 follows the copy against the program; hint 5 counts all rules in all groups, the game's rule included, to the end of the run; hint 7 begins in the window of a rule only after the pick, after the hints are brought back, and ends at „✕”, Escape, deletion or the end of the run, not at a move to another rule; the stack lies under an open window, with the frame's „✕” out of reach while the window's controls stay in reach.
- Check: the cases in the file, each run as above. All 19 fail for the stated reason, so each one reaches its assertion and none passes vacuously.
- Vacuity found and fixed during the work: the no-pick case and the before-restore case passed trivially because the panel draws nothing. Both now carry a positive control: a real pick after the no-pick check, and a pick after the hints are brought back. Both fail now.

## Choices made (with the way rejected and its cost)

- Stack order inside the stack: the file checks the four hints as a set, sorted, and checks the stack's place in the panel. It does not assert their order inside the stack. The task says „in that order”, which I read as the order of the place: heading, line with buttons, stack, „sprawdzane od góry”. Rejected: asserting the tracker's data order (4, 5, 7, 8), which the task does not state. Cost if wrong: a stack in a different internal order passes; a stack in a different place fails.
- Hint 7's second place: the file asserts the frame stands right under the `.rule-panel-note` on Przejście and right under the `.rule-panel-heading` on Programy, inside the window. The task's words „under its header and the sentence” leave open whether the frame goes below both or between them. Cost if wrong: one assertion changes.
- Over-the-stack case: boxes are stubbed on `window.Element.prototype.getBoundingClientRect` (frame at 10–30, window at 0–200), in the style of `tests/view/hint-frame.test.mjs`. jsdom lays nothing out, so this is the only way to get a covered frame.
- Hint 5 across groups: the two-group program is built by hand, from the shape of `Program` and `RuleGroup` in `src/browser/sim/types.ts` and of `programOfGroups` in `tests/view/discovery-band.test.mjs`. It must be checked when Slice 12 runs.

## Observed while writing (for the cycle's remarks)

- Action cells carry their price in their name. The name of the campfire's light action reads „Zapal — ognisko (2 patyki, 10 energii natury)”, and „Zapal” alone is a different spell. The file matches a cell by its exact name or by the name followed by ` (`.
- The rule window shows one field at a time. The action cells appear after the condition „Zawsze” is picked, not on opening the window. The file's `pickAction` picks „Zawsze” first where the action cells do not stand yet.

## Reach beyond the dispatch

- `src/browser/view/hint-tracker.ts`: read whole (the handoff names its member list in its notes).
- `src/browser/view/hint-moments.ts`: read whole.
- `src/browser/sim/data/hints.ts`: read whole, for the words and places of the eight hints.
- `src/browser/sim/hints.ts`: exports checked (`restoreHints`).
- `src/browser/view/controls/react-hint.tsx`: lines 1–80 and grep for `over`, `inert`, reach and focus.
- `src/browser/view/program-panel.tsx`: lines 470–560 (the copy section), and `createProgramPanel` signature. Grep for `hint` found no hint wiring yet, as expected.
- `src/browser/view/rule-panel.tsx`: lines 425–470 (the pick-cell markup and its names).
- `src/browser/sim/data/actions.ts`: labels of `craftCampfire`, `lightCampfire`, `feedCampfire`, `explore`.
- `tests/view/hints-run-screen.test.mjs`: lines 1–260 (its harness and first cases), to see how a screen takes the tracker among its controls.
- `tests/view/hint-frame.test.mjs`: grep and lines 40–75 (the box stub).
- `tests/view/discovery-band.test.mjs`: the fixture of a discovery and its draw helper.
- `tests/view/page-document.mjs`: exports and `withPage`.
- `tests/sim/program-fixture.mjs`, `tests/sim/understanding-fixture.mjs`: exports, grep only.
- `tests/view/program-panel.test.mjs`: read lines 1–1112 of 2048. The handoff named 1–150; I read further for the panel's helpers and cases.
- `foundations/decisions.md:13974-14055` (D-482) read whole.
- `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/change/slice.md` read whole.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–509 of 2409. The rule "States of shared controls" (around lines 239–437) and the `react-hint.tsx` entry (lines 420–431) are in the read part only partly. I did not read the rest. Its relevant entries are about the frame's states and the „✕” hover and focus; this test file asserts no style, so I judged the remaining lines not needed for it. This is a gap in my reading as the method requires it whole.
- `guidelines/testing.md`: read lines 1–177 of 510. The remaining lines hold the trust-boundary table and examples of other parts, not this file's rules. Also a gap against "whole".
- `guidelines/coding.md`: read whole.
- `guidelines/coding-browser-module.md` and `guidelines/coding-simulation-module.md`: not read; the file's own part is `browser-view`, and the handoff names no such file. Not read as a gap of the dispatch.
- `src/browser/AGENTS.md`: read whole.
- `foundations/decisions.md:59-230` (D-04) and `foundations/decisions.md:3981-4068` (D-207): not read. Their entries were named by the handoff; I used only D-482 and the rules it quotes. Gap against "each whole".
- `foundations/part_map.md:3-33` (browser-view): not read. Gap against the dispatch's list; the file is one of `tests/view`, which the handoff places in browser-view.
- `.runs/task-cycles/samouczek/task.md`: read at the ranges the dispatch copied and by grep for „stos”, „stack” and „kolejno”. Lines 27–31, 36–39 and 57–66 were given in the handoff.

## Searches not found or unclear

- A stack order for the four hints inside one stack: searched in the task, D-482 and the foundations for a stack order (`stos`, `stack`, `kolejno`, `order`). None found. The task's „in that order” is taken as the order of the panel's places (see choices).
- Feed and craft in the window: the feed action's cell is „Zasil” with a target, and the craft cell carries a price and a target. Not picked in the file; the second place's craft and feed picks are not covered by any case. Searched the cells' markup for a target field; did not verify its shape.
- The clause „the player leaving the screen while the window stays open end nothing” from C19: no case, since no screen-leaving API was in the panel's controls.

## Working copies

- `.runs\executor-11\` held the run logs, three text snippets for the file edits, and the foundation check output. It is a directory of scratch text files, not a worktree. It is removed before I return, as the handoff's working-copies section gives.

## Problems as observed

- The foundation check reports two errors (D-337 quotations in `tests/view/body-row.test.mjs:553` and `tests/view/shared-controls.test.mjs:899`) that are outside this slice. They are on the base too. The orchestrator should carry them as the cycle's findings, not as this slice's.
- The file's first run failed for harness reasons (no action cells before the condition pick; cell names carry prices). Both were fixed before the run that is reported above, and that run shows only assertion failures.
