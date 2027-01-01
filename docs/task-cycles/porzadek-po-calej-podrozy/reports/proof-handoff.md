# Handoff: proof

The person who requested this cycle has delegated intermediate choices to the orchestrator.

- You make no code change. Give the proof of "A rebuild of the simulation" in .claude/skills/loop2-balance/SKILL.md (read that section and what it needs): every reference program by sweep, seeds 1-500, on the base and on the change, the files compared with cmp.
- Task worktree: .runs/worktrees/porzadek-po-calej-podrozy
- Base: 99facb88304c40e60d2d9b2017e404be195c6f6a. The change: not ready yet. Do the base side now, save a script that runs one side, then return with status "base done"; the orchestrator resumes you with the head commit.
- Your directory for working copies: .runs/proof/ of the task worktree; the base checkout in .runs/proof/base (git worktree, submodule, npm ci). Keep the result files in .runs/proof-out/ of the task worktree. Remove your checkouts before you return, keep .runs/proof-out/.
- Memory and heavy commands: at least 5 GB free before every build or run; npm ci and the sweeps always in the background through the shared queue: python .runs/heavy/heavy.py -- <command>; at most 2 processes; wait with a loop, never a fixed sleep. Run no tests.
- Report path: .runs/worktrees/porzadek-po-calej-podrozy/.runs/task-cycles/porzadek-po-calej-podrozy/reports/proof-report.md (input of task-cycle/remarks_check.py, so write it as a file). It holds the commands with exit codes, and sections **Unread material**, **Searches not found or unclear** and the working copies.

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
