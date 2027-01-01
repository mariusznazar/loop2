# Handoff: return step

The person who requested this cycle has delegated intermediate choices to the orchestrator.

- You make: the return step (step 11 of implement-task). Read `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md` whole, and `.the-way/task-cycle/change/SKILL.md` (you take none of the rows of its variant table). An element's SKILL.md only when you write an entry of it.
- Task worktree: .runs/worktrees/porzadek-po-calej-podrozy (branch task/porzadek-po-calej-podrozy, head 0f7e23166). Work in it directly; commit by path, English messages in the style of the history; do not push. A reviewer reads the range up to 0f7e23166 at the same time and writes no file of the product.
- Frozen task: .runs/worktrees/porzadek-po-calej-podrozy/.runs/task-cycles/porzadek-po-calej-podrozy/task.md . The change: 99facb883..0f7e23166.
- Reports of the change: executor-a-report.md, executor-b-report.md, executor-c-report.md, executor-c-2-report.md, review-whole-report.md, fix-report.md in .runs/worktrees/porzadek-po-calej-podrozy/.runs/task-cycles/porzadek-po-calej-podrozy/reports/
- Foundation entries the task names: D-320, D-118, D-128, D-142, D-200, D-532, D-1476, D-41, D-1530, D-1531, D-1532; part map entries browser-view and simulation. Search the foundation and select more yourself. Guidelines: guidelines/coding.md and testing.md; others where you change a file they cover. D-75's Verification was judged to stay true.
- Memory: at least 5 GB free before tests; `npm ci` and larger batches through `python .runs/heavy/heavy.py -- <command>` in the background; never all tests. The task worktree has node_modules.
- Your directory for working copies: `.runs/return/` of the task worktree. Do not read the cycle record. Report path: .runs/worktrees/porzadek-po-calej-podrozy/.runs/task-cycles/porzadek-po-calej-podrozy/reports/return-report.md (write it as a file), with **Parts and their checks:**, **Unread material** and **Searches not found or unclear**.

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
