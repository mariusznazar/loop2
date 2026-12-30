# Handoff — the merge of main into the task branch

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, head 773cc66c8. The orchestrator has started `git merge --no-commit --no-ff origin/main`: the merge is in progress, with conflicts in `foundations/decisions.md` (6 places) and `src/browser/sim/run.ts`. Do not abort it.
- Method: read `.the-way/task-cycle/change/SKILL.md` for reading, tests, own-work check, commits and the report. Your work: resolve the conflicts so that both sides hold together, fix what the merge breaks in the code the branch added, and commit the merge.
- What main brought (merge base to origin/main): the lantern is now a tool with 20 uses and no minutes of burning (`burning-pieces.ts` is deleted), a met cook leaves the lantern in the chest (`sim/first-tools.ts`), `revealedBy` of an item may be a list, the saved game is at version 42, a larger drawing of the map on the run screen, another form of the tests of old saved games, a manual start of the CI tests. See `git log 98a2a30c3..origin/main`.
- What the branch holds: the foundation entries D-1090 to D-1098 and the edits of other decisions (commit 449ea741d), and slices 1-7 of the plan: a third dish, a cook's-map mechanic of people to feed (`sim/fed.ts`) without its map yet. Their reports are `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-1-report.md` to `executor-7-report.md`.
- In the decisions, keep the meaning of both sides of each conflicting sentence; follow `.the-way/elements/decisions/skill/SKILL.md` for the form of an entry. A decision whose two meanings cannot both stand goes into your report, not into a silent choice.
- The saved game keeps version 42 in this commit: the new version of this task, 43, comes in a later slice.
- Expected to fail until later slices: the tests that load the current document of the saved game; `foundation_check.py` on two quotations of D-466 (`tests/sim/data.test.mjs`, `tests/view/map-lines.test.mjs`); tests that list items by hand without the new dish (`content-identifiers`, `former-names`, `data`). Every other failure the merge causes you repair.
- Run the build, then the tests of the files the merge or your fixes touch and the tests of the slices' own files (`fed`, `mushrooms-with-berries`, `mushrooms-dish`, `cooking-run`, `camp-cooking`, `dish-effect`, `rule-running-reason`, `body-row-dish`, `counted-name`, `dishes-unmeasured`), and `foundation_check.py`.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/merge-report.md`, written as a file; list each conflict and how you resolved it, and each other fix. Do not read `cycle.md`.
- Return: status, commit, a one-line check result, report path.

## Working copies

Your directory for working copies is `.runs/merge/`.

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
