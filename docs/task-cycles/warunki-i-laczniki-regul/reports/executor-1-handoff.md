# Handoff: executor-1, slice 1

You are the executor of slice 1 in a task cycle of the-way on the product loop2. The person who requested this cycle has delegated its intermediate choices to the orchestrator; no choice or go-ahead of the orchestrator is that person's approval.

- Worktree (work from its root): the task's worktree, branch `task/warunki-i-laczniki-regul`. Your slice's base, the head as you start: `be8dff7a60671861fb4773a7f705f18726ffff29`. Dependencies are installed (`npm ci` done).
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), variant "a slice, or the retry of a slice".
- Stage and boundary: your slice alone, as the section below gives it; commit on the branch and return before review. Do not push.
- Trust boundary: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`. The cycle prepares the rise of the saved game's version and never deploys it.
- Limits on checks (they hold back no walk through the running game): never run `npm test` without a file, which is the whole gate; run one test file as `npm test -- <file>`. Never run the full `progression` measurement.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`; plan: `.runs/task-cycles/warunki-i-laczniki-regul/plan.md`. Read of them what this handoff copies below; open more only where your slice needs it, and name the reach in your report.
- Your directory for working copies: `.runs/executor-1/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-1-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, commits, a one-line check result and the report's path.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond the ones this handoff names.

## Your slice, copied word for word from the plan

### Slice 1 — the editor's two longest files moved apart, with no change of behaviour

- **Goal:** Code moves and no behaviour changes, so that the later slices can grow the code of a condition under the thresholds of D-425 (Choice „move first”: "Before any slice adds to them, Slice 1 moves out of `src/browser/view/program-editor.ts`, which stands at 793 of the 800 lines D-425 allows a file, the functions that build and change a condition and those that word a rule, and out of `src/browser/view/rule-panel.tsx`, 727 lines with `RulePanelView` at 182 of the 200 a function may hold, the grid of a pick and the number row, with no change of behaviour."). From `src/browser/view/program-editor.ts` the functions that build and change the condition of a rule or a group — `newCondition`, `conditionAt`, `replaceCondition`, `withConditionKind`, `withConditionResource`, `withConditionPlace`, `withConditionItem`, `withConditionValue` — move to the new `src/browser/view/condition-edits.ts`, and the functions that word a rule — `conditionSentence`, `actionSentence`, `ruleSentence`, `countText`, `groupSummary` — to the new `src/browser/view/rule-sentence.ts`. From `src/browser/view/rule-panel.tsx` the grid of a field's pick and the row of the number field, with the helpers only they use — `columnsOf`, `drawnColumns`, `cellAfterKey`, `cellsOf`, `PickGrid`, `NumberRow` — move to the new `src/browser/view/rule-pick.tsx`. `program-editor.ts` exports every name it exported before (re-exporting what moved), so no importer and no test changes; no import runs both ways between `program-editor.ts` and a new file: a helper both need moves to the new file and `program-editor.ts` imports it from there. The moved code keeps its words and its comments; only its imports and exports change. Nothing a user sees changes, so the slice has no walk.
- **Change:** `src/browser/view/program-editor.ts` · `src/browser/view/condition-edits.ts` ·
  `src/browser/view/rule-sentence.ts` · `src/browser/view/rule-panel.tsx` · `src/browser/view/rule-pick.tsx`
- **Read:** `foundations/decisions.md:865-882` D-425 · `foundations/invariants.md:1428-1436` function-and-file-size ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1463-1643` Program editor; The window of a rule and of a rule group
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` ·
  `npm test -- tests/view/rule-window.test.mjs` · `npm test -- tests/view/program-panel.test.mjs` ·
  `npm test -- tests/view/chronicle-entries.test.mjs` · `npm test -- tests/view/end-window-lines.test.mjs` ·
  `npm test -- tests/view/now-lines.test.mjs` · `npm test -- tests/view/gear-editor.test.mjs` ·
  `npm test -- tests/view/item-verb-panel.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`,
  which passes on the slice's head
- **Depends on:** none

## Current ranges

The entries and files moved since the plan was written; these ranges hold.

- `foundations/decisions.md:865-882` of the plan is now `foundations/decisions.md:865-883`
- `foundations/invariants.md:1428-1436` of the plan is now `foundations/invariants.md:1428-1437`

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.
