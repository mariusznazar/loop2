# Handoff: correction 1 of the request of task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is a correction for the human's remarks on the open request: you do what the remarks ask, and nothing else.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the correction starts at the head `2ee99d716d374f4b7cdb8511dc546dabc798fe31`. The target branch stands where the branch forked (`3c0112826ab5734129b19169a4d23add34ecc40e`), so nothing is merged. Commit by path; push nothing.
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "a correction for the human's remarks". Read a further file only when its step comes. You have no skill tool: a skill is read as a file.
- The remarks, which bind, word for word: `.runs/task-cycles/samouczek/reports/correction-1-remarks.md`. What they mark „popraw w tej prośbie” is yours to correct; what they mark „przepuść” is not changed; the accepted items are not changed.
- The last remark asks for a measure first: whether the scene wider than its area on the phone and the damage text 1 px over the health bar stand on the base `3c011282` too. Measure both on the base and on the head in the running game at 360 px, as `.claude/skills/loop2-play/SKILL.md` gives; correct them where this change brings them, and where they stand on the base leave them and give the two measures in your report, for the description.
- For the „✕” of a hint that a window of a rule covers only in part: make the smallest change that removes the contradiction between what is seen and what works. Where your change makes a sentence of D-482, the styleguide or a test untrue, bring each along.
- You also take the return step for what your correction changes, as `.the-way/task-cycle/skill/return_step.md` gives (an entry of the foundation is written by following its element's `SKILL.md`, as `.the-way/task-cycle/skill/foundation_step.md` gives): the remark on *Verification* of D-482 is one such entry.
- Frozen task: `.runs/task-cycles/samouczek/task.md` (sha256 2b75d118c2db6a9c). Plan: `.runs/task-cycles/samouczek/plan.md`, its *Choices* C12, C14 and C18.
- Reports you may read, in `.runs/task-cycles/samouczek/reports/`: `fix-return-report.md`, `review-return-fix-report.md`, `return-report.md`, `review-return-report.md`, `fix-whole-report.md`, `review-whole-fix-report.md`, `executor-19-report.md`, `executor-12-report-3.md`.
- Trust boundary: the task's change touches the load of a saved game; the remarks do not.
- Report: `.runs/task-cycles/samouczek/reports/correction-1-report.md`, holding each remark as made, and how. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/correction-1/`.
- `cycle.md` and the other files of the record directory except those this handoff names are not yours to read.
- Run focused test files, the view test files that drive what you change one at a time, the size and quality checks and `python -B .the-way/elements/common/foundation_check.py`. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The computer is shared with other work of the human.

## What to read

Foundation entries, each whole, by identifier (`foundations/decisions.md`): D-04, D-40, D-288, D-395, D-407, D-482. Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, `guidelines/styleguide-browser-view.md`, its rules „Hints of the tutorial”, „The window of a rule and of a rule group” and „Focus does not fall to the page” among them. Where your reading tool caps a page, read the following pages.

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
