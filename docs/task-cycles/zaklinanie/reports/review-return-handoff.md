# Handoff — review of the return step

You are the reviewer of the return step of a the-way task cycle, a fresh agent that did not make the change. Your questions go to the orchestrator.

- Worktree (work from its root, read-only for the product: you change and commit nothing): `the task worktree`, branch `task/zaklinanie`. `the main checkout` outside it is another checkout, which you only read.
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the return step. Read it whole, and a file it names only when its step comes.
- Range to review: `d7a70219..4193e145`, against the frozen task `.runs/task-cycles/zaklinanie/task.md` (read the passages the range bears on) and the entries of the foundation that the return step writes or corrects (it wrote none). Its report: `.runs/task-cycles/zaklinanie/reports/return-report.md`.
- The rule for the row „Teraz” that the range writes into the styleguide comes from a decision of the day advisor, who answers this session's questions: on a phone the row ends with an ellipsis after two lines and the computer layout does not change.
- Report: `.runs/task-cycles/zaklinanie/reports/review-return-report.md`, its first line `PASS <sha>`, `FAIL <sha>` or `questions`, with **Unread material** and **Searches not found or unclear**. That file is the input of the cycle's scripts, so write it. Return to me only that first line, one line of checks and the path.
- Your directory for working copies: `.runs/review-return/`. Of the record directory, read only the files this handoff names.
- Before any test or build at least 5 GB of memory free; at most 2 test processes; never `npm test` whole.

## Working copies (word for word from the cycle's skill)

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."
