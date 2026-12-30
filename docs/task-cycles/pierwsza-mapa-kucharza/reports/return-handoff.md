# Handoff — the return step

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, head 66c7890bb. main is merged in (twice); the task's change is `git diff origin/main...HEAD`.
- Method: `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/change/SKILL.md`, the return step of a planned change.
- Task: `docs/task-cycles/pierwsza-mapa-kucharza/task.md` (its *Settlements to record* and *Foundation entries*); plan: `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; the foundation step's report: `docs/task-cycles/pierwsza-mapa-kucharza/reports/foundation-report.md`; the slices' reports `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-*-report.md`, their section on places that state what changed and on the foundation; the review of the whole change `docs/task-cycles/pierwsza-mapa-kucharza/reports/review-whole-report.md`, its "Declined to judge", and `docs/task-cycles/pierwsza-mapa-kucharza/reports/fix-whole-report.md` (the *Verification* fields were corrected there: do not redo them, check what else is stale).
- Known items named for this step: the recipe comes back at a later completion after „Odkrycia” were reset while D-1006 says "the first completion" (a test holds the behaviour: decide by the sources which text is wrong); D-306 may not list „Nakarm” among the actions that take from the backpack; D-302's panel sentence "Zmiana zeruje passę tego przejścia." stayed unchanged by choice; words the change uses in a new meaning (those fed, „wędrowcy”) for the glossary.
- Foundation entries are written only by following the skill files of `.the-way/elements/` (decisions, glossary, environment facts), read whole.
- Run `foundation_check.py` and `check_instructions.py`, and the tests of files you touch; commit by path; report `docs/task-cycles/pierwsza-mapa-kucharza/reports/return-report.md`, with **Parts and their checks:**. Do not read `cycle.md`.
- Return: status, commits, a one-line check result, report path.

## Working copies

Your directory for working copies is `.runs/return/`.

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

## Rules of this computer and this task (from the human)

- Before every run of tests or of a build, check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result in a loop that looks at it, never with a fixed sleep.
- `tests/quality`, `npm ci` and every larger batch of tests run in the background through the shared queue: `python <the shared queue's script> -- <command>`. This holds for your own subagents too.
- Break code on trial (to see a test fail) only while running the test that is to catch it, not a whole batch.
- Never run the full gate (`npm test`) on this computer; CI on the request is the gate.
- One browser at a time, headless, and only with at least 6 GB of memory free.
- New decisions of this task are numbered from D-1090.
- Do not use bare `git stash`. Commit by explicit paths, never `git add -A` or `git add .`. Commit messages are in English, in the form of the existing ones.
- Scripts that rewrite a file keep its line endings.
- Every file you read or edit lies under the worktree . Never edit anything under <main checkout>/src, /tests or /foundations: that is the main checkout.
- A Python test of tests/invariants run by itself needs `PYTHONPATH=tests/invariants` before the command.
- Do not run all of `tests/sim/*` or of `tests/view/*` locally: run only the test files your work changes and those the plan names in its Checks. The whole suite is counted on GitHub.
- That limit holds also when a search finds many test files naming what you changed: run the ones that test the changed behaviour, a dozen or so, not every file that mentions a word.
- main is merged into this branch (commit b242e9e3f): the plan was written before it, so line numbers and some facts have moved. The lantern is a tool of 20 uses with no minutes of burning and `burning-pieces.ts` is gone; `revealedBy` of an item may be a list; the saved game is at version 42; find code by identifier.
- Your report and every file of the record go under the worktree: docs/task-cycles/pierwsza-mapa-kucharza/ — never <main checkout>/.runs/.
