# Handoff: the fix after the review of the whole change

Variant of `.the-way/task-cycle/change/SKILL.md`: "the fix of a review's findings". Same worktree `the root of the task worktree`, same branch, head `b99fa2c3`. Directory for working copies `.runs/author/`. The working-copy rules and the limits of this computer of `reports/author-handoff.md` hold unchanged.

Two pieces of work, in separate commits.

## 1. The findings

Fix every finding of `docs/task-cycles/wygodniejsze-pisanie-programu/reports/review-whole-findings.md` (two Important, one Minor). You may read `reports/review-whole-report.md`, `reports/review-whole-probe.test.mjs` and the mutation scripts beside it.

## 2. An added point, outside the task document

Asked by the day advisor session („doradca dnia”) in the human's name (not confirmed by the human). Their words, translated from Polish: "Fix in the same pull request, if the fix is small, the older error by which in a map run no edit is saved when the program holds a rule with a resource the map lacks. It concerns the same editor, and copying rules will hit it more often. First reproduce the error with a test that fails today. Expected behaviour: the edit is saved, and the rule with the absent resource stays in the program unchanged. Make it a separate commit, together with the fixes after the review, so that the same review of fixes covers it. If the fix needs a change of a rule of the game, of the saved game, or touching something outside the editor, do not make it: describe the cause and the place in the request, and a task will be opened."

The orchestrator's reading: the check of an edit of the program (`src/browser/sim/program-check.ts`, reached through `setProgram`) counts as part of the editor, as long as the fix only stops refusing what the copy of the program already held and was not changed by the edit. An edit that adds or doubles such an element is the harder case: see how the check treats elements the game no longer has (D-547) and take no new game rule of your own. Copying a rule or a group that names a resource the map lacks doubles it; settle whether the edit passes from the approved sources, and if only a new game rule could settle it, say so. `program-check.ts` is a trust boundary of the part map: keep every other refusal as it is, and keep loading of a saved game unchanged. If the fix does not fit these limits or is not small, make no change for it and report the cause, the place and the ways open. Where it changes what a foundation entry states, name the entry and write it as the foundation step gives.

## Report

`docs/task-cycles/wygodniejsze-pisanie-programu/reports/fix-report.md` (input of the cycle's scripts, so write the file). Name the commits of each piece apart, the failing run of the new test before the fix, and for the added point the files of a trust boundary you touched.
