# Handoff — the fix of the red CI run of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`).

## What you make
- The fix of a red gate: `make-change`, variant "the fix of a review's findings": read `.the-way/task-cycle/change/SKILL.md` whole and `.the-way/task-cycle/change/fix.md` whole. The findings file (the errors of the red CI run): `.runs/task-cycles/czary-maga/reports/fix-ci-findings.md` (full path `.runs/task-cycles/czary-maga/reports/fix-ci-findings.md`). Read it whole.
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of the fix: `fe0d4a4fc488eebb3cfa9b137e500d6e7e14dd88`** — confirm it with `git rev-parse HEAD` (it is the pushed head of the request https://github.com/mariusznazar/loop2/pull/191; do not rewrite history; never force-push; do not push: the orchestrator pushes). Pinned the-way: its `.the-way` (`45802dc2`). The worktree's `node_modules` is a directory junction to the main checkout's; never remove it recursively.
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`test: :white_check_mark: ...`). Commit before you return. Do the work yourself; dispatch no subagent.
- Report: `.runs/task-cycles/czary-maga/reports/fix-ci-report.md` (what `fix.md` gives: for each failing test how it is resolved; checks as command and exit code; the own-work check; **Unread material:** and **Searches not found or unclear:**, each or `none`). Return the status, the commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/fix-ci/`. `cycle.md` and other record files are not yours to read, except those this handoff names.

## What to do
1. Repair the 7 failing cases of the findings file by minimal edits of the same kind earlier slices made (the expected discovery of the first chill becomes „Wędruj” and „Otul” together, and what follows from it in the same test; no other assertion changes; the cause lies in the requirement: *To do* 9, row 15). Read each test whole before you change it (the three files are large: read the cases and the helpers they use).
2. **Find every other test that fails for the same cause or for another cause behind these**, since the gate stops at the first failing stage and the stages after the node tests did not run on the pushed head. For diagnosis you may run (the human's hold on the full gate is lifted, but the final gate stays the CI run on the request): every node test file one at a time (`node scripts/test-node-file.mjs <file>` after `npm run build`, over `tests/**/*.test.mjs`), the stage `python -B .the-way/gate/run_tests.py` (the Python tests in their directories, among them `tests/quality`: Prettier, Ruff, ESLint, the rule of size and the mutation-test selection; `tests/invariants`), `python -B .the-way/elements/common/foundation_check.py` and `python -B .the-way/instruction-files/check_instructions.py`. Do not run `npm test` itself and do not start a second copy of anything that runs; a command that may run longer than four minutes runs in the background and you wait in stretches of under four minutes. Repair each failure that is within the task's change by the smallest edit; a failure that already fails on the base `6ee55e7e` (check it in a worktree of that commit in your directory, with the `node_modules` junction, removed junction-first at the end) is not yours: report it. A failure that no source settles (a test the requirement contradicts) returns as `questions`.
3. Run the affected checks again after each repair; the report gives each with command and exit code.

## Working copies (word for word from the process)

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

## What you read
- The findings file; the tests it names; the frozen task `.runs/task-cycles/czary-maga/task.md` (*To do* 9 and row 15 of *Settlements to record*, only those); `guidelines/testing.md` and `guidelines/coding.md` whole; D-121 and D-143 whole in `foundations/decisions.md` (search `D-121`, `D-143`); the examples of the earlier repairs: `git show 32ea4a97 -- tests/sim/actions.test.mjs tests/sim/repertoire.test.mjs` and `git show c0dd2ea6`.
- Every test file you change, whole, before you change it.

## What you return
As `SKILL.md` section 6 and `fix.md` give. Name any failing test you could not repair and why.
