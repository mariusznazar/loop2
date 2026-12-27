# Handoff — the one author

You act under the delegation of the person who requested this task cycle. Your work is never that person's approval.

- Worktree (your root; work only here): `the root of the worktree`
- Branch: `task/stryker-wzorzec-testow`, base `2fe597c452bd7c77e6cb031b55b50c710bbe9278` (`origin/main`)
- Method: `.the-way/task-cycle/change/SKILL.md` — variant "the whole change as the one author"
- Foundation step: `.the-way/task-cycle/skill/foundation_step.md`
- Frozen task (read it whole): `.runs/task-cycles/stryker-wzorzec-testow/task.md`
- Spec, plan: none
- Trust boundary touched: no. Irreversible operation: no.
- Your directory for working copies: `.runs/author/`
- Report: `.runs/task-cycles/stryker-wzorzec-testow/reports/author-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Do not read `cycle.md` or other files of the record directory that this handoff does not name.
- Do not run the product's full gate.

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

## What to read

- Foundation entries: decisions D-94, D-83, D-95 (`foundations/decisions.md`); invariants `mutation-test-selection`, `node-test-selection` (`foundations/invariants.md`); environment facts `stryker-simulation-execution`, `stryker-mutation-range`, `stryker-initial-test-run` (`foundations/environment_facts.md`); the part `build-tools` of `foundations/part_map.md`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/testing.md`.
- The row of *Settlements to record* in the task is yours to write (environment fact), and it goes into the *Rests on* of `mutation-test-selection`; add it to *Based on* of D-94 where the decision rests on it.

## This computer (binding, from the person who requested the cycle)

- Before every run of tests or a build, check that at least 5 GB of memory is free.
- `npm ci`, `tests/quality` and larger batches of tests always run in the background through the shared queue: `python the shared queue script in the main checkout --free 10 -- <command>` with tests in 6 processes; when 10 GB are not free, use 2 processes (and the queue without `--free 10`). Wait for the result by the completion notification or a loop on the result, never a fixed sleep.
- Run no full gate locally; CI on the request is the final gate.
- The worktree has no `node_modules` yet: run `npm ci` through the queue first.
- The dry run of *To do* point 5 is long (the initial test run took 13 minutes once, beside other work): run it through the queue in the background, with a limit of up to 60 minutes. A command that runs the tool: `node node_modules/@stryker-mutator/core/bin/stryker.js run --dryRunOnly --mutate "src/browser/sim/hex.ts:10-30"`. Report the number of the line `Ran … tests` and the number of `tests/sim/*.test.mjs` files without `rules.test.mjs` (measured at the base: 204 files with `rules.test.mjs`), and the time of the run.
- The environment fact needs a source read from StrykerJS at the pinned commit the neighbouring facts use (version 10.0.0), quoted as they quote it.
- A browser is not needed.
