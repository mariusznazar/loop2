# Handoff: the return step

You are the one author, resumed. Read whole `.the-way/task-cycle/skill/return_step.md`; where you write an entry, `.the-way/task-cycle/skill/foundation_step.md` too. Your method stays `.the-way/task-cycle/change/SKILL.md`.

- Worktree: `the task's worktree`, head `f55013912`, base `090605bd1`.
- Task: `.runs/task-cycles/czynnosc-nie-do-polowy/task.md`. New decisions from D-1070 up.
- Do not merge `main`; the orchestrator does.
- The review of the fix passed with one Minor finding (the guideline's sentence on `resourceTargets`); it is not to be fixed, it goes to the request's list.
- The limits of this computer in your first handoff still hold. Your directory for working copies: `.runs/author/`.
- Report: `.runs/task-cycles/czynnosc-nie-do-polowy/reports/author-return-report.md`, with the sections of `return_step.md` and those of your earlier reports.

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

## Return
Status, commits, one line of check results, the report's path.
