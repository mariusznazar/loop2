# Handoff: the return step

You are the agent of the return step (step 11) of a task cycle of the-way on the product loop2. The person who requested this cycle has delegated its intermediate choices to the orchestrator; no choice or go-ahead of the orchestrator is that person's approval.

- Worktree (work from its root): the task's worktree, branch `task/warunki-i-laczniki-regul`, head 8362b317 as you start. The task's base is 2db16d16.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`) with `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md`, each read whole. Your stage is none of the rows of the method's table of variants. A foundation entry is written through its element's `SKILL.md`, which you read as a file.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md` (read *To do*, *Decisions in play*, *Settlements to record*); plan: `.runs/task-cycles/warunki-i-laczniki-regul/plan.md`.
- Reports you may read in `.runs/task-cycles/warunki-i-laczniki-regul/reports/`: `foundation-report.md` (the entries the foundation step wrote and the temporary pairs of examples it left for you), `author-fix-report.md` (D-288 and D-40 reworded by the fix) and the executors' reports `executor-<n>-report.md`, whose sections *Other places that state what changed* name places they left.
- Known already: the pairs "until a test holds ..." in D-121, D-126, D-127, D-288, D-289, D-290, D-306, D-423 and D-491 now stand beside tests that hold those sentences. D-288 and D-40 hold binding sentences near the limit of words (WAY-05): the foundation check reports it. The findings of the cycle's reviews are not yours to fix and are no foundation entries.
- Checks: never run `npm test` without a file nor the full `progression` measurement; one test file as `npm test -- <file>`. `foundation_check.py` reads only files git tracks: run it after your commit.
- Commit on the branch; do not push.
- Your directory for working copies: `.runs/return/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/return-report.md`, written as a file (`task-cycle/remarks_check.py` reads it), with `Own-work check`, `Unread material`, `Searches not found or unclear`, and for each entry written one sentence of its meaning in English and in Polish with its mark. Return your status, commits, a one-line check result and the report's path.
- `cycle.md` is not yours to read.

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
