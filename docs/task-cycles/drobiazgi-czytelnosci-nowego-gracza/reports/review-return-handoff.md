# Handoff — the review of the return step's commits

You are a fresh reviewer (`review-change`, a review of the return step's commits: read
`.the-way/task-cycle/review/SKILL.md` whole; it gives how this review is bounded). Read-only. Send questions to
the orchestrator. You made none of the change.

- Worktree: `the task's worktree (the repository root)`, branch
  `task/drobiazgi-czytelnosci-nowego-gracza`; range to review: `7dade0a9994432c94ef3229f9844cafb64df4230..92d3215fd3cd0e1af83b19419d00b7da6c4800e6`
  (one commit of the return step, `92d3215f`); confirm `git rev-parse HEAD` is that head.
- Review it against the task and the entries the return step writes or corrects: the frozen task
  `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/task.md` (read whole; *Settlements to record* rows 1-4,
  *Decisions in play*), the return step's rule `.the-way/task-cycle/skill/return_step.md` and the report of the return
  step `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/author-return-report.md` (claims to verify).
  The decision log `foundations/decisions.md` entries it touched: read each whole, with the *Verification* clause
  `tests:` if one stands; read the entries D-40, D-122, D-313's row in the list of withdrawn numbers, D-447, D-121 as
  they stand at the head and judge whether rows 1-4 are written as the task says and whether the return step missed
  an entry or a place that states as true what the change altered.
- Do not run the full `npm test`. Run `python -B .the-way/elements/common/foundation_check.py` and
  `python -B .the-way/instruction-files/check_instructions.py`, and any focused check the commit bears on.
- Report: `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/review-return-report.md`, first line
  `PASS <sha>` or `FAIL <sha>`; the report file is the input of the cycle's scripts
  (`task-cycle/remarks_check.py` reads it). Working copies in `.runs/review-return/`.
- Files of the record other than those named here are not yours to read.

## Working copies (word for word from the cycle's skill)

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
