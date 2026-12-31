# Handoff: review of the return step — zasady-z-kafelka

The person who requested this cycle delegated its intermediate choices to the orchestrator. You made none of this change.

- Worktree (work only here, run everything from its root): `the task's worktree`
- Method: `.the-way/task-cycle/review/SKILL.md` — read it whole; a file it names only when its step comes. Your stage is the review of the return step.
- Range: `74547aedb..73dd123c6`: corrections of *Verification* of D-58 and D-120 in `foundations/decisions.md`.
- Frozen task: `.runs/task-cycles/zasady-z-kafelka/task.md` (*Settlements to record*, *Questions to settle*). The return step's report: `reports/author-return-report.md` in the same directory.
- Foundation: D-58 and D-120; the rest as your method selects for these two entries. Guidelines: none beyond what your method names for an entry of the foundation.
- Directory for your working copies: `.runs/review-return/`
- Report path: `reports/review-return-report.md` in the record directory. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, save those named here.
- The full gate runs in CI. Before any test run check that at least 5 GB of memory is free; tests in 2 processes; wait with a loop, never a fixed sleep; larger batches go in the background through `python .runs/heavy/heavy.py -- <command>`.

## Working copies (word for word from the skill)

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
