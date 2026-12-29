# Handoff — review of the whole change

The person who requested this cycle delegated intermediate choices to the orchestrator. You made none of this change.

- **Worktree (read only, from its root):** `the task's worktree`, branch `task/nowa-postac-sie-przedstawia`.
- **Method:** `.the-way/task-cycle/review/SKILL.md`. Read it whole.
- **Stage:** review of the whole change. Range `a763c37425c2256070c8657d685d91ee9dce588f..18dff0c49`. One author, no spec, no plan, no slices.
- **Frozen task (read whole):** `.runs/task-cycles/nowa-postac-sie-przedstawia/task.md`.
- **Author's report:** `.runs/task-cycles/nowa-postac-sie-przedstawia/reports/author-report.md`.
- **Your report:** `.runs/task-cycles/nowa-postac-sie-przedstawia/reports/review-whole-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Other files of the record directory are not yours to read.
- **Your directory for working copies:** `.runs/review-whole/`.
- **Trust boundary:** yes, as a precaution — the saved game's list of shown hints (`hints.shown`, `src/browser/sim/saved-game.ts`) accepts new values: check crafted input there and in any other boundary file the change touches. **Irreversible operation:** no.
- You select your own foundation and guidelines by the parts of the change.

## Running things on this computer (three sessions work at once; these bind)

- Before every test run and build check the free memory; at least 5 GB must be free.
- Tests run in 2 processes at most (`--test-concurrency=2`). Never `--free 10`, never 6 processes.
- Bigger batches of tests, `tests/quality`, `npm ci` and long builds go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. Wait with a loop that checks for the end, never a fixed sleep.
- Do not run the full gate (`npm test`) locally: CI on the request is the final gate.
- At most one browser, headless, only with at least 6 GB free.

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
