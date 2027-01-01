# Handoff: fix

The person who requested this cycle has delegated intermediate choices to the orchestrator.

- You make: the fix of a review's findings, by `.the-way/task-cycle/change/SKILL.md` (that variant), read from the task worktree.
- Task worktree: .runs/worktrees/porzadek-po-calej-podrozy (branch task/porzadek-po-calej-podrozy, head e5fa732af). Work in it directly; no other agent writes there. Commit by path, English messages in the style of the history. Do not push.
- Findings file: reports/review-whole-findings.md, that is .runs/worktrees/porzadek-po-calej-podrozy/.runs/task-cycles/porzadek-po-calej-podrozy/reports/review-whole-findings.md
- Frozen task: .runs/worktrees/porzadek-po-calej-podrozy/.runs/task-cycles/porzadek-po-calej-podrozy/task.md
- Guidelines to read whole: guidelines/coding.md, coding-browser-module.md, testing.md; for finding 1 guidelines/styleguide-browser-view.md (its header and the section of the screen of a map run, and the rules of writing it). Foundation entries: D-19, D-1100.
- Do not push; memory: at least 5 GB free before a build or tests; tests in 2 processes; `npm ci` and larger batches in the background through `python .runs/heavy/heavy.py -- <command>`; wait with a loop, never a fixed sleep; never run all tests or whole tests/sim or tests/view.
- Your directory for working copies: `.runs/fix/` of the task worktree. Do not read the cycle record. The task worktree has no node_modules; `npm ci` there is fine.
- Report path: .runs/worktrees/porzadek-po-calej-podrozy/.runs/task-cycles/porzadek-po-calej-podrozy/reports/fix-report.md (input of task-cycle/remarks_check.py, so write it as a file).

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
