# Handoff: review of the whole change

The person who requested this cycle has delegated intermediate choices to the orchestrator. You made
none of this change. You review it.

- **Worktree (read and run here):** `the task's worktree`
- **Method:** `.the-way/task-cycle/review/SKILL.md`, read whole.
- **Range:** `9f21e54c98ba34fa6dba20786558af57baad4d57..e953709be` (the whole change of the task).
- **Frozen task (read whole):** `.runs/task-cycles/przebieg-podrozy/task.md`.
- **Spec, plan, slices:** none; one author made the change without a plan.
- **Author's report:** `.runs/task-cycles/przebieg-podrozy/reports/author-report.md`, with the
  comparison script and its results beside it.
- **Report path:** `.runs/task-cycles/przebieg-podrozy/reports/review-whole-report.md`. That file is
  the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read unless named here.

Select your own foundation and guidelines by the parts of the change. The author read in part
`guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md`,
`.claude/skills/loop2-scene-art/SKILL.md` and the older `carried-*.ts` files; judge what the change
does in the files they govern.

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

Your directory is `.runs/review-whole/`.

## Answers of the start

- **Trust boundary: yes.** The change raises the version of the saved game
  (`src/browser/sim/saved-game.ts` and the `carried-*.ts` readers take data from outside): check
  crafted input at that boundary.
- **Irreversible operation: no.**

## What the requester adds to the task

- The point of temperature and suppressed skills is `src/browser/sim/surroundings.ts`.
- Tests of a step onto another tile: the list of rules and the signs at the rules computed anew in the
  same minute. A rule of a journey gets no "will never run" sign yet (question 7 of the task, confirmed
  by the day advisor): no such sign is to be added.
- D-387 is corrected together with D-71.
- New decision numbers of this task, if any, lie from D-1430 to D-1449; the saved game's version 49 is
  this task's.
- `origin/main` has moved since the base (PR 330); its merge comes after your review and is not yours.

## Checks and limits on this computer (binding)

- The whole test suite runs on GitHub on this head, ordered by the orchestrator, who reads its result.
  Do **not** run the whole suite, nor the whole directories `tests/sim` or `tests/view`, nor the full
  gate (`npm test` with no argument) locally. Run only the test files that concern a point you check.
  Do not repeat the full comparison of map runs (about 59 minutes); read its script and result.
- Before every test run and build, check that at least 5 GB of memory is free. Tests run in 2
  processes (`--test-concurrency=2`).
- `tests/quality`, `npm ci` and larger batches of tests go through the shared queue, in the background:
  `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result with a loop that checks for it, not with one fixed sleep.
- When you break code on purpose, run only the test that is to detect it, in your own working copy.
- At most one browser at a time, only with at least 6 GB free, and headless.
