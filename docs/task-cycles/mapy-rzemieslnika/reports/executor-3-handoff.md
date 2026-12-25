# Handoff: executor-3

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- Your method is `.the-way/task-cycle/change/SKILL.md`; your variant in its table: "a slice, or the retry of a slice". Read it whole.
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/executor-3-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/executor-3/`.
- Do not read `cycle.md` or other files of the record directory beyond those named here. The reconciliation report named in a *Read* is `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md`.
- The ranges of decisions below are those of the worktree now; where a range of code or tests has moved, find it by name.

## Settled by the day's advisor (not yet confirmed by the project's author)

Before the merge the quick `progression` measurement is the one that counts, and the task's limits count quick measurements of every map; `--full` is never run in this cycle. New maps get layouts from pictures the game already has, no new drawing. Each reference program counts only for the archetype it names, and the results of the mage's maps stay the same to the digit: a moved one is a fault of the instrument, never a reason to tune a number.

## Limits of this computer

- Before every run of tests or of a build, check that at least 5 GB of memory are free. Tests run in at most 2 processes at a time.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A balance measurement of every map goes the same way.
- The full gate (`npm test` with no file) is not run on this computer.
- One browser at a time, headless, only with at least 6 GB of memory free. This holds for the walk of your change too.
- The full measurement of the base `c33cc25a` is `.runs/pomiary/full/progression-c33cc25a.txt`.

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


## Your section of the plan, word for word

### Slice 3 — The refusals of the mode `progression` stand in a file of their own

- **Goal:** With no change of behaviour, `checkLadder`, `checkNamedProgram`, `checkThingProgram`,
  `uncountedMap` and `checkCounting` move from `balance/progression.mjs` (770 lines counted by the rule of
  size, limit 800; Slice 6 adds about 60) to `balance/progression-refusals.mjs`. The definitions both files
  use, `countsOn`, `countingOn`, `programsWithoutThing` and `mapsBefore`, move to
  `balance/counted-programs.mjs`. Neither file re-exports what another defines, the two files do not import
  each other, and `balance/cli.mjs` and every test import each function from its new place. The table of files in
  `guidelines/coding-balance-instrument.md` names both new files. Nothing a user sees changes.
- **Change:** `balance/progression.mjs` · `balance/progression-refusals.mjs` · `balance/counted-programs.mjs` ·
  `balance/cli.mjs` · `guidelines/coding-balance-instrument.md`
- **Read:** `foundations/decisions.md:919-936 D-425` · `foundations/decisions.md:983-996 D-437` · `foundations/invariants.md:1487-1495` function-and-file-size · `foundations/invariants.md:1287-1295` cross-part-imports · `foundations/invariants.md:1507-1515` balance-instrument-file-writes ·
  `foundations/part_map.md:131-141` balance-tools, part map · `guidelines/coding.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`; `npm test -- tests/balance/progression.test.mjs`;
  `npm test -- tests/balance/cli.test.mjs`; `npm test -- tests/balance/fingerprint.test.mjs`;
  `npm test -- tests/invariants/test_balance_instrument_file_writes.py`; in the background through the shared
  queue `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** none

## Passages your section names, word for word



Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
