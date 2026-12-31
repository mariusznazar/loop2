# Handoff: merge-5 (merge of main between slices)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, head `c051d3b14`
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`, for how you read, test, commit and report; your stage is none of its rows
- Stage: merge `origin/main` (PR 316: stars on a clear night sky; PR 317: the action „Idź” with one to three things, saved-game version 46) into the task branch with a merge commit (no rebase, no force push, no push at all)
- Task: `.runs/task-cycles/walka-z-zapowiedzia/task.md` (frozen); plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md`, read the steps and Goals that speak of PR 311 only
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/merge-5-report.md`
- Your directory for working copies: `.runs/merge-5/`

## What the merge must hold

- Both sides' behaviour: what the branch changed (the fight with a round of two turns and reactions, the scene of the turns, the chronicle) and what PR 316 and PR 317 added. Touch points: the action „Idź” and whether it can be done in the simulation, the saved game, the reference programs, `foundations/decisions.md` (new D-1230 to D-1232, changed D-26, D-310, D-1141, D-271, D-1300), the invariants `walk-target` and `walk-feasibility`, the elements of a carried program (moved from `carried-programs.ts` to `src/browser/sim/carried-elements.ts`), and the scene (`stage.ts`, `stage-finish.ts`, `stage-weather.ts` in part moved to `stage-boxes.ts`, `scene-look.ts`, `tokens.css`, the styleguide). Resolve conflicts so that neither loses a sentence or a case; where the two cannot both stand, return `questions`.
- The saved game: keep the version `main` has (46). This task takes 47, raised later by Slice 18 of the plan, which then also adds a test document of version 46: name in your report what of PR 317 Slices 18 to 21 must cover.
- A foundation decision number of the branch (D-1240 to D-1264) that `main` now bears too is reported, not renumbered.
- Before the merge commit: the build passes; run the test files the merge conflicted in or that both sides changed, and those the merge added, and compare each failure with the same file at `c051d3b14` and at `origin/main`. The branch holds tests that fail by plan until their slice; report only failures that the merge added, and fix those that come from the resolution. Where a failure is owed to a later slice because `main` added a case the new fight breaks, name it and its owner. Name too every place of the plan's unmade slices that this merge made out of date (a file moved, a function renamed, a new thing a slice must cover, such as variables in an editor or a reader), so that the orchestrator corrects the plan.
- Run `python -B .the-way/elements/common/foundation_check.py` and tell new findings from the 16 before.

## Given by the requester

- New decisions of the reactions take numbers from D-1260 to D-1279 (the earlier ones are D-1240 to D-1245).
- Saved-game version: this task takes 46 (the descriptions of the task say 47: that is out of date). Variables in functions take 45; the bigger backpack raises no version; main holds 44 now. They also touch `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts`, and a session adds a map: keep changes in shared files narrow.
- The maps are tuned once, at the end, by a measurement on GitHub.
- Before any test or build at least 5 GB of memory must be free; tests in 2 processes; wait for a result by a loop, not a fixed sleep. `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A deliberate breaking of code is run only with the test that should detect it. Never run the full gate locally (CI on the request is it). One browser at a time, with at least 6 GB free, headless.

## Working copies (word for word from the cycle's rules)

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
