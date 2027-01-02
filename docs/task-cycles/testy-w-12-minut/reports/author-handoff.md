# Handoff: the one author

The person who requested this cycle has delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only here): the task's worktree , branch `task/testy-w-12-minut`, base `0b3b7d76ac4961565c9df1e25c9db88b503f5a52`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author"
- Frozen task (read whole): `.runs/task-cycles/testy-w-12-minut/task.md`. Spec: none. Plan: none.
- Report: `.runs/task-cycles/testy-w-12-minut/reports/author-report.md`. The report file is the input of the cycle's scripts, so write it as a file.
- Your directory for working copies: `.runs/author/`
- `cycle.md` and the other files of the record directory are not yours to read, save those named here.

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

## Answers of step 4

- Trust boundary: yes — `scripts/local-start.mjs` is a trust boundary of build-tools.
- Irreversible operation: none.
- Open design choice: none. How to make each item is yours to choose and to name in the report.

## Read

- Guidelines, each whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-node-script.md`, `guidelines/coding-python-script.md`.
- Decisions, `foundations/decisions.md`: D-950, D-951, D-77, D-405, D-406, D-206, D-255, D-110, D-431, D-432, D-413.
- Invariants, `foundations/invariants.md`: saved-game-reader, gate-parts, local-start-access.
- Part map, `foundations/part_map.md`: simulation, build-tools.
- Where item 4 needs it: D-600 and the invariant application-build-drawings.

## Limits of this run (from the person who started the cycle; they bind you and any process you start)

- Never dispatch a subagent.
- Do not touch `balance/`, `tests/balance/`, `tests/sim/reference-programs.mjs` or the numbers of the maps: another task changes them now. Nothing under `src/` changes in the commits; breaks of the reader are planted only to try the tests and are restored.
- A new decision, if one is needed, takes a number from D-1670 to D-1674.
- Before every run of tests or build, check that at least 5 GB of memory is free. Run tests in 2 processes (`LOOP2_INVARIANT_PROCESSES=2`, `node --test --test-concurrency=2`). Wait for a result with a loop that checks for it, not with a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- A break of the code made on trial runs only with the test that is to catch it.
- Never run the whole suite or the whole directories `tests/sim` or `tests/view` on this computer. GitHub runs the whole suite. When you need it before the request, push your head to `git push origin HEAD:refs/heads/task/testy-w-12-minut-run-<n>`, run `gh workflow run tests.yml -R mariusznazar/loop2 --ref task/testy-w-12-minut-run-<n>`, read the result, then delete that branch with `git push origin --delete task/testy-w-12-minut-run-<n>`. Never push the task branch itself.
- A browser, if any, one at a time, headless, with at least 6 GB free.

## Notes on the task

- Item 2 of the task needs times from several runs on GitHub after item 1 is done. You order those runs yourself as above and wait for them, since you set the shares by their results. The orchestrator orders the two full runs on the final state that the acceptance criteria ask for; do not wait for those.
- The acceptance criteria ask for a table of planted breaks with the result of the old and of the new test for each. Put the table in your report, in Polish, ready for the request's description, with the counts of tests before and after, the times of the four parts and of the test of item 1 before and after, and the ids of the runs they come from. The old test can be run from the base commit against the same break.
- Item 4: the runs of CI the task names are readable with `gh run view`.
