# Handoff: fix of the review's findings

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your answer is never that person's approval.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md` (make-change), variant: "the fix of a review's findings". Read it whole.
- Findings file: `reports/review-whole-findings.md`, that is `.runs/task-cycles/testy-po-przegladzie/reports/review-whole-findings.md`. Fix each, or answer with evidence one you hold wrong.
- The reviewed head is 776a52327. After it main was merged (2522ec93d, main 4fe09c524, PRs 297 and 298): your range starts at 2522ec93d.
- Finding 4: audit each of the five scripts against the rules of its kind and set the status the tables' meaning gives (`do not copy` = fails a current project rule), or say in the guideline what still fails.
- Finding 5: each `decision:` line quotes a sentence the test checks, or goes.
- A second piece of work, in its own commit: the split of the gate into parts (`PARTS`, `NODE_SHARES` in `scripts/test.py`; the report of the agent that made it: `.runs/task-cycles/testy-po-przegladzie/reports/executor-16-report.md`, its scripts `executor-16-*.py` beside it, CI logs in `.runs/orch/ci/`) was weighed before main brought new test files (PRs 297 and 298, which also changed tests/view/icons.test.mjs; on the icons request one part of CI took almost 16 minutes). Recompute the parts for today's list of files (times of the newer runs may be read with `gh run list` and `gh run view --log`), and change only the split if the longest part comes out clearly above the others, aiming at about 8 to 9 minutes. No test is changed to make it faster. Report the expected time of each part with the arithmetic, or that more than a change of split would be needed.
- Guidelines: guidelines/coding.md, guidelines/testing.md, guidelines/coding-node-script.md, guidelines/coding-python-script.md, guidelines/coding-balance-instrument.md. Entries: node-script-rules, D-289, D-122, D-537, D-538, D-950, D-951.
- Trust boundary: scripts/kitchen-sink.mjs, scripts/local-start.mjs, scripts/audit_dependencies.py. Irreversible operation: none.
- Working copies directory: `.runs/fix/`
- Report: `.runs/task-cycles/testy-po-przegladzie/reports/fix-report.md`. That file is the input of the cycle's scripts.
- `cycle.md` and the other files of the record directory are not yours to read unless named here.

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

## Limits of this computer (the user's words bind every agent)

Several sessions work on this computer at once.
- Before every test run or build, check that at least 5 GB of memory is free.
- Tests always run in 2 processes. Never use `--free 10` and never 6 processes.
- Run single test files first. Every larger batch of tests, `tests/quality`, `npm ci` and every longer
  measurement goes in the background through the shared queue:
  `python .runs/heavy/heavy.py of the main checkout -- <command>`
- Wait for a background result with a loop that checks for it, never with one fixed sleep.
- Never run the full gate (`npm test` with no file) on this computer; CI on the request is the gate.
- At most one browser at a time, only with at least 6 GB free, headless.
