# Handoff: planner

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your answer is never that person's approval.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/plan/SKILL.md` (plan-task). Read it whole.
- Boundary: write `plan.md` and `plan-size.md` in `.runs/task-cycles/testy-po-przegladzie/`, make no slice, change no product file.
- Frozen task, read whole: `.runs/task-cycles/testy-po-przegladzie/task.md`
- Base: main e78eadf3c. No spec: no open design choice. No reserved choice.
- Trust boundary: yes — point 11 changes scripts/audit_dependencies.py, scripts/kitchen-sink.mjs and scripts/local-start.mjs, which the part map names. Irreversible operation: no.
- Working copies directory: `.runs/planner/`
- Report: `.runs/task-cycles/testy-po-przegladzie/reports/planner-report.md`. That file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it).
- `cycle.md` and the other files of the cycle's record directory are not yours to read.

## What the orchestrator adds to the task

- The task's line depends on another task (measuring maps on GitHub, branch task/pomiar-map-na-githubie, not merged yet). A day advisor lifted that dependency: start now, and make point 9 (at most 8 threads, D-483) the LAST slice, to be made on main with that other task merged in; if it is still not merged when the request is opened, it is made on today's main. Put point 9 in its own last slice, and no earlier slice may depend on it (point 8's sentence about what no test holds in D-483's *Verification* included: place it so that it stays true either way).
- Branch task/potrawy-kucharza (parallel) changes the simulation, the save tests and foundations/decisions.md; not merged.
- Invariant `balance-instrument-threads` rests on D-483; tests/balance/threads.test.mjs and balance/threads.mjs hold the thread number.
- A game defect found by breaking code in point 7: no test for it, no fix in `src/`; the executor reports it with how to reproduce it at once, and says whether it damages or loses a player's save.

## Selection to read and to name in the slices' *Read*

- Decisions: D-29, D-30, D-73, D-74, D-81, D-89, D-94, D-268, D-323, D-390, D-413, D-422, D-425, D-429, D-433, D-445, D-483, D-537, D-538 (add what a slice needs).
- Invariants: eslint-source-rules, ruff-source-rules, ruff-source-format, account-email-via-outsider, document-test-memory-limit, node-script-rules, python-script-rules, function-and-file-size, node-test-selection, focused-test-execution, gate-docker-start-waits-once, balance-instrument-threads, balance-instrument-file-writes, balance-instrument-repeatability.
- Glossary: unit test, integration test.
- Guidelines: guidelines/testing.md, guidelines/coding.md, guidelines/coding-node-script.md, guidelines/coding-python-script.md, guidelines/coding-balance-instrument.md (and another kind's file where a slice needs it).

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
