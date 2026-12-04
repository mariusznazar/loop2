# Handoff: review of the fix of the review of the whole change, task pierwsze-narzedzie

You are resumed as the reviewer of the whole change, to review the fix of your findings. Your first handoff (`reports/review-whole-handoff.md`) holds apart from what follows.

- Method: `.the-way/task-cycle/review/SKILL.md` and, for the review of a fix, `.the-way/task-cycle/review/fix.md`.
- Fix range: `a7c0ecef45a01fb269c493d27c3b8ced162a03e2..5d87665b28be2cdff29c68d95dab3c401b1e5071`.
- Findings file the fix was given: `reports/fix-whole-findings.md` under `docs/task-cycles/pierwsze-narzedzie/`.
- The fix reports, both turns: `reports/fix-whole-report.md` and `reports/fix-whole-report-2.md` there; the evidence the first keeps beside it (`reports/fix-whole-probe-*`, `reports/fix-whole-walk*`, `reports/fix-whole-seen-failing.txt`) is yours to read.
- The orchestrator's answers to the author of the fix:
  1. On blocking finding 3: the task asks no change of the reference programs of the other maps, no change of a map's numbers where the measurement of D-448 and D-438 loses nothing, and no change of the rule of the balance instrument. The author was to check whether any take list of the program with the toporek lets it make a toporek in the mode `progression` and fix the program where one does; where none does, to show the evidence and to measure every map informatively with a toporek held from the start, changing no number, for the description of the request.
  2. The author was resumed to lay out in a commit of its own the three files Prettier fails on, a failure that entered with the change and that no finding names.
- Report: `reports/review-whole-fix-report.md` under the record directory; the report file is the input of the cycle's scripts, so write it as a file.
- Your directory for working copies stays `.runs/review-whole/`.
- This computer is low on memory: run focused checks one at a time, never the whole suite; repeat no measurement of every map.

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
