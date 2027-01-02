# Handoff — the return step

The user delegated intermediate choices to the orchestrator; return questions to it, never to a human.

- Worktree: the worktree of the task (branch task/balans-projektu-6). Work from its root.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`. Your stage is the return step of a planned change, not one of its variants: read whole `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md`, and the `SKILL.md` of an element, at the path the foundation step gives, when you write an entry of it.
- `cycle.md` and the other files of the record directory not named here are not yours to read.
- The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Commit by path; commit messages in English.
- Rules for running things: at least 5 GB of memory free before any test or build; tests in 2 processes at most; wait for a result with a loop, not a fixed sleep; `tests/quality`, `npm ci` and larger batches in the background through `python .runs/heavy/heavy.py -- <command>`; a probe that breaks code runs only the test meant to catch it; never the whole test set nor the whole of `tests/sim` or `tests/view`; `progression` never on this computer.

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

- Range of the change: base 3b3b8d345, head 7be0d092c; the task's own change is `git diff fceb1d1d4..7be0d092c` (the merges of origin/main brought project 7 and tests; not yours).
- Frozen task, read whole: `.runs/task-cycles/balans-projektu-6/task.md`. Reports you may read, in `reports/`: `foundation-report.md`, `executor-1-report.md` to `executor-5-report.md`, `review-whole-report.md`, `fix-1-report.md`.
- Foundation entries the task names: D-980, D-1030, D-449, D-448, D-438, D-488, D-982, D-429, D-1023, D-64, D-1003. The change writes D-980, D-1030, D-449, D-448.
- Choices of the cycle that may bind after the merge, from the record (judge them by the return step's rules): (a) the day's advisor, for the human and not confirmed by them, decided to change no number after four thresholds of point 8 were crossed: pemmican makes Las — młodnik and Zbocze — hala not harder than their openers; work at the camp grows practice 2-44 times faster than the fastest loop (measured with material given without end); food at the camp passes 3 fed only by a loop that stops after 22-48 h (3.37 in the first day, 1.18 over 72 h); with a backpack of 17-19 places Zbocze is not harder than Las — głębiej. (b) Plan choices that concern only the probes bind nothing.
- Found outside the task's scope and not to be corrected: on Zbocze — chata the soup alone is nearly enough, against D-1350.
- Commit your change, if any, by path. Report the parts and their checks as the return step gives.
- Report path: `.runs/task-cycles/balans-projektu-6/reports/return-report.md`
- Working copies: directory `.runs/return/`.
