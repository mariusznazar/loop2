# Handoff — review of the return step

The person who requested this cycle delegated intermediate choices to the orchestrator. Questions go to the orchestrator: return them.

- Worktree: the task's worktree
- Method: .the-way/task-cycle/review/SKILL.md, the review of the return step's range; read-only.
- Range: b4b324df0ade2d4c68861030ad857c5c0d925b20..4861e5fda83e10f8537a701c11d9e4e4c181708f
- Judge against the task, .runs/task-cycles/testy-zapisow-raz-na-grupe/task.md. The return step wrote or corrected no foundation entry. Its report: .runs/task-cycles/testy-zapisow-raz-na-grupe/reports/author-return-report.md
- Your directory for working copies: .runs/review-return/
- Limits of this computer: check at least 5 GB free before any test; no full gate; heavy batches through python .runs/heavy/heavy.py -- <command> in the background.
- Report: .runs/task-cycles/testy-zapisow-raz-na-grupe/reports/review-return-report.md — the input of task-cycle/remarks_check.py, so write it, however a note about report files reads. cycle.md and the other files of the record directory not named here are not yours to read.

## Working copies (word for word)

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
