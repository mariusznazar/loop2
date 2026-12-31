# Handoff: review of the whole change

You review the code of one change of a task cycle of the-way, which you did not make. The user delegated intermediate choices to the cycle's orchestrator; no answer of the orchestrator is the user's approval.

## Where and how

- Worktree (run everything from its root): ``, branch `task/reguly-bez-skakania`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole. The stage: review of the whole change. Read-only on the change.
- Range: `fb2698582..b923f0676`.
- Frozen task (read whole): `.runs/task-cycles/reguly-bez-skakania/task.md`. No spec, no plan, one author, no slices. No move of the pin.
- Author's report: `.runs/task-cycles/reguly-bez-skakania/reports/author-report.md` (and the raw data `author-heights-before.json`, `author-heights-after.json` beside it).
- Trust boundary: no. Irreversible operation: no.
- Select your own foundation and guidelines by the parts of the change. The author read `guidelines/styleguide-browser-view.md` only in part (lines 1201–1375 not whole): read that file whole and judge those lines too.
- Report file: `.runs/task-cycles/reguly-bez-skakania/reports/review-whole-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). Do not read `cycle.md` or other files of the record directory that this handoff does not name.
- Your directory for working copies: `.runs/review-whole/`.
- The mockups the task names are at `the directory of the mockups in the author's private notes`; the after screenshots are linked in the author's report (repository `mariusznazar/screenshots`, `gh api` reads them).

## Checks

The full gate (`npm test`) is not yours to run: CI runs it on the request's last head, and the orchestrator waits for it. That holds back from you: the whole of `tests/quality`, `tests/browser`, `tests/sim` and `tests/view` as one run. Run the focused checks your method calls for, on the files of the change.

## Rules of this computer (the user's, binding; other sessions run beside you)

- Before every test run and every build check that at least 5 GB of memory is free.
- Run tests in 2 processes. Wait with a loop or the harness's notification, never a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- A trial break of the code runs only with the test that is to detect it.
- At most one browser at a time, only with at least 6 GB of memory free, headless.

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
