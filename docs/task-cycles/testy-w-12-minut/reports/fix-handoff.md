# Handoff: fix of the review's findings

- Worktree: the task's worktree , branch `task/testy-w-12-minut`, reviewed head `f4f7dc1fb`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the fix of a review's findings"
- Findings file: `reports/review-whole-findings.md` (in `.runs/task-cycles/testy-w-12-minut/`)
- Frozen task: `.runs/task-cycles/testy-w-12-minut/task.md`
- Report: `.runs/task-cycles/testy-w-12-minut/reports/fix-report.md`. Write it as a file: the cycle's scripts read it.
- Your directory for working copies: `.runs/author/`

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
- A new decision, if one is needed, takes a number from D-1670 to D-1674.
- Before every run of tests or build, check that at least 5 GB of memory is free. Run tests in 2 processes (`LOOP2_INVARIANT_PROCESSES=2`, `node --test --test-concurrency=2`). Wait for a result with a loop that checks for it, not with a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- A break of the code made on trial runs only with the test that is to catch it.
- Never run the whole suite or the whole directories `tests/sim` or `tests/view` on this computer. GitHub runs the whole suite. When you need it before the request, push your head to `git push origin HEAD:refs/heads/task/testy-w-12-minut-run-<n>`, run `gh workflow run tests.yml -R mariusznazar/loop2 --ref task/testy-w-12-minut-run-<n>`, read the result, then delete that branch with `git push origin --delete task/testy-w-12-minut-run-<n>`. Never push the task branch itself.
- A browser, if any, one at a time, headless, with at least 6 GB free.


## Not a finding, but needed for the request

The reviewer could not take `reports/planted-breaks-compared.txt` as proof that the old and the new test name the same fields: each of its rows ends with `same False`, it compares only the version and the number of fields as printed, and the script that wrote it is not kept. Your table claims a script compared the names. Say in your report what that `same False` stands for, and give evidence of the equality of the named fields and version for each row of your table from the outputs you have, or by running again what is needed; keep the comparing script and its output in `reports/`. Where the claim does not hold for a row, say so. Where your fix of Minor 1 changes the walk of the journey test, say which rows of the table still stand and run again those it may change. Give the table of the request anew, in Polish, if anything in it changes.

A CI run of the head is not yours to order: the orchestrator orders the two acceptance runs after this fix.
