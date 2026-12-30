# Handoff — review of the whole change

Stage: review the whole change as an agent that made none of it. Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`), read it whole. Read-only on the product: no commit, no edit of tracked files.

## Delegation and limits (all agents of this cycle)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never present an answer as that person's approval. Send questions back to the orchestrator; never ask the human.

- Worktree (work only here; run every command from its root; never `cd` to the main checkout): `the task's worktree`
- Process root: `.the-way`. You have no skill tool: read every method as a file. Never substitute a global skill.
- Another session works in parallel in another worktree of this repository; do not touch other worktrees. Never use bare `git stash`.
- Write all texts of the product (comments, identifiers, commit messages) in English; strings the game shows and the foundation's entries follow the repository's own convention. Commit by explicit paths, never `git add -A`.
- New decisions are numbered from D-1160 up to D-1179. Do not raise the version of the saved game state.
- Do not run the whole `tests/sim` or `tests/view` directories locally, only named files; never run the full gate (`npm test`) locally. All tests run later on GitHub.
- Before any test or build, check that at least 5 GB of memory is free; run tests in at most 2 processes; wait for a result with a loop that checks for it, never with a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`.
- A probe that breaks code on purpose runs only with the test meant to catch it.
- The files of the cycle's record directory (`cycle.md`, other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.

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

The report file named below is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. If the write is refused, return the whole report as your answer.

Your directory for working copies: `.runs/review-whole/`.

## Range

From the task's base b86c3c01cacb63d809c97eec47d8762b6be97f5a to head e689b4e8f.

- 565999711 — the plan's Foundation entries (no review of its own); slice 1's range starts at the base, so you judge them with slice 1.
- cc33c26f7 — slice 1 (no review of its own).
- c94aa46cb — slice 2 (no review of its own).
- e689b4e8f — follow-up of slice 1 (no review of its own): the patch lattice turned around the camp by an angle of the seed.

No slice had a mismatch passed on by the mechanical check, and there is no slice-review finding. No slice took a walk: nothing of the game calls the new modules. No trust boundary and no operation that cannot be undone (answers of the two questions at start). The pin did not move.

## Inputs

- Frozen task (read whole): `.runs/task-cycles/swiat-podrozy/task.md`
- Plan: `.runs/task-cycles/swiat-podrozy/plan.md`. No spec.
- One choice was added after the plan, by the orchestrator from the answer of the day advisor, who answers for the human (unconfirmed by the human): "Patch layout: the lattice of patches is rotated around the camp by an angle from the seed, many angles (not only the six that map the lattice onto itself); tests on many seeds: neighbouring patches differ, camp in Las, a fixed direction from the camp gives different lands on different seeds; measure again how many journeys see all three lands. Reason: the human wants a world surely new each time."
- Reports: `.runs/task-cycles/swiat-podrozy/reports/foundation-report.md`, `executor-1-report.md`, `executor-1-followup-report.md`, `executor-2-report.md` (all in that directory).
- Select your own foundation and guidelines by the parts of the change, as your method gives.

## Output

Your report at `.runs/task-cycles/swiat-podrozy/reports/review-whole-report.md`; its first line is `PASS <sha>`, `FAIL <sha>` or `questions`.
