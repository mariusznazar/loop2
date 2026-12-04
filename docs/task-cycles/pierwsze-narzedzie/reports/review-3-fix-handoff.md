# Handoff: review of the fix of slice 3, task pierwsze-narzedzie

You are resumed as the reviewer of slice 3, to review the fix of your findings. Your first handoff (`reports/review-3-handoff.md`) holds apart from what follows.

- Method: `.the-way/task-cycle/review/SKILL.md` and, for the review of a fix, `.the-way/task-cycle/review/fix.md`.
- Fix range: `a3b4c1a2cb7b2ba5d42134a5922096f75610a57a..8b2c490d0581ee9ba0f0ab170d15018a6f4bbc0b`.
- Findings file the fix was given: `reports/fix-3-findings.md` under `docs/task-cycles/pierwsze-narzedzie/`.
- The fix report: `reports/fix-3-report.md` there.
- The orchestrator's answer to the author of the fix: the identifier of the item changes to `stoneHatchet`, in place of `hatchet` of the plan's *Choices*, row 5, which was the orchestrator's choice and is withdrawn; the icon stays `hatchet`; no exemption enters the invariant content-identifiers and no foundation file changes.
- Report: `reports/review-3-fix-report.md` under the record directory; the report file is the input of the cycle's scripts, so write it as a file.
- Your directory for working copies stays `.runs/review-3/`.
- This computer is low on memory: run focused checks one at a time, never the whole suite.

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
