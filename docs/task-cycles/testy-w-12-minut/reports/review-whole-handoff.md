# Handoff: review of the whole change

The person who requested this cycle has delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree: the task's worktree , branch `task/testy-w-12-minut`
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the whole change. You made none of it. Read-only.
- Range: `0b3b7d76ac4961565c9df1e25c9db88b503f5a52..f4f7dc1fb` (the task's base to the head). One author, no plan, no slices.
- Frozen task (read whole): `.runs/task-cycles/testy-w-12-minut/task.md`. Spec: none. Plan: none.
- The author's reports: `.runs/task-cycles/testy-w-12-minut/reports/author-report.md` and `.runs/task-cycles/testy-w-12-minut/reports/author-report-flaky.md` (the second replaces point 1 of the first report's findings outside the scope). Its evidence lies beside them in `.runs/task-cycles/testy-w-12-minut/reports/`.
- Runs of all tests on GitHub on the head `f4f7dc1fb`: 53220530482 passed; 53220520126 failed in part 1 on the backup notice test the second report explains. The two acceptance runs on the final state are ordered after this review.
- Trust boundary: yes — `scripts/local-start.mjs` is a trust boundary of build-tools; check crafted input at it. Irreversible operation: none.
- Report: `.runs/task-cycles/testy-w-12-minut/reports/review-whole-report.md`. The report file is the input of the cycle's scripts, so write it as a file.
- Your directory for working copies: `.runs/review-whole/`
- `cycle.md` and the other files of the record directory are not yours to read, save those named here.
- Select your own foundation and guidelines by the parts of the change.

## Working copies (word for word from the cycle)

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

## Limits of this run (from the person who started the cycle; they bind you and any process you start)

- Never dispatch a subagent.
- Do not touch `balance/`, `tests/balance/`, `tests/sim/reference-programs.mjs` or the numbers of the maps: another task changes them now. Nothing under `src/` changes in the commits; breaks of the reader are planted only to try the tests and are restored.
- - Before every run of tests or build, check that at least 5 GB of memory is free. Run tests in 2 processes (`LOOP2_INVARIANT_PROCESSES=2`, `node --test --test-concurrency=2`). Wait for a result with a loop that checks for it, not with a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- A break of the code made on trial runs only with the test that is to catch it.
- Never run the whole suite or the whole directories `tests/sim` or `tests/view` on this computer. GitHub runs the whole suite. When you need it before the request, push your head to `git push origin HEAD:refs/heads/task/testy-w-12-minut-run-<n>`, run `gh workflow run tests.yml -R mariusznazar/loop2 --ref task/testy-w-12-minut-run-<n>`, read the result, then delete that branch with `git push origin --delete task/testy-w-12-minut-run-<n>`. Never push the task branch itself.
- A browser, if any, one at a time, headless, with at least 6 GB free.


The whole suite is held back from you by these limits: GitHub runs it, ordered by the orchestrator on the final state, and the runs above already cover the head you review.
