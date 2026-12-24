# Handoff: review of the whole change „ruchy pozostałych czynności”

The person who requested this cycle delegated intermediate choices to the orchestrator.

- Worktree: `the task's worktree`, branch `task/ruchy-pozostalych-czynnosci`. You made none of the change and you change no tracked file. Every other worktree: read only.
- Method: `.the-way/task-cycle/review/SKILL.md` (review of the whole change).
- Range: `b6d9a9f5..ec174e92`. `origin/main` has moved since; its merge comes after your review.
- Frozen task, read whole: `.runs/task-cycles/ruchy-pozostalych-czynnosci/task.md` (Polish). Spec, plan: none; one author.
- Author's reports, under `.runs/task-cycles/ruchy-pozostalych-czynnosci/reports/`: `author-report.md`, `author-look-report.md`, `author-look-2-report.md`. Looks without names by agents that did not make the movements: `blind-look-report.md` (all 21, before the fixes), `blind-look-2-report.md` (ten changed, before the last commit).
- You select the foundation and guidelines yourself, by the parts of the change.
- Trust boundary: yes — `assets/sprites/**` is a trust boundary of browser-view; check crafted input there (each new file is a plain picture of the game's own).
- Irreversible operation: none. New decision numbers allowed: D-870 to D-889.
- Another cycle (the fight blow by blow) has copied the movement „Załóż” and the belt, bandage and poultice pictures from this branch.
- Acceptance criteria of the task that are met in the request's text (recordings, both looks without names, the question of walking in place) are written by the orchestrator after your review; judge the code, the data, the tests and the foundation entries, and what a criterion asks of them.
- Your directory for working copies: `.runs/review-whole-2/`. Report: `reports/review-whole-2-report.md` (input of the cycle's script, so write the file).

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

## The computer — binding

Memory is nearly full: check at least 5 GB free before any test or build; tests in at most 2 processes; larger sets and `tests/quality` in the background through `python .runs/heavy/heavy.py -- <command>`; never the full gate. Do not stop any process you did not start; find a process of yours by its command line, never by a pattern of a port.

## Added — binding, overrides the paragraph above where they differ

- Run no `rm` and no `rmdir`, on anything. Where a command needs an empty directory, `git clone` goes into an existing empty one. A worktree you made goes with `git worktree remove --force` alone; anything else you leave under your directory and name in the report as a remainder.
- Write every path literally in the command, never through a shell variable.
- A process of your own is stopped by its number, after you have checked by its name and command line that it is yours.
- An earlier reviewer of this change was stopped before it wrote a report; its files under `.runs/review-whole/` are not yours to use or remove.
