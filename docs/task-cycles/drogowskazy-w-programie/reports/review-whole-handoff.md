# Handoff — review of the whole change

The person who requested this cycle has delegated intermediate choices to the orchestrator. No answer here is that person's approval.

## Your stage

- Method: `.the-way/task-cycle/review/SKILL.md`. Read it whole; a file it names only when its step comes.
- Boundary: review only, read-only. You made none of this change.
- Worktree: `.`, branch `task/drogowskazy-w-programie`.
- Range: from the task's base `4cd1e2ac5` to the head `ef2ada77f`. The range holds two merges of `main` (`816db6d8f`, `ef2ada77f`) whose content is not this task's: the task's own change is `git diff origin/main...ef2ada77f`. Check the resolution of the merge conflicts too (`git show --remerge-diff <merge>`) and whether the two sides still hold together: `main` brought, among other things, saved-game version 53 and a journey that goes on in the background.
- Directory for working copies: `.runs/review-whole/`.
- Report file: `.runs/task-cycles/drogowskazy-w-programie/reports/review-whole-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Read: the frozen task whole, `.runs/task-cycles/drogowskazy-w-programie/task.md` (it was amended while the change was made: item 10, question 6, settlement row 9), and the author's report, `.runs/task-cycles/drogowskazy-w-programie/reports/author-report.md`. Select your own foundation entries and guidelines by the parts of the change. `cycle.md` and the other files of the record directory are not yours to read.
- No plan and no spec: one author made the whole change.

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

## Answers of the start of the cycle

- Trust boundary: **yes** — the load of a saved game and the check of a program (`src/browser/sim/saved-game.ts`, `program-check.ts`, `carried-*.ts`). Check crafted input at that boundary.
- Irreversible operation: no.
- Saved-game version is 54 by the requester's instruction (`main` holds 53; two later tasks take 55 and 56). New decisions are D-1575 to D-1579 of the pool D-1575–D-1594.
- The public repository holds no path to a private note and no absolute path of the author's computer, commit messages included.

## Gaps the author left, for you to judge

- The author read `guidelines/styleguide-browser-view.md` only in three sections and after the view change, and of the invariants only the statements. Judge the change against them yourself.
- The author's report names choices that depart from the task's settlement table (rows 1, 3, 8 in other entries for the word limit), and that „Odległość od obozu” and „Najdalej w tej podróży” are not checked against each other for a contradiction.
- Most new tests were not seen failing first.

## Checks

- The whole `tests/sim`, `tests/view` and the gate `npm test` are **not** yours to run on this computer: CI runs them. Run 53143325297 of `tests.yml` on `ef2ada77f` passed (parts 1 to 4). Focused test files you may run: before each, at least 5 GB of memory free, 2 processes (`--test-concurrency=2`), wait with a loop, not a fixed sleep; `tests/quality`, `npm ci` and larger batches in the background through `python .runs/heavy/heavy.py -- <command>`. Break code on purpose only together with the test that should catch it. The same holds for any subagent you start.
- A browser, if you need one: one at a time, headless, at least 6 GB free.
