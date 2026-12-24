# Handoff — the return step

You take the return step of a task cycle of the-way. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (work from its root, and only in it): `.runs/worktrees/skutki-w-walce-i-czary`, branch `task/skutki-w-walce-i-czary` at d2d1184b, with `node_modules` installed. Commit on this branch, by path; push nothing.
- Method: `.the-way/task-cycle/skill/return_step.md`, read whole, with `.the-way/task-cycle/change/SKILL.md`. An entry of the foundation you write or change, through the product's project skill of that element (`.claude/skills/the-way-record-*`, `the-way-update-part-map`), read as files.
- The change: `git diff a433af13 d2d1184b` (a433af13 holds another task's commits and `main`; they are not this change).
- Frozen task, read what you need: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md` (its *Settlements to record*). Plan: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/plan.md`.
- Start from what is already known: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/review-whole-report.md`, section "Verification lines that say no test holds what a test now holds" (15 entries), and the notes under it on D-497 ("each of the five branches" with six listed) and D-144 ("three spells of combat", its *Verification*). Report 14, `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/executor-14-report.md`, and `fix-report.md` name further places. Verify each against the tests before you write it.
- Run `python -B .the-way/elements/common/foundation_check.py`. Focused test files only; never the full gate or `progression`.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/return-report.md`, written as a file.
- Your directory for working copies: `.runs/return/`.

## Working copies (copied word for word)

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
