# Handoff — review of the whole change

## Delegation
The person who requested this cycle delegated intermediate choices to the orchestrator. Questions go back to the orchestrator, never to a human.

## Working copies (word for word from the cycle's skill)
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

Your directory: `.runs/review-whole/`.

## What you do
The review of the whole change by `review-change`. Method: `.the-way/task-cycle/review/SKILL.md`, read whole. No skill is callable; read files.

- Worktree (work from its root): `<task worktree>/`, branch `task/balans-raz-na-projekt`.
- Range to review: `03cca193d85759c23aee4541970af6eb86e33ea5..eff7702e`.
- Frozen task, read whole: `.runs/task-cycles/balans-raz-na-projekt/task.md`
- No spec, no plan, no slices: one author without a plan.
- The author's report: `.runs/task-cycles/balans-raz-na-projekt/reports/author-report.md`
- Report path: `.runs/task-cycles/balans-raz-na-projekt/reports/review-whole-report.md`. The report file is the input of the cycle's scripts, so writing it is required. Other files of the record directory are not yours to read.
- Two questions at start: trust boundary no, irreversible operation no.
- Select your own foundation entries and guidelines by the parts of the change.

## Notes on running
Read-only. Another full measurement is running on this computer in another worktree: never run a measurement of all maps or `--full` over all maps, keep any run small (early maps, `--jobs 2`), do not touch `.runs/worktrees/trudniejsza-martwa-strefa`. Check at least 5 GB memory is free before tests or builds; larger test packs go in the background through `python .runs/heavy/heavy.py -- <command>`. Do not run the full gate; CI is the gate. Dependencies are installed.
