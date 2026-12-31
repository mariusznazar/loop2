# Handoff: review of the return step and of the merge with main

You review two ranges of one change of a task cycle of the-way, which you did not make. Method: read `.the-way/task-cycle/review/SKILL.md` whole. Read-only. One reviewer for both, to save the user's time; give one report with a section for each.

- Worktree (run everything from its root): ``, branch `task/reguly-bez-skakania`.
- Range 1, the return step: `96c0f3845..ad7c7b666`, against the frozen task `.runs/task-cycles/reguly-bez-skakania/task.md` and the entries it writes or corrects; its report: `reports/return-report.md` in that directory.
- Range 2, the merge of the target branch `main` (pull requests 321 to 325): the merge commit `c0f7e263c`, second parent `origin/main`. Ask whether the two sides still hold together. Shared files: `foundations/decisions.md`, `guidelines/styleguide-browser-view.md`, `src/browser/view/rule-row.tsx`; `main` also adds a phone tab for the map drawing, maps and things with names that the browser test of the row heights reads from the data. Foundation entries brought by the merge that bear on the screen of a map run: D-276, D-1420, and D-691 for the browser tests. Run the affected checks: `tests/browser/rule-row-heights.test.mjs`, `tests/browser/screen-layout.test.mjs`, and the files of `tests/view` that concern the program, its rules and the run screen on a phone; also `python -B .the-way/elements/common/foundation_check.py`.
- Trust boundary: no. Irreversible operation: no.
- Report file: `.runs/task-cycles/reguly-bez-skakania/reports/review-merge-report.md`, first line `PASS <sha>` or `FAIL <sha>`. It is the input of the cycle's scripts. Read no other files of the record directory than those named here. Your directory for working copies: `.runs/review-merge/`.
- `npm test` whole is not yours to run: CI runs it on the request.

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
