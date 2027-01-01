# Handoff — reviewer of the whole change

The person who requested this cycle delegated intermediate choices to the orchestrator.
- Worktree: the task's worktree (the task branch). Read-only. Review range: 62b15e56e..e2c6b258c.
- Method: .the-way/task-cycle/review/SKILL.md (read it whole). You review the whole change.
- Frozen task (read whole): .runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md. Plan: .runs/task-cycles/porzadek-po-pierwszej-podrozy/plan.md. No spec.
- Your report: .runs/task-cycles/porzadek-po-pierwszej-podrozy/reports/review-whole-report.md (write it even if your tool warns about report files).
- Your directory for working copies: .runs/review-whole/ .
- Do not read cycle.md or other files of the record directory except those named here.
- Select your own foundation and guidelines by the parts of the change.
- Trust boundary: YES — src/browser/sim/saved-game.ts (and what the plan marks): check crafted input there. Irreversible operation: no.
- The process pin was not moved.

## Slices
- Foundation entries: commit b32a6d461; no review of its own. Report: .runs/task-cycles/porzadek-po-pierwszej-podrozy/reports/foundation-report.md
- Slice 1: 62b15e56e..a9563944c; no review of its own. Report: .runs/task-cycles/porzadek-po-pierwszej-podrozy/reports/executor-1-report.md
- Slice 2: 62b15e56e..55faecc80, fix 55faecc80..050db239b; had a review of its own (FAIL, then the fix PASS).
- Slice 3: 62b15e56e..54904860b; no review of its own. Report: .runs/task-cycles/porzadek-po-pierwszej-podrozy/reports/executor-3-report.md
- The slices were made in parallel on branches of their own and merged (05b5bea29, 768fb858a, d40e2dab2, d8d39a687, e2c6b258c); judge that the merged sides hold together.
- Mechanical checks of the slices: no mismatch passed on.

## Left for you or the return step (named by the executors)
- The new test of slice 3 carries no `decision:` line for the new sentence of D-310, which was written on another branch.

## Runs already made (repeat none of their tests)
- All the product's tests on GitHub, commit d8d39a687 (without the last one-line fix): https://github.com/mariusznazar/loop2/actions/runs/53115361659 — parts 2, 3, 4 passed; part 1 failed on one test outside the change, tests/invariants/test_local_start_access.py (a port already in use); that test passes on the base here, and the failed part is being run again.
- The comparison before and after (`sweep` of every reference program, seeds 1-500, and a walk of journeys and map runs) is run by the orchestrator; not yours.

## Minor finding of the slice review, carried
## Minor

### 2. The list promises more than it does for a condition that only the journeys teach

- **Place:** `src/browser/sim/journey-opening.ts:11-19` (the comment "An entry added here is learned and announced as this one is" and `conditions: []`), with `newUnderstanding` in `src/browser/sim/understanding.ts:97-113`.
- **What is wrong:** a condition whose data name no `revealedBy` is in the Understanding from the start of a new game. An action has the mark `notRevealedYet` against that; `ConditionDef` has none. So a condition that only the journeys bring, the counterpart of „Idź — obóz”, is known from the start and never announced, although it is on the list. An action of that kind needs the mark in `data/actions.ts` beside its entry on the list, which the comment does not say.
- **Evidence:** `reports/review-slice-2-probe-condition.mjs`: with such a condition on the list, a new game holds `[always, probe]`, and the solving of „Las — głębiej” announces no condition. Entries the data also reveal by an event do work, and the tests and the executor's probe used only those.
- **Why Minor:** the list holds no condition today, and `tests/sim/data.test.mjs`, which requires a revealing event of every condition but „Zawsze”, would stop such an addition before it reached a player. Saying in the comment what the data row needs is enough now.


## Machine rules
At least 5 GB of memory free before tests; tests in 2 processes; only focused test files, never whole tests/sim or tests/view or the gate; batches through `python .runs/heavy/heavy.py -- <command>`. A browser only one at a time with 6 GB free, headless. The repository is public.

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

