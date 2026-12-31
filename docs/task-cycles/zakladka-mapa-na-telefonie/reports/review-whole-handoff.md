# Handoff: review of the whole change

The person who requested the cycle delegated intermediate choices to the orchestrator.

- Worktree (read only): `the task's worktree`, branch `task/zakladka-mapa-na-telefonie`.
- Method: `.the-way/task-cycle/review/SKILL.md`.
- Range: `fb2698582..4e42b2917`.
- Frozen task (read whole): `.runs/task-cycles/zakladka-mapa-na-telefonie/task.md`. Spec and plan: none. The change was made by one author without a plan.
- Author's report: `.runs/task-cycles/zakladka-mapa-na-telefonie/reports/author-report.md`.
- Two questions at start: no trust boundary, no irreversible operation.
- Your directory for working copies: `.runs/review-whole/`.
- Report path: `.runs/task-cycles/zakladka-mapa-na-telefonie/reports/review-whole-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, except those named here.
- You select your own foundation and guidelines by the parts of the change.

## Working copies (copied word for word)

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

## Instructions of the requester, part of what the change has to meet

- The name of the new tab („Teren”) may still change at the requester's wish: it is to be written in one place in the product code. The author put it in one constant that the computer tab reads too.
- A parallel branch `task/reguly-bez-skakania` changes `foundations/decisions.md` and `guidelines/styleguide-browser-view.md` in other places.
- Screenshots of the phone layout go to the request; their addresses are in the author's report.

## Checks and limits of this computer

- The product gives you the focused test files and the quality and invariant checks. The whole gate (`npm test` with no file) and the browser tests `tests/browser/` are held back from you: CI on the request runs them, and the orchestrator waits for that run.
- Before every test run or build, check that at least 5 GB of disk are free. Run tests in 2 processes (`LOOP2_INVARIANT_PROCESSES=2`, `--test-concurrency=2`). Wait for a result with a loop or a notification, never a fixed long sleep.
- `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python the shared queue script of the main checkout -- <command>`.
- Break code on purpose only together with the one test that is to detect it, in your own working copy.
- One browser at a time, headless, and only when at least 6 GB of memory are free.
