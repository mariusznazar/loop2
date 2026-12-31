# Handoff: merge-3 (merge of main between slices)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, head `512690ea2`
- Method of the stage: `.the-way/task-cycle/change/SKILL.md`, for how you read, test, commit and report; your stage is none of its rows
- Stage: merge `origin/main` (PR 313: variables in functions, saved-game version 45) into the task branch with a merge commit (no rebase, no force push, no push at all)
- Task: `.runs/task-cycles/walka-z-zapowiedzia/task.md` (frozen); plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md`, read the steps and Goals that speak of PR 311 only
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/merge-3-report.md`
- Your directory for working copies: `.runs/merge-3/`

## What the merge must hold

- Both sides' behaviour: what the branch changed (the fight with a round of two turns and reactions, the condition on stamina, the two winning rules) and what PR 313 added (variables in functions, saved-game version 45). Likely touch points: `saved-game.ts`, `carried-programs.ts`, `carried-save.ts`, `program-check.ts`, `programs.ts`, the editing of a rule, the chronicle. Resolve conflicts so that neither loses a sentence or a case; where the two cannot both stand, return `questions`.
- The rules of the reactions work inside functions with variables too: a rule with „Odskocz” inside a function is picked in the creature's turn and one with another action in the character's turn, with the variables of the call; the condition „Przeciwnik szykuje” and „Wytrzymałość” work there, a variable included where `main` lets a condition of that shape take one. Where the merge itself does not give this, make it so, and hold it with a test seen failing first.
- This task's saved game takes version 46, raised later by Slice 18 of the plan: the merge keeps the version at 45 as `main` has it.
- New decisions of the branch are D-1240 to D-1264; report any that `main` now bears, renumber nothing.
- A foundation decision number of the branch (D-1240 to D-1264) that `main` now bears too is reported, not renumbered.
- Before the merge commit: the build passes; run the test files the merge conflicted in or that both sides changed, and those the merge added, and compare each failure with the same file at `512690ea2` and at `origin/main`. The branch holds tests that fail by plan until their slice; report only failures that the merge added, and fix those that come from the resolution. Where a failure is owed to a later slice because `main` added a case the new fight breaks, name it and its owner. Name too every place of the plan's unmade slices that this merge made out of date (a file moved, a function renamed, a new thing a slice must cover, such as variables in an editor or a reader), so that the orchestrator corrects the plan.
- Run `python -B .the-way/elements/common/foundation_check.py` and tell new findings from the 127 before.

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
