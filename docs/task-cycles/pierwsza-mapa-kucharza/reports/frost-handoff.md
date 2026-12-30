# Handoff — the measured frost ground of „Las — rozstaje” (retry of the open part of slice 23)

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, head 71c7e7616.
- Method of work: `.the-way/task-cycle/change/SKILL.md`; the running game: `.claude/skills/loop2-play/SKILL.md`, section "Check the look of the scene".
- The one thing to do: `tests/view/scene-frost-contrast.test.mjs` fails because `WORST_GROUND` has no row for `forestCrossroads` („Las — rozstaje”, −5 °C, layout forest4). Measure its four colours as the header comment of that file defines them, add the row, and correct the header comment so that it dates this map's measure too (today is 2026-12-30). The earlier attempt and what stopped it: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-23-report.md`.
- Decisions of the orchestrator on what stopped it:
  1. The browser is headless (a rule of the person), started with the arguments `--use-angle=d3d11 --enable-gpu --ignore-gpu-blocklist` of the play skill; prove with the renderer's name that the card draws. If it draws in software, stop and report: invent no numbers.
  2. Take the frost out in the browser only: intercept the served script of `dist/browser/view/scene-picture.js` (Playwright route) so that `frostOf` gives 0, leaving the cold layer and everything else. You may force the four states the same way or through the run's fields. No tracked file changes for the measure.
  3. Prove the method before you trust it: first reproduce the row of one map already in `WORST_GROUND` whose measure the data still match (try `slope3` or `forestGlade`), and say in your report how near your four colours come. If they are far off, say so and add no row.
- The two maps' screens may need a game state that reaches them; compose it as the play skill allows, in a local account only.
- The new row must pass the test's 3:1; if a colour fails it, report it and change no token or drawing.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/frost-report.md`; keep your scripts in `.runs/frost/` of the worktree. Do not read `cycle.md`.
- Return: status, commit, a one-line check result, report path.

## Working copies

Your directory for working copies is `.runs/frost/`.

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

## Rules of this computer and this task (from the human)

- Before every run of tests or of a build, check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result in a loop that looks at it, never with a fixed sleep.
- `tests/quality`, `npm ci` and every larger batch of tests run in the background through the shared queue: `python <the shared queue's script> -- <command>`. This holds for your own subagents too.
- Break code on trial (to see a test fail) only while running the test that is to catch it, not a whole batch.
- Never run the full gate (`npm test`) on this computer; CI on the request is the gate.
- One browser at a time, headless, and only with at least 6 GB of memory free.
- New decisions of this task are numbered from D-1090.
- Do not use bare `git stash`. Commit by explicit paths, never `git add -A` or `git add .`. Commit messages are in English, in the form of the existing ones.
- Scripts that rewrite a file keep its line endings.
- Every file you read or edit lies under the worktree . Never edit anything under <main checkout>/src, /tests or /foundations: that is the main checkout.
- A Python test of tests/invariants run by itself needs `PYTHONPATH=tests/invariants` before the command.
- Do not run all of `tests/sim/*` or of `tests/view/*` locally: run only the test files your work changes and those the plan names in its Checks. The whole suite is counted on GitHub.
- That limit holds also when a search finds many test files naming what you changed: run the ones that test the changed behaviour, a dozen or so, not every file that mentions a word.
- main is merged into this branch (commit b242e9e3f): the plan was written before it, so line numbers and some facts have moved. The lantern is a tool of 20 uses with no minutes of burning and `burning-pieces.ts` is gone; `revealedBy` of an item may be a list; the saved game is at version 42; find code by identifier.
- Your report and every file of the record go under the worktree: docs/task-cycles/pierwsza-mapa-kucharza/ — never <main checkout>/.runs/.
