# Handoff — reviewer of the whole change

You review the whole change of one task cycle of the-way. You made none of it. The person who requested the cycle has delegated intermediate choices to the orchestrator: your questions go to me, never to a human.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the whole change (read `whole_change.md` beside it as it says). Read-only.
- Range: base 238c6ce5657765d2bdbc53707fd464b41335db56 .. head 958cf598 (`git log` in the range: one commit of the foundation entry and one of each of 11 slices).
- Frozen task (read whole): `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md`. Plan: `.runs/task-cycles/skrocic-przewodnik-wygladu/plan.md`. No spec. No pin move.
- Answers at start: no trust boundary, no operation that cannot be undone.
- Slices and their ranges (none had a review of its own, so you judge each; name for each blocking finding its slice, or none):
  - Foundation entry D-931: 238c6ce5..89675704
  - 1: 89675704..2a55bdc3 · 2: ..2eaa6936 · 3: ..6909063c · 4: ..fdcb726d · 5: ..fa53b438 · 6: ..61261b2b · 7: ..7d3eb1d9 · 8: ..8727d112 · 9: ..120283a2 · 10: ..26986573 · 11: ..958cf598
- Reports, all in `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/`: `foundation-report.md`, `executor-1-report.md` to `executor-11-report.md`. No mechanical check passed on a mismatch. No slice review, so no carried findings.
- The list of removed sentences with the place each stands in now, kept by the slices outside git: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md` (about 137 KB; the slices proved each removal by reading, no tool checks it). Comparing a good sample of its places with the sentences is part of judging items 4 and 8 of the task; the request's description will rest on this list.
- Note for your reading: the styleguide after the change is the file to read whole; its base is `git show 238c6ce5:guidelines/styleguide-browser-view.md`.
- Your directory for working copies: `.runs/review-whole/`
- Report: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/review-whole-report.md`, written as a file: it is an input of the cycle's scripts. Do not read `cycle.md` or other agents' handoffs.

## Limits on running checks

Before every test run at least 5 GB of memory must be free; at most 2 test processes at once; tests under `tests/quality` and larger packs in the background through `python .runs/heavy/heavy.py -- <command>`. Do not run the full gate on this computer; CI on the request runs it. Do not start a browser: only comments change in `src/`.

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
