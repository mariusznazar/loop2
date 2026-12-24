# Handoff — review of the merge of `main`

You are the reviewer of the reconciliation with the target branch in a the-way task cycle, a fresh agent that made none of the change. Your questions go to the orchestrator.

- Worktree (work from its root, read-only for the product: you change and commit nothing): `the task worktree`, branch `task/zaklinanie`, head `12991df4`. `the main checkout` outside it is another checkout, which you only read.
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the reconciliation with the target branch. Read it whole, and a file it names only when its step comes.
- What to review: the merge commit `bd0f32aa` (parents: the reviewed branch at `4193e145` and `origin/main` at `7f8cd661`, pull requests 250, 252, 255, 257 and 258) with the resolutions of its two conflicts, and the commits `bd0f32aa..12991df4`. The question: do the two sides still hold together. The entries of the foundation the merge brought in are those of `git diff 6f6a61a5 7f8cd661 -- foundations/`; select those that bear on the parts this task touches (scene movements and things of actions, D-720 and `scene-picture-coverage`; the row „Teraz” after a fight; the effects at the end of a gathering; the landscapes of maps where they touch the body's step or the run screen).
- The frozen task: `.runs/task-cycles/zaklinanie/task.md`. The report of the merge: `.runs/task-cycles/zaklinanie/reports/merge-report.md`; it says the invariant was edited without the skill of invariants read.
- Decisions behind the merge, not your scope to reopen: the four „Zaklnij” share the movement and the held thing of „Otul” (the human's comment on pull request 253, point 8, https://github.com/mariusznazar/loop2/pull/253#issuecomment-8026743059, and the day advisor, who answers this session's questions); this task now merges before task 11, so D-71 carries the sentences on worn clothing and loot.
- Report: `.runs/task-cycles/zaklinanie/reports/review-merge-report.md`, its first line `PASS <sha>`, `FAIL <sha>` or `questions`, with **Unread material** and **Searches not found or unclear**. That file is the input of the cycle's scripts, so write it. Return to me only that first line, one line of checks and the path.
- Your directory for working copies: `.runs/review-merge/`. Of the record directory, read only the files this handoff names.
- Before any test or build at least 5 GB of memory free; at most 2 test processes; never `npm test` whole; `tests/quality` and larger batches go through `python .runs/heavy/heavy.py -- <command>` in the background. No full `progression` measurement.

## Working copies (word for word from the cycle's skill)

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."
