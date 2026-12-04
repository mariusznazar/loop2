# Handoff: the return step of correction 1, task pierwsze-narzedzie

You are resumed as the agent of correction 1; your first handoff (`reports/correction-1-handoff.md`) holds apart from what follows. The review of your correction passed: `PASS 66ec8d4e`.

- Method: `.the-way/task-cycle/skill/return_step.md`, with `.the-way/task-cycle/skill/foundation_step.md`, each read whole.
- Repeat the return step for what the correction touched: compare with the code the entries the correction wrote or changed (D-387, D-456), those its change of the rule window bears on (D-288 and what your search by the words of the code you added finds) and the part map of the part `browser-view`, and correct in this change whatever no longer matches.
- The findings of the review of the correction are no findings of yours: do not fix them here.
- Report: `docs/task-cycles/pierwsze-narzedzie/reports/return-correction-1-report.md`; the report file is the input of the cycle's scripts, so write it as a file, through the shell where your tool refuses it. Your directory for working copies stays `.runs/correction-1/`.
- Run `python -B .the-way/elements/common/foundation_check.py`, and the focused tests of any file you change. This computer is low on memory: never the whole suite.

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
