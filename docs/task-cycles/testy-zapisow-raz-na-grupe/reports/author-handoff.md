# Handoff — author, the whole change

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer of the orchestrator as that person's approval. Questions go to the orchestrator: return them.

- Worktree (work from its root): the task's worktree
- Branch: task/testy-zapisow-raz-na-grupe, base fb26985828655d36cbdae013e6d2fc764928cc7a
- Method: .the-way/task-cycle/change/SKILL.md, variant "the whole change as the one author"
- Stage and boundary: make the whole change, foundation step included, commit, return before review. Do not push, do not open a request, do not start CI runs.
- Frozen task (read whole): .runs/task-cycles/testy-zapisow-raz-na-grupe/task.md
- No spec, no plan. Trust boundary: no. Irreversible operation: no.
- Your directory for working copies: .runs/author/
- Report: .runs/task-cycles/testy-zapisow-raz-na-grupe/reports/author-report.md — this file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it, however a note about report files reads. cycle.md and other files of the record directory except those named here are not yours to read.

## Working copies (word for word)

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

## What to read

- Decisions (foundations/decisions.md): D-950, D-413, D-206, D-213, D-77, D-405, D-406, D-951, D-73, D-78, D-81, D-82, D-83, D-84, D-94, D-425. New decisions, if any, take numbers D-1410 to D-1419.
- Invariants (foundations/invariants.md): saved-game-reader, save-version, gate-parts, node-test-selection, mutation-test-selection.
- Guidelines, each whole: guidelines/coding.md, guidelines/coding-python-script.md, guidelines/testing.md, guidelines/coding-saved-game.md (you edit its list "Co robi autor zmiany kształtu zapisu"; the task has you edit the paragraph on fields of older versions in testing.md too).

Note that D-77 binds part A: a new test file enters a part by where it stands, with no list of files to extend. The docstring of scripts/test.py says the same.

## Order and commits

1. Part A first, in its own commit(s): the orchestrator will run CI on that commit to measure the four machines after part A alone. It must pass on its own.
2. Part B after it, in its own commit(s). Then check the split again against the times part B changes, and rebalance in a further commit where needed (the weak point of the task's order).
Keep each intermediate commit that will be measured green. Name in your report the commit that ends part A and the head.
Times to weigh from: the log of CI run 52907006280 (PR 319; `gh run view`), and runs of main. Where a later CI run of this branch shows the parts unbalanced, the orchestrator will send you back.

## What the request needs from your report

- The list of deliberate breaks of the reader that the acceptance criteria give, each run on the tests before the change and after it, with the field name each names, and the command. Break a copy of the reader in your own directory (or a built copy), never leave src/ changed; src/ has no diff in your commits. Run each break only with the test(s) meant to catch it.
- The number of tests in the full run before and after, with the difference explained, and how you counted.
- The total time of tests/sim/carried-* before and after, with where each number comes from.

## Limits of this computer and of the other sessions

- Before every test run or build, check that at least 5 GB of memory is free.
- Run tests in 2 processes (node --test --test-concurrency=2; LOOP2_INVARIANT_PROCESSES=2).
- tests/quality, npm ci and larger batches of tests always run in the background through the shared queue: python .runs/heavy/heavy.py -- <command>. Wait for a result with a loop that checks for it, never a fixed sleep. The same holds for any agent you start.
- Never run the full gate (npm test with no file) on this computer; CI runs it.
- A browser, if needed at all: one at a time, headless, with at least 6 GB free.
- Other sessions work on the branches of the tidying after the fight (task/porzadek-po-walce) and of the new mage maps (task/nowe-mapy-maga). Do not touch their files: src/browser/sim/saved-game.ts and the rest of src/, tests/sim/saved-game-fight.test.mjs and other tests of the saved fight, tests/sim/saved-game.test.mjs (its 204 s test may only be assigned to another part), the carried-sweep files and their set of values, the map measurement.
- npm ci has already been started by the orchestrator in this worktree through the queue; check that it ended (node_modules present and complete) before you build.
