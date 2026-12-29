# Handoff — review of the whole change (review-change)

## Delegation
The person who requested this cycle delegated intermediate choices to the orchestrator. Ask the orchestrator in your return; do not ask a human. You are read-only on the tracked files; you made none of this change.

## What you review
- Worktree (your working root): `the worktree of the task`, branch `task/latarenka-na-uzycia`.
- Range: `f3b324a5b..136db5b10` (the whole change; one author, no spec, no plan, no slices).
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the whole change. Read it whole; read what it names when the step comes.
- Frozen task: `.runs/task-cycles/latarenka-na-uzycia/task.md` (read whole), its acceptance criteria and *Settlements to record* included.
- Author's report: `.runs/task-cycles/latarenka-na-uzycia/reports/author-report.md`.
- You select your own foundation and guidelines by the parts of the change.
- Answers of the start: trust boundary **yes** — readers of saved games (`src/browser/sim/carried-*.ts`, `saved-game.ts`) take in data from outside: check crafted input there. Irreversible operation: no.

## Resource rules (shared computer; binding)
Before every test run or build check at least 5 GB of free memory. Tests in 2 processes. Wait with a loop or the notification, never a fixed sleep. `tests/quality`, `npm ci` and larger batches of tests only in the background through `python .runs/heavy/heavy.py of the main checkout -- <command>`. A deliberate breaking of code as a probe runs only with the test meant to catch it, on a copy in your directory, never in the worktree's tracked files. Do not run the full gate (`npm test`); CI on the request does. One browser at a time, headless, at least 6 GB free.

## Working copies
Your directory: `.runs/review-whole/`.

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

## Records not yours
`cycle.md` and the other files of `.runs/task-cycles/latarenka-na-uzycia/` besides `task.md`, the author's report and this handoff are not yours to read.

## Report
Write your full report to `.runs/task-cycles/latarenka-na-uzycia/reports/review-whole-report.md` (input of the cycle's scripts, `task-cycle/remarks_check.py` reads it, so writing that file is required). Return only the first line (`PASS <sha>` / `FAIL <sha>` / `questions`), a one-line check result and the report path.
